import Link from 'next/link';

// Make this page dynamic to avoid build-time fetch issues
export const dynamic = 'force-dynamic';

export default async function ISRTestPage() {
  const timestamp = new Date().toISOString();
  const pageRenderTime = new Date().toISOString();

  let post = null;
  let error = null;

  try {
    post = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${Math.floor(Math.random() * 100) + 1}`,
      { next: { revalidate: 20 } }
    ).then((res) => res.json());
  } catch (e) {
    error = e.message;
    // Provide fallback data
    post = {
      id: 1,
      title: 'Sample Post (Fallback)',
      body: 'This is fallback content when the API is unavailable.',
      userId: 1
    };
  }

  return (
    <div>
      <div>
        <Link href="/">
          ← Back
        </Link>
        <h1>
          ISR Revalidation Test
        </h1>
      </div>

      <div>
        <p>
          <strong>How ISR works on this page:</strong> The page is revalidated
          every 20 seconds. Each time you refresh within 20 seconds, you see the
          same cached content. After 20 seconds, the next request triggers
          regeneration with fresh data.
        </p>
        {error && (
          <p>
            <strong>Note:</strong> Using fallback data due to API issue: {error}
          </p>
        )}
      </div>

      <div>
        <div>
          <h2>
            Page Generation Info
          </h2>
          <div>
            <div>
              <span>Page Rendered At:</span>
              <span>{pageRenderTime}</span>
            </div>
            <div>
              <span>Content Generated At:</span>
              <span>{timestamp}</span>
            </div>
            <div>
              <span>Revalidation Interval:</span>
              <span>20 seconds</span>
            </div>
          </div>
        </div>

        <div>
          <h2>
            Random Post (ID: {post.id})
          </h2>
          <div>
            <div>
              <p>
                Title
              </p>
              <p>
                {post.title}
              </p>
            </div>
            <div>
              <p>
                Content
              </p>
              <p>
                {post.body}
              </p>
            </div>
            <div>
              <div>
                <p>
                  Post ID
                </p>
                <p>
                  {post.id}
                </p>
              </div>
              <div>
                <p>
                  User ID
                </p>
                <p>
                  {post.userId}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2>
            How to Test ISR
          </h2>
          <ol>
            <li>Refresh this page multiple times quickly (within 20 seconds)</li>
            <li>Notice the "Content Generated At" timestamp stays the same</li>
            <li>Wait more than 20 seconds, then refresh</li>
            <li>The timestamp updates and you get a new random post</li>
          </ol>
        </div>

        <div>
          <h2>
            ISR Behavior
          </h2>
          <div>
            <div>
              <p>
                Within 20 seconds:
              </p>
              <p>
                Requests return cached HTML instantly (fast)
              </p>
            </div>
            <div>
              <p>
                After 20 seconds:
              </p>
              <p>
                First request triggers background regeneration, still returns
                stale content (fast). Subsequent requests get fresh content.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}