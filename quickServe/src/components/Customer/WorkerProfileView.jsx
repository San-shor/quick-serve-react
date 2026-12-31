import { ArrowLeft } from 'lucide-react';
import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useGetSingleWorker } from '../../hooks/useWorker';
import WorkerDetailsCard from './HirePage/WorkerDetailsCard';
import WorkerReviews from './HirePage/WorkerReviews';

export default function WorkerProfileView() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: worker,
    isLoading,
    isError,
    error,
  } = useGetSingleWorker(id);

  const services = useMemo(() => {
    if (!worker) return [];
    if (Array.isArray(worker.services)) return worker.services;
    return [];
  }, [worker]);

  const workerShift = useMemo(() => {
    if (!worker) return 'day';
    const shift = (
      worker.shift ||
      worker.shift_type ||
      worker.worker_shift ||
      ''
    )
      .toString()
      .toLowerCase();
    if (shift === 'night') return 'night';
    if (shift === 'flexible') return 'flexible';
    return 'day';
  }, [worker]);

  if (isLoading) {
    return (
      <div className='min-h-screen bg-gray-50 p-6 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
          <p className='mt-4 text-gray-600'>Loading worker profile...</p>
        </div>
      </div>
    );
  }

  if (isError || !worker) {
    return (
      <div className='min-h-screen bg-gray-50 p-6 flex items-center justify-center'>
        <div className='text-center'>
          <p className='text-red-600 font-semibold'>Error loading worker profile</p>
          <p className='text-gray-600 mt-2'>
            {error?.message || 'Something went wrong'}
          </p>
          <button
            onClick={() => navigate(-1)}
            className='mt-4 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors'>
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8'>
      <button
        type='button'
        onClick={() => navigate(-1)}
        className='mb-4 flex items-center gap-2 font-medium text-slate-600 hover:text-slate-900'>
        <ArrowLeft className='h-5 w-5' aria-hidden='true' />
        Back
      </button>
      <h1 className='mb-5 text-3xl font-extrabold'>Worker profile</h1>
      <WorkerDetailsCard
        worker={worker}
        workerShift={workerShift}
        services={services}
        action={
          <button
            type='button'
            onClick={() => navigate(`/customer/hire-worker/${worker.id}`)}
            className='rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800'>
            Hire this worker
          </button>
        }
      />
      <WorkerReviews workerId={worker.id} />
    </div>
  );
}

