import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { HUB_NAMES, type RouteItem } from '@/data/routes';
import { useApp } from '@/context/AppContext';

const mainIcon = L.divIcon({
  className: '',
  html: `<div style="width:22px;height:22px;border-radius:9999px;background:#C8102E;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const hubIcon = L.divIcon({
  className: '',
  html: `<div style="width:16px;height:16px;border-radius:4px;background:#1B2A41;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const stopIcon = L.divIcon({
  className: '',
  html: `<div style="width:14px;height:14px;border-radius:9999px;background:#F9C80E;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export default function RouteMap({ route }: { route: RouteItem }) {
  const { lang } = useApp();
  const hub = { lat: route.hub === 'bishkek' ? 42.8746 : route.hub === 'osh' ? 40.5283 : 42.4907, lng: route.hub === 'bishkek' ? 74.5698 : route.hub === 'osh' ? 72.7985 : 78.3936 };
  const center = useMemo(
    () => ({
      lat: (hub.lat + route.coords.lat) / 2,
      lng: (hub.lng + route.coords.lng) / 2,
    }),
    [hub.lat, hub.lng, route.coords.lat, route.coords.lng]
  );
  const span = Math.max(Math.abs(hub.lat - route.coords.lat), Math.abs(hub.lng - route.coords.lng));
  const zoom = span > 3 ? 7 : span > 1.5 ? 8 : span > 0.5 ? 9 : 10;

  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-brand-navy/10" style={{ height: 280 }}>
      <MapContainer center={[center.lat, center.lng]} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline
          positions={[
            [hub.lat, hub.lng],
            [route.coords.lat, route.coords.lng],
          ]}
          pathOptions={{ color: '#1B2A41', weight: 3, dashArray: '8 8', opacity: 0.7 }}
        />
        <Marker position={[hub.lat, hub.lng]} icon={hubIcon}>
          <Popup>{HUB_NAMES[route.hub][lang]}</Popup>
        </Marker>
        <Marker position={[route.coords.lat, route.coords.lng]} icon={mainIcon}>
          <Popup>{route.name[lang]}</Popup>
        </Marker>
        {route.stops.map((s) => (
          <CircleMarker
            key={`${s.lat}-${s.lng}`}
            center={[s.lat, s.lng]}
            radius={0}
            pathOptions={{ opacity: 0 }}
          >
            <Popup>{s.name[lang]}</Popup>
          </CircleMarker>
        ))}
        {route.stops
          .filter((s) => !(s.lat === route.coords.lat && s.lng === route.coords.lng))
          .map((s) => (
            <Marker key={`stop-${s.lat}-${s.lng}`} position={[s.lat, s.lng]} icon={stopIcon}>
              <Popup>{s.name[lang]}</Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
}
