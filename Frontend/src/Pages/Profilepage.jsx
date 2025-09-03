import { MapPin, Calendar, Edit2, FileText } from "lucide-react";
import Layout from "../components/Layout";

function ProfilePage() {
    const user = {
        name: "Demo User",
        bio: "Passionate writer and technology enthusiast. I love sharing insights about web development, design, and the future of tech.",
        location: "San Francisco, CA",
        memberSince: "Dec 2023",
        followers: 1247,
        following: 156,
        posts: 23,
        likes: 3421,
        interests: ["Technology", "Web Development", "Design", "AI", "Startup"],
        avatar: "https://randomuser.me/api/portraits/men/32.jpg", // Replace with your avatar URL
    };

    const posts = [
        {
            title: "The Future of Web Development",
            date: "Dec 15",
            likes: 245,
            comments: 18,
        },
        {
            title: "Building Sustainable Habits",
            date: "Dec 10",
            likes: 189,
            comments: 32,
        },
        {
            title: "Minimalist Design Principles",
            date: "Dec 5",
            likes: 156,
            comments: 12,
        },
    ];

    return (
        <Layout>
            <div className="min-h-screen bg-gray-50 py-8 px-2">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row gap-6 items-center mb-8">
                <img
                    src={user.avatar}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border border-gray-200"
                />
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-semibold text-gray-800">{user.name}</h2>
                        <button className="flex items-center gap-2 px-3 py-1 rounded border border-gray-200 bg-gray-50 text-sm text-gray-700 hover:bg-gray-100 transition">
                            <Edit2 size={16} /> Edit Profile
                        </button>
                    </div>
                    <p className="text-gray-500 mt-1">{user.bio}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                        <span className="flex items-center gap-1">
                            <MapPin size={16} /> {user.location}
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar size={16} /> Member since {user.memberSince}
                        </span>
                    </div>
                    <div className="flex gap-8 mt-4 text-center">
                        <div>
                            <div className="font-semibold text-gray-800">{user.followers}</div>
                            <div className="text-xs text-gray-500">Followers</div>
                        </div>
                        <div>
                            <div className="font-semibold text-gray-800">{user.following}</div>
                            <div className="text-xs text-gray-500">Following</div>
                        </div>
                        <div>
                            <div className="font-semibold text-gray-800">{user.posts}</div>
                            <div className="text-xs text-gray-500">Posts</div>
                        </div>
                        <div>
                            <div className="font-semibold text-gray-800">{user.likes}</div>
                            <div className="text-xs text-gray-500">Likes</div>
                        </div>
                    </div>
                    <div className="mt-4">
                        <div className="font-semibold text-sm text-gray-700 mb-1">Interests</div>
                        <div className="flex flex-wrap gap-2">
                            {user.interests.map((interest, idx) => (
                                <span key={idx} className="px-2 py-0.5 rounded bg-gray-100 text-xs text-gray-700 border border-gray-200">
                                    {interest}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-1 font-semibold text-gray-700">
                    <FileText size={18} /> Recent Posts
                </div>
                <div className="text-sm text-gray-500 mb-4">Your latest articles and stories</div>
                <div className="divide-y divide-gray-100">
                    {posts.map((post, idx) => (
                        <div key={idx} className="py-3 flex flex-col md:flex-row md:items-center justify-between">
                            <div>
                                <div className="font-medium text-gray-800">{post.title}</div>
                                <div className="text-xs text-gray-500">Published on {post.date}</div>
                            </div>
                            <div className="flex gap-6 mt-2 md:mt-0 text-xs text-gray-500">
                                <span>{post.likes} likes</span>
                                <span>{post.comments} comments</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        </Layout>
    );
}

export default ProfilePage;