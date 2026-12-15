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
        .from('quote_requests')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    if (req.method === 'POST') {
      const {
        full_name,
        email,
        phone,
        company_name,
        service_category,
        budget_range,
        timeline,
        project_details,
      } = req.body || {};

      if (!full_name?.trim() || !email?.trim() || !service_category?.trim() || !project_details?.trim()) {
        return res.status(400).json({
          error: 'Full name, email, service category, and project overview are required.',
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ error: 'Please provide a valid work email address.' });
      }

      const { data, error } = await supabase
        .from('quote_requests')
        .insert({
          full_name: full_name.trim(),
          email: email.trim().toLowerCase(),
          phone: phone?.trim() || '',
          company_name: company_name?.trim() || '',
          service_category: service_category.trim(),
          budget_range: budget_range?.trim() || 'To be discussed',
          timeline: timeline?.trim() || 'Flexible',
          project_details: project_details.trim(),
          status: 'pending_review',
        })
        .select()
        .single();

      if (error) throw error;

      const autoResponse = await dispatchAutoResponses({
        sourceType: 'quote',
        sourceId: data.id,
        fullName: data.full_name,
        email: data.email,
        phone: data.phone,
        companyName: data.company_name,
        service: data.service_category,
        summaryText: `${data.project_details} (Budget: ${data.budget_range}, Timeline: ${data.timeline})`,
      });

      if (autoResponse.email_status === 'sent' || autoResponse.whatsapp_status === 'sent') {
        await supabase
          .from('quote_requests')
          .update({ status: 'auto_replied' })
          .eq('id', data.id);
      }

      return res.status(201).json({
        message: 'Quote request submitted successfully. An automated confirmation has been generated and our solutions architecture team will prepare an initial assessment.',
        quote: data,
        auto_response: autoResponse,
      });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Quotes API error:', err);
    res.status(500).json({ error: err.message || 'Failed to submit quote request' });
  }
}
