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

    const { email } = req.body || {};
    if (!email?.trim()) {
      return res.status(400).json({ error: 'Email address is required.' });
    }

    const normalized = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalized)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const { data: existing } = await supabase
      .from('newsletter_subscribers')
      .select('id')
      .eq('email', normalized)
      .limit(1);

    if (existing && existing.length > 0) {
      return res.status(200).json({
        alreadySubscribed: true,
        message: 'You are already subscribed to ORBIVEX Technology Briefings.',
      });
    }

    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: normalized })
      .select()
      .single();

    if (error) throw error;
    return res.status(201).json({
      alreadySubscribed: false,
      message: 'Subscribed! You will receive our monthly technology & architecture briefings.',
      subscriber: data,
    });
  } catch (err) {
    console.error('Newsletter API error:', err);
    res.status(500).json({ error: err.message || 'Failed to subscribe' });
  }
}
