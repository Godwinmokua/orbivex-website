import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { slug, category, industry, featured } = req.query;

      if (slug) {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('slug', slug)
          .single();
        if (error) {
          if (error.code === 'PGRST116') {
            return res.status(404).json({ error: 'Project not found' });
          }
          throw error;
        }
        return res.status(200).json(data);
      }

      let query = supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: true });

      if (category && category !== 'All') {
        query = query.eq('category', category);
      }
      if (industry && industry !== 'All') {
        query = query.eq('industry', industry);
      }
      if (featured === 'true') {
        query = query.eq('is_featured', true);
      }

      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data || []);
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Projects API error:', err);
    res.status(500).json({ error: err.message || 'Failed to load projects' });
  }
}
