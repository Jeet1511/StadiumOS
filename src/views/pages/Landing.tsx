import { useState } from 'react';
import { ArrowUpRight, Radio, Orbit } from 'lucide-react';
import { ROLES } from '../../models/constants';
import type { Role } from '../../models/types';
import './landing.css';

const views = {
  fan: [
    'Spectator',
    'East stand',
    'Find your seat, nearby food and the quickest route through the stands.',
  ],
  security: [
    'Security',
    'South gate',
    'Watch crowd density and locate incidents around the gates.',
  ],
  organizer: [
    'Operations',
    'Pitch side',
    'Check venue activity and coordinate the teams on duty.',
  ],
  volunteer: [
    'Volunteer',
    'Help desk',
    'Review assignments and help visitors find their way.',
  ],
} as const;

export default function Landing({
  onSelect,
}: {
  readonly onSelect: (role: Role) => void;
}) {
  const [active, setActive] = useState<Role>('fan');
  const [label, location, summary] = views[active];
  return (
    <main className="arrival" data-view={active}>
      <img
        className="ground"
        src="/matchday.webp"
        alt=""
        fetchPriority="high"
      />
      <header>
        <strong>
          <Orbit aria-hidden size={32} /> StadiumOS
        </strong>
        <span>
          <Radio size={17} /> Simulation
        </span>
        <a href="https://github.com/Jeet1511/StadiumOS">
          GitHub <ArrowUpRight size={17} />
        </a>
      </header>
      <div className="match-copy">
        <h1>
          Matchday
          <br />
          <em>Control</em>
        </h1>
        <span className="stand" aria-hidden="true">
          <b />
          {location}
        </span>
      </div>
      <section aria-label="Role selection">
        <h2>Choose your role</h2>
        <div className="positions" role="group" aria-label="Roles">
          {ROLES.map(({ icon: Icon, id }) => (
            <button
              type="button"
              key={id}
              aria-pressed={active === id}
              onClick={() => setActive(id)}
            >
              <Icon aria-hidden size={24} />
              {views[id][0]}
            </button>
          ))}
        </div>
        <div className="match-action">
          <p key={active} aria-live="polite">
            {summary}
          </p>
          <button type="button" onClick={() => onSelect(active)}>
            Enter as {label}
            <ArrowUpRight aria-hidden />
          </button>
        </div>
      </section>
    </main>
  );
}
