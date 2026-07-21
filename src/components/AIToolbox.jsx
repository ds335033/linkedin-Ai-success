import React, { useState } from 'react';
import { Search, Copy, Check, Sparkles, Wrench, Send, BookOpen, Layers } from 'lucide-react';

const promptLibrary = [
  { category: 'Content', title: 'The Contrarian Story Hook', prompt: 'Act as an expert LinkedIn copywriter. Write a 2-line contrarian hook about [Topic] that challenges common industry belief without being aggressive.' },
  { category: 'Lead Gen', title: 'Value-First Connection Message', prompt: 'Draft a non-salesy LinkedIn DM to a [Target Title] complimenting their recent post on [Topic] and asking an open question about [Industry Challenge].' },
  { category: 'Branding', title: 'The Golden Headline Formula Generator', prompt: 'Create 5 LinkedIn headlines using the formula: I help [Target Audience] achieve [Result] through [Unique Skill]. My skills are [Skill 1], [Skill 2].' },
  { category: 'Research', title: 'Target Audience Pain Point Extractor', prompt: 'Identify the top 5 urgent business problems faced by [Target Audience] in the [Industry] sector right now.' },
  { category: 'Content', title: 'Carousel Slides Outline Generator', prompt: 'Create an 8-slide carousel outline for LinkedIn teaching a step-by-step guide on [Topic]. Include slide titles and 2 bullet points per slide.' }
];

