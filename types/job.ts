export interface Company {
  domain_name: string;
  handle: string | null;
  profile_name: string;
  logo_url: string;
  career_url: string;
  tagline: string;
  industry: string[];
  employee_count: string;
}

// Tag types from EchoJobs API
export interface Tag {
  name: string;
  category: 'skill' | 'focus' | 'location' | 'seniority';
  num_used: number;
}

export interface FilterOptions {
  skills: Tag[];
  locations: Tag[];
  seniority: Tag[];
  focus: Tag[];
}

export interface Job {
  job_handle: string;
  url: string;
  created_at: string;
  source: string;
  promotion_plan: string;
  title: string;
  locations: string[];
  seniority: string[];
  focus: string[] | null;
  skills: string[];
  benefits: string[] | null;
  min_pay: number;
  max_pay: number;
  company: Company;
}

export interface JobSearchResponse {
  count: number;
  pages: number;
  result: Job[];
  attention_please?: string;
}

export interface SearchFilters {
  skills: string[];
  locations: string[];
  levels: string[];
  jobTypes: string[];
  remote: boolean;
  page: number;
  limit: number;
  sort: 'rank' | 'date';
}

export const DEFAULT_FILTERS: SearchFilters = {
  skills: [],
  locations: [],
  levels: [],
  jobTypes: ['eng', 'data'],
  remote: false,
  page: 1,
  limit: 12,
  sort: 'date',
};

// Job type options (static, not from API)
export const JOB_TYPE_OPTIONS = [
  { value: 'eng', label: 'Engineering' },
  { value: 'data', label: 'Data' },
];

// Fallback options (used if API fails to load)
export const FALLBACK_SENIORITY = [
  'Mid Level',
  'Senior',
  'Manager',
  'Entry',
  'Internship',
  'Staff',
  'Principal',
  'C Level',
];

export const FALLBACK_LOCATIONS = [
  'US',
  'Remote',
  'Remote Hybrid',
  'India',
  'New York, NY',
  'UK',
  'Canada',
  'San Francisco, CA',
  'Germany',
];

export const FALLBACK_SKILLS = [
  'Python',
  'AWS',
  'API',
  'SQL',
  'Java',
  'Azure',
  'Kubernetes',
  'GCP',
  'Go',
  'Docker',
  'JavaScript',
  'React',
  'TypeScript',
  'Git',
  'Terraform',
];
