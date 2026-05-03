import {
  fetchWithForceCache,
  fetchWithNoStore,
  fetchWithRevalidate,
} from '@/lib/fetchStrategies';
import Link from 'next/link';

async function CacheExampleCard({ title, strategy, description, example }) {
  let data;
  let error = null;

  try {
    if (strategy === 'force-cache') {
      data = await fetchWithForceCache('https://jsonplaceholder.typicode.com/posts/1');
    } else if (strategy === 'no-store') {
      data = await fetchWithNoStore('https://jsonplaceholder.typicode.com/posts/2');
    } else {
      data = await fetchWithRevalidate('https://jsonplaceholder.typicode.com/posts/3', 30);
    }
  } catch (e) {
    error = e.message;
    // Provide fallback data
    data = {
      id: strategy === 'force-cache' ? 1 : strategy === 'no-store' ? 2 : 3,
      title: `Sample Post for ${strategy} (Fallback)`,
      body: 'This is fallback content when the API is unavailable.'
    };
  }

  return (
    <div>
      <h3>{title}</h3>
      <p>{description}</p>

      <div>
        {example}
      </div>

      {error ? (
        <div>
          <p>⚠ Using fallback data: {error}</p>
          <p>{data.title}</p>
        </div>
      ) : data ? (
        <div>
          <p>✓ Fetched Successfully</p>
          <p>{data.title}</p>
        </div>
      ) : null}
    </div>
  );
}

// Make this page dynamic to avoid build-time fetch issues
export const dynamic = 'force-dynamic';

export default function CacheStrategiesPage() {
  return (
    <div>
      <div>
        <Link href="/">
          ← Back
        </Link>
        <h1>Fetch Caching Strategies</h1>
      </div>

      <div>
        <h2>Overview</h2>
        <p>
          This page demonstrates three different fetch caching strategies in Next.js. Each example shows a different approach to data fetching and caching.
        </p>
      </div>

      <div>
        <CacheExampleCard
          title="force-cache"
          strategy="force-cache"
          description="Data is cached indefinitely until the next deployment. Perfect for static content that rarely changes."
          example="fetch(url, { cache: 'force-cache' })"
        />

        <CacheExampleCard
          title="no-store"
          strategy="no-store"
          description="Data is never cached. Every request fetches fresh data from the source. Best for real-time data."
          example="fetch(url, { cache: 'no-store' })"
        />

        <CacheExampleCard
          title="revalidate (ISR)"
          strategy="revalidate"
          description="Data is cached and revalidated on-demand after a specified time. Combines static performance with freshness."
          example="fetch(url, { next: { revalidate: 60 } })"
        />
      </div>

      <div>
        <h3>Comparison Table</h3>
        <div>
          <table>
            <thead>
              <tr>
                <th>Strategy</th>
                <th>Cache Time</th>
                <th>Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>force-cache</td>
                <td>Until rebuild</td>
                <td>Static content, company info</td>
              </tr>
              <tr>
                <td>no-store</td>
                <td>Every request</td>
                <td>Real-time data, stock prices</td>
              </tr>
              <tr>
                <td>revalidate</td>
                <td>User-defined interval</td>
                <td>Balanced freshness & performance</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}