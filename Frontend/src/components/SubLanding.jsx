import {
    MessageCircle,
    Zap,
    PenTool,
    UsersRound,
    TrendingUp,
    Disc2,
    CircleCheckBig,
    BookOpen,
    ArrowRight,
    SparklesIcon
} from 'lucide-react'
import CreatorCard from './CreatorCard'
import Profile1 from '../assets/profile-1.jpg'
import Profile2 from '../assets/profile-2.jpg'
import Profile3 from '../assets/profile-3.jpg'


function SubLanding() {

    return (
        <>
            <section className='flex flex-col justify-center items-center bg-gradient-to-br from-white to-violet-100'>
                <section className='mt-5 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8'>
                    {/* Highlighted Feature */}
                    <span className="inline-flex items-center justify-center
                        text-xs bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white 
                        font-semibold px-3 sm:px-4 md:px-5 py-1 rounded-xl 
                        shadow-md">
                        <Zap size={14} className='mr-1' /> Powerful features
                    </span>

                    <br></br>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center">
                        <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">
                            Everything
                        </span> you need.
                    </h1>

                    <p className="text-center text-sm sm:text-base md:text-lg text-gray-500 
                            mt-6 mx-auto max-w-md md:max-w-2xl lg:max-w-3xl leading-relaxed">
                        From writing to publishing to growing your audience, we've got you covered with tools that actually work.
                    </p>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-10 px-4 w-full max-w-7xl'>
                        <div className='flex flex-col items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)] h-48 w-full rounded-xl p-6'>
                            <span className="text-blue-500 bg-blue-50 p-3 h-12 w-12 flex items-center justify-center rounded-md transform transition-transform ease-in-out duration-300 hover:scale-110">
                                <PenTool size={24} className='sm:size-6' />
                            </span>
                            <p className='text-base sm:text-lg font-semibold mt-3'>Write & Express</p>
                            <p className='text-center text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed'>
                                Share your thoughts with our powerful, distraction-free editor designed for creators.
                            </p>
                        </div>

                        <div className='flex flex-col items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)] h-48 w-full rounded-xl p-6'>
                            <span className="text-purple-500 bg-purple-50 p-3 h-12 w-12 flex items-center justify-center rounded-md transform transition-transform ease-in-out duration-300 hover:scale-110">
                                <UsersRound size={24} className='sm:size-6' />
                            </span>
                            <p className='text-base sm:text-lg font-semibold mt-3'>Build Your Community</p>
                            <p className='text-center text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed'>
                                Connect with like-minded readers and writers from around the world.
                            </p>
                        </div>

                        <div className='flex flex-col items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)] h-48 w-full rounded-xl p-6'>
                            <span className="text-green-500 bg-green-50 p-3 h-12 w-12 flex items-center justify-center rounded-md transform transition-transform ease-in-out duration-300 hover:scale-110">
                                <TrendingUp size={24} className='sm:size-6' />
                            </span>
                            <p className='text-base sm:text-lg font-semibold mt-3'>Grow Your Audience</p>
                            <p className='text-center text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed'>
                                Get discovered through our recommendation system and trending algorithms.
                            </p>
                        </div>

                        <div className='flex flex-col items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.2)] h-48 w-full rounded-xl p-6'>
                            <span className="text-orange-500 bg-orange-50 p-3 h-12 w-12 flex items-center justify-center rounded-md transform transition-transform ease-in-out duration-300 hover:scale-110">
                                <Disc2 size={24} className='sm:size-6' />
                            </span>
                            <p className='text-base sm:text-lg font-semibold mt-3'>Track Performance</p>
                            <p className='text-center text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed'>
                                Understand your impact with detailed analytics and engagement metrics.
                            </p>
                        </div>
                    </div>

                </section>

                {/* FOR WRITERS */}
                <section className='my-20 lg:my-30 flex flex-col lg:flex-row justify-center items-center px-4 sm:px-6 lg:px-8 gap-10 lg:gap-20'>

                    <div className='flex flex-col justify-start text-left max-w-md lg:max-w-lg'>
                        <span className="flex items-center w-[120px] justify-center
                                        text-xs bg-gradient-to-r from-yellow-500 to-orange-500 text-white 
                                        font-semibold py-1 rounded-xl 
                                        shadow-md">
                            <PenTool size={14} className='mr-1' /> For Writers
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-5">
                            Share your expertise with the <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">world</span>.
                        </h1>

                        <p className="text-left text-sm sm:text-base md:text-lg text-gray-500 
                            mt-6 leading-relaxed">
                            Whether you're a seasoned professional or just starting out, BlogSpace provides the tools and audience you need to make an impact.
                        </p>

                        <ul className='mt-6'>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Rich text editor with markdown support</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />SEO optimization tools built-in</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Detailed analytics and insights</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Community engagement features</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Cross-platform publishing</li>
                        </ul>

                        <button className="flex items-center w-[140px] justify-center mt-6
                                        text-sm bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white 
                                        font-semibold py-2 rounded-xl 
                                        shadow-md
                                        transform transition-transform ease-in-out duration-300 hover:scale-105">
                            <PenTool size={14} className='mr-1' /> Start Writing
                        </button>

                    </div>

                    <div className='flex justify-center'>
                        <div className='flex flex-col justify-center bg-white rounded-xl shadow-[0_0_10px_rgba(0,0,0,0.2)] p-6 max-w-sm'>
                            <div className='flex items-center pb-4'>
                                <div className='bg-[#6366f1] border-none rounded-full w-10 h-10 flex items-center justify-center mr-3 text-white font-semibold'>
                                    VS
                                </div>
                                <div>
                                    <p className='text-left font-semibold text-base'>Vanessa Simoth</p>
                                    <span className='text-left text-xs text-gray-500'>Tech Writer · 3 min read</span>
                                </div>
                            </div>
                            <h1 className='text-left font-semibold text-xl text-[#333]'>The Future of AI in Web Development</h1>
                            <p className='text-left text-sm text-gray-500 mt-2'>Exploring how artificial intelligence is reshaping the way we build and interact with web applications...</p>
                            <div className='flex flex-row mt-4 gap-2'>
                                <span className='inline-flex items-center justify-center px-3 py-1
                                        text-xs bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white 
                                        font-semibold rounded-xl 
                                        shadow-md
                                        transform transition-transform ease-in-out duration-300 hover:scale-105'>Technology</span>
                                <span className='inline-flex items-center justify-center px-3 py-1
                                        text-xs bg-gradient-to-r from-yellow-500 to-orange-500 text-white 
                                        font-semibold rounded-xl 
                                        shadow-md
                                        transform transition-transform ease-in-out duration-300 hover:scale-105'>AI</span>
                            </div>
                        </div>
                    </div>

                </section>


                {/* FOR READERS */}
                <section className='mt-16 lg:mt-20 mb-20 lg:mb-30 flex flex-col lg:flex-row justify-center items-center px-4 sm:px-6 lg:px-8 gap-10 lg:gap-20'>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 w-full max-w-md lg:max-w-lg">
                        <div className="shadow-[0_0_10px_rgba(0,0,0,0.2)] p-4 rounded-xl">
                            <div>
                                <div className='h-20 w-full bg-gradient-to-br from-blue-400 to-purple-500 rounded-md'></div>
                                <p className='font-semibold text-sm sm:text-base mt-2'>Design Systems 101</p>
                                <span className="text-xs sm:text-sm text-gray-500">Building consistent...</span>
                                <div className='flex items-center gap-2 mt-2'>
                                    <div className='w-6 h-6 text-xs flex justify-center items-center rounded-full bg-orange-400 text-white font-semibold'>ER</div>
                                    <span className="text-xs sm:text-sm text-gray-500">Emma R.</span>
                                </div>
                            </div>
                        </div>
                        <div className="shadow-[0_0_10px_rgba(0,0,0,0.2)] p-4 rounded-xl">
                            <div>
                                <div className='h-20 w-full bg-gradient-to-br from-green-400 to-blue-500 rounded-md'></div>
                                <p className='font-semibold text-sm sm:text-base mt-2'>Startup Journey</p>
                                <span className="text-xs sm:text-sm text-gray-500">From idea to launch...</span>
                                <div className='flex items-center gap-2 mt-2'>
                                    <div className='w-6 h-6 text-xs flex justify-center items-center rounded-full bg-green-400 text-white font-semibold'>MR</div>
                                    <span className="text-xs sm:text-sm text-gray-500">Marcus R.</span>
                                </div>
                            </div>
                        </div>
                        <div className="shadow-[0_0_10px_rgba(0,0,0,0.2)] p-4 rounded-xl">
                            <div>
                                <div className='h-20 w-full bg-gradient-to-br from-orange-400 to-pink-500 rounded-md'></div>
                                <p className='font-semibold text-sm sm:text-base mt-2'>Remote Work Tips</p>
                                <span className="text-xs sm:text-sm text-gray-500">Stay productive...</span>
                                <div className='flex items-center gap-2 mt-2'>
                                    <div className='w-6 h-6 text-xs flex justify-center items-center rounded-full bg-purple-400 text-white font-semibold'>LT</div>
                                    <span className="text-xs sm:text-sm text-gray-500">Laura T.</span>
                                </div>
                            </div>
                        </div>
                        <div className="shadow-[0_0_10px_rgba(0,0,0,0.2)] p-4 rounded-xl">
                            <div>
                                <div className='h-20 w-full bg-gradient-to-br from-purple-400 to-orange-500 rounded-md'></div>
                                <p className='font-semibold text-sm sm:text-base mt-2'>AI & Creativity</p>
                                <span className="text-xs sm:text-sm text-gray-500">Human + AI...</span>
                                <div className='flex items-center gap-2 mt-2'>
                                    <div className='w-6 h-6 text-xs flex justify-center items-center rounded-full bg-pink-400 text-white font-semibold'>DP</div>
                                    <span className="text-xs sm:text-sm text-gray-500">David P.</span>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className='flex flex-col justify-start text-left max-w-md lg:max-w-lg'>
                        <span className="flex items-center w-[120px] justify-center
                                        text-xs bg-gradient-to-r from-yellow-500 to-orange-500 text-white 
                                        font-semibold py-1 rounded-xl 
                                        shadow-md">
                            <BookOpen size={14} className='mr-1' /> For Readers
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-5">
                            Discover stories that <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">matter</span>.
                        </h1>

                        <p className="text-left text-sm sm:text-base md:text-lg text-gray-500 
                            mt-6 leading-relaxed">
                            Find in-depth articles, thought-provoking essays, and practical guides from experts and enthusiasts across every field.
                        </p>

                        <ul className='mt-6'>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Personalized recommendations</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Ad-free reading experience</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Save articles for later</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Follow your favorite writers</li>
                            <li className='flex items-center text-sm sm:text-base my-3'><CircleCheckBig size={20} className='mr-2 text-green-500' />Join meaningful discussions</li>
                        </ul>

                        <button className="flex items-center w-[140px] justify-center mt-6
                                        text-sm border border-gray-300 text-black
                                        font-semibold py-2 rounded-xl 
                                        shadow-md
                                        transform transition-transform ease-in-out duration-300 hover:scale-105">
                            <BookOpen size={14} className='mr-1' /> Start Reading
                        </button>

                    </div>
                </section>

                <section className='mt-16 lg:mt-20 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8'>
                    <span className="flex items-center w-[140px] justify-center mb-6
                                        text-xs bg-gradient-to-r from-yellow-500 to-orange-500 text-white 
                                        font-semibold py-1 rounded-xl 
                                        shadow-md">
                        <MessageCircle size={14} className='mr-1' /> What writers say
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center">
                        Loved by <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">creators</span> worldwide.
                    </h1>

                    <p className="text-center text-sm sm:text-base md:text-lg text-gray-500 
                            mt-6 mx-auto max-w-md md:max-w-2xl lg:max-w-3xl leading-relaxed">
                        Join thousands of writers who have found their voice and built their audience on BlogSpace.
                    </p>

                    <div className='flex justify-center items-center py-10 lg:py-16 w-full'>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-7xl px-4">
                            <CreatorCard
                                content="BlogSpace has transformed the way I write and connect with my audience. The tools and community support are unmatched."
                                bgcolor="orange"
                                profile={Profile1}
                                name="Bob Martin"
                                role="Content Strategist"
                            />

                            <CreatorCard
                                content="I've tried many platforms, but BlogSpace's clean interface and powerful features make writing a joy. Highly recommended!"
                                bgcolor="violet"
                                profile={Profile2}
                                name="Charlie Johnson"
                                role="Lifestyle Blogger"
                            />

                            <CreatorCard
                                content="The analytics dashboard gives me insights I never had before. I can finally understand what resonates with my audience."
                                bgcolor="blue"
                                profile={Profile3}
                                name="Charlie Johnson"
                                role="Entrepreneur"
                            />
                        </div>
                    </div>
                </section>

                <section className='flex flex-col justify-center items-center py-16 lg:py-20 px-4 sm:px-4 lg:px-5'>
                    <span className="bg-violet-500 h-16 w-16 lg:h-18 lg:w-18 rounded-full flex justify-center items-center">
                        <SparklesIcon size={30} className='text-white' />
                    </span>

                    <div className="mt-4 text-center">
                        <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-5xl font-bold">
                            Ready to share your <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">Story</span>?
                        </h1>

                        {/* Responsive Paragraph */}
                        <p className="text-sm sm:text-base md:text-lg text-gray-500 
                            mt-6 mx-auto max-w-md md:max-w-2xl lg:max-w-3xl leading-relaxed">
                            Join our community of writers and readers. Start your journey today — it's completely free to get started.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 py-8">
                            <button className="flex gap-2 items-center justify-center bg-gradient-to-r 
                                                    from-[#6366f1] to-[#8b5cf6] text-white font-semibold 
                                                    px-6 py-2 rounded-lg shadow-md cursor-pointer
                                                    transform transition duration-300 hover:scale-105">
                                Get Started Free <ArrowRight size={16} />
                            </button>
                            <button className="flex items-center justify-center border border-gray-300
                                                    text-black font-semibold px-6 py-2 rounded-lg shadow-md 
                                                    cursor-pointer transform transition duration-300 hover:scale-105">
                                Explore Stories
                            </button>
                        </div>

                        {/* Email section */}
                        <div className='flex flex-col justify-center'>
                            <span className='text-center text-xs sm:text-sm text-gray-500'>No credit card required. Join 50,000+ writers and readers today!</span>
                        </div>
                    </div>
                </section>

            </section>
        </>
    )
}

export default SubLanding