const AIToolbox = () => {
  const [activeTool, setActiveTool] = useState('niche');
  const [copiedIdx, setCopiedIdx] = useState(null);

  // Niche Finder State
  const [skills, setSkills] = useState('');
  const [industry, setIndustry] = useState('');
  const [nicheResult, setNicheResult] = useState(null);

  // Post Generator State
  const [postTopic, setPostTopic] = useState('');
  const [postResult, setPostResult] = useState(null);

  // Prompt Vault Search
  const [search, setSearch] = useState('');

  const handleNicheFind = (e) => {
    e.preventDefault();
    if (!skills) return;
    setNicheResult([
      { title: `AI-Powered Operations for ${industry || 'Tech'}`, audience: 'Founders & Operations Directors', pain: 'Manual repetitive workflows', product: 'Workflow Automation Audit' },
      { title: `High-Ticket Content Strategy`, audience: 'B2B Consultants & Agency Owners', pain: 'Low post engagement and zero inbound DMs', product: '1-on-1 LinkedIn Sprint' },
      { title: `Executive AI Coaching`, audience: 'Senior VP & C-Suite Executives', pain: 'Fear of falling behind AI adoption', product: 'Executive AI Masterclass' }
    ]);
  };

  const handlePostGen = (e) => {
    e.preventDefault();
    if (!postTopic) return;
    setPostResult({
      hook: `Most people think ${postTopic} takes months.\nHere is how I did it in 7 days using AI:`,
      body: `1. Define your core objective.\n2. Leverage specialized AI prompts for research.\n3. Execute with daily consistency.\n\nThe result? 5,000+ views and 12 inbound leads.`,
      cta: `What is your #1 challenge with ${postTopic}? Let me know in the comments below! 👇`
    });
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        <button className={`btn-secondary ${activeTool === 'niche' ? 'btn-primary' : ''}`} onClick={() => setActiveTool('niche')}>
          <Wrench size={16} /> AI Niche Finder
        </button>
        <button className={`btn-secondary ${activeTool === 'post' ? 'btn-primary' : ''}`} onClick={() => setActiveTool('post')}>
          <Sparkles size={16} /> AI Post Generator
        </button>
        <button className={`btn-secondary ${activeTool === 'vault' ? 'btn-primary' : ''}`} onClick={() => setActiveTool('vault')}>
          <BookOpen size={16} /> Prompt Vault
        </button>
      </div>

      {activeTool === 'niche' && (
        <div className="glass-panel">
          <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>AI Niche Discovery Engine</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Discover profitable LinkedIn niches based on your unique skill set and industry.</p>

          <form onSubmit={handleNicheFind}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>Your Skills (e.g. Sales, Python, Copywriting):</label>
                <input 
                  type="text" 
                  value={skills} 
                  onChange={(e) => setSkills(e.target.value)} 
                  placeholder="e.g. Copywriting, Marketing"
                  style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', padding: '0.8rem', borderRadius: '10px', color: 'white', outline: 'none' }} 
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>Target Industry (e.g. SaaS, Finance, E-commerce):</label>
                <input 
                  type="text" 
                  value={industry} 
                  onChange={(e) => setIndustry(e.target.value)} 
                  placeholder="e.g. B2B SaaS"
                  style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', padding: '0.8rem', borderRadius: '10px', color: 'white', outline: 'none' }} 
                />
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Generate Profitable Niches</button>
          </form>

          {nicheResult && (
            <div style={{ marginTop: '2rem' }}>
              <h4 style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }}>Top 3 AI Recommended Niches:</h4>
              {nicheResult.map((n, idx) => (
                <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', marginBottom: '1rem', border: '1px solid var(--glass-border)' }}>
                  <h4 style={{ color: 'white' }}>{n.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>Target Audience: {n.audience}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Core Pain Point: {n.pain}</p>
                  <span style={{ display: 'inline-block', marginTop: '0.5rem', background: 'rgba(56,189,248,0.15)', color: 'var(--accent-cyan)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>Digital Offer Idea: {n.product}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTool === 'post' && (
        <div className="glass-panel">
          <h3 style={{ color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>AI LinkedIn Post Generator</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>Generate high-retention hooks, structured post bodies, and call-to-actions.</p>

          <form onSubmit={handlePostGen}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>Post Topic or Case Study Idea:</label>
              <input 
                type="text" 
                value={postTopic} 
                onChange={(e) => setPostTopic(e.target.value)} 
                placeholder="e.g. How I gained 2,100 profile views in 24 hours"
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', padding: '0.8rem', borderRadius: '10px', color: 'white', outline: 'none' }} 
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Generate Viral Post Draft</button>
          </form>

          {postResult && (
            <div style={{ marginTop: '2rem', background: 'rgba(4,13,26,0.9)', padding: '1.5rem', borderRadius: '14px', border: '1px solid var(--accent-cyan)' }}>
              <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>HOOK (Lines 1-2):</h4>
              <p style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '8px', marginBottom: '1rem', whiteSpace: 'pre-line' }}>{postResult.hook}</p>

              <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>BODY CONTENT:</h4>
              <p style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '8px', marginBottom: '1rem', whiteSpace: 'pre-line' }}>{postResult.body}</p>

              <h4 style={{ color: '#00ff88', marginBottom: '0.5rem' }}>CALL TO ACTION:</h4>
              <p style={{ background: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '8px' }}>{postResult.cta}</p>
            </div>
          )}
        </div>
      )}

      {activeTool === 'vault' && (
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ color: 'var(--accent-cyan)' }}>Searchable AI Prompt Vault</h3>
            <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '0.4rem 0.8rem' }}>
              <Search size={16} color="var(--text-secondary)" />
              <input 
                type="text" 
                placeholder="Search prompts..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'white', paddingLeft: '0.5rem', outline: 'none', fontSize: '0.85rem' }} 
              />
            </div>
          </div>

          {promptLibrary.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())).map((item, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', padding: '1.2rem', borderRadius: '12px', marginBottom: '1rem', border: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ background: 'rgba(10,102,194,0.3)', color: 'var(--accent-cyan)', padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold' }}>{item.category}</span>
                <button 
                  onClick={() => copyToClipboard(item.prompt, idx)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--accent-gold)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem' }}
                >
                  {copiedIdx === idx ? <Check size={16} color="#00ff88" /> : <Copy size={16} />}
                  {copiedIdx === idx ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>
              <h4 style={{ color: 'white', marginBottom: '0.4rem' }}>{item.title}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontStyle: 'italic', background: 'rgba(0,0,0,0.3)', padding: '0.8rem', borderRadius: '8px' }}>{item.prompt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AIToolbox;
