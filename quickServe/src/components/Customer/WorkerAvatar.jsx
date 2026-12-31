const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

function WorkerAvatar({ worker, className = 'h-16 w-16 text-xl' }) {
  const base = `${className} shrink-0 rounded-2xl`;

  return worker.image ? (
    <img src={worker.image} alt='' className={`${base} bg-slate-100 object-cover`} />
  ) : (
    <div
      aria-hidden='true'
      className={`${base} flex items-center justify-center bg-[#0b2239] font-bold text-white`}>
      {initials(worker.name)}
    </div>
  );
}

export default WorkerAvatar;
