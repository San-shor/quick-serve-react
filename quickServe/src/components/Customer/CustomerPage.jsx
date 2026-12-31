import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useGetServices, useWorkers } from '../../hooks/useWorker';
import SearchBar from '../ui/SearchBar';
import LoadingCards from './LoadingCards';
import { getServiceMeta } from './serviceMeta';
import WorkersCard from './WorkerCard';

const toList = (data) => (Array.isArray(data) ? data : data?.data || []);

function CustomerPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [params, setParams] = useSearchParams();
  const service = params.get('service') || '';

  const { data: servicesData } = useGetServices();
  const { data, isLoading, isError, error, refetch } = useWorkers();

  const term = searchTerm.trim().toLowerCase();
  const workers = toList(data).filter((worker) => {
    const names = (worker.services || []).map((s) => s.name);
    const hasService =
      !service || names.some((name) => name.toLowerCase() === service.toLowerCase());
    const searchable = [worker.name, ...names, ...names.map((name) => getServiceMeta(name).label)];
    return hasService && searchable.join(' ').toLowerCase().includes(term);
  });

  const selectService = (name) =>
    setParams(name ? { service: name } : {}, { replace: true, preventScrollReset: true });

  const clearAll = () => {
    setSearchTerm('');
    selectService('');
  };

  const chip = (active) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active
        ? 'border-blue-700 bg-blue-700 text-white'
        : 'border-slate-300 bg-white hover:border-slate-400'
    }`;

  return (
    <div className='mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      <div className='flex flex-col gap-5 md:flex-row md:items-end md:justify-between'>
        <div>
          <h1 className='text-3xl font-extrabold sm:text-4xl'>Find workers</h1>
          <p className='mt-2 text-slate-600'>Every worker here has a verified national ID.</p>
        </div>
        <SearchBar
          placeholder='Search by name or service'
          value={searchTerm}
          onChange={setSearchTerm}
          className='[&_input]:rounded-xl [&_input]:bg-white [&_input]:py-3'
        />
      </div>

      <div className='-mx-4 mt-7 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0' role='group' aria-label='Filter by service'>
        <button type='button' aria-pressed={!service} onClick={() => selectService('')} className={chip(!service)}>
          All services
        </button>
        {toList(servicesData).map((item) => {
          const active = service.toLowerCase() === item.name.toLowerCase();
          return (
            <button key={item.id} type='button' aria-pressed={active} onClick={() => selectService(item.name)} className={chip(active)}>
              {getServiceMeta(item.name).label}
            </button>
          );
        })}
      </div>

      <div className='mt-6'>
        {isLoading ? (
          <LoadingCards count={3} />
        ) : isError ? (
          <div className='rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center'>
            <h2 className='text-xl font-bold'>We couldn't load the workers</h2>
            <p className='mt-1 text-slate-600'>{error?.message || 'Please try again.'}</p>
            <button type='button' onClick={() => refetch()} className='mt-5 rounded-xl bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800'>
              Try again
            </button>
          </div>
        ) : (
          <WorkersCard workerData={workers} isFiltered={!!term || !!service} onClear={clearAll} />
        )}
      </div>
    </div>
  );
}

export default CustomerPage;
