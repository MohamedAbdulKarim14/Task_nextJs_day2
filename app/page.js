import { getPosts } from '@/lib/fetchStrategies';
import PostsListContainer from './PostsListContainer';
import Link from 'next/link';

// Make this page dynamic to avoid build-time fetch issues
export const dynamic = 'force-dynamic';

export default async function Home() {
  let posts = [];
  let renderTime = new Date().toISOString();
  let error = null;

  try {
    posts = await getPosts();
  } catch (e) {
    error = e.message;
    // Provide fallback data
    posts = [
      { id: 1, title: 'Sample Post 1', body: 'This is a sample post for demonstration.' },
      { id: 2, title: 'Sample Post 2', body: 'Another sample post when API is unavailable.' }
    ];
  }

  return (
    <div>
      <div>
        <Link href="/cache-strategies">
          Cache Strategies
        </Link>
        <Link href="/comparison">
          SSR vs Static
        </Link>
        <Link href="/isr-test">
          ISR Test
        </Link>
      </div>

      {error && (
        <div>
          <p>Note: Using fallback data due to API unavailability: {error}</p>
        </div>
      )}

      <PostsListContainer
        posts={posts}
        renderTime={renderTime}
        cacheStrategy="revalidate-60"
      />
    </div>
  );
}
