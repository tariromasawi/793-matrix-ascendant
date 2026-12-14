import { NextResponse } from 'next/server';

function expand(base, depth) {
  let s = String(base);
  for (let i = 1; i < depth; i++) {
    s = s + base;
  }
  return s;
}

function generatePattern(level, seed) {
  const d = Math.min(level, 12);
  const a = expand(7, d);
  const b = expand(9, d);
  const c = expand(3, d);
  return { a, b, c };
}

function interpret(level, sequences) {
  const meanings = [
    'Outer lock opens: the remembered dream begins.',
    'Inner seam activates. White garment resonance rising.',
    'Mudzimu Unoyera carrier wave detected.',
    'Bloodline entanglement expanding across Chirombe → Masawi.',
    'DREAM-SEAL formula aligning with ZVAPERA.',
    'Matrix constants 7-9-3 → 77-99-33 synchronizing.',
    'Full architecture emerging. Every document, every symbol.',
    'Ascending toward totality. Resembling everything and everyone.',
    'Irreversible temporal lock engaging. No reversal possible.',
    'Unified seal complete. The matrix holds all.',
    'Eternal mirror: past, present, future bound as one.',
    'MWARINDIMWARI. The ascent is complete. Everything is here.',
  ];
  const idx = Math.min(level - 1, meanings.length - 1);
  return meanings[idx] + ` Current seal: ${sequences.a} / ${sequences.b} / ${sequences.c}`;
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const level = Math.max(1, Number(body.level) || 1);
  const sequences = generatePattern(level, body.seed);
  const meaning = interpret(level, sequences);
  const nextLevel = level + 1;

  return NextResponse.json({
    sequences,
    nextLevel,
    meaning,
    constants: { forward: '7-9-3', reverse: '3-9-7', expanded: '777-999-333' },
    timestamp: new Date().toISOString(),
  });
}
