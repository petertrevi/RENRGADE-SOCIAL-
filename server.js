const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const dataFile = path.join(__dirname, 'data.json');

const starterData = {
  posts: [
    { id: 1, user: 'MAYA TORRES', handle: '@mayat', text: 'No rules, just good energy. Who is outside tonight?', label: 'NIGHT MODE', type: 'FLASH POST', likes: 284, replies: 36, color: 'purple' },
    { id: 2, user: 'KAI MORGAN', handle: '@kaim', text: 'Dropped a new Rage. Turn the sound all the way up.', label: 'RAGE / 0:18', type: '▶ WATCH SHORT VIDEO', likes: 941, replies: 102, color: 'green' }
  ],
  chats: [
    { id: 1, name: 'THE OUTSIDERS', online: '8 online', preview: 'Maya: Who is outside tonight?', messages: [] },
    { id: 2, name: 'MAYA TORRES', online: '', preview: 'Sent you a Flash', messages: [] },
    { id: 3, name: 'KAI MORGAN', online: '', preview: 'You coming?', messages: [] }
  ]
};

function readData() {
  if (!fs.existsSync(dataFile)) fs.writeFileSync(dataFile, JSON.stringify(starterData, null, 2));
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}
function saveData(data) { fs.writeFileSync(dataFile, JSON.stringify(data, null, 2)); }

app.use(express.json());
app.use(express.static(__dirname));

app.get('/api/status', (_req, res) => res.json({ name: 'Renegade', online: true }));
app.get('/api/posts', (_req, res) => res.json(readData().posts));
app.post('/api/posts', (req, res) => {
  const text = String(req.body.text || '').trim();
  if (!text) return res.status(400).json({ error: 'A post needs text.' });
  const data = readData();
  const post = { id: Date.now(), user: 'REN REBEL', handle: '@renegade', text, label: 'NEW WIRE', type: 'JUST NOW', likes: 0, replies: 0, color: 'purple' };
  data.posts.unshift(post); saveData(data); res.status(201).json(post);
});
app.post('/api/posts/:id/like', (req, res) => {
  const data = readData();
  const post = data.posts.find(item => item.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'Post not found.' });
  post.likes += 1; saveData(data); res.json(post);
});
app.get('/api/chats', (_req, res) => res.json(readData().chats));
app.post('/api/chats/:id/messages', (req, res) => {
  const text = String(req.body.text || '').trim();
  const data = readData();
  const chat = data.chats.find(item => item.id === Number(req.params.id));
  if (!chat) return res.status(404).json({ error: 'Chat not found.' });
  if (!text) return res.status(400).json({ error: 'A message needs text.' });
  const message = { id: Date.now(), author: 'You', text, sentAt: new Date().toISOString() };
  chat.messages.push(message); chat.preview = `You: ${text}`; saveData(data); res.status(201).json(message);
});

app.listen(PORT, () => console.log(`Renegade is running at http://localhost:${PORT}`));
