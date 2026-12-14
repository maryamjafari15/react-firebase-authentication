import { Link } from "react-router-dom";
import { FiArrowRight, FiShield, FiUserPlus, FiLogIn } from "react-icons/fi";

const Home: React.FC = () => {
  return (
    <main className='relative min-h-screen overflow-hidden bg-slate-50 flex flex-col'>
      {/* Background Decorations */}
      <div className='absolute -top-40 -right-40 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl' />
      <div className='absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl' />

      {/* Navbar */}
      <header className='relative z-10 flex items-center justify-between px-6 sm:px-12 py-6 max-w-7xl w-full mx-auto'>
        <Link to='/' className='flex items-center gap-2'>
          <div className='w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white'>
            <FiShield size={22} />
          </div>
          <span className='text-xl font-bold text-slate-800'>AuthFlow</span>
        </Link>

        <Link
          to='/LoginPage'
          className='text-sm font-semibold text-slate-600 hover:text-blue-600 transition'
        >
          Sign in
        </Link>
      </header>

      {/* Main Content */}
      <section className='relative z-10 flex-1 flex items-center justify-center px-6 py-12'>
        <div className='max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center'>
          {/* Hero Content */}
          <div className='text-center md:text-left'>
            <span className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6'>
              <FiShield />
              Simple & Secure Authentication
            </span>

            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6'>
              Welcome to a
              <span className='block text-blue-600'>Better Experience.</span>
            </h1>

            <p className='text-slate-500 text-base sm:text-lg leading-8 max-w-lg mx-auto md:mx-0 mb-8'>
              Create your account or sign in to get started. Enjoy a simple and
              secure way to access your account.
            </p>

            <div className='flex flex-col sm:flex-row gap-4 justify-center md:justify-start'>
              <Link
                to='/SignupPage'
                className='flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300'
              >
                <FiUserPlus size={19} />
                Create Account
                <FiArrowRight />
              </Link>

              <Link
                to='/LoginPage'
                className='flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-slate-700 font-semibold border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all duration-300'
              >
                <FiLogIn size={19} />
                Sign In
              </Link>
            </div>
          </div>

          {/* Welcome Card */}
          <div className='flex justify-center'>
            <div className='w-full max-w-md bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-2xl shadow-blue-900/5 p-8 sm:p-10'>
              <div className='w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-7'>
                <FiShield size={32} />
              </div>

              <h2 className='text-2xl font-bold text-slate-800 mb-3'>
                Get Started Today
              </h2>

              <p className='text-slate-500 leading-7 mb-8'>
                Join us and create your personal account in just a few simple
                steps.
              </p>

              <div className='space-y-5'>
                <div className='flex items-center gap-4'>
                  <div className='w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center'>
                    <FiUserPlus size={20} />
                  </div>
                  <div>
                    <h3 className='font-semibold text-slate-800'>
                      Quick Registration
                    </h3>
                    <p className='text-sm text-slate-400'>
                      Create your account easily.
                    </p>
                  </div>
                </div>

                <div className='flex items-center gap-4'>
                  <div className='w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center'>
                    <FiShield size={20} />
                  </div>
                  <div>
                    <h3 className='font-semibold text-slate-800'>
                      Secure Access
                    </h3>
                    <p className='text-sm text-slate-400'>
                      Sign in with your credentials.
                    </p>
                  </div>
                </div>
              </div>

              <div className='mt-9 pt-6 border-t border-slate-100 text-center'>
                <p className='text-xs text-slate-400'>
                  Simple, secure and user-friendly authentication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='relative z-10 py-6 text-center text-sm text-slate-400'>
        © {new Date().getFullYear()} AuthFlow. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
