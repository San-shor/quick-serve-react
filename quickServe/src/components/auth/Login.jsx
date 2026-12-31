// components/auth/Login.jsx
import { useQueryClient } from '@tanstack/react-query';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { use, useActionState, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { loginAction } from '../../utils/authAction';
import { AuthContext } from '../Context/AuthContext';
import { FormInput } from '../ui/FormInput';
import AuthLayout from './AuthLayout';

const Login = () => {
  const [showPasswords, setShowPasswords] = useState({
    current_password: false,
    password: false,
    password_confirmation: false,
  });

  const { login, isAuthenticated, user } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const isHiring = from?.startsWith('/customer/hire-worker/');
  // Send customers back to the page they came from, e.g. the hire page
  const customerPath = from?.startsWith('/customer/') ? from : '/customer';
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isAuthenticated && user) {
      const role = user.role.toLowerCase();
      switch (role) {
        case 'admin':
        case 'moderator':
          navigate('/dashboard', { replace: true });
          break;
        case 'worker':
          navigate('/worker', { replace: true });
          break;
        case 'customer':
          navigate(customerPath, { replace: true });
          break;
        default:
          break;
      }
    }
  }, [isAuthenticated, user, navigate, customerPath]);

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await loginAction(prevState, formData);

      if (result.success && result.data?.token) {
        // Clear all cached queries before login to prevent showing previous user's data
        queryClient.clear();

        login(result.data.token, result.data.user);

        const role = result.data.user.role.toLowerCase();
        switch (role) {
          case 'admin':
          case 'moderator':
            navigate('/dashboard');
            break;
          case 'worker':
            navigate('/worker');
            break;
          case 'customer':
            navigate(customerPath, { replace: true });
            break;
          default:
            navigate('/login');
        }
      }

      return result;
    },
    {
      success: false,
      message: '',
      data: null,
      errors: {},
    }
  );
  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <AuthLayout>
      <h1 className='text-3xl font-extrabold'>Welcome back</h1>
      <p className='mb-7 mt-2 text-slate-600'>
        Don't have an account?{' '}
        <Link to='/signup' state={location.state} className='font-semibold text-blue-700 hover:underline'>
          Sign up
        </Link>
      </p>

          {isHiring && !state.message && (
            <div className='p-3 rounded-lg mb-4 text-sm bg-blue-50 text-blue-800 border border-blue-200'>
              Please log in or sign up to hire this worker.
            </div>
          )}
          {state.message && (
            <div
              className={`p-3 rounded-lg mb-4 text-sm ${state.success
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-red-100 text-red-800 border border-red-200'
                }`}>
              {state.message}
            </div>
          )}

          <form className='space-y-4' action={formAction}>
            <FormInput
              label='Email'
              name='email'
              type='email'
              placeholder='your@email.com'
              required
              error={state.errors?.email}
              defaultValue={state.values?.email}
              autoComplete='email'
              icon={Mail}
            />

            <div className='relative'>
              <FormInput
                label='Password'
                name='password'
                type={showPasswords.password ? 'text' : 'password'}
                placeholder='Password'
                required
                error={state.errors?.password}
                autoComplete='current-password'
                icon={Lock}
              />

              <button
                type='button'
                onClick={() => togglePasswordVisibility('password')}
                className='absolute right-3 top-[43px] text-gray-400 hover:text-gray-600'>
                {showPasswords.password ? (
                  <EyeOff className='w-4 h-4' />
                ) : (
                  <Eye className='w-4 h-4' />
                )}
              </button>
              <div className='text-right mt-2'>
                <Link
                  to='/forgot-password'
                  className='text-sm font-semibold text-blue-600 hover:text-blue-500 hover:underline transition-all'>
                  Forgot your password?
                </Link>
              </div>
            </div>

            <button
              type='submit'
              className='w-full rounded-xl bg-blue-700 py-3 font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60'
              disabled={isPending}>
              {isPending ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
    </AuthLayout>
  );
};

export default Login;
