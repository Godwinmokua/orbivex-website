import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const { fileName, fileBase64, contentType } = req.body || {};
    if (!fileName || !fileBase64) {
      return res.status(400).json({ error: 'File name and file data are required.' });
    }

    const safeName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const buffer = Buffer.from(fileBase64, 'base64');

    if (buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ error: 'CV file must be 5MB or smaller.' });
    }

    const { error } = await supabase.storage
      .from('resumes')
      .upload(safeName, buffer, {
        contentType: contentType || 'application/pdf',
        upsert: true,
      });

    if (error) throw error;

    const { data: urlData } = supabase.storage
      .from('resumes')
      .getPublicUrl(safeName);

    return res.status(200).json({
      url: urlData.publicUrl,
      fileName: fileName,
    });
  } catch (err) {
    console.error('Upload CV API error:', err);
    res.status(500).json({ error: err.message || 'Failed to upload CV file' });
  }
}
