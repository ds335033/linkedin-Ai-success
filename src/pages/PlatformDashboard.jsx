import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import GrowthCopilot from '../components/GrowthCopilot';
import AIToolbox from '../components/AIToolbox';
import { 
  BookOpen, Wrench, Calendar, ShoppingBag, Trophy, CheckCircle2, Circle, 
  Sparkles, Award, Zap, ShieldCheck
} from 'lucide-react';

const challengeTasks = [
  { day: 1, title: 'Optimise Profile Headline & Banner', task: 'Apply the Golden Headline formula and upload clean branded banner.' },
  { day: 2, title: 'Define Your Hyper-Specific Niche', task: 'Run the AI Niche Finder tool to establish your target audience.' },
  { day: 3, title: 'Craft Core Content Pillars', task: 'Establish 3 core content topics (e.g. AI tools, Case studies, Lessons).' },
  { day: 4, title: 'Write First AI-Assisted Post', task: 'Use AI Post Generator to craft a high-retention 2-line hook post.' },
  { day: 5, title: 'Execute Pre-Posting Engagement', task: 'Comment on 10 targeted posts in your industry 30 mins before posting.' },
  { day: 6, title: 'Analyze Dwell Time & Post Reach', task: 'Check impressions, see-more click rates, and comment quality.' },
  { day: 7, title: 'Review Growth Score & Level Up', task: 'Check your updated score in the dashboard to unlock Level 2!' }
];

const AcademyTab = () => (
  <div className="animate-fade-in prose">
    <h2 className="text-gradient-blue" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
      AI GROWTH ACADEMY — 15 CORE MODULES
    </h2>

    <h3>MODULE 01 — LINKEDIN FOUNDATIONS & PROFILE OPTIMIZATION</h3>
    <p>Your profile is your landing page. Optimize your headline, About section, featured media, and creator mode settings.</p>

    <h3>MODULE 02 — FIND YOUR NICHE WITH AI</h3>
    <p>Identify commercial opportunities where your unique skills intersect with market demand using our AI Niche Finder tool.</p>

    <h3>MODULE 03 — PERSONAL BRAND BUILDER</h3>
    <p>Establish your value proposition, tone of voice guidelines, and authority positioning statement.</p>

    <h3>MODULE 04 — LINKEDIN CONTENT FACTORY</h3>
    <p>Master text posts, carousels, documents, images, video, articles, and newsletters.</p>

    <h3>MODULE 05 — VIRAL CONTENT WITHOUT THE HYPE</h3>
    <p>Write high-curiosity hooks, open loops, and contrarian perspectives without clickbait.</p>

    <h3>MODULE 06 — AI PROMPT ENGINEERING FOR CREATORS</h3>
    <p>Learn context, role, constraints, formatting, and hallucination fact-checking.</p>
  </div>
);

const ChallengeTab = () => {
  const [completed, setCompleted] = useState(() => {
    return JSON.parse(localStorage.getItem('completed30DayTasks') || '[]');
  });

  const toggleTask = (day) => {
    let updated;
    if (completed.includes(day)) {
      updated = completed.filter(d => d !== day);
    } else {
      updated = [...completed, day];
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    }
    setCompleted(updated);
    localStorage.setItem('completed30DayTasks', JSON.stringify(updated));
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-gradient-gold" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
        30-DAY LINKEDIN GROWTH CHALLENGE
      </h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Complete daily action steps to build authority, generate leads, and level up your growth score!
      </p>

      {challengeTasks.map((t) => {
        const isDone = completed.includes(t.day);
        return (
          <div key={t.day} className="glass-panel" style={{ padding: '1.2rem', marginBottom: '1rem', border: isDone ? '1px solid var(--accent-gold)' : '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ background: isDone ? 'rgba(251,191,36,0.2)' : 'rgba(10,102,194,0.2)', color: isDone ? 'var(--accent-gold)' : 'var(--accent-cyan)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                  DAY {t.day}
                </span>
                <h4 style={{ color: 'white', marginTop: '0.4rem' }}>{t.title}</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{t.task}</p>
              </div>
              <button 
                onClick={() => toggleTask(t.day)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
              >
                {isDone ? <CheckCircle2 size={26} color="var(--accent-gold)" /> : <Circle size={26} color="var(--text-secondary)" />}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const MarketplaceTab = () => (
  <div className="animate-fade-in">
    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }} className="text-gradient-gold">
      DIGITAL PRODUCT MARKETPLACE
    </h2>
    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
      Unlock specialized prompt packs, lead playbooks, and business builder kits.
    </p>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ color: 'white' }}>LinkedIn + AI Starter Kit</h3>
        <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent-gold)', margin: '0.5rem 0' }}>$9.99 AUD</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Headline templates, profile checklist, and 10 viral hooks.</p>
        <button className="btn-primary" style={{ width: '100%', padding: '0.6rem' }}>Buy Kit</button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ color: 'white' }}>AI Lead Generation Playbook</h3>
        <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'var(--accent-gold)', margin: '0.5rem 0' }}>$29.99 AUD</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>ICP builder, CRM setup, and non-salesy DM outreach scripts.</p>
        <button className="btn-primary" style={{ width: '100%', padding: '0.6rem' }}>Buy Playbook</button>
      </div>
    </div>
  </div>
);

const PlatformDashboard = () => {
  return (
    <div className="container platform-layout">
      <aside className="sidebar glass-panel" style={{ padding: '1.5rem' }}>
        <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>GROWTH HUB</h3>
        <nav>
          <NavLink to="academy" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <BookOpen size={18} /> AI Growth Academy
          </NavLink>
          <NavLink to="toolbox" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Wrench size={18} /> AI Interactive Toolbox
          </NavLink>
          <NavLink to="challenge" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <Calendar size={18} /> 30-Day Challenge
          </NavLink>
          <NavLink to="marketplace" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
            <ShoppingBag size={18} /> Marketplace
          </NavLink>
        </nav>
      </aside>

      <div className="content-section glass-panel">
        <Routes>
          <Route path="/" element={<Navigate to="academy" replace />} />
          <Route path="academy" element={<AcademyTab />} />
          <Route path="toolbox" element={<AIToolbox />} />
          <Route path="challenge" element={<ChallengeTab />} />
          <Route path="marketplace" element={<MarketplaceTab />} />
        </Routes>
      </div>

      <GrowthCopilot />
    </div>
  );
};

export default PlatformDashboard;
