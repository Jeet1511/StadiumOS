import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ROLES } from '../../models/constants';
import type { Role } from '../../models/types';
import './landing.css';

const roleCopy: Record<Role, { title: string; text: string }> = {
  fan: { title: 'Spectator', text: 'Find your gate, check a sample ticket, and explore step-free routes.' },
  security: { title: 'Security', text: 'Read simulated crowd density and review the venue’s evacuation view.' },
  organizer: { title: 'Operations', text: 'Switch between transport, crowd flow, and sustainability.' },
  volunteer: { title: 'Volunteer', text: 'Review shift tasks and find services around the venue.' },
};

export default function Landing({ onSelect }: { readonly onSelect: (role: Role) => void }) {
  return (
    <div className="arrival">
      <a className="arrival-skip" href="#arrival-main">Skip to content</a>
      <header className="arrival-nav arrival-wrap">
        <span className="arrival-wordmark"><span aria-hidden="true" /> StadiumOS</span>
        <a href="https://github.com/Jeet1511/StadiumOS">Source <ArrowUpRight size={15} aria-hidden="true" /></a>
      </header>
      <main id="arrival-main" className="arrival-wrap">
        <section className="arrival-hero" aria-labelledby="arrival-title">
          <div>
            <p className="arrival-eyebrow">Matchday simulation · Four roles</p>
            <h1 id="arrival-title">From gate<br />to game.</h1>
            <p className="arrival-lead">Explore how fans and venue teams navigate the same matchday with different information at hand.</p>
            <a className="arrival-action" href="#roles">Choose a role <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
          <figure className="arrival-map" aria-labelledby="arrival-map-caption">
            <div className="arrival-bowl" aria-hidden="true">
              <div className="arrival-pitch"><div className="arrival-center" /><div className="arrival-box left" /><div className="arrival-box right" /></div>
              <span className="arrival-gate gate-n">N</span><span className="arrival-gate gate-s">S</span>
              <span className="arrival-gate gate-w">W</span><span className="arrival-gate gate-e">E</span>
            </div>
            <figcaption id="arrival-map-caption"><span>Venue schematic</span><span>Simulated data</span></figcaption>
          </figure>
        </section>
        <section id="roles" className="arrival-role-section" aria-labelledby="role-heading">
          <h2 id="role-heading">Enter as a…</h2>
          <div className="arrival-roles">
            {ROLES.map(({ id, icon: Icon }) => (
              <button className="arrival-role" key={id} type="button" onClick={() => onSelect(id)}>
                <Icon size={21} aria-hidden="true" /><ArrowUpRight className="arrival-arrow" size={18} aria-hidden="true" />
                <strong>{roleCopy[id].title}</strong>
                <span>{roleCopy[id].text}</span>
              </button>
            ))}
          </div>
        </section>
        <footer className="arrival-footer">Independent venue-operations prototype. All venue activity is simulated.</footer>
      </main>
    </div>
  );
}
