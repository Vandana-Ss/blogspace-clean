function StatsCard({ title, value, subtitle, percent, icon, color }) {
    return (
        <div className={`rounded-xl shadow-md p-6 flex flex-col gap-2 bg-white border-l-8 ${color}`}>
            <div className="flex items-center gap-2">
                {icon && <span className="text-2xl">{icon}</span>}
                <span className="text-lg font-semibold">{title}</span>
            </div>
            <span className="text-3xl font-bold">{value}</span>
            {subtitle && <span className="text-sm text-gray-500">{subtitle}</span>}
            {percent !== undefined && (
                <span className={`text-sm font-medium ${percent >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {percent >= 0 ? "+" : ""}{percent}% from last month
                </span>
            )}
        </div>
    );
}

export default StatsCard;