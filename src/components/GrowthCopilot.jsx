import React, { useState } from 'react';
import { Bot, X, Send, ShieldAlert } from 'lucide-react';

const GrowthCopilot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hello! I'm Growth Copilot, your LinkedIn + AI assistant. How can I help you optimize your profile, generate hooks, or build a lead strategy today?" }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', text: input }]);
    const currentInput = input;
    setInput('');

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: `Here is a Growth Copilot insight for "${currentInput}": Combine a high-curiosity 2-line hook with 3 bulleted actionable takeaways. Check out the AI Niche Finder and Post Generator in your Growth Hub!` 
      }]);
    }, 1200);
  };

  return (
    <>
      <div className="copilot-fab" onClick={() => setIsOpen(true)}>
        <Bot color="white" size={30} />
      </div>

      <div className={`copilot-widget ${isOpen ? 'open' : ''}`}>
        <div className="copilot-header" onClick={() => setIsOpen(false)}>
          <span style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bot size={20} />
            <span>Growth Copilot AI</span>
          </span>
          <X size={18} />
        </div>

        <div style={{ height: '340px', padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {messages.map((msg, idx) => (
            <div 
              key={idx} 
              style={{
                padding: '0.8rem 1rem',
                borderRadius: '12px',
                maxWidth: '85%',
                fontSize: '0.88rem',
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                background: msg.role === 'user' ? 'var(--accent-linkedin)' : 'rgba(255,255,255,0.06)',
                border: msg.role === 'user' ? 'none' : '1px solid var(--glass-border)',
                color: 'white'
              }}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div style={{ background: 'rgba(0,0,0,0.4)', padding: '0.4rem 0.8rem', fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', borderTop: '1px solid var(--glass-border)' }}>
          <ShieldAlert size={12} color="var(--accent-cyan)" />
          AI outputs are suggestions. Review before publishing.
        </div>

        <form onSubmit={handleSend} style={{ display: 'flex', padding: '0.75rem', background: '#0a192f' }}>
          <input 
            type="text" 
            placeholder="Ask Growth Copilot..." 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            style={{ flex: 1, background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '0.6rem 0.8rem', color: 'white', outline: 'none' }}
          />
          <button type="submit" style={{ background: 'transparent', border: 'none', color: 'var(--accent-cyan)', marginLeft: '0.5rem', cursor: 'pointer' }}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </>
  );
};

export default GrowthCopilot;
