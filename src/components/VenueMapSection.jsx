import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { Reveal } from './Shared';
import { Letters } from './Motion';
import { WEDDING_DATA } from '../data/weddingData';

function createCustomPinIcon() {
  return L.divIcon({
    className: 'custom-wedding-pin',
    html: `<div style="position:relative;width:32px;height:40px;display:flex;align-items:flex-start;justify-content:center;">
      <svg viewBox="0 0 36 46" width="32" height="40" fill="none" style="filter:drop-shadow(0 4px 8px rgba(41,65,156,0.45));">
        <path d="M18 2C9.16 2 2 9.16 2 18c0 11.4 16 26 16 26s16-14.6 16-26C34 9.16 26.84 2 18 2z" fill="#e53935" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="18" cy="18" r="6.2" fill="#ffffff" stroke="#ffffff" stroke-width="1.4"/>
      </svg>
    </div>`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -36],
  });
}

export default function VenueMapSection({ activeVenueId, onSelectVenue }) {
  const { venues, venuesHeading } = WEDDING_DATA;
  const activeVenue = venues.find((v) => v.id === activeVenueId) || venues[0];

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: activeVenue.coords,
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, TomTom, Garmin, OSM',
        maxZoom: 19,
      }
    ).addTo(map);

    const marker = L.marker(activeVenue.coords, {
      icon: createCustomPinIcon(),
    })
      .addTo(map)
      .bindPopup(
        `<div style="font-family:'EB Garamond',serif;text-align:center;min-width:10rem;">
          <strong style="color:#293a8a;font-size:1rem;">${activeVenue.name}</strong>
        </div>`
      )
      .openPopup();

    mapInstanceRef.current = map;
    markerRef.current = marker;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;

    map.flyTo(activeVenue.coords, 14.5, { duration: 1.0 });
    marker.setLatLng(activeVenue.coords);
    marker
      .setPopupContent(
        `<div style="font-family:'EB Garamond',serif;text-align:center;min-width:10rem;">
          <strong style="color:#293a8a;font-size:1rem;">${activeVenue.name}</strong>
        </div>`
      )
      .openPopup();
  }, [activeVenue]);

  const [copied, setCopied] = React.useState(false);
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${activeVenue.name}, ${activeVenue.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="venue-map" className="relative -mt-px w-full bg-gradient-to-b from-[#e6dcf2] to-[#dccff0] px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-[68.75rem]">
        <h2 className="font-gilda text-center text-[clamp(2.2rem,4.4vw,3.6rem)] leading-tight  text-balance text-[#2b3a9c]">
          <Letters text={venuesHeading} stagger={0.025} />
        </h2>

        <div className="mx-auto mt-8 grid max-w-[47.5rem] grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3">
          {venues.map((venue) => {
            const isActive = venue.id === activeVenue.id;
            return (
              <button
                key={venue.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectVenue(venue.id)}
                className={`font-garamond min-h-11 cursor-pointer rounded-full border px-2 py-2 text-[clamp(0.85rem,3.9vw,1.1rem)] leading-none font-semibold whitespace-nowrap transition-colors duration-300 ${
                  isActive ? 'border-[#d9ab52] bg-[#2b3a9c] text-white' : 'border-[#d9c79c] bg-[#fdf9f0] text-[#3b3d6d] hover:border-[#c9933a] hover:bg-white'
                }`}
              >
                {venue.label}
              </button>
            );
          })}
        </div>

        <Reveal y={90} className="mt-7 grid overflow-hidden rounded-2xl border-2 border-[#d9ab52] bg-[#fdf9f0] shadow-[0_20px_44px_rgba(62,50,112,0.2)] md:grid-cols-[1.45fr_1fr]">
          <div className="relative z-0 h-[min(20rem,80svh)] md:h-full md:min-h-[min(27.5rem,80svh)]">
            <div ref={mapContainerRef} className="h-full w-full" />
          </div>
          <div className="flex flex-col justify-center p-7 text-center sm:p-10 md:text-left" aria-live="polite">
            <p className="font-garamond text-lg font-medium text-[#a3302b]">{activeVenue.label}</p>
            <h3 className="font-garamond mt-1 text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.12] font-semibold text-balance text-[#27307f]">{activeVenue.name}</h3>
            <p className="font-garamond mt-4 text-[1.2rem] leading-relaxed text-[#4a4360]">{activeVenue.address}</p>
            <div className="font-ui mt-7 flex flex-wrap justify-center gap-3 text-sm font-semibold md:justify-start">
              <a
                href={activeVenue.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a3302b] px-5 text-white transition-colors hover:bg-[#862420]"
              >
                Get directions
                <ExternalLink className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={copyAddress}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[#c9933a] px-5 text-[#5b4a3a] transition-colors hover:bg-[#f7eedb]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
