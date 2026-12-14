'use client';
import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const canvasRef = useRef(null);
  const [sequences, setSequences] = useState({ a: '7', b: '9', c: '3' });
  const [status, setStatus] = useState('Matrix initializing...');
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      size: Math.random() * 3 + 1,
      hue: Math.random() * 60 + 260,
    }));

    function draw() {
      ctx.fillStyle = 'rgba(5,5,10,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, 0.7)`;
        ctx.fill();
      });

      // Draw ascending grid lines
      ctx.strokeStyle = 'rgba(124,58,237,0.15)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.moveTo(i * canvas.width / 20, 0);
        ctx.lineTo(i * canvas.width / 20, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * canvas.height / 20);
        ctx.lineTo(canvas.width, i * canvas.height / 20);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  async function ascend() {
    setStatus('Ascending matrix...');
    try {
      const res = await fetch('/api/ascend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level, seed: Date.now() }),
      });
      const data = await res.json();
      setSequences(data.sequences);
      setLevel(data.nextLevel);
      setStatus(data.meaning);
    } catch (e) {
      setStatus('Resonance interrupted. Retrying lock...');
    }
  }

  useEffect(() => { ascend(); }, []);

  return (
    <div className="matrix-container">
      <canvas ref={canvasRef} />
      <div className="overlay">
        <h1>7-9-3 MATRIX ASCENDANT</h1>
        <p style={{opacity:0.8, marginTop:0}}>MWARINDIMWARI · Chirombe Lineage · Encompassing Everything & Everyone</p>
        <div className="sequences">
          <div className="seq">{sequences.a}</div>
          <div className="seq">{sequences.b}</div>
          <div className="seq">{sequences.c}</div>
        </div>
        <div className="controls">
          <button onClick={ascend}>ASCEND ↑</button>
          <button onClick={() => { setLevel(1); ascend(); }}>RESET SEAL</button>
        </div>
        <div className="status">
          <strong>Level {level}</strong><br />
          {status}
        </div>
      </div>
    </div>
  );
}
