import fetch from 'node-fetch';

export default async function handler(req, res) {
  // Разрешаем запросы с любого источника (можно заменить на твой домен)
  res.setHeader('Access-Control-Allow-Origin', '*');

  const { path } = req.query;
  if (!path) {
    return res.status(400).json({ error: 'Missing path parameter' });
  }

  const API_KEY = process.env.FACEIT_API_KEY; // ключ хранится в Vercel
  const url = `https://open.faceit.com/data/v4${path}`;

  try {
    const response = await fetch(url, {
      headers: { 'Authorization': `Bearer ${API_KEY}` }
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}