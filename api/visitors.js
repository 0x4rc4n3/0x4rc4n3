export default async function handler(req, res) {
  try {
    const r = await fetch('https://hitscounter.dev/api/hit?output=json&url=' + encodeURIComponent('https://0x4rc4n3.vercel.app'));
    if (!r.ok) throw new Error('counter unavailable');
    const d = await r.json();
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ total_hits: d.total_hits });
  } catch (e) {
    return res.status(502).json({ error: 'counter unavailable' });
  }
}
