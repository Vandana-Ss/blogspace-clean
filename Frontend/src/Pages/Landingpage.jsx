import { ArrowRight } from 'lucide-react';
import { Sparkles } from 'lucide-react';
import SubLanding from '../components/SubLanding';
import { Link } from 'react-router-dom';

function LandingPage() {
    return (
        <>

            <section className="flex justify-center items-center min-h-screen bg-gray-100 px-4 py-8 sm:py-12
                                bg-gradient-to-br from-white to-violet-100">
                <div className="text-center w-full max-w-4xl mt-4 sm:mt-8">

                    {/* Responsive Button */}
                    <span className="inline-flex items-center justify-center
                        text-xs bg-gradient-to-r from-yellow-500 to-orange-500 text-white 
                        font-semibold px-3 sm:px-4 md:px-5 py-1 rounded-xl 
                        shadow-md">
                        <Sparkles size={14} className='mr-1' /> Join 50,000+ Writers
                    </span>

                    {/* Responsive Headings */}
                    <div className="mt-6">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold 
                            bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">
                            Where ideas
                        </h1>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mt-2">
                            come to life
                        </h1>

                        {/* Responsive Paragraph */}
                        <p className="text-sm sm:text-base md:text-lg text-gray-500 
                            mt-6 mx-auto max-w-md md:max-w-2xl lg:max-w-3xl leading-relaxed">
                            Share your stories, connect with readers, and build a community around your ideas.
                            BlogSpace is the modern platform for thoughtful writing.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 py-8">
                            <Link
                                to="/signup"
                                className="flex gap-2 items-center justify-center bg-gradient-to-r 
             from-[#6366f1] to-[#8b5cf6] text-white font-semibold 
             px-6 py-2 rounded-lg shadow-md cursor-pointer
             transform transition duration-300 hover:scale-105"
                            >
                                Start Writing Today <ArrowRight size={16} />
                            </Link>
                            <button className="flex items-center justify-center border border-gray-300
                                    text-black font-semibold px-6 py-2 rounded-lg shadow-md 
                                    cursor-pointer transform transition duration-300 hover:scale-105">
                                Explore Stories
                            </button>
                        </div>

                        {/* Email section */}
                        <div className="flex flex-col items-center">
                            <form className='flex flex-col sm:flex-row gap-3 justify-center items-center w-full max-w-md mx-auto'>
                                <input type="email" placeholder="Enter your email"
                                    className="border border-gray-300 rounded-lg 
                                                   px-4 py-2 w-full sm:w-auto flex-1 focus:outline-none
                                                   focus:ring-2 focus:ring-gray-300 focus:border-gray-400
                                                   transition duration-200" />
                                <button className='bg-gradient-to-r text-sm h-10 w-full sm:w-auto
                                    from-[#6366f1] to-[#8b5cf6] text-white font-semibold 
                                    px-6 py-2 rounded-lg shadow-md cursor-pointer
                                    transform transition duration-300 hover:scale-105'>Join Free</button>
                            </form>
                            <span className='text-xs text-gray-500 mt-3'>No credit card required.</span>
                        </div>

                        <div className='grid grid-cols-2 sm:grid-cols-4 gap-6 py-10 mt-12 mx-auto max-w-2xl'>
                            <div className="text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold 
                            bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">50K+</h1>
                                <span className='text-xs sm:text-sm text-gray-500'>Active writers</span>
                            </div>

                            <div className="text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold 
                            bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">2M+</h1>
                                <span className='text-xs sm:text-sm text-gray-500'>Published stories</span>
                            </div>

                            <div className="text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold 
                            bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">15M+</h1>
                                <span className='text-xs sm:text-sm text-gray-500'>Monthly readers</span>
                            </div>

                            <div className="text-center">
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold 
                            bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">95%</h1>
                                <span className='text-xs sm:text-sm text-gray-500'>Writer Satisfaction</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <SubLanding />
        </>
    );
}

export default LandingPage;
