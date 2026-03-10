// Vercel Serverless Function - Lee y escribe el JSON en JSONBin.io
// Variables de entorno necesarias en Vercel:
//   JSONBIN_API_KEY  → tu X-Master-Key de jsonbin.io
//   JSONBIN_BIN_ID   → el ID del bin que creaste

const JSONBIN_BASE = 'https://api.jsonbin.io/v3/b';

const defaultData = {
  notes: [],
  moments: [],
  reminders: [],
  dreams: [],
  settings: {
    relationshipStartDate: '2024-03-09',
    partnerName: 'Dai',
    theme: 'romantic',
    visitCount: 0
  }
};

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const apiKey = process.env.JSONBIN_API_KEY;
  const binId = process.env.JSONBIN_BIN_ID;

  if (!apiKey || !binId) {
    return res.status(500).json({
      error: 'Faltan variables de entorno JSONBIN_API_KEY o JSONBIN_BIN_ID'
    });
  }

  const binUrl = `${JSONBIN_BASE}/${binId}`;

  try {
    // GET - Leer datos del JSON
    if (req.method === 'GET') {
      const response = await fetch(`${binUrl}/latest`, {
        headers: { 'X-Master-Key': apiKey }
      });

      if (!response.ok) {
        throw new Error(`JSONBin respondió ${response.status}`);
      }

      const result = await response.json();
      const data = result.record || defaultData;

      // Incrementar visitas
      data.settings = data.settings || defaultData.settings;
      data.settings.visitCount = (data.settings.visitCount || 0) + 1;

      // Guardar visita actualizada (fire and forget)
      fetch(binUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': apiKey
        },
        body: JSON.stringify(data)
      }).catch(() => {});

      return res.status(200).json(data);
    }

    // POST - Guardar datos en el JSON
    if (req.method === 'POST') {
      const newData = req.body;

      if (!newData || (!newData.notes && !newData.moments && !newData.reminders && !newData.dreams)) {
        return res.status(400).json({ error: 'Datos inválidos' });
      }

      // Merge con defaults para garantizar estructura
      const dataToSave = {
        notes: newData.notes || [],
        moments: newData.moments || [],
        reminders: newData.reminders || [],
        dreams: newData.dreams || [],
        settings: { ...defaultData.settings, ...(newData.settings || {}) }
      };

      const response = await fetch(binUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': apiKey
        },
        body: JSON.stringify(dataToSave)
      });

      if (!response.ok) {
        throw new Error(`JSONBin respondió ${response.status}`);
      }

      return res.status(200).json({ success: true, message: 'Datos guardados' });
    }

    return res.status(405).json({ error: 'Método no permitido' });
  } catch (err) {
    console.error('Error en API:', err);
    return res.status(500).json({ error: 'Error del servidor: ' + err.message });
  }
}
