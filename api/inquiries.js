import supabase from './db-client.js';
import { dispatchAutoResponses } from './_notifications.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    if (req.method === 'POST') {
      const { full_name, email, phone, company_name, service_of_interest, message } = req.body || {};

      if (!full_name?.trim() || !email?.trim() || !service_of_interest?.trim() || !message?.trim()) {
        return res.status(400).json({
          error: 'Full name, email address, service of interest, and message are required.',
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }

      const { data, error } = await supabase
        .from('inquiries')
        .insert({
          full_name: full_name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone?.trim() || '',
          company_name: company_name?.trim() || '',
          service_of_interest: service_of_interest.trim(),
          message: message.trim(),
          status: 'received',
        })
        .select()
        .single();

      if (error) throw error;

      const autoResponse = await dispatchAutoResponses({
        sourceType: 'inquiry',
        sourceId: data.id,
        fullName: data.full_name,
        email: data.email,
        phone: data.phone,
        companyName: data.company_name,
        service: data.service_of_interest,
        summaryText: data.message,
      });

      if (autoResponse.email_status === 'sent' || autoResponse.whatsapp_status === 'sent') {
        await supabase
          .from('inquiries')
          .update({ status: 'auto_replied' })
          .eq('id', data.id);
      }

      return res.status(201).json({
        message: 'Your inquiry has been received and our automated confirmation has been triggered. An ORBIVEX advisor will follow up within one business day.',
        inquiry: data,
        auto_response: autoResponse,
      });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Inquiries API error:', err);
    res.status(500).json({ error: err.message || 'Failed to submit inquiry' });
  }
}
