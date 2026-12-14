import { FiMail, FiLock, FiShield, FiArrowLeft } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

import { useFormik } from "formik";
import * as Yup from "yup";

import { useAppDispatch, useAppSelector } from "../Redux/reduxHooks";
import { loginUser } from "../Redux/authSlice";

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Please enter a valid email address.")
    .required("Email is required."),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters.")
    .max(30, "Password cannot exceed 30 characters.")
    .required("Password is required."),
});

interface FormValues {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { loading } = useAppSelector((state) => state.auth);

  const formik = useFormik<FormValues>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginSchema,

    onSubmit: async (values) => {
      try {
        await dispatch(
          loginUser({
            email: values.email,
            password: values.password,
          }),
        ).unwrap();

        navigate("/");
      } catch (error: unknown) {
        const errorCode =
          typeof error === "string"
            ? error
            : (error as { code?: string })?.code;

        const firebaseErrorCodes: Record<string, string> = {
          "auth/invalid-email": "Please enter a valid email address.",
          "auth/user-not-found": "No account found with this email.",
          "auth/wrong-password": "Incorrect password.",
          "auth/invalid-credential": "Invalid email or password.",
          "auth/operation-not-allowed":
            "This operation is currently not allowed.",
          "auth/network-request-failed":
            "Network error. Please check your internet connection.",
          "auth/too-many-requests":
            "Too many attempts. Please try again later.",
          "auth/internal-error": "Something went wrong. Please try again.",
        };

        formik.setStatus(
          firebaseErrorCodes[errorCode || ""] ||
            "Login failed. Please try again.",
        );
      }
    },
  });

  return (
    <main className='relative min-h-screen overflow-hidden bg-slate-50 flex items-center justify-center px-6 py-12'>
      {/* Background Decorations */}
      <div className='absolute -top-40 -right-40 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl' />
      <div className='absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl' />

      <div className='relative z-10 w-full max-w-md'>
        {/* Back Home */}
        <Link
          to='/'
          className='inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition mb-8'
        >
          <FiArrowLeft />
          Back to Home
        </Link>

        {/* Login Card */}
        <div className='bg-white/90 backdrop-blur-xl border border-white rounded-3xl shadow-2xl shadow-blue-900/5 p-7 sm:p-10'>
          {/* Header */}
          <div className='flex flex-col items-center text-center mb-8'>
            <div className='w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5'>
              <FiShield size={32} />
            </div>

            <h1 className='text-3xl font-bold text-slate-900 mb-3'>
              Welcome Back
            </h1>

            <p className='text-slate-500 text-sm leading-6'>
              Sign in to your account to continue.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className='space-y-5'>
            {/* Email */}
            <div>
              <label
                htmlFor='email'
                className='block text-sm font-semibold text-slate-700 mb-2'
              >
                Email Address
              </label>

              <div className='relative'>
                <FiMail className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                <input
                  id='email'
                  type='email'
                  name='email'
                  placeholder='name@example.com'
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className='w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition'
                />
              </div>

              {formik.touched.email && formik.errors.email && (
                <p className='text-red-500 text-xs mt-2'>
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor='password'
                className='block text-sm font-semibold text-slate-700 mb-2'
              >
                Password
              </label>

              <div className='relative'>
                <FiLock className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                <input
                  id='password'
                  type='password'
                  name='password'
                  placeholder='Enter your password'
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className='w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition'
                />
              </div>

              {formik.touched.password && formik.errors.password && (
                <p className='text-red-500 text-xs mt-2'>
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* Firebase Error */}
            {formik.status && (
              <div
                role='alert'
                className='p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm'
              >
                {formik.status}
              </div>
            )}

            {/* Submit Button */}
            <button
              type='submit'
              disabled={loading}
              className='w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed'
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <div className='mt-8 pt-6 border-t border-slate-100 text-center'>
            <p className='text-sm text-slate-500'>
              Don't have an account?{" "}
              <Link
                to='/SignupPage'
                className='font-semibold text-blue-600 hover:text-blue-700 transition'
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Text */}
        <p className='text-center text-xs text-slate-400 mt-6'>
          Secure authentication powered by Firebase.
        </p>
      </div>
    </main>
  );
};

export default Login;
