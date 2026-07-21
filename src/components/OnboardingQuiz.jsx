import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Trophy, X } from 'lucide-react';
import confetti from 'canvas-confetti';

const roles = [
  'The Beginner — Just joined LinkedIn',
  'The Creator — Want to build an audience',
  'The Freelancer — Want to find clients',
  'The Entrepreneur — Want to generate leads',
  'The Job Seeker — Want better career offers',
  'The Consultant — Turn expertise into revenue',
  'The Agency — Scale prospecting & content'
];

const OnboardingQuiz = ({ onClose, onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState(null);
  const [goal, setGoal] = useState(null);
  const [frequency, setFrequency] = useState(null);
  const [aiLevel, setAiLevel] = useState(null);
  const [scoreResult, setScoreResult] = useState(null);

  const calculateScore = () => {
    let base = 50;
    if (frequency === 'Daily') base += 25;
    else if (frequency === '3x/week') base += 15;

    if (aiLevel === 'AI Operator') base += 20;
    else if (aiLevel === 'Prompting basics') base += 10;

    setScoreResult(base);
    localStorage.setItem('growthScore', base.toString());
    localStorage.setItem('userRole', selectedRole || 'Creator');
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    if (onComplete) onComplete(base);
  };

  return (
    <div className="quiz-overlay">
      <div className="quiz-modal animate-fade-in">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
            STEP {step} OF 4 — FREE GROWTH ASSESSMENT
          </span>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {step === 1 && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.5rem' }}>Select Your Growth Profile</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>Which category best describes your current journey?</p>
            {roles.map((r, idx) => (
              <button 
                key={idx} 
                className={`quiz-option-btn ${selectedRole === r ? 'selected' : ''}`}
                onClick={() => setSelectedRole(r)}
              >
                {r}
              </button>
            ))}
            <button 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '1rem' }} 
              disabled={!selectedRole}
              onClick={() => setStep(2)}
            >
              Next Step <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.5rem' }}>Primary Business Objective</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>What is your #1 focus for the next 90 days?</p>
            {['Generate high-ticket inbound leads', 'Build personal brand authority', 'Land high-paying client contracts', 'Get recruited for senior executive roles', 'Launch digital products & courses'].map((g, idx) => (
              <button 
                key={idx} 
                className={`quiz-option-btn ${goal === g ? 'selected' : ''}`}
                onClick={() => setGoal(g)}
              >
                {g}
              </button>
            ))}
            <button 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '1rem' }} 
              disabled={!goal}
              onClick={() => setStep(3)}
            >
              Next Step <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.5rem' }}>Current Post Frequency</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>How often do you publish content on LinkedIn?</p>
            {['Rarely / Never', '1-2 times per week', '3-4 times per week', 'Daily consistent creator'].map((f, idx) => (
              <button 
                key={idx} 
                className={`quiz-option-btn ${frequency === f ? 'selected' : ''}`}
                onClick={() => setFrequency(f)}
              >
                {f}
              </button>
            ))}
            <button 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '1rem' }} 
              disabled={!frequency}
              onClick={() => setStep(4)}
            >
              Next Step <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>
        )}

        {step === 4 && !scoreResult && (
          <div>
            <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.5rem' }}>AI Proficiency Level</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>How experienced are you with ChatGPT & AI tools?</p>
            {['Novice — Just starting out', 'Prompting basics — Casual user', 'AI Operator — Experienced builder'].map((l, idx) => (
              <button 
                key={idx} 
                className={`quiz-option-btn ${aiLevel === l ? 'selected' : ''}`}
                onClick={() => setAiLevel(l)}
              >
                {l}
              </button>
            ))}
            <button 
              className="btn-primary" 
              style={{ width: '100%', marginTop: '1rem' }} 
              disabled={!aiLevel}
              onClick={calculateScore}
            >
              Calculate Growth Score <Sparkles size={18} style={{ marginLeft: '0.5rem' }} />
            </button>
          </div>
        )}

        {scoreResult && (
          <div style={{ textAlign: 'center' }}>
            <Trophy size={50} color="var(--accent-gold)" style={{ marginBottom: '1rem' }} />
            <h2 className="text-gradient-gold" style={{ fontSize: '2.5rem' }}>YOUR GROWTH SCORE: {scoreResult}/100</h2>
            <p style={{ color: 'var(--accent-cyan)', fontWeight: 'bold', margin: '0.5rem 0 1.5rem 0' }}>
              Personalized Learning Path Activated for: {selectedRole}
            </p>
            <div style={{ background: 'rgba(255,255,255,0.04)', padding: '1rem', borderRadius: '12px', textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ color: 'white', fontWeight: 'bold', marginBottom: '0.3rem' }}>🚀 Recommended Strategy:</div>
              Start with Module 02 (AI Niche Discovery Tool) and complete the 30-Day Growth Challenge to boost your score to 95+.
            </div>
            <button onClick={onClose} className="btn-primary" style={{ width: '100%' }}>
              EXPLORE PLATFORM DASHBOARD
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingQuiz;
