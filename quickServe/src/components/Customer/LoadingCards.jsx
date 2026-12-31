import { useEffect, useState } from 'react';

// Placeholder cards. The free server sleeps when idle, so explain a long wait.
function LoadingCards({ count = 3, className = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' }) {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div role='status'>
      <span className='sr-only'>Loading</span>
      {slow && (
        <p className='mb-5 rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-900'>
          Waking up the server. The first visit can take up to a minute.
        </p>
      )}
      <div className={className}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className='h-52 animate-pulse rounded-2xl bg-slate-200/70' />
        ))}
      </div>
    </div>
  );
}

export default LoadingCards;
