export interface ServiceItem {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  benefits: string[];
  image_url: string;
  icon_name: string;
  display_order: number;
}

export interface SolutionItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  challenge: string;
  solution_overview: string;
  deliverables: string[];
  impact_metric: string;
  icon_name: string;
  display_order: number;
}

export interface IndustryItem {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  icon_name: string;
  image_url: string;
  display_order: number;
}

export interface TechEntry {
  name: string;
  role: string;
  capability_note: string;
}

export interface TechnologyCategory {
  id: number;
  slug: string;
  category: string;
  description: string;
  items: TechEntry[];
  icon_name: string;
  display_order: number;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  industry: string;
  client_name: string;
  summary: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  metrics: ProjectMetric[];
  technologies: string[];
  image_url: string;
  duration: string;
  is_featured: boolean;
  is_sample: boolean;
  created_at?: string;
}

export interface ArticleItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  author_name: string;
  author_role: string;
  read_time: string;
  published_at: string;
  image_url: string;
  tags: string[];
  is_featured: boolean;
}

export interface JobItem {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  experience_level: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  is_active: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  bio: string;
  expertise: string[];
  avatar_url: string;
  linkedin_url: string;
  display_order: number;
}

export interface TestimonialItem {
  id: number;
  quote: string;
  author_name: string;
  author_role: string;
  company: string;
  industry: string;
  rating: number;
  is_featured: boolean;
}
