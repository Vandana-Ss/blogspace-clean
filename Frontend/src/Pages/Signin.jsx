import { SparklesIcon, LogIn, Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

function Signin() {
    return (
        <>
            <Header />
            <section className="flex flex-col items-center justify-center items-center my-20">
                {/*<span className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] h-16 w-16 lg:h-15 lg:w-15 rounded-full flex justify-center items-center">
                    <SparklesIcon size={30} className='text-white' />
                </span>*/}

                <h1 className="text-3xl lg:text-3xl font-bold sm:text-2xl md:text-3xl
                           bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-transparent bg-clip-text">
                    Welcome Back
                </h1>

                <p className="text-xs sm:text-sm md:text-md text-gray-500 mt-1">
                    Sign in to continue your journey.
                </p>

                <div className="flex justify-center items-center flex-col max-w-sm border border-gray-300 rounded-xl shadow-[0_0_10px_rgba(0,0,0,0.1)] p-6 sm:p-8 mt-6 mb-10 w-full">
                    <p className="text-xl flex items-center gap-2 sm:text-xl md:text-xl lg:text-xl">
                        <LogIn size={20} /> Sign In
                    </p>
                    <span className="text-xs mb-5 text-gray-500 sm:text-xs md:text-sm lg:text-md flex justify-center mt-2.5">
                        Enter your credentials to access your account.
                    </span>

                    <form className="bt-1 flex flex-col justify-center my-5">
                        <div className="my-3">
                            <label className="font-semibold text-sm">
                                Email
                            </label>
                            <div className="flex items-center border border-gray-200 focus-within:shadow-[0_0_5px_rgba(139,92,246,0.6)] rounded-lg px-3 py-2 w-64">
                                <Mail className="text-gray-500 stroke-1 mr-2" size={18} />
                                <input
                                    type="text"
                                    placeholder="Enter your email"
                                    className="flex-1 outline-none text-sm md:text-sm sm:text-xs lg:text-md text-gray-600"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="font-semibold text-sm">
                                Password
                            </label>
                            <div className="flex items-center border border-gray-200 focus-within:shadow-[0_0_5px_rgba(139,92,246,0.6)] rounded-lg px-3 py-2 w-64">
                                <Lock className="text-gray-500 stroke-1 mr-2" size={18} />
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    className="flex-1 outline-none text-sm md:text-sm sm:text-xs lg:text-md text-gray-600"
                                />
                            </div>
                        </div>

                        <button className="flex gap-2 mt-8 text-sm items-center justify-center bg-gradient-to-r 
                                    from-[#6366f1] to-[#8b5cf6] text-white font-semibold 
                                    px-6 py-1 rounded-lg shadow-md cursor-pointer
                                    transform transition duration-300 hover:scale-105">
                            Sign In
                        </button>

                        <div className="flex items-center my-4">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="mx-3 text-xs text-gray-500">OR</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        <Link to="/"
                         className="flex text-sm items-center justify-center border border-gray-300
                                    text-black font-semibold px-6 py-1 rounded-lg shadow-md 
                                    cursor-pointer transform transition duration-300 hover:scale-105">
                            Try Demo Account
                        </Link>
                    </form>

                    {/* Switch to Signup */}
                    <p className="text-xs sm:text-sm text-gray-500 mt-4">
                        Don’t have an account?{" "}
                        <Link to="/signup" className="text-[#6366f1] font-semibold hover:underline">
                            Sign up
                        </Link>
                    </p>
                </div>
            </section>
        </>
    )
}

export default Signin;
