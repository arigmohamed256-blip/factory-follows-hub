import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../services/supabase";

export default function Login() {

  const navigation = useNavigate();

  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const validator = Yup.object({

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    password: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("Password is required"),

  });

  async function loginSubmit(values) {

    setErrorMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({

      email: values.email,
      password: values.password,

    });

    setLoading(false);

    if (error) {

      setErrorMessage(error.message);

    } else {

      navigation("/");

    }
  }

  const formData = useFormik({

    initialValues: {

      email: "",
      password: "",

    },

    validationSchema: validator,

    onSubmit: loginSubmit,

  });

  return (
    <>
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4 py-10">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>

        {/* Card */}
        <div className="relative w-full max-w-md bg-[#1E293B]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

          {/* Logo */}
          <div className="flex justify-center mb-5">

            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">

              F

            </div>

          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-center text-white">
            Welcome Back
          </h1>

          <p className="text-center text-[#CBD5E1] mt-2 mb-8">
            Sign in to Factory Fellows Hub
          </p>

          {/* Error Message */}
          {errorMessage ? (

            <div className="bg-red-500/10 border border-red-500/40 text-red-300 p-3 rounded-xl mb-5 text-sm">

              {errorMessage}

            </div>

          ) : null}

          {/* Form */}
          <form
            onSubmit={formData.handleSubmit}
            className="space-y-5"
          >

            {/* Email */}
            <div>

              <label className="text-[#CBD5E1] text-sm mb-2 block">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.values.email}
                onChange={formData.handleChange}
                onBlur={formData.handleBlur}
                placeholder="john@example.com"
                className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
              />

              {formData.errors.email &&
              formData.touched.email ? (

                <p className="text-red-400 text-sm mt-1">
                  {formData.errors.email}
                </p>

              ) : null}

            </div>

            {/* Password */}
            <div>

              <div className="flex justify-between items-center mb-2">

                <label className="text-[#CBD5E1] text-sm">
                  Password
                </label>

                <span className="text-cyan-400 text-sm hover:underline cursor-pointer">

                  Forgot Password?

                </span>

              </div>

              <input
                type="password"
                name="password"
                value={formData.values.password}
                onChange={formData.handleChange}
                onBlur={formData.handleBlur}
                placeholder="••••••••"
                className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
              />

              {formData.errors.password &&
              formData.touched.password ? (

                <p className="text-red-400 text-sm mt-1">
                  {formData.errors.password}
                </p>

              ) : null}

            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm text-[#CBD5E1] cursor-pointer">

                <input
                  type="checkbox"
                  className="accent-cyan-400 w-4 h-4"
                />

                Remember me

              </label>

            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-white font-semibold text-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:scale-[1.02] transition-all duration-300 shadow-lg disabled:opacity-70"
            >

              {loading ? "Signing In..." : "Sign In"}

            </button>

            {/* Divider */}
            <div className="flex items-center gap-3">

              <div className="flex-1 h-px bg-[#334155]"></div>

              <span className="text-[#6B7280] text-sm">
                OR
              </span>

              <div className="flex-1 h-px bg-[#334155]"></div>

            </div>

            {/* Google Login */}
            <button
              type="button"
              className="w-full border border-[#334155] bg-[#0F172A] hover:bg-[#1E293B] text-white py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-3"
            >

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="w-5 h-5"
              >
                <path
                  fill="#FFC107"
                  d="M43.611 20.083H42V20H24v8h11.303C33.659 32.657 29.244 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                />
              </svg>

              Continue with Google

            </button>

            {/* Footer */}
            <p className="text-center text-[#6B7280] text-sm">

              Don’t have an account?{" "}

              <span
                onClick={() => navigation("/register")}
                className="text-cyan-400 hover:underline cursor-pointer"
              >

                Create one

              </span>

            </p>

          </form>
        </div>
      </div>
    </>
  );
}