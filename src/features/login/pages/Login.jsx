import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import logo from "../../../assets/logo.png";

const Login = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Minimum 6 characters")
        .required("Password is required"),
    }),

    onSubmit: (values) => {
      console.log("Login Data:", values);

      localStorage.setItem("token", "demo-token");

      window.location.href = "/";
    },
  });

  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4F46E5]"
    >
      <div
        className="w-[360px] p-6 rounded-2xl
        bg-white/10 backdrop-blur-md border border-white/20 shadow-xl"
      >
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="logo" className="w-12 h-12 mb-2" />
          <h2 className="text-white text-lg font-semibold">Welcome Back</h2>
          <p className="text-indigo-200 text-xs">Login to your workspace</p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full px-3 py-2 rounded-lg
                bg-white/10 border border-white/20
                text-white text-sm placeholder-indigo-200
                outline-none focus:ring-2 focus:ring-indigo-400/40"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-400 text-xs mt-1">{formik.errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className="w-full px-3 py-2 rounded-lg
                bg-white/10 border border-white/20
                text-white text-sm placeholder-indigo-200
                outline-none focus:ring-2 focus:ring-indigo-400/40"
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-400 text-xs mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 rounded-lg
              bg-gradient-to-r from-indigo-500 to-purple-500
              text-white text-sm font-semibold
              hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-xs text-indigo-200 mt-4">
          Don’t have an account?{" "}
          <span className="underline cursor-pointer">Sign up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
