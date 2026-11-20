'use client';

import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { drive, driveFee } from '../lib/site';
import { inServiceArea, serviceCounties } from '../lib/driveArea';

function money(amount) {
  const rounded = Math.round(amount * 100) / 100;
  return Number.isInteger(rounded) ? `$${rounded}` : `$${rounded.toFixed(2)}`;
}

function placeLabel(item) {
  const address = item.address || {};
  const street = [address.house_number, address.road].filter(Boolean).join(' ');
  const city = address.city || address.town || address.village || address.hamlet || address.suburb;
  const line = [street || item.name, city].filter(Boolean).join(', ');
  return line || item.display_name;
}

export default function DriveCalculator() {
  const mapEl = useRef(null);
  const abortRef = useRef(null);
  const plotRef = useRef(null);
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState([]);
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

      const plot = async (lat, lng, place) => {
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
          map.setView([lat, lng], 12);
          setResult({ status: 'outside', place });
          return;
        }

        setResult({ status: 'loading', place });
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
            setResult({ status: 'error', place });
            return;
          }
          const route = data.routes[0];
          const miles = Math.round((route.distance / 1609.344) * 10) / 10;
          routeLine = L.polyline(
            route.geometry.coordinates.map(([lo, la]) => [la, lo]),
            { color: '#0f9aa8', weight: 5, opacity: 0.95 }
          ).addTo(map);
          map.fitBounds(L.latLngBounds([start, [lat, lng]]), { padding: [32, 32], maxZoom: 13 });
          if (miles < 0.1) {
            setResult({ status: 'here', place });
            return;
          }
          setResult({ status: 'ok', miles, fee: driveFee(miles), place });
        } catch (error) {
          if (error.name === 'AbortError') return;
          setResult({ status: 'error', place });
        }
      };

      plotRef.current = plot;
      map.on('click', (event) => {
        setMatches([]);
        plot(event.latlng.lat, event.latlng.lng);
      });
    })();

    return () => {
      cancelled = true;
      plotRef.current = null;
      if (abortRef.current) abortRef.current.abort();
      if (map) map.remove();
      if (mapEl.current) delete mapEl.current.dataset.ready;
    };
  }, []);

  async function onSubmit(event) {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    setMatches([]);
    setResult({ status: 'searching' });
    try {
      const url = new URL('https://nominatim.openstreetmap.org/search');
      url.searchParams.set('format', 'jsonv2');
      url.searchParams.set('addressdetails', '1');
      url.searchParams.set('limit', '5');
      url.searchParams.set('countrycodes', 'us');
      url.searchParams.set('q', text);
      url.searchParams.set('viewbox', '-118.95,34.85,-117.40,33.33');
      const response = await fetch(url);
      const data = await response.json();
      const seen = new Set();
      const found = [];
      for (const item of data) {
        const label = placeLabel(item);
        const key = label.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        found.push({ lat: Number(item.lat), lng: Number(item.lon), label });
      }
      if (!found.length) {
        setResult({ status: 'nomatch' });
        return;
      }
      if (found.length === 1) {
        setQuery(found[0].label);
        await plotRef.current?.(found[0].lat, found[0].lng, found[0].label);
        return;
      }
      setMatches(found);
      setResult({ status: 'choose' });
    } catch {
      setResult({ status: 'searcherror' });
    }
  }

  async function choose(match) {
    setQuery(match.label);
    setMatches([]);
    await plotRef.current?.(match.lat, match.lng, match.label);
  }

  return (
    <div className="calculator-block">
      <form className="address-form" onSubmit={onSubmit}>
        <label htmlFor="drive-address">Address</label>
        <input
          id="drive-address"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Street and city"
          autoComplete="street-address"
          enterKeyHint="search"
        />
        <button className="btn btn-primary" type="submit">
          Find
        </button>
      </form>
      {matches.length > 0 && (
        <div className="address-matches">
          {matches.map((match) => (
            <button key={`${match.lat},${match.lng}`} type="button" onClick={() => choose(match)}>
              {match.label}
            </button>
          ))}
        </div>
      )}
      <div className="calculator">
        <div
          ref={mapEl}
          className="drive-map"
          role="application"
          aria-label="Map of Los Angeles County and Orange County. Click to plot a point, or enter an address above."
        />
        <div className="drive-result" aria-live="polite">
          {result.status === 'idle' && (
            <>
              <p className="eyebrow">Drive fee</p>
              <p>Enter an address, or click a spot in Los Angeles County or Orange County.</p>
            </>
          )}
          {result.status === 'searching' && (
            <>
              <p className="eyebrow">Drive fee</p>
              <p>Looking up that address.</p>
            </>
          )}
          {result.status === 'choose' && (
            <>
              <p className="eyebrow">Drive fee</p>
              <p>A few places match. Pick the right one.</p>
            </>
          )}
          {result.status === 'nomatch' && (
            <>
              <p className="eyebrow">Drive fee</p>
              <p>No address came back for that. Try the street and city, or click the map.</p>
            </>
          )}
          {result.status === 'searcherror' && (
            <>
              <p className="eyebrow">Drive fee</p>
              <p>The address search did not come back. Try again, or click the map.</p>
            </>
          )}
          {result.status === 'loading' && (
            <>
              <p className="eyebrow">Drive fee</p>
              {result.place && <p className="drive-place">{result.place}</p>}
              <p>Finding the driving route.</p>
            </>
          )}
          {result.status === 'outside' && (
            <>
              <p className="eyebrow">Outside the area</p>
              {result.place && <p className="drive-place">{result.place}</p>}
              <p>That address is outside Los Angeles County and Orange County.</p>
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
              {result.place && <p className="drive-place">{result.place}</p>}
              <p>The driving route did not come back. Try the address again.</p>
            </>
          )}
          {result.status === 'ok' && (
            <>
              <p className="eyebrow">Drive fee</p>
              {result.place && <p className="drive-place">{result.place}</p>}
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
    </div>
  );
}
