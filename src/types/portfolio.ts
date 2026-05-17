export interface Profile {
  id: string;
  full_name: string;
  school: string | null;
  campus: string | null;
  job_title: string | null;
  company: string | null;
  location: string | null;
  profile_image_url: string | null;
  created_at: string;
}

export interface Skill {
  id: string;
  category: string;
  skill_name: string;
  created_at: string;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  location: string | null;
  date_range: string | null;
  duties: string[];
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string | null;
  icon: string | null;
  created_at: string;
}

export interface Certificate {
  id: string;
  title: string;
  provider: string | null;
  category: string | null;
  icon: string | null;
  image_url: string | null;
  created_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  created_at: string;
}