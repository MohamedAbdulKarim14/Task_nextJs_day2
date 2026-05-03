'use client';

export default function Error({ error, reset }) {
  return (
    <div>
      <div>
        <h1>Oops!</h1>
        <p>Something went wrong</p>
        <p>{error.message}</p>
        <button onClick={() => reset()}>
          Try Again
        </button>
      </div>
    </div>
  );
}
