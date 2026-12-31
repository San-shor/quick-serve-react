import { Link } from 'react-router';
import logo from '../../assets/logo.png';

function CustomerFooter() {
  return (
    <footer className='bg-[#0b2239] text-slate-300'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8'>
        <div className='flex items-center gap-3'>
          <img src={logo} alt='' className='h-11 w-11 rounded-xl bg-white object-contain p-1' />
          <div>
            <p className='font-bold text-white'>Quick Serve</p>
            <p className='text-sm'>Home services at your doorstep</p>
          </div>
        </div>
        <nav aria-label='Footer' className='flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium'>
          <Link className='hover:text-white' to='/customer/manage-workers'>Find workers</Link>
          <Link className='hover:text-white' to='/customer/service-page'>Services and prices</Link>
          <Link className='hover:text-white' to='/customer/my-booking'>My bookings</Link>
        </nav>
      </div>
    </footer>
  );
}

export default CustomerFooter;
