import { NextRequest, NextResponse } from 'next/server';

const ECHOJOBS_API_URL = 'https://api.echojobs.io/v1/search';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Build the query string from incoming params
    const params = new URLSearchParams();

    // Map our params to the EchoJobs API format
    const skills = searchParams.get('skills');
    if (skills) params.set('skills', skills);

    const locations = searchParams.get('locations');
    if (locations) params.set('locations', locations);

    const levels = searchParams.get('levels');
    if (levels) params.set('levels', levels);

    const jobTypes = searchParams.get('job_types');
    if (jobTypes) params.set('job_types', jobTypes);

    const remote = searchParams.get('remote');
    if (remote === 'true') params.set('remote', 'true');

    const page = searchParams.get('page') || '1';
    params.set('page', page);

    const limit = searchParams.get('limit') || '12';
    params.set('limit', limit);

    const sort = searchParams.get('sort') || 'rank';
    params.set('sort', sort);

    const apiUrl = `${ECHOJOBS_API_URL}?${params.toString()}`;

    const response = await fetch(apiUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return NextResponse.json(
      { error: 'Failed to fetch jobs', count: 0, pages: 0, result: [] },
      { status: 500 }
    );
  }
}
