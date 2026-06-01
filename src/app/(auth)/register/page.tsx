"use client";

import { signIn } from "@/auth"
import { useState } from "react";
import { motion } from "framer-motion";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex flex-col min-h-screen items-center justify-center overflow-hidden"
    >
      <section className="flex box-border justify-center items-center mt-20 mb-20">
        <div className="bg-[var(--color-primary)] rounded-2xl flex max-w-3xl p-5 items-center">
          <div className="md:w-1/2 px-8">

            <h2 className="font-bold text-3xl text-[var(--color-text)]">
              Register
            </h2>
            <p className="text-sm mt-4 text-[var(--color-text)]">
              Create your account and start your journey.
            </p>

            <form className="flex flex-col gap-4">

              <input
                className="p-2 mt-6 rounded-xl border border-[var(--color-text)] placeholder-[var(--color-text)]"
                type="text"
                placeholder="Username"
              />

              <input
                className="p-2 rounded-xl border border-[var(--color-text)] placeholder-[var(--color-text)]"
                type="email"
                placeholder="Email"
              />

              <div className="relative">
                <input
                  className="p-2 rounded-xl border w-full border-[var(--color-text)] placeholder-[var(--color-text)] pr-10"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                />
                <span
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none"
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>

              <div className="relative">
                <input
                  className="p-2 rounded-xl border w-full border-[var(--color-text)] placeholder-[var(--color-text)] pr-10"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                />
                <span
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none"
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </span>
              </div>

              <button
                className="bg-[#002D74] text-white py-2 rounded-xl hover:scale-105 duration-300 hover:bg-[#206ab1] font-medium mt-2"
                type="submit"
              >
                Create account
              </button>
            </form>

            <div className="mt-8 text-sm flex justify-between items-center">
              <p className="text-[var(--color-text)]">
                Already have an account?
              </p>
              <a
                href="/login"
                className="text-[#002D74] font-semibold hover:underline"
              >
                Login
              </a>
            </div>

          </div>

          <div className="md:block hidden w-1/2">
            <img
              className="rounded-2xl max-h-[1600px]"
              src="img2.png"
              alt="register illustration"
            />
          </div>
        </div>
      </section>

      <img
        className="absolute left-0 bottom-0 w-[550px] h-[550px] pointer-events-none transform-1"
        src="a1.avif"
        alt=""
      />
    </motion.div>
  );
}
