import Link from 'next/link';

// Make this page dynamic to avoid build-time fetch issues
export const dynamic = 'force-dynamic';

async function StaticExample() {
  try {
    const posts = await fetch(
      'https://jsonplaceholder.typicode.com/posts?_limit=3',
    ).then((res) => res.json());
    return (
      <div>
        {posts.map((post) => (
          <div key={post.id}>
            <p>{post.title}</p>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    );
  } catch (error) {
    return (
      <div>
        <p>Unable to load posts: {error.message}</p>
      </div>
    );
  }
}

export default async function ComparisonPage() {
  const renderTime = new Date().toISOString();

  return (
    <div>
      <div>
        <Link href="/">
          ← Back
        </Link>
        <h1>
          SSR vs Static Rendering
        </h1>
      </div>

      <div>
        <p>
          This page uses <strong>Server-Side Rendering (SSR)</strong>{' '}
          to demonstrate dynamic rendering on each request.
        </p>
      </div>

      <div>
        <div>
          <h2>
            Static Generation (SSG)
          </h2>
          <div>
            <p>
              Characteristics:
            </p>
            <ul>
              <li>Generated at build time</li>
              <li>Extremely fast (served from CDN)</li>
              <li>Limited to static data</li>
              <li>Best for marketing pages, docs</li>
            </ul>
          </div>
        </div>

        <div>
          <h2>
            Server-Side Rendering (SSR)
          </h2>
          <div>
            <p>
              Characteristics:
            </p>
            <ul>
              <li>Rendered on every request</li>
              <li>Always shows fresh data</li>
              <li>Slower than static (no caching)</li>
              <li>Best for personalized content</li>
            </ul>
          </div>
        </div>

        <div>
          <h2>
            ISR (Incremental Static Regeneration)
          </h2>
          <div>
            <p>
              Characteristics:
            </p>
            <ul>
              <li>Generated at build time</li>
              <li>Revalidates on-demand after interval</li>
              <li>Fast with automatic freshness</li>
              <li>Best for most real-world apps</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <h3>
          Live Data Example (SSR)
        </h3>
        <p>
          The posts below are fetched fresh on each request:
        </p>
        <StaticExample />
        <p>
          Page rendered at: {renderTime}
        </p>
      </div>

      <div>
        <h3>
          Key Takeaway
        </h3>
        <p>
          ISR is the sweet spot for most applications. It combines the
          performance benefits of static generation with the flexibility to
          update content without rebuilds.
        </p>
      </div>
    </div>
  );
}