import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { slug, category, q, featured } = req.query;

      if (slug) {
        const { data, error } = await supabase
          .from('articles')
          .select('*')
          .eq('slug', slug)
          .single();
        if (error) {
          if (error.code === 'PGRST116') {
            return res.status(404).json({ error: 'Article not found' });
          }
          throw error;
        }
        return res.status(200).json(data);
      }

      let query = supabase
        .from('articles')
        .select('*')
        .order('id', { ascending: true });

      if (category && category !== 'All') {
        query = query.eq('category', category);
      }
      if (featured === 'true') {
        query = query.eq('is_featured', true);
      }

      const { data, error } = await query;
      if (error) throw error;

      let results = data || [];
      if (q && typeof q === 'string' && q.trim()) {
        const needle = q.trim().toLowerCase();
        results = results.filter(
          (item) =>
            item.title.toLowerCase().includes(needle) ||
            item.excerpt.toLowerCase().includes(needle) ||
            item.category.toLowerCase().includes(needle) ||
            (Array.isArray(item.tags) &&
              item.tags.some((t) => String(t).toLowerCase().includes(needle)))
        );
      }

      return res.status(200).json(results);
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Articles API error:', err);
    res.status(500).json({ error: err.message || 'Failed to load articles' });
  }
}
