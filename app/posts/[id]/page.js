import { getPost, getPostComments } from '@/lib/fetchStrategies';
import Link from 'next/link';

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const posts = await fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());
    return posts.slice(0, 10).map(post => ({
      id: String(post.id),
    }));
  } catch (error) {
    // Return a few static IDs if the API is unavailable during build
    return [
      { id: '1' },
      { id: '2' },
      { id: '3' },
      { id: '4' },
      { id: '5' }
    ];
  }
}

export async function generateMetadata({ params }) {
  try {
    const post = await getPost(params.id);
    return {
      title: post.title,
      description: post.body.substring(0, 160),
    };
  } catch (error) {
    return {
      title: 'Post Not Found',
      description: 'The requested post could not be found.',
    };
  }
}

export default async function PostPage({ params }) {
  let post = null;
  let comments = [];
  let error = null;

  try {
    [post, comments] = await Promise.all([
      getPost(params.id),
      getPostComments(params.id),
    ]);
  } catch (e) {
    error = e.message;
    // Provide fallback data
    post = {
      id: params.id,
      title: `Post ${params.id} (Fallback)`,
      body: 'This is fallback content when the API is unavailable.',
      userId: 1
    };
    comments = [];
  }

  const renderTime = new Date().toISOString();

  return (
    <div>
      <Link href="/">
        ← Back to Posts
      </Link>

      {error && (
        <div>
          <p>Note: Using fallback data due to API issue: {error}</p>
        </div>
      )}

      <article>
        <h1>{post.title}</h1>
        <div>
          <span>Post ID: {post.id}</span>
          <span>User ID: {post.userId}</span>
        </div>
        <p>{post.body}</p>

        <div>
          <p><strong>Fetch Strategy:</strong> revalidate-60 (ISR)</p>
          <p>This post revalidates every 60 seconds on request.</p>
          <p>Rendered: {renderTime}</p>
        </div>
      </article>

      <section>
        <h2>Comments ({comments.length})</h2>
        {comments.length === 0 ? (
          <p>No comments yet.</p>
        ) : (
          <div>
            {comments.map(comment => (
              <div key={comment.id}>
                <p>{comment.name}</p>
                <p>{comment.email}</p>
                <p>{comment.body}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <div>
        <h3>About Comments Fetch:</h3>
        <p>
          Comments are fetched with <code>no-store</code> strategy, meaning they are always fresh from the server.
        </p>
      </div>
    </div>
  );
}
