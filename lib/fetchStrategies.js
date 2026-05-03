const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://jsonplaceholder.typicode.com';

export async function fetchWithForceCache(url) {
  const response = await fetch(url, {
    cache: 'force-cache',
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchWithNoStore(url) {
  const response = await fetch(url, {
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }
  return response.json();
}

export async function fetchWithRevalidate(url, revalidateSeconds = 60) {
  const response = await fetch(url, {
    next: { revalidate: revalidateSeconds },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch: ${response.statusText}`);
  }
  return response.json();
}

export function getPosts() {
  return fetchWithRevalidate(`${API_BASE_URL}/posts`, 60);
}

export function getPost(id) {
  return fetchWithRevalidate(`${API_BASE_URL}/posts/${id}`, 60);
}

export function getPostComments(postId) {
  return fetchWithNoStore(`${API_BASE_URL}/posts/${postId}/comments`);
}

export function getUsers() {
  return fetchWithForceCache(`${API_BASE_URL}/users`);
}
