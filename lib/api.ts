import { JobSearchResponse, SearchFilters } from '@/types/job';
import { buildSearchUrl } from './utils';

const API_BASE_URL = '/api/jobs';

export async function searchJobs(filters: Partial<SearchFilters>): Promise<JobSearchResponse> {
  const queryString = buildSearchUrl(filters);
  const response = await fetch(`${API_BASE_URL}?${queryString}`);

  if (!response.ok) {
    throw new Error('Failed to fetch jobs');
  }

  return response.json();
}
