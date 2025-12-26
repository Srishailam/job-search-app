import { NextResponse } from 'next/server';
import { Tag } from '@/types/job';

const ECHOJOBS_API = 'https://api.echojobs.io/v1/tags';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categories = searchParams.get('categories') || 'skill';
  const query = searchParams.get('q') || '';

  try {
    const url = `${ECHOJOBS_API}?q=${encodeURIComponent(query)}&categories=${encodeURIComponent(categories)}`;

    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
      },
      // Cache for 1 hour since tag data doesn't change frequently
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`EchoJobs API error: ${response.status}`);
    }

    const tags: Tag[] = await response.json();

    return NextResponse.json(tags);
  } catch (error) {
    console.error('Error fetching tags:', error);
    return NextResponse.json({ error: 'Failed to fetch tags' }, { status: 500 });
  }
}
