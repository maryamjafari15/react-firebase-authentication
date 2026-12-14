import { FiUser, FiMail, FiLock, FiShield, FiArrowLeft } from "react-icons/fi";

import { Link, useNavigate } from "react-router-dom";

import { useFormik } from "formik";
import * as Yup from "yup";

import { useAppDispatch, useAppSelector } from "../Redux/reduxHooks";
import { registerUser } from "../Redux/authSlice";

const SignupSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, "Username must be at least 3 characters.")
    .max(30, "Username cannot exceed 30 characters.")
    .required("Username is required."),

  email: Yup.string()
    .email("Please enter a valid email address.")
    .required("Email is required."),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters.")
    .max(30, "Password cannot exceed 30 characters.")
    .required("Password is required."),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords do not match.")
    .required("Please confirm your password."),
});

interface FormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { loading } = useAppSelector((state) => state.auth);

  const formik = useFormik<FormValues>({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: SignupSchema,

    onSubmit: async (values) => {
      try {
        await dispatch(
          registerUser({
            email: values.email,
            password: values.password,
          }),
        ).unwrap();

        navigate("/LoginPage", {
          state: { message: "Account created successfully! Please sign in." },
        });
      } catch (error: unknown) {
        const errorCode =
          typeof error === "string"
            ? error
            : (error as { code?: string })?.code;

        const firebaseErrorCodes: Record<string, string> = {
          "auth/email-already-in-use":
            "This email address is already registered.",

          "auth/weak-password": "Password must be at least 6 characters.",

          "auth/invalid-email": "Please enter a valid email address.",

          "auth/operation-not-allowed": "Registration is currently disabled.",

          "auth/network-request-failed":
            "Network error. Please check your internet connection.",

          "auth/too-many-requests":
            "Too many attempts. Please try again later.",

          "auth/internal-error": "Something went wrong. Please try again.",
        };

        formik.setStatus(
          firebaseErrorCodes[errorCode || ""] ||
            "Registration failed. Please try again.",
        );
      }
    },
  });

  const inputClass =
    "w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition";

  const renderError = (field: keyof FormValues) => {
    const error = formik.errors[field];
    const touched = formik.touched[field];

    return touched && error ? (
      <p className='text-red-500 text-xs mt-2'>{error}</p>
    ) : null;
  };

  return (
    <main className='relative min-h-screen overflow-hidden bg-slate-50 flex items-center justify-center px-6 py-10'>
      {/* Background Decorations */}
      <div className='absolute -top-40 -right-40 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl' />
      <div className='absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl' />

      <div className='relative z-10 w-full max-w-md'>
        {/* Back Home */}
        <Link
          to='/'
          className='inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition mb-6'
        >
          <FiArrowLeft />
          Back to Home
        </Link>

        {/* Signup Card */}
        <div className='bg-white/90 backdrop-blur-xl border border-white rounded-3xl shadow-2xl shadow-blue-900/5 p-7 sm:p-10'>
          {/* Header */}
          <div className='flex flex-col items-center text-center mb-8'>
            <div className='w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5'>
              <FiShield size={32} />
            </div>

            <h1 className='text-3xl font-bold text-slate-900 mb-3'>
              Create Account
            </h1>

            <p className='text-slate-500 text-sm leading-6'>
              Join us by creating your personal account.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={formik.handleSubmit} className='space-y-5'>
            {/* Username */}
            <div>
              <label
                htmlFor='username'
                className='block text-sm font-semibold text-slate-700 mb-2'
              >
                Username
              </label>

              <div className='relative'>
                <FiUser className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                <input
                  id='username'
                  type='text'
                  name='username'
                  placeholder='Enter your username'
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass}
                />
              </div>

              {renderError("username")}
            </div>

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
                  className={inputClass}
                />
              </div>

              {renderError("email")}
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
                  placeholder='Create a password'
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass}
                />
              </div>

              {renderError("password")}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor='confirmPassword'
                className='block text-sm font-semibold text-slate-700 mb-2'
              >
                Confirm Password
              </label>

              <div className='relative'>
                <FiLock className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400' />

                <input
                  id='confirmPassword'
                  type='password'
                  name='confirmPassword'
                  placeholder='Confirm your password'
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass}
                />
              </div>

              {renderError("confirmPassword")}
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
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Footer */}
          <div className='mt-8 pt-6 border-t border-slate-100 text-center'>
            <p className='text-sm text-slate-500'>
              Already have an account?{" "}
              <Link
                to='/LoginPage'
                className='font-semibold text-blue-600 hover:text-blue-700 transition'
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <p className='text-center text-xs text-slate-400 mt-6'>
          Secure authentication powered by Firebase.
        </p>
      </div>
    </main>
  );
};

export default Signup;
