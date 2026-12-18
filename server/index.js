import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;
const DATA_DIR = path.join(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const CLIENT_DIST = path.resolve(__dirname, '../client/dist');

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'devarshi-portfolio-api' });
});

app.post('/api/enquire', async (req, res) => {
  const { name, email, projectType, timeline, message } = req.body ?? {};

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide your name, email, and a brief project note.'
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.trim())) {
    return res.status(400).json({
      ok: false,
      error: 'Please enter a valid email address.'
    });
  }

  const entry = {
    id: `enq_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    projectType: (projectType || 'iOS / Mobile App').trim(),
    timeline: (timeline || 'Flexible').trim(),
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing = [];
    try {
      const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }
    existing.push(entry);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');

    return res.status(201).json({
      ok: true,
      id: entry.id,
      message: 'Thanks! Your project brief is saved. Devarshi will respond within 24 hours.'
    });
  } catch (err) {
    console.error('Failed to persist enquiry:', err);
    return res.status(500).json({
      ok: false,
      error: 'Could not save enquiry right now. Please reach out via LinkedIn.'
    });
  }
});

// Serve built React app in production
try {
  await fs.access(CLIENT_DIST);
  app.use(express.static(CLIENT_DIST));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(CLIENT_DIST, 'index.html'));
  });
} catch {
  // Dev mode: Vite handles frontend on port 5173
}

app.listen(PORT, () => {
  console.log(`Portfolio API running on http://localhost:${PORT}`);
});
