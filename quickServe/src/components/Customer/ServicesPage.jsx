import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useGetSubServices } from '../../hooks/useServiceCategory';
import LoadingCards from './LoadingCards';
import { formatPrice, getServiceMeta, workersPath } from './serviceMeta';

// Group the price list by service and skip repeated entries
const groupByService = (items) => {
  const groups = new Map();
  items.forEach((item) => {
    const name = item.category?.name;
    if (!name) return;
    if (!groups.has(name)) groups.set(name, []);
    const list = groups.get(name);
    const repeated = list.some(
      (x) => x.name.toLowerCase() === item.name.toLowerCase() && x.base_price === item.base_price && x.unit_type === item.unit_type
    );
    if (!repeated) list.push(item);
  });
  return [...groups];
};

function ServicesPage() {
  const { data = [], isLoading, isError, refetch } = useGetSubServices();
  const [selected, setSelected] = useState('');
  const groups = groupByService(Array.isArray(data) ? data : []);
  const visible = groups.filter(([name]) => !selected || name === selected);

  const chip = (active) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white hover:border-slate-400'
    }`;

  return (
    <div className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      <h1 className='text-3xl font-extrabold sm:text-4xl'>Services and prices</h1>
      <p className='mt-2 text-slate-600'>See the price before you book. Night shifts cost 20% more.</p>

      {isLoading ? (
        <div className='mt-8'><LoadingCards count={6} /></div>
      ) : isError ? (
        <div className='mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center'>
          <h2 className='text-xl font-bold'>We couldn't load the services</h2>
          <button type='button' onClick={() => refetch()} className='mt-5 rounded-xl bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800'>
            Try again
          </button>
        </div>
      ) : (
        <>
          <div className='-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0' role='group' aria-label='Filter by service'>
            <button type='button' aria-pressed={!selected} onClick={() => setSelected('')} className={chip(!selected)}>All services</button>
            {groups.map(([name]) => (
              <button key={name} type='button' aria-pressed={selected === name} onClick={() => setSelected(name)} className={chip(selected === name)}>
                {getServiceMeta(name).label}
              </button>
            ))}
          </div>

          <div className='mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {visible.map(([name, items]) => {
              const meta = getServiceMeta(name);
              return (
                <section key={name} className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white'>
                  <img src={meta.image} alt='' className='h-44 w-full object-cover' loading='lazy' />
                  <div className='flex flex-1 flex-col p-5'>
                    <h2 className='text-xl font-bold'>{meta.label}</h2>
                    <ul className='mb-5 mt-3 divide-y divide-slate-100'>
                      {items.map((item) => (
                        <li key={item.id} className='flex items-baseline justify-between gap-4 py-2.5'>
                          <span>{item.name}</span>
                          <span className='shrink-0 font-bold tabular-nums'>
                            {formatPrice(item.base_price)}
                            {item.unit_type === 'hourly' && <span className='text-sm font-medium text-slate-500'> / hour</span>}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Link to={workersPath(name)} className='mt-auto flex items-center justify-center gap-2 rounded-xl border border-blue-700 py-2.5 font-semibold text-blue-700 transition-colors hover:bg-blue-50'>
                      Find workers <ArrowRight size={18} aria-hidden='true' />
                    </Link>
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default ServicesPage;
