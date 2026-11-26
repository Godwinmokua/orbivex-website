import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { type, department } = req.query;
      let query = supabase
        .from('jobs')
        .select('*')
        .eq('is_active', true)
        .order('id', { ascending: true });

      if (type && type !== 'All') {
        query = query.eq('employment_type', type);
      }
      if (department && department !== 'All') {
        query = query.eq('department', department);
      }

      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Jobs API error:', err);
    res.status(500).json({ error: err.message || 'Failed to load vacancies' });
  }
}
