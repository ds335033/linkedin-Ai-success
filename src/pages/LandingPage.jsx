import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Zap, Target, Users, BookOpen, ShoppingBag, ShieldAlert } from 'lucide-react';
import OnboardingQuiz from '../components/OnboardingQuiz';

const LandingPage = () => {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <div className="container">
      {/* Onboarding Quiz Modal */}
      {showQuiz && <OnboardingQuiz onClose={() => setShowQuiz(false)} />}

      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: '4.5rem 0 2.5rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ background: 'rgba(56,189,248,0.1)', border: '1px solid var(--accent-cyan)', padding: '0.4rem 1.2rem', borderRadius: '30px', color: 'var(--accent-cyan)', fontWeight: 'bold', fontSize: '0.85rem', marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={16} /> THE ULTIMATE LINKEDIN + AI PLATFORM
        </div>

        <h1 className="text-gradient-blue" style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: '1.05', maxWidth: '950px' }}>
          LINKEDIN + AI = GROWTH
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '720px', marginTop: '1.2rem', marginBottom: '2.5rem' }}>
          Master LinkedIn. Harness AI. Build Your Authority. Grow Your Business. Turn your professional presence into a powerful growth engine.
        </p>

        <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => setShowQuiz(true)} className="btn-primary" style={{ display: 'flex', gap: '0.5rem' }}>
            <Sparkles size={18} />
            TAKE FREE AI GROWTH QUIZ
          </button>
          <Link to="/checkout" className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.05rem' }}>
            START 3-DAY FREE TRIAL ($19.99 AUD/mo)
          </Link>
        </div>

        {/* Featured Video Embed */}
        <div style={{ marginTop: '3.5rem', width: '100%', maxWidth: '1000px', aspectRatio: '16/9', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(10,102,194,0.5)', border: '1px solid var(--glass-border)' }}>
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/EnOtPZXUqJI?autoplay=0&rel=0" 
            title="LinkedIn + AI = Growth Masterclass Video" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            style={{ display: 'block' }}
          ></iframe>
        </div>

        {/* Hero Visual Banner 1 */}
        <div style={{ marginTop: '2.5rem', width: '100%', maxWidth: '1000px', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(10,102,194,0.5)', border: '1px solid var(--glass-border)' }}>
          <img src="/linkedin_career_hack.jpg" alt="LinkedIn + AI Success: Ultimate Career Hack" style={{ width: '100%', display: 'block' }} />
        </div>
      </section>

      {/* Featured Masterclass Banner 2 */}
      <section style={{ margin: '4rem 0' }}>
        <div className="glass-panel" style={{ padding: '1rem', overflow: 'hidden', borderRadius: '24px' }}>
          <img src="/linkedin_success_pro.jpg" alt="LinkedIn + AI Success Pro Formula" style={{ width: '100%', borderRadius: '18px', display: 'block' }} />
        </div>
      </section>

      {/* Persona Journey Selector */}
      <section style={{ margin: '5rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 className="text-gradient-blue" style={{ fontSize: '2.8rem' }}>DESIGNED FOR YOUR JOURNEY</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Select your path to unlock customized AI growth frameworks.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div className="glass-panel">
            <h4 style={{ color: 'var(--accent-cyan)' }}>The Beginner</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>"I've just joined LinkedIn and don't know where to start."</p>
          </div>
          <div className="glass-panel">
            <h4 style={{ color: 'var(--accent-purple)' }}>The Creator</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>"I want to build an audience and become known for my niche."</p>
          </div>
          <div className="glass-panel">
            <h4 style={{ color: 'var(--accent-gold)' }}>The Freelancer</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>"I want LinkedIn and AI to generate consistent client leads."</p>
          </div>
          <div className="glass-panel">
            <h4 style={{ color: '#00ff88' }}>The Entrepreneur</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>"I want to scale prospecting, content, and revenue."</p>
          </div>
        </div>
      </section>

      {/* Digital Marketplace Preview */}
      <section style={{ margin: '5rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.8rem' }} className="text-gradient-gold">DIGITAL PRODUCT MARKETPLACE</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '0.5rem' }}>Plug-and-play playbooks, prompt vaults, and growth kits.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <span style={{ background: 'rgba(56,189,248,0.15)', color: 'var(--accent-cyan)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>STARTER KIT</span>
            <h3 style={{ color: 'white', marginTop: '0.5rem' }}>LinkedIn + AI Starter Kit</h3>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--accent-gold)', margin: '0.5rem 0' }}>$9.99 <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AUD</span></div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Profile checklist, golden headline templates, and 10 viral hooks.</p>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <span style={{ background: 'rgba(251,191,36,0.15)', color: 'var(--accent-gold)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>POPULAR</span>
            <h3 style={{ color: 'white', marginTop: '0.5rem' }}>AI Prompt Vault</h3>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--accent-gold)', margin: '0.5rem 0' }}>$19.99 <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AUD</span></div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>50+ copyable prompts for posts, hooks, lead gen, and sales outreach.</p>
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid var(--accent-cyan)' }}>
            <span style={{ background: 'rgba(56,189,248,0.2)', color: 'var(--accent-cyan)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>3-DAY FREE TRIAL</span>
            <h3 style={{ color: 'white', marginTop: '0.5rem' }}>Full AI Growth Platform</h3>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--accent-gold)', margin: '0.5rem 0' }}>$19.99 <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>AUD / month</span></div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>$0 today. 3 days free access to all 15 Modules, Growth Copilot, AI Toolbox & 30-Day Challenge.</p>
          </div>
        </div>
      </section>

      {/* Legal & Trademark Footer Notice */}
      <footer style={{ marginTop: '6rem', padding: '3rem 0', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        <p style={{ marginBottom: '0.5rem' }}>
          <strong>Legal Disclaimer:</strong> LinkedIn is a registered trademark of LinkedIn Corporation. This platform is independent and is not affiliated with, endorsed by, or sponsored by LinkedIn Corporation.
        </p>
        <p>© {new Date().getFullYear()} LINKEDIN + AI = GROWTH Ecosystem. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
