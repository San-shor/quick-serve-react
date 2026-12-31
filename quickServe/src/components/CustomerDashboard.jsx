import { ArrowRight, BadgeCheck, Quote, Star, Tag, Wallet } from 'lucide-react';
import { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import heroPhoto from '../assets/services/hero.webp';
import { useGetAllReviews } from '../hooks/useReview';
import { useGetSubServices } from '../hooks/useServiceCategory';
import { useGetServices, useWorkers } from '../hooks/useWorker';
import { AuthContext } from './Context/AuthContext';
import LoadingCards from './Customer/LoadingCards';
import { formatPrice, getServiceMeta, workersPath } from './Customer/serviceMeta';
import SingleWorkerCard from './Customer/SingleWorkerCard';

const toList = (data) => (Array.isArray(data) ? data : data?.data || []);

const steps = [
  { title: 'Choose a worker', text: 'Compare skills, services and shifts, then open a profile.' },
  { title: 'Pick a date and time', text: 'Select the services you need and see the total straight away.' },
  { title: 'Pay your way', text: 'Pay cash when the worker arrives, or pay online.' },
];

const promises = [
  { icon: BadgeCheck, title: 'Verified national ID', text: 'We only list workers whose NID has been checked.' },
  { icon: Tag, title: 'Prices up front', text: 'You see the full cost before you confirm.' },
  { icon: Wallet, title: 'Cash or online', text: 'Choose the payment that suits you.' },
];

const container = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';

const CustomerDashboard = () => {
  const { user, isAuthenticated } = use(AuthContext);
  const navigate = useNavigate();
  const [service, setService] = useState('');

  const { data: servicesData, isLoading: servicesLoading } = useGetServices();
  const { data: pricesData } = useGetSubServices();
  const { data: workersData, isLoading: workersLoading } = useWorkers();
  const { data: reviewsData } = useGetAllReviews(4);

  const services = toList(servicesData);
  const workers = toList(workersData).slice(0, 3);
  const reviews = toList(reviewsData?.reviews || reviewsData);

  const lowestPrice = (name) => {
    const prices = toList(pricesData)
      .filter((item) => item.category?.name === name)
      .map((item) => Number(item.base_price));
    return prices.length ? Math.min(...prices) : null;
  };

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(service ? workersPath(service) : '/customer/manage-workers');
  };

  return (
    <div className='bg-white'>
      <section className='bg-[#eaf1fb]'>
        <div className={`${container} grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16`}>
          <div>
            {isAuthenticated && user?.name && (
              <p className='mb-3 font-semibold text-blue-800'>Welcome back, {user.name}</p>
            )}
            <h1 className='text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl'>
              Get your home fixed, cleaned and cared for
            </h1>
            <p className='mt-5 max-w-xl text-lg text-slate-700'>
              Book a verified worker for the job. See the price first and choose a time that suits you.
            </p>

            <form onSubmit={handleSearch} className='mt-8 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-lg shadow-blue-900/10 sm:flex-row'>
              <label className='sr-only' htmlFor='service'>What do you need help with?</label>
              <select
                id='service'
                value={service}
                onChange={(event) => setService(event.target.value)}
                className='min-w-0 flex-1 rounded-xl bg-white px-3 py-3 font-medium outline-none focus:ring-2 focus:ring-blue-300'>
                <option value=''>What do you need help with?</option>
                {services.map((item) => (
                  <option key={item.id} value={item.name}>{getServiceMeta(item.name).label}</option>
                ))}
              </select>
              <button type='submit' className='rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-800'>
                Find workers
              </button>
            </form>

            <Link to='/customer/my-booking' className='mt-5 inline-flex items-center gap-1.5 font-semibold text-blue-800 hover:underline'>
              View my bookings <ArrowRight size={18} aria-hidden='true' />
            </Link>
          </div>

          <img
            src={heroPhoto}
            alt='An electrician fitting a wall socket'
            className='aspect-[4/3] w-full rounded-3xl object-cover'
            width='960'
            height='639'
          />
        </div>
      </section>

      <section className={`${container} py-16`}>
        <div className='flex flex-wrap items-end justify-between gap-4'>
          <h2 className='text-3xl font-extrabold'>What do you need done?</h2>
          <Link to='/customer/service-page' className='inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline'>
            See all prices <ArrowRight size={18} aria-hidden='true' />
          </Link>
        </div>
        <div className='mt-7'>
          {servicesLoading ? (
            <LoadingCards count={4} className='grid grid-cols-2 gap-4 lg:grid-cols-4' />
          ) : (
            <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
              {services.map((item, index) => {
                const meta = getServiceMeta(item.name);
                const price = lowestPrice(item.name);
                return (
                  <Link
                    key={item.id}
                    to={workersPath(item.name)}
                    className={`group relative h-52 overflow-hidden rounded-2xl sm:h-60 ${
                      index === 0 && services.length % 4 === 3 ? 'col-span-2' : ''
                    }`}>
                    <img src={meta.image} alt='' className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-105' loading='lazy' />
                    <div className='absolute inset-0 bg-gradient-to-t from-[#0b2239] via-[#0b2239]/45 to-transparent' />
                    <div className='absolute inset-x-0 bottom-0 p-4 text-white'>
                      <h3 className='text-lg font-bold sm:text-xl'>{meta.label}</h3>
                      <p className='text-sm text-slate-100'>
                        {price !== null ? `From ${formatPrice(price)}` : meta.text}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className='bg-slate-50 py-16'>
        <div className={container}>
          <div className='flex flex-wrap items-end justify-between gap-4'>
            <h2 className='text-3xl font-extrabold'>Workers ready to help</h2>
            <Link to='/customer/manage-workers' className='inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline'>
              See all workers <ArrowRight size={18} aria-hidden='true' />
            </Link>
          </div>
          <div className='mt-7'>
            {workersLoading ? <LoadingCards count={3} /> : workers.length > 0 ? (
              <SingleWorkerCard workerData={workers} />
            ) : (
              <p className='text-slate-600'>No workers are available right now. Please check back later.</p>
            )}
          </div>
        </div>
      </section>

      <section className={`${container} py-16`}>
        <h2 className='text-3xl font-extrabold'>How booking works</h2>
        <ol className='mt-8 grid gap-8 md:grid-cols-3'>
          {steps.map((step, index) => (
            <li key={step.title} className='border-t-2 border-blue-700 pt-5'>
              <span className='text-3xl font-extrabold text-blue-700'>{index + 1}</span>
              <h3 className='mt-2 text-xl font-bold'>{step.title}</h3>
              <p className='mt-1.5 text-slate-600'>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className='bg-[#0b2239] py-14 text-white'>
        <div className={`${container} grid gap-8 md:grid-cols-3`}>
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className='flex gap-4'>
              <Icon size={28} className='mt-0.5 shrink-0 text-amber-400' aria-hidden='true' />
              <div>
                <h3 className='text-lg font-bold'>{title}</h3>
                <p className='mt-1 text-slate-300'>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className={`${container} py-16`}>
          <h2 className='text-3xl font-extrabold'>What customers say</h2>
          <div className='mt-7 grid gap-5 md:grid-cols-2'>
            {reviews.map((review) => (
              <figure key={review.id} className='rounded-2xl border border-slate-200 p-6'>
                <Quote size={24} className='text-blue-700' aria-hidden='true' />
                <blockquote className='mt-3 text-lg'>{review.review || 'No written comment'}</blockquote>
                <figcaption className='mt-4 flex items-center justify-between gap-4 text-sm text-slate-600'>
                  <span className='font-semibold'>{review.customer?.name || 'Customer'}</span>
                  <span className='flex items-center gap-1'>
                    <Star size={16} className='fill-amber-400 text-amber-400' aria-hidden='true' /> {review.rating}/5
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {!isAuthenticated && (
        <section className={`${container} py-16 text-center`}>
          <h2 className='text-3xl font-extrabold sm:text-4xl'>Ready to book your first job?</h2>
          <p className='mt-3 text-slate-600'>Create a free account and choose your worker.</p>
          <Link to='/signup' className='mt-6 inline-block rounded-xl bg-blue-700 px-7 py-3 font-semibold text-white hover:bg-blue-800'>
            Create an account
          </Link>
        </section>
      )}
    </div>
  );
};

export default CustomerDashboard;
