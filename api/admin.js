import supabase from './db-client.js';
import { sendAdminReply } from './_notifications.js';

const ALLOWED_TABLES = new Set([
  'inquiries',
  'quote_requests',
  'job_applications',
  'notification_logs',
  'projects',
  'articles',
  'jobs',
  'newsletter_subscribers',
]);

async function verifyAdmin(req) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '').trim();
  if (!token) return null;
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return null;
  return data.user;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    const user = await verifyAdmin(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized. Please sign in to the Admin Portal.' });
    }

    // GET: Fetch full synchronized dashboard snapshot from Supabase
    if (req.method === 'GET') {
      const [
        inquiriesRes,
        quotesRes,
        applicationsRes,
        logsRes,
        projectsRes,
        articlesRes,
        jobsRes,
        subscribersRes,
      ] = await Promise.all([
        supabase.from('inquiries').select('*').order('id', { ascending: false }).limit(100),
        supabase.from('quote_requests').select('*').order('id', { ascending: false }).limit(100),
        supabase.from('job_applications').select('*').order('id', { ascending: false }).limit(100),
        supabase.from('notification_logs').select('*').order('id', { ascending: false }).limit(100),
        supabase.from('projects').select('*').order('id', { ascending: false }),
        supabase.from('articles').select('*').order('id', { ascending: false }),
        supabase.from('jobs').select('*').order('id', { ascending: false }),
        supabase.from('newsletter_subscribers').select('*').order('id', { ascending: false }).limit(200),
      ]);

      return res.status(200).json({
        adminEmail: user.email,
        inquiries: inquiriesRes.data || [],
        quotes: quotesRes.data || [],
        applications: applicationsRes.data || [],
        notificationLogs: logsRes.data || [],
        projects: projectsRes.data || [],
        articles: articlesRes.data || [],
        jobs: jobsRes.data || [],
        subscribers: subscribersRes.data || [],
      });
    }

    // POST: Create CMS content (project, article, job) OR send direct SMTP/WhatsApp reply
    if (req.method === 'POST') {
      const { action, payload } = req.body || {};

      if (action === 'reply') {
        const {
          source_type,
          source_id,
          recipient_email,
          recipient_phone,
          subject,
          message,
          send_email,
          send_whatsapp,
        } = payload || {};

        if (!subject?.trim() || !message?.trim()) {
          return res.status(400).json({ error: 'Reply subject and message body are required.' });
        }

        const result = await sendAdminReply({
          sourceType: source_type,
          sourceId: source_id,
          recipientEmail: recipient_email,
          recipientPhone: recipient_phone,
          subject: subject.trim(),
          messageBody: message.trim(),
          sendEmail: Boolean(send_email),
          sendWhatsApp: Boolean(send_whatsapp),
        });

        const table = source_type === 'quote' ? 'quote_requests' : 'inquiries';
        if (source_id) {
          await supabase.from(table).update({ status: 'replied' }).eq('id', Number(source_id));
        }

        return res.status(200).json({ ok: true, result });
      }

      if (action === 'create_project') {
        const {
          title,
          category,
          industry,
          client_name,
          summary,
          challenge,
          solution,
          duration,
          technologies,
          outcomes,
          image_url,
          is_featured,
          is_sample,
        } = payload || {};

        if (!title?.trim() || !summary?.trim() || !category?.trim() || !industry?.trim()) {
          return res.status(400).json({ error: 'Title, category, industry, and summary are required.' });
        }

        const slug = `${title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

        const { data, error } = await supabase
          .from('projects')
          .insert({
            slug,
            title: title.trim(),
            category: category.trim(),
            industry: industry.trim(),
            client_name: client_name?.trim() || 'Enterprise Client',
            summary: summary.trim(),
            challenge: challenge?.trim() || summary.trim(),
            solution: solution?.trim() || summary.trim(),
            outcomes: Array.isArray(outcomes) && outcomes.length ? outcomes : ['Delivered on schedule with enterprise reliability.'],
            metrics: [{ label: 'Delivery Status', value: 'Production' }],
            technologies: Array.isArray(technologies) && technologies.length ? technologies : ['React', 'Node.js', 'PostgreSQL'],
            image_url: image_url?.trim() || '/images/service-software.jpg',
            duration: duration?.trim() || '12 Weeks',
            is_featured: Boolean(is_featured),
            is_sample: Boolean(is_sample),
          })
          .select()
          .single();

        if (error) throw error;
        return res.status(201).json({ ok: true, data });
      }

      if (action === 'create_article') {
        const { title, category, excerpt, content, author_name, author_role, read_time, image_url, tags, is_featured } =
          payload || {};

        if (!title?.trim() || !category?.trim() || !excerpt?.trim() || !content?.trim()) {
          return res.status(400).json({ error: 'Title, category, excerpt, and article body are required.' });
        }

        const slug = `${title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

        const publishedAt = new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        });

        const { data, error } = await supabase
          .from('articles')
          .insert({
            slug,
            title: title.trim(),
            category: category.trim(),
            excerpt: excerpt.trim(),
            content: content.trim(),
            author_name: author_name?.trim() || 'ORBIVEX Engineering Desk',
            author_role: author_role?.trim() || 'Technology Advisory',
            read_time: read_time?.trim() || '5 min read',
            published_at: publishedAt,
            image_url: image_url?.trim() || '/images/service-cloud.jpg',
            tags: Array.isArray(tags) && tags.length ? tags : [category.trim()],
            is_featured: Boolean(is_featured),
          })
          .select()
          .single();

        if (error) throw error;
        return res.status(201).json({ ok: true, data });
      }

      if (action === 'create_job') {
        const {
          title,
          department,
          location,
          employment_type,
          experience_level,
          summary,
          responsibilities,
          requirements,
        } = payload || {};

        if (!title?.trim() || !department?.trim() || !summary?.trim()) {
          return res.status(400).json({ error: 'Job title, department, and summary are required.' });
        }

        const slug = `${title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

        const { data, error } = await supabase
          .from('jobs')
          .insert({
            slug,
            title: title.trim(),
            department: department.trim(),
            location: location?.trim() || 'Nairobi, Kenya (Hybrid)',
            employment_type: employment_type?.trim() || 'Full-Time',
            experience_level: experience_level?.trim() || '2–5 Years Experience',
            summary: summary.trim(),
            responsibilities:
              Array.isArray(responsibilities) && responsibilities.length
                ? responsibilities
                : ['Collaborate with ORBIVEX engineering leads to deliver reliable client solutions.'],
            requirements:
              Array.isArray(requirements) && requirements.length
                ? requirements
                : ['Proven technical background and strong problem-solving skills.'],
            is_active: true,
          })
          .select()
          .single();

        if (error) throw error;
        return res.status(201).json({ ok: true, data });
      }

      return res.status(400).json({ error: 'Unsupported admin action.' });
    }

    // PUT: Update status / flags on existing records
    if (req.method === 'PUT') {
      const { table, id, updates } = req.body || {};
      if (!ALLOWED_TABLES.has(table) || !id || !updates || typeof updates !== 'object') {
        return res.status(400).json({ error: 'Invalid table, id, or updates payload.' });
      }

      const { data, error } = await supabase
        .from(table)
        .update(updates)
        .eq('id', Number(id))
        .select()
        .single();

      if (error) throw error;
      return res.status(200).json({ ok: true, data });
    }

    // DELETE: Remove a record from an allowed table
    if (req.method === 'DELETE') {
      const { table, id } = req.body || {};
      if (!ALLOWED_TABLES.has(table) || !id) {
        return res.status(400).json({ error: 'Invalid table or id.' });
      }

      const { error } = await supabase.from(table).delete().eq('id', Number(id));
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('Admin API error:', err);
    res.status(500).json({ error: err.message || 'Admin operation failed' });
  }
}
