import { useQueryClient } from '@tanstack/react-query';
import { CheckCircle, Eye, EyeOff, Lock, Mail, Phone, Shield, User, UserPlus } from "lucide-react";
import { use, useActionState, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { signUpAction } from "../../utils/authAction";
import { AuthContext } from "../Context/AuthContext";
import { FormInput } from "../ui/FormInput";
import { FormSelect } from "../ui/FormSelect";
import AuthLayout from "./AuthLayout";

const Register = () => {
  const { login, isAuthenticated, user } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const from = location.state?.from;
  // Send customers back to the page they came from, e.g. the hire page
  const customerPath = from?.startsWith("/customer/") ? from : "/customer/dashboard";
  const isAdminCreating = location.pathname.includes("user-signup");

  const isModeratorCreating = isAdminCreating && user?.role === 'Moderator';

  const roleOptions = isAdminCreating
    ? isModeratorCreating
      ? [{ value: "Worker", label: "Worker" }]
      : [
          { value: "Worker", label: "Worker" },
          { value: "Moderator", label: "Moderator" },
        ]
    : [
      { value: "Worker", label: "Worker" },
      { value: "Customer", label: "Customer" },
    ];

  const [showPasswords, setShowPasswords] = useState({
    current_password: false,
    password: false,
    password_confirmation: false,
  });

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  useEffect(() => {
    if (isAdminCreating) return;
    if (isAuthenticated && user) {
      const role = user.role.toLowerCase();
      switch (role) {
        case "admin":
        case "moderator":
          navigate("/dashboard");
          break;
        case "worker":
          navigate("/worker/jobs");
          break;
        case "customer":
          navigate(customerPath, { replace: true });
          break;
        default:
          break;
      }
    }
  }, [isAuthenticated, user, navigate, isAdminCreating, customerPath]);

  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await signUpAction(prevState, formData);

      if (result.success && result.data?.token) {
        if (!isAdminCreating) {
          // Drop data loaded as a visitor (it has no contact details)
          queryClient.clear();
          login(result.data.token, result.data.user);
          const role = result.data.user.role.toLowerCase();
          if (role === "worker") {
            navigate("/worker");
          } else if (role === "customer") {
            navigate(customerPath, { replace: true });
          } else {
            navigate("/login");
          }
        }
      }

      return result;
    },
    {
      success: false,
      message: "",
      data: null,
      errors: {},
    }
  );

  // ─── Admin / Moderator Panel UI ───
  if (isAdminCreating) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2.5 rounded-xl ${isModeratorCreating ? 'bg-purple-100' : 'bg-blue-100'}`}>
              <UserPlus className={`w-6 h-6 ${isModeratorCreating ? 'text-purple-600' : 'text-blue-600'}`} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {isModeratorCreating ? 'Create Worker Account' : 'Create New Account'}
              </h1>
              <p className="text-sm text-gray-500">
                {isModeratorCreating
                  ? 'Register a new worker into the system'
                  : 'Register a new worker or moderator into the system'}
              </p>
            </div>
          </div>
        </div>

        {/* Success / Error Alert */}
        {state.message && (
          <div
            className={`flex items-center gap-3 p-4 rounded-xl mb-6 border ${
              state.success
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}>
            {state.success ? (
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            ) : (
              <Shield className="w-5 h-5 text-red-600 flex-shrink-0" />
            )}
            <span className="text-sm font-medium">{state.message}</span>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <form action={formAction}>
            {/* Account Info Section */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">1</div>
                <h3 className="text-base font-semibold text-gray-800">Account Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput
                  label="Full Name"
                  name="name"
                  type="text"
                  placeholder="Enter full name"
                  required
                  error={state.errors?.name}
                  icon={User}
                />
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="email@example.com"
                  required
                  error={state.errors?.email}
                  icon={Mail}
                />
              </div>
            </div>

            {/* Contact & Role Section */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">2</div>
                <h3 className="text-base font-semibold text-gray-800">Contact & Role</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+880 1XXX-XXXXXX"
                  error={state.errors?.phone}
                  icon={Phone}
                />
                <FormSelect
                  label="Account Type"
                  name="role"
                  options={roleOptions}
                  placeholder="Select role"
                  required
                  error={state.errors?.role}
                />
              </div>
            </div>

            {/* Security Section */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">3</div>
                <h3 className="text-base font-semibold text-gray-800">Security</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <FormInput
                    label="Password"
                    name="password"
                    type={showPasswords.password ? 'text' : 'password'}
                    placeholder="Create a strong password"
                    required
                    error={state.errors?.password}
                    icon={Lock}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('password')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    {showPasswords.password ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="relative">
                  <FormInput
                    label="Confirm Password"
                    name="password_confirmation"
                    type={showPasswords.password_confirmation ? 'text' : 'password'}
                    placeholder="Re-enter password"
                    required
                    error={state.errors?.password_confirmation}
                    icon={Lock}
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('password_confirmation')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    {showPasswords.password_confirmation ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="p-6 bg-gray-50 flex items-center justify-end gap-3">
              <button
                type="submit"
                disabled={isPending}
                className={`px-8 py-3 rounded-xl text-white font-semibold transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${
                  isModeratorCreating
                    ? 'bg-purple-600 hover:bg-purple-700'
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}>
                {isPending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Create Account
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // ─── Public Signup UI (unchanged) ───
  return (
    <AuthLayout wide>
      <h1 className="text-3xl font-extrabold">Create your account</h1>
      <p className="mb-7 mt-2 text-slate-600">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="font-semibold text-blue-700 hover:underline">
          Log in
        </Link>
      </p>

          {state.message && (
            <div
              role="alert"
              className={`mb-5 rounded-xl p-3 text-sm font-medium ${
                state.success ? "border border-green-200 bg-green-50 text-green-800" : "border border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {state.message}
            </div>
          )}

          <form className="space-y-4" action={formAction}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Full Name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                error={state.errors?.name}
                icon={User}
                defaultValue={state.values?.name}
                autoComplete="name"
              />

              <FormInput
                label="Email Address"
                name="email"
                type="email"
                placeholder="your@email.com"
                required
                error={state.errors?.email}
                icon={Mail}
                defaultValue={state.values?.email}
                autoComplete="email"
              />

              <FormInput
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="01712345678 (11 digits)"
                required
                error={state.errors?.phone}
                icon={Phone}
                defaultValue={state.values?.phone}
                autoComplete="tel"
              />

              <FormSelect
                key={state.values?.role}
                defaultValue={state.values?.role}
                label="I want to"
                name="role"
                options={[
                  { value: "Customer", label: "Hire workers (customer)" },
                  { value: "Worker", label: "Offer my services (worker)" },
                ]}
                placeholder="Choose one"
                required
                error={state.errors?.role}
              />
              <div className='relative'>
                <FormInput
                  label="Password"
                  name="password"
                  type={showPasswords.password ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  required
                  error={state.errors?.password}
                  icon={Lock}
                  autoComplete="new-password"
                />
                {!state.errors?.password && (
                  <p className="mt-1.5 text-sm text-slate-500">
                    8 or more characters with a capital letter, a small letter and a number
                  </p>
                )}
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
              </div>
              <div className='relative'>
                <FormInput
                  label="Confirm Password"
                  name="password_confirmation"
                  type={showPasswords.password_confirmation ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  required
                  error={state.errors?.password_confirmation}
                  icon={Lock}
                  autoComplete="new-password"
                />
                <button
                  type='button'
                  onClick={() => togglePasswordVisibility('password_confirmation')}
                  className='absolute right-3 top-[43px] text-gray-400 hover:text-gray-600'>
                  {showPasswords.password_confirmation ? (
                    <EyeOff className='w-4 h-4' />
                  ) : (
                    <Eye className='w-4 h-4' />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="mt-2 w-full rounded-xl bg-blue-700 py-3 font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
            >
              {isPending ? "Creating your account..." : "Create Account"}
            </button>
          </form>
    </AuthLayout>
  );
};

export default Register;
