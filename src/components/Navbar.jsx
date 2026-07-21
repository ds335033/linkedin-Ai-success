import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Share2, Zap, Award, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [growthScore, setGrowthScore] = useState(72);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const quizScore = localStorage.getItem('growthScore');
    if (quizScore) setGrowthScore(parseInt(quizScore));

    const completedTasks = JSON.parse(localStorage.getItem('completed30DayTasks') || '[]');
    const newLevel = Math.floor(completedTasks.length / 5) + 1;
    setLevel(newLevel);
  }, []);

  return (
    <nav className="container navbar animate-fade-in">
      <Link to="/" className="logo text-gradient-blue">
        <div style={{ background: '#0a66c2', padding: '0.4rem 0.6rem', borderRadius: '10px', display: 'flex', alignItems: 'center', boxShadow: '0 0 15px rgba(10,102,194,0.5)' }}>
          <Share2 size={22} color="white" />
        </div>
        <div>
          <span style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '0.5px' }}>LINKEDIN + AI</span>
          <span style={{ fontSize: '0.75rem', display: 'block', color: 'var(--accent-cyan)', letterSpacing: '2px', fontWeight: 'bold' }}>= GROWTH PLATFORM</span>
        </div>
      </Link>

      <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
        <div style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Zap size={15} /> SCORE: {growthScore}/100
        </div>

        <div style={{ background: 'rgba(129, 140, 248, 0.15)', border: '1px solid var(--accent-purple)', color: 'var(--accent-purple)', padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Award size={15} /> LVL {level} OPERATOR
        </div>

        <Link to="/platform" className="btn-secondary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.9rem' }}>
          Growth Hub
        </Link>
        <Link to="/checkout" className="btn-primary" style={{ padding: '0.5rem 1.1rem', fontSize: '0.88rem' }}>
          3-Day Free Trial ($19.99 AUD/mo)
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
