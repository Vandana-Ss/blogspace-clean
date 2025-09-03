import { UserPlus, User, Mail, Lock } from "lucide-react"
import { Link } from "react-router-dom"
import { useEffect } from "react";

function Signup() {
    useEffect(() => {
        return () => {
            console.log("signup leaving");
        };
    }, []);

    return (
        <>
            {/*<Header />*/}
            <section className="flex flex-col items-center justify-center items-center my-20">
                {/*<span className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] h-15 w-15 lg:h-12 lg:w-12 rounded-full flex justify-center items-center">
                    <SparklesIcon size={25} className='text-white' />
                </span>*/}

                <h1 className="text-3xl lg:text-3xl font-bold sm:text-xl md:text-2xl
                           bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-transparent bg-clip-text">Welcome to BlogSpace</h1>

                <p className="text-xs sm:text-sm md:text-md text-gray-500 mt-1">
                    Join a community of writers and readers.
                </p>

                <div className="flex justify-center items-center flex-col max-w-sm border-1 border-gray-300 rounded-xl shadow-[0_0_10px_rgba(0,0,0,0.1)] p-6 sm:p-8 mt-6 mb-10 w-full">
                    <p className="text-xl flex items-center gap-2
                              sm:text-xl md:text-xl lg:text-xl"><UserPlus size={20} /> Create Account</p>
                    <span className="text-xs mb-5 text-gray-500 sm:text-xs md:text-sm lg:text-md flex justify-center mt-2.5">Signup and start sharing your stories.</span>

                    <form className="bt-1 flex flex-col justify-center my-5">
                        <div>
                            <label className="font-semibold text-sm">
                                Full Name
                            </label>
                            <div className="flex items-center border border-gray-200 focus-within:shadow-[0_0_5px_rgba(139,92,246,0.6)] rounded-lg px-3 py-2 w-64">
                                <User className="text-gray-500 stroke-1 mr-2" size={18} />
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="flex-1 outline-none text-sm md:text-sm sm:text-xs lg:text-md text-gray-600"
                                />
                            </div>
                        </div>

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
                            Create Account
                        </button>
                    </form>

                
                        <div className="flex items-center my-4">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="mx-3 text-xs text-gray-500">OR</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>
                    

                    <Link to="/home"
                        className="flex text-sm items-center justify-center border border-gray-300
                                text-black font-semibold px-6 py-1 rounded-lg shadow-md 
                                cursor-pointer transform transition duration-300 hover:scale-105">
                        Try Demo Account
                    </Link>

                    {/* 👇 Added Already have account section */}
                    <p className="text-xs sm:text-sm text-gray-600 mt-4">
                        Already have an account?{" "}
                        <Link to="/signin" className="text-[#6366f1] font-semibold hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </section>
        </>
    )
}

export default Signup
