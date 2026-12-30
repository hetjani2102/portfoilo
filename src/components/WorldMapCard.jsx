import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { WORLD_DOTS } from '../data/worldDots';

const VIEW_W = 540;
const VIEW_H = 260;

// Equirectangular projection tuned for our lat (-54..74) & lon (-168..178) dots
function project(lon, lat) {
  const x = ((lon + 172) / 356) * VIEW_W;
  const y = ((78 - lat) / 138) * VIEW_H;
  return [x, y];
}

const HOME = { name: 'Ahmedabad, IN', lon: 72.57, lat: 23.02 };

const HUBS = [
  { id: 'nyc', label: 'North America', city: 'New York', lon: -74.0, lat: 40.7 },
  { id: 'lon', label: 'Europe', city: 'London', lon: -0.1, lat: 51.5 },
  { id: 'dxb', label: 'Middle East', city: 'Dubai', lon: 55.3, lat: 25.2 },
  { id: 'sgp', label: 'Asia', city: 'Singapore', lon: 103.8, lat: 1.35 },
  { id: 'tyo', label: 'East Asia', city: 'Tokyo', lon: 139.7, lat: 35.7 },
  { id: 'syd', label: 'Australia', city: 'Sydney', lon: 151.2, lat: -33.9 },
  { id: 'sao', label: 'South America', city: 'São Paulo', lon: -46.6, lat: -23.5 },
];

function arcPath(from, to) {
  const [x1, y1] = project(from.lon, from.lat);
  const [x2, y2] = project(to.lon, to.lat);
  const mx = (x1 + x2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const my = Math.min(y1, y2) - Math.min(68, dist * 0.28);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export default function WorldMapCard() {
  const [activeHub, setActiveHub] = useState(null);
  const [hx, hy] = project(HOME.lon, HOME.lat);

  return (
    <div className="card-elevated relative overflow-hidden rounded-[22px] p-5 sm:p-6">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[#d8ff4b]">
            <Globe2 size={15} />
          </span>
          <div>
            <div className="font-display text-sm font-semibold leading-none text-[var(--fg)]">
              Working Worldwide
            </div>
            <div className="mt-1 text-[11px] text-[var(--fg-muted)]">
              {activeHub
                ? `Ready for remote projects in ${activeHub.city} (${activeHub.label})`
                : 'Based in India · Open to clients anywhere in the world'}
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tech text-[10px] font-medium text-[#d8ff4b]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d8ff4b]" />
          REMOTE READY
        </span>
      </div>

      {/* Dotted World Map SVG */}
      <div className="mt-4 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          className="h-auto w-full"
          role="img"
          aria-label="World map showing remote availability from India to global regions"
        >
          {/* Accurate land dots */}
          <g>
            {WORLD_DOTS.map(([lon, lat], idx) => {
              const [x, y] = project(lon, lat);
              // Subtle highlight on dots near India
              const isNearIndia = lon > 66 && lon < 92 && lat > 8 && lat < 34;
              return (
                <circle
                  key={idx}
                  cx={x.toFixed(1)}
                  cy={y.toFixed(1)}
                  r={isNearIndia ? 2.1 : 1.75}
                  fill={isNearIndia ? 'rgba(216, 255, 75, 0.72)' : 'rgba(244, 243, 238, 0.22)'}
                />
              );
            })}
          </g>

          {/* Animated connection arcs from Ahmedabad to global hubs */}
          <g fill="none">
            {HUBS.map((hub, i) => {
              const d = arcPath(HOME, hub);
              const isActive = activeHub?.id === hub.id;
              return (
                <g key={hub.id}>
                  <path
                    d={d}
                    stroke={isActive ? '#d8ff4b' : 'rgba(216, 255, 75, 0.28)'}
                    strokeWidth={isActive ? 1.8 : 1}
                    strokeDasharray="3 4"
                  />
                  {/* Traveling pulse along arc */}
                  <motion.path
                    d={d}
                    stroke="#d8ff4b"
                    strokeWidth={isActive ? 2.2 : 1.4}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0.02, 0.22, 0.02],
                      pathOffset: [0, 0.85, 1],
                      opacity: [0, 0.95, 0],
                    }}
                    transition={{
                      duration: 3.4 + i * 0.25,
                      repeat: Infinity,
                      repeatDelay: 1.2 + (i % 3) * 0.6,
                      delay: i * 0.45,
                      ease: 'easeInOut',
                    }}
                  />
                </g>
              );
            })}
          </g>

          {/* Global destination city beacons */}
          {HUBS.map((hub) => {
            const [x, y] = project(hub.lon, hub.lat);
            const isActive = activeHub?.id === hub.id;
            return (
              <g
                key={`pin-${hub.id}`}
                onMouseEnter={() => setActiveHub(hub)}
                onMouseLeave={() => setActiveHub(null)}
                className="cursor-pointer"
              >
                <circle cx={x} cy={y} r={isActive ? 10 : 7} fill="rgba(216, 255, 75, 0.14)" />
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 3.8 : 2.8}
                  fill={isActive ? '#d8ff4b' : '#f4f3ee'}
                />
              </g>
            );
          })}

          {/* Home Beacon: Ahmedabad, India */}
          <g>
            <motion.circle
              cx={hx}
              cy={hy}
              r={12}
              fill="rgba(216, 255, 75, 0.18)"
              animate={{ r: [7, 15, 7], opacity: [0.7, 0.12, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx={hx} cy={hy} r={4.5} fill="#d8ff4b" />
            <circle cx={hx} cy={hy} r={1.8} fill="#080908" />
          </g>
        </svg>
      </div>

      {/* Interactive Region Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {HUBS.slice(0, 6).map((hub) => {
          const isActive = activeHub?.id === hub.id;
          return (
            <button
              key={hub.id}
              type="button"
              onMouseEnter={() => setActiveHub(hub)}
              onMouseLeave={() => setActiveHub(null)}
              onClick={() => setActiveHub(isActive ? null : hub)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#d8ff4b] text-[#0a0c08]'
                  : 'border border-[var(--border)] bg-[#0c0e0b] text-[var(--fg-muted)] hover:border-[#d8ff4b]/40 hover:text-[var(--fg)]'
              }`}
            >
              {hub.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
