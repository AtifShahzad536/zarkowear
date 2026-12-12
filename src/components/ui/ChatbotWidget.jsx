import React, { useRef, useState } from 'react';
import { FaComments, FaPaperPlane, FaTimes } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { askAI } from '../../services/aiClient';

const cannedFaq = [
  { q: 'home', a: <>Go to the <Link to="/" className="underline font-semibold">Home</Link> page.</> },
  { q: 'contact', a: <>Reach us on the <Link to="/contact" className="underline font-semibold">Contact</Link> page or WhatsApp +92 303 9200750.</> },
  { q: 'custom', a: <>Start a custom order at <Link to="/custom" className="underline font-semibold">Custom Orders</Link>.</> },
  { q: 'football', a: <>Browse kits at <Link to="/custom-football-uniforms" className="underline font-semibold">Football</Link>.</> },
  { q: 'soccer', a: <>Browse kits at <Link to="/custom-soccer-uniforms" className="underline font-semibold">Soccer</Link>.</> },
  { q: 'cricket', a: <>Browse kits at <Link to="/custom-cricket-uniforms" className="underline font-semibold">Cricket</Link>.</> },
  { q: 'wrestling', a: <>Browse kits at <Link to="/custom-wrestling-singlets" className="underline font-semibold">Wrestling</Link>.</> },
  { q: 'basketball', a: <>Browse kits at <Link to="/custom-basketball-uniforms" className="underline font-semibold">Basketball</Link>.</> },
  { q: 'hockey', a: <>Browse kits at <Link to="/custom-ice-hockey-uniforms" className="underline font-semibold">Ice Hockey</Link>.</> },
  { q: 'rugby', a: <>Browse kits at <Link to="/custom-rugby-uniforms" className="underline font-semibold">Rugby</Link>.</> },
  { q: 'shipping', a: <>Free express shipping in 4–7 days via DHL, FedEx or UPS across 50+ countries (duty paid). See <Link to="/shipping" className="underline font-semibold">Shipping</Link>.</> },
  { q: 'size', a: <>Sizes Youth YXS-YXL and Adult XS-5XL. Custom sizing available via <Link to="/custom" className="underline font-semibold">Custom</Link>.</> },
];

function answerFor(text) {
  const t = text.toLowerCase();
  const hit = cannedFaq.find((x) => t.includes(x.q));
  if (hit) return { content: hit.a };

  const routes = [
    { k: ['home', 'main'], to: '/' },
    { k: ['contact'], to: '/contact' },
    { k: ['custom'], to: '/custom' },
    { k: ['football'], to: '/custom-football-uniforms' },
    { k: ['soccer'], to: '/custom-soccer-uniforms' },
    { k: ['cricket'], to: '/custom-cricket-uniforms' },
    { k: ['wrestling'], to: '/custom-wrestling-singlets' },
    { k: ['basketball'], to: '/custom-basketball-uniforms' },
    { k: ['baseball'], to: '/custom-baseball-uniforms' },
    { k: ['rugby'], to: '/custom-rugby-uniforms' },
  ];

  for (const r of routes) {
    if (r.k.some((k) => t.includes(k))) {
      return {
        content: <>Navigating to <span className="font-sans font-semibold">{r.to}</span>…</>,
        route: r.to,
      };
    }
  }

  return {
    content: (
      <>
        Factory Desk Assistant. Ask about:
        <ul className="list-disc ml-4 mt-2 text-xs space-y-1">
          <li>Football / Soccer / Rugby</li>
          <li>Shipping (Free Express)</li>
          <li>No minimum order (1+ pc)</li>
        </ul>
      </>
    ),
  };
}

export default function ChatbotWidget() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      body: (
        <>
          <span className="font-semibold">Zarko Factory Desk.</span> Ask about sports, fabrics, DDP USA delivery, or type{' '}
          <span className="font-sans">custom</span>.
        </>
      ),
    },
  ]);
  const [input, setInput] = useState('');
  const listRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { from: 'user', body: text }]);
    setInput('');

    let reply = answerFor(text);
    const hasKey = !!import.meta.env.VITE_HF_API_KEY;
    if (hasKey) {
      try {
        setLoading(true);
        const aiText = await askAI([...messages, { from: 'user', body: text }]);
        const navMatch = aiText.match(/NAV:\s*(\/[a-zA-Z0-9/-]*)/);
        if (navMatch?.[1]) {
          reply = { content: aiText.replace(/NAV:\s*\/[\w/-]*/i, '').trim() || reply.content, route: navMatch[1] };
        } else {
          reply = { content: aiText || reply.content };
        }
      } catch {
        // fallback silently
      } finally {
        setLoading(false);
      }
    }

    setMessages((prev) => [...prev, { from: 'bot', body: reply.content ?? reply }]);
    setTimeout(() => listRef.current?.scrollTo({ top: 99999, behavior: 'smooth' }), 50);
    if (reply && reply.route) {
      setTimeout(() => navigate(reply.route), 300);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-11 h-11 rounded-[6px] bg-black text-white border border-black hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
        aria-label={open ? 'Close factory desk chat' : 'Open factory desk chat'}
      >
        {open ? <FaTimes size={14} /> : <FaComments size={14} />}
      </button>

      {open && (
        <div className="mt-2 w-80 max-w-[90vw] bg-white rounded-[6px] border border-black overflow-hidden">
          <div className="bg-black text-white px-4 py-3 font-sans text-xs uppercase tracking-widest font-semibold flex items-center justify-between">
            <span>Zarko Factory Desk</span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="cursor-pointer">
              <FaTimes size={12} />
            </button>
          </div>
          <div ref={listRef} className="max-h-72 overflow-auto px-3 py-3 space-y-3 bg-white">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`${
                    m.from === 'user'
                      ? 'bg-black text-white'
                      : 'bg-[#F5F5F5] text-black border border-[#E5E5E5]'
                  } px-3 py-2 max-w-[85%] text-xs rounded-[6px]`}
                >
                  {m.body}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex items-center gap-0 border-t border-black">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about MOQ, fabrics, sport..."
              aria-label="Ask factory desk"
              className="flex-1 bg-white px-3 py-2.5 text-xs text-black placeholder-[#525252] focus:outline-none rounded-[6px]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="px-4 py-2.5 bg-black text-white hover:bg-[#525252] transition-colors rounded-[6px] cursor-pointer"
            >
              <FaPaperPlane size={12} />
            </button>
          </form>
          {loading && <div className="px-4 py-2 text-[11px] font-sans text-[#525252] border-t border-[#E5E5E5]">Processing…</div>}
        </div>
      )}
    </div>
  );
}
