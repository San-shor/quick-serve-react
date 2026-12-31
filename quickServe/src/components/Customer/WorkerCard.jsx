import { SearchX } from 'lucide-react';
import SingleWorkerCard from './SingleWorkerCard';

function WorkersCard({ workerData, isFiltered, onClear }) {
  if (!Array.isArray(workerData) || workerData.length === 0) {
    return (
      <div className='rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center'>
        <SearchX size={36} className='mx-auto text-slate-400' aria-hidden='true' />
        <h2 className='mt-4 text-xl font-bold'>
          {isFiltered ? 'No workers match this yet' : 'No workers available right now'}
        </h2>
        <p className='mt-1 text-slate-600'>
          {isFiltered ? 'Try another service or see everyone.' : 'Please check back later.'}
        </p>
        {isFiltered && (
          <button
            type='button'
            onClick={onClear}
            className='mt-5 rounded-xl bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800'>
            Show all workers
          </button>
        )}
      </div>
    );
  }

  return <SingleWorkerCard workerData={workerData} />;
}

export default WorkersCard;
