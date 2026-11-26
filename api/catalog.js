import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const { type = 'all' } = req.query;
    const validTables = {
      services: 'services',
      solutions: 'solutions',
      industries: 'industries',
      technologies: 'technologies',
    };

    if (type !== 'all' && validTables[type]) {
      const { data, error } = await supabase
        .from(validTables[type])
        .select('*')
        .order('display_order', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    const [servicesRes, solutionsRes, industriesRes, technologiesRes] = await Promise.all([
      supabase.from('services').select('*').order('display_order', { ascending: true }),
      supabase.from('solutions').select('*').order('display_order', { ascending: true }),
      supabase.from('industries').select('*').order('display_order', { ascending: true }),
      supabase.from('technologies').select('*').order('display_order', { ascending: true }),
    ]);

    if (servicesRes.error) throw servicesRes.error;
    if (solutionsRes.error) throw solutionsRes.error;
    if (industriesRes.error) throw industriesRes.error;
    if (technologiesRes.error) throw technologiesRes.error;

    return res.status(200).json({
      services: servicesRes.data || [],
      solutions: solutionsRes.data || [],
      industries: industriesRes.data || [],
      technologies: technologiesRes.data || [],
    });
  } catch (err) {
    console.error('Catalog API error:', err);
    res.status(500).json({ error: err.message || 'Failed to load catalog data' });
  }
}
