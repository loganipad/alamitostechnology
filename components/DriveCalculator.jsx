'use client';

import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { drive, driveFee } from '../lib/site';
import { inServiceArea, serviceCounties } from '../lib/driveArea';

function money(amount) {
  const rounded = Math.round(amount * 100) / 100;
  return Number.isInteger(rounded) ? `$${rounded}` : `$${rounded.toFixed(2)}`;
}

export default function DriveCalculator() {
  const mapEl = useRef(null);
  const abortRef = useRef(null);
  const [result, setResult] = useState({ status: 'idle' });

  useEffect(() => {
    let map;
    let cancelled = false;

    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !mapEl.current || mapEl.current.dataset.ready) return;
      mapEl.current.dataset.ready = 'true';

      map = L.map(mapEl.current, { scrollWheelZoom: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 16,
        attribution: '&copy; OpenStreetMap',
      }).addTo(map);

      const counties = L.geoJSON(serviceCounties, {
        style: {
          color: '#0c7e8a',
          weight: 2,
          fillColor: '#e0a95f',
          fillOpacity: 0.16,
        },
      }).addTo(map);
      map.fitBounds(counties.getBounds(), { padding: [12, 12] });

      const start = [drive.originLat, drive.originLng];
      L.circleMarker(start, {
        radius: 8,
        color: '#06333d',
        weight: 2,
        fillColor: '#e0a95f',
        fillOpacity: 1,
      })
        .addTo(map)
        .bindTooltip('Start: Long Beach Blvd and 3rd St');

      let destination = null;
      let routeLine = null;

      map.on('click', async (event) => {
        const { lat, lng } = event.latlng;
        if (abortRef.current) abortRef.current.abort();
        if (destination) destination.remove();
        destination = L.circleMarker([lat, lng], {
          radius: 7,
          color: '#f8f6f1',
          weight: 2,
          fillColor: '#06333d',
          fillOpacity: 1,
        }).addTo(map);
        if (routeLine) {
          routeLine.remove();
          routeLine = null;
        }

        if (!inServiceArea(lng, lat)) {
          setResult({ status: 'outside' });
          return;
        }

        setResult({ status: 'loading' });
        const controller = new AbortController();
        abortRef.current = controller;
        try {
          const url =
            `https://router.project-osrm.org/route/v1/driving/` +
            `${drive.originLng},${drive.originLat};${lng},${lat}` +
            `?overview=full&geometries=geojson`;
          const response = await fetch(url, { signal: controller.signal });
          const data = await response.json();
          if (data.code !== 'Ok' || !data.routes?.[0]) {
            setResult({ status: 'error' });
            return;
          }
          const route = data.routes[0];
          const miles = Math.round((route.distance / 1609.344) * 10) / 10;
          routeLine = L.polyline(
            route.geometry.coordinates.map(([lo, la]) => [la, lo]),
            { color: '#0f9aa8', weight: 5, opacity: 0.95 }
          ).addTo(map);
          if (miles < 0.1) {
            setResult({ status: 'here' });
            return;
          }
          setResult({ status: 'ok', miles, fee: driveFee(miles) });
        } catch (error) {
          if (error.name === 'AbortError') return;
          setResult({ status: 'error' });
        }
      });
    })();

    return () => {
      cancelled = true;
      if (abortRef.current) abortRef.current.abort();
      if (map) map.remove();
      if (mapEl.current) delete mapEl.current.dataset.ready;
    };
  }, []);

  return (
    <div className="calculator">
      <div
        ref={mapEl}
        className="drive-map"
        role="application"
        aria-label="Map of Los Angeles County and Orange County. Click to plot a point."
      />
      <div className="drive-result" aria-live="polite">
        {result.status === 'idle' && (
          <>
            <p className="eyebrow">Drive fee</p>
            <p>Click a spot in Los Angeles County or Orange County.</p>
          </>
        )}
        {result.status === 'loading' && (
          <>
            <p className="eyebrow">Drive fee</p>
            <p>Finding the driving route.</p>
          </>
        )}
        {result.status === 'outside' && (
          <>
            <p className="eyebrow">Outside the area</p>
            <p>That point is outside Los Angeles County and Orange County. Click inside either county.</p>
          </>
        )}
        {result.status === 'here' && (
          <>
            <p className="eyebrow">Starting point</p>
            <p>That is the corner of Long Beach Boulevard and 3rd Street. There is no drive from there.</p>
          </>
        )}
        {result.status === 'error' && (
          <>
            <p className="eyebrow">Drive fee</p>
            <p>The driving route did not come back. Click the point again.</p>
          </>
        )}
        {result.status === 'ok' && (
          <>
            <p className="eyebrow">Drive fee</p>
            <p className="price">
              {money(result.fee)}
              <span>{result.miles.toFixed(1)} miles by road</span>
            </p>
            <p>
              {result.miles <= drive.withinMiles
                ? `A drive within ${drive.withinMiles} miles is $${drive.withinDollars}.`
                : `$${drive.withinDollars} for the first ${drive.withinMiles} miles, then $${drive.perMileDollars} for each mile after that.`}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
