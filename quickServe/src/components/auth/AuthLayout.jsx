import { Link } from 'react-router';
import logo from '../../assets/logo.png';
import photo from '../../assets/services/auth.webp';

function AuthLayout({ children, wide = false }) {
  return (
    <div className='client-ui min-h-screen bg-white lg:grid lg:grid-cols-[5fr_7fr]'>
      <div className='relative hidden lg:block'>
        <img src={photo} alt='' className='absolute inset-0 h-full w-full object-cover' />
        <div className='absolute inset-0 bg-gradient-to-t from-[#0b2239] via-[#0b2239]/30 to-transparent' />
        <p className='absolute inset-x-0 bottom-0 max-w-md p-10 text-3xl font-extrabold leading-tight text-white'>
          Trusted help for every job at home
        </p>
      </div>
      <div className='flex flex-col px-4 py-8 sm:px-10'>
        <Link to='/customer/dashboard' className='flex items-center gap-3 self-start rounded-xl'>
          <img src={logo} alt='' className='h-11 w-11 object-contain' />
          <span className='text-lg font-extrabold'>Quick Serve</span>
        </Link>
        <div className={`m-auto w-full py-8 ${wide ? 'max-w-2xl' : 'max-w-md'}`}>{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;
