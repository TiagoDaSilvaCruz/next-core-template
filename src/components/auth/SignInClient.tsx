"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useEffect } from "react";

export default function SignInClient() {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);
    

    return (
        <motion.div
        initial={ mounted ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        >

        <section className="flex box-border justify-center items-center mt-20 mb-20">
            <div className="bg-[var(--color-primary)] rounded-2xl flex max-w-3xl p-5 items-center">
                <div className="md:w-1/2 px-8">

                    <h2 className="font-bold text-3xl text-[var(--color-text)]">Sign In</h2>
                    <p className="text-sm mt-4 text-[var(--color-text)]">Welcome back! Continue your story.</p>

                    <form action="" className="flex flex-col gap-4">

                        <input className="p-2 mt-8 rounded-xl border border-[var(--color-text)] placeholder-[var(--color-text)]" type="email" name="email" placeholder="Email"/>

                        <div className="relative">
                            <input className="p-2 rounded-xl border w-full border-[var(--color-text)] placeholder-[var(--color-text)]" type={showPassword ? "text" : "password"} placeholder="Password" />
                            <span
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer select-none"
                                >
                                {showPassword ? "🙈" : "👁️"}
                            </span>

                        </div>
                        
                        <button className="bg-[#002D74] text-white py-2 rounded-xl hover:scale-105 duration-300 hover:bg-[#206ab1] font-medium" type="submit">Login</button>
                    </form>

                    <div className="mt-6  items-center text-[var(--color-text)] gap-4">
                        <hr className="border-[var(--color-text)]" />
                        <p className="text-center text-sm">OR</p>
                        <hr className="border-[var(--color-text)]" />
                    </div>



                    <button
                        type="button"
                        onClick={() => signIn("google")}
                        className="bg-white border py-2 w-full rounded-xl mt-5 flex justify-center items-center text-sm hover:scale-105 duration-300 hover:bg-[#60a8bc4f] font-medium"
                        >
                        <svg className="mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="25px">
                            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                        </svg>

                        Login with Google
                    </button>

                    <button
                        type="button"
                        onClick={() => signIn("github")}
                        className="bg-white border py-2 w-full rounded-xl mt-5 flex justify-center items-center text-sm hover:scale-105 duration-300 hover:bg-[#60a8bc4f] font-medium"
                        >
                        <img className="mr-3" width="25px" height="25px"  src="github.png" alt="GitHub Icon" />

                        Login with GitHub
                    </button>

                    <div className="mt-10 text-sm border-b color-[var(--color-text)] border-[var(--color-text)] py-5 playfair tooltip"><a className="color-[var(--color-text)]" href="/ForgetPassword">Forgot your password?</a></div>

                    <div className="mt-4 text-sm flex justify-between items-center container-mr">
                        <p className="mr-3 md:mr-0 text-[var(--color-text)]">If you don't have an account..</p>
                        <button onClick={() => router.push("/register")} className="hover:border register text-white bg-[#002D74] hover:border-gray-400 rounded-xl py-2 px-5 hover:scale-110 hover:bg-[#002c7424] font-semibold duration-300">Register</button>
                    </div>

                </div>

                <div className="md:block hidden w-1/2">
                    <img className="rounded-2xl max-h-[1600px]" src="imgOut.png" alt="login form image" />
                </div>
            </div>
        </section>

    </motion.div>

  );
}
