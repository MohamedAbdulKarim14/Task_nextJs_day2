'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const POSTS_PER_PAGE = 5;

export default function PostsListContainer({ posts, renderTime, cacheStrategy }) {
  const [filteredPosts, setFilteredPosts] = useState(posts);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.body.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPosts(filtered);
    setCurrentPage(1);
  }, [searchTerm, posts]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIdx = (currentPage - 1) * POSTS_PER_PAGE;
  const endIdx = startIdx + POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIdx, endIdx);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  return (
    <div>
      <div>
        <div>
          <h1>Posts Feed</h1>
          <button onClick={handleRefresh} disabled={isRefreshing}>
            {isRefreshing ? '⟳ Refreshing...' : 'Refresh Data'}
          </button>
        </div>

        <div>
          <p>
            <strong>Cache Strategy:</strong> {cacheStrategy}
          </p>
          <p>
            {cacheStrategy === 'revalidate-60' && 'Posts revalidate every 60 seconds (ISR)'}
            {cacheStrategy === 'no-store' && 'Posts fetched fresh on every request (Dynamic)'}
            {cacheStrategy === 'force-cache' && 'Posts cached indefinitely until rebuild'}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search posts by title or content..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <p>
          Found {filteredPosts.length} post(s) • Page {currentPage} of {totalPages || 1}
        </p>
      </div>

      {paginatedPosts.length === 0 ? (
        <div>
          <p>No posts found matching your search.</p>
        </div>
      ) : (
        <>
          <div>
            {paginatedPosts.map(post => (
              <article key={post.id}>
                <Link href={`/posts/${post.id}`}>
                  <h2>{post.title}</h2>
                </Link>
                <p>{post.body}</p>
                <div>
                  <span>Post ID: {post.id}</span>
                  <Link href={`/posts/${post.id}`}>
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div>
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      <div>
        Rendered at: {renderTime}
      </div>
    </div>
  );
}
