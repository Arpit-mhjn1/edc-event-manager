import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showResetHint, setShowResetHint] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard/events');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-between p-4 sm:p-6 lg:p-10">
      <div className="max-w-5xl w-full mx-auto my-auto bg-white rounded-3xl shadow-2xl border border-gray-200/70 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left Brand Showcase Panel */}
        <div className="bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900 text-white p-8 sm:p-12 flex flex-col justify-between gap-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid opacity-45 pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-primary-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between gap-4">
            <BrandLogo
              variant="dark"
              subtitle="Campus Event & EDC Management Portal"
              showSubtitle={true}
            />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-primary-400 transition-colors shrink-0"
            >
              <ArrowLeft size={14} /> Home
            </Link>
          </div>

          <div className="relative z-10 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-primary-300 text-xs font-semibold">
              <Sparkles size={13} /> AGC Student &amp; Organizer Hub
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Build. Pitch.<br />
              <span className="text-primary-400">Launch Together.</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Access upcoming hackathons, workshops, event passes, and verified PDF certificates inside one unified portal.
            </p>
          </div>

          <div className="relative z-10 space-y-2.5 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm text-xs sm:text-sm text-gray-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-primary-400 shrink-0" />
              <span>Instant registration &amp; UPI ticket verification</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={15} className="text-primary-400 shrink-0" />
              <span>Download official signed PDF certificates</span>
            </div>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                Welcome Back
              </h2>
              <p className="mt-1.5 text-sm text-gray-500">
                Sign in to your <span className="font-semibold text-gray-700">CampusSync</span> account
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {error && (
                <div className="bg-red-50 text-red-600 p-3.5 rounded-xl text-sm border border-red-100">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      required
                      className="appearance-none block w-full pl-11 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-gray-50/50 focus:bg-white"
                      placeholder="student@college.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <button
                      type="button"
                      onClick={() => setShowResetHint((prev) => !prev)}
                      className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="password"
                      required
                      className="appearance-none block w-full pl-11 pr-3 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-gray-50/50 focus:bg-white"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {showResetHint && (
                    <p className="mt-2 text-xs text-gray-500 bg-primary-50 border border-primary-100 rounded-lg p-2.5">
                      Please contact the EDC team at <strong>edcellagc@gmail.com</strong> for account password resets.
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all shadow-md hover:shadow-lg disabled:opacity-70"
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center">
                    Sign in
                    <LogIn className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-600 pt-2">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-gray-500 pt-6">
        &copy; {new Date().getFullYear()} Arpit Website &amp; App Studio
      </footer>
    </div>
  );
};

export default Login;
