import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import { Eye, Heart, Users, MessageSquare, Calendar, BarChart2, Rocket } from "lucide-react";

const stats = [
    { title: "Total Views", value: "15,420", percent: 23.5, subtitle: "+23.5% from last month", icon: <Eye size={20} className="text-gray-400" />, color: "border-gray-200" },
    { title: "Total Likes", value: "3,421", percent: 12.8, subtitle: "+12.8% from last month", icon: <Heart size={20} className="text-gray-400" />, color: "border-gray-200" },
    { title: "Followers", value: "1,247", percent: 12.8, subtitle: "+12.8% from last month", icon: <Users size={20} className="text-gray-400" />, color: "border-gray-200" },
    { title: "Comments", value: "892", subtitle: "Across all posts", icon: <MessageSquare size={20} className="text-gray-400" />, color: "border-gray-200" },
];

const monthlyPerformance = [
    { month: "Jul", views: 2650 },
    { month: "Aug", views: 2890 },
    { month: "Sep", views: 3120 },
    { month: "Oct", views: 3350 },
    { month: "Nov", views: 3580 },
    { month: "Dec", views: 3205 },
];

const keyMetrics = [
    { label: "Articles Published", value: 23 },
    { label: "Average Read Time", value: "6.2 min" },
    { label: "Top Performing Post", value: "Web Dev Future" },
    { label: "This Month Views", value: "3,205" },
];

const topPosts = [
    {
        title: "The Future of Web Development: What's Coming in 2025",
        views: 2845, likes: 245, comments: 18, engagement: 89
    },
    {
        title: "The Art of Minimalist Design in Digital Products",
        views: 2156, likes: 312, comments: 25, engagement: 76
    },
    {
        title: "Understanding Machine Learning: A Beginner's Journey",
        views: 1892, likes: 156, comments: 44, engagement: 68
    },
    {
        title: "Building Sustainable Habits That Actually Stick",
        views: 1654, likes: 189, comments: 32, engagement: 62
    },
    {
        title: "Remote Work Culture: Building Connection in Digital Spaces",
        views: 1423, likes: 203, comments: 19, engagement: 58
    },
];

function StatsPage() {
    return (
        <Layout>
          <div className="min-h-screen bg-gray-100 py-8 px-4 w-full px-20">
            <h1 className="text-xl font-semibold text-gray-800 mb-1">Analytics Dashboard</h1>
            <p className="text-sm text-gray-500 mb-6">Track your content performance and audience growth</p>
            
            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 flex flex-col gap-1 shadow-sm">
                        <div className="flex items-center gap-2 text-gray-500 text-lg">
                            {stat.icon}
                            <span className="font-medium text-gray-700">{stat.title}</span>
                        </div>
                        <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
                        {stat.percent !== undefined && (
                            <span className={`text-xs font-medium ${stat.percent >= 0 ? "text-green-600" : "text-red-600"}`}>
                                {stat.subtitle}
                            </span>
                        )}
                        {stat.percent === undefined && stat.subtitle && (
                            <span className="text-xs text-gray-400">{stat.subtitle}</span>
                        )}
                    </div>
                ))}
            </div>

            {/* Monthly Performance & Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                    <div className="font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <Calendar size={18} className="text-gray-400" /> Monthly Performance
                    </div>
                    <div className="text-xs text-gray-500 mb-2">Views and likes over the past year</div>
                    <ul className="space-y-1">
                        {monthlyPerformance.map((item, idx) => (
                            <li key={idx} className="flex justify-between text-sm text-gray-700">
                                <span>{item.month}</span>
                                <span>{item.views} views</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                    <div className="font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <BarChart2 size={18} className="text-gray-400" /> Key Metrics
                    </div>
                    <div className="text-xs text-gray-500 mb-2">Important performance indicators</div>
                    <ul className="space-y-1">
                        {keyMetrics.map((metric, idx) => (
                            <li key={idx} className="flex justify-between text-sm text-gray-700">
                                <span>{metric.label}</span>
                                <span className="font-medium">{metric.value}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Top Performing Posts */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm mb-6">
                <div className="font-medium text-gray-700 mb-1 flex items-center gap-2">
                    <Rocket size={18} className="text-gray-400" /> Top Performing Posts
                </div>
                <div className="text-xs text-gray-500 mb-2">Your most successful articles</div>
                <div className="space-y-2">
                    {topPosts.map((post, idx) => (
                        <div
                            key={idx}
                            className="rounded border border-gray-200 px-3 py-2 flex flex-col md:flex-row md:items-center justify-between hover:bg-gray-50 transition"
                        >
                            <div>
                                <div className="font-medium text-gray-800 text-sm">{post.title}</div>
                                <div className="text-xs text-gray-500 flex gap-3 mt-1">
                                    <span>{post.views} views</span>
                                    <span>{post.likes} likes</span>
                                    <span>{post.comments} comments</span>
                                </div>
                            </div>
                            <div className="mt-1 md:mt-0">
                                <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-medium text-xs">
                                    {post.engagement}% engagement
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        </Layout>
    );
}

export default StatsPage;