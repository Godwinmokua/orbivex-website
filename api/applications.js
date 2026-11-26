import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('job_applications')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    if (req.method === 'POST') {
      const {
        job_id,
        job_title,
        full_name,
        email,
        phone,
        portfolio_url,
        cover_note,
        cv_url,
        cv_filename,
      } = req.body || {};

      if (!job_title?.trim() || !full_name?.trim() || !email?.trim() || !phone?.trim() || !cover_note?.trim()) {
        return res.status(400).json({
          error: 'Role, full name, email, phone number, and cover note are required.',
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }

      const { data, error } = await supabase
        .from('job_applications')
        .insert({
          job_id: job_id ? Number(job_id) : null,
          job_title: job_title.trim(),
          full_name: full_name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          portfolio_url: portfolio_url?.trim() || '',
          cover_note: cover_note.trim(),
          cv_url: cv_url || '',
          cv_filename: cv_filename || '',
          status: 'submitted',
        })
        .select()
        .single();

      if (error) throw error;
      return res.status(201).json({
        message: 'Application submitted successfully. Our talent team will review your profile and reach out.',
        application: data,
      });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Applications API error:', err);
    res.status(500).json({ error: err.message || 'Failed to submit application' });
  }
}
