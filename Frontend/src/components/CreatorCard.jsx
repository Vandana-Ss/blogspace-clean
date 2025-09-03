import { Star } from "lucide-react"

function CreatorCard({ content, profile, name, role, bgcolor }) {
    return (
        <>
            <div className="shadow-[0_0_10px_rgba(0,0,0,0.2)] p-4 sm:p-6 rounded-xl flex flex-col items-start justify-center h-full">
                {/* Stars aligned left */}
                <span className="flex gap-1">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 stroke-yellow-300 fill-yellow-300" />
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 stroke-yellow-300 fill-yellow-300" />
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 stroke-yellow-300 fill-yellow-300" />
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 stroke-yellow-300 fill-yellow-300" />
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 stroke-yellow-300 fill-yellow-300" />
                </span>

                {/* Quote */}
                <p className="text-sm sm:text-base text-gray-500 italic pt-4 sm:pt-5 leading-relaxed sm:leading-loose">"{content}"</p>

                {/* Profile */}
                <div className="flex gap-3 items-center pt-4 sm:pt-5">
                    <div className="flex justify-center items-center h-8 w-8 sm:h-10 sm:w-10 rounded-full">
                        <img src={profile} alt={`${name}'s profile`} className="h-full w-full rounded-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm sm:text-base font-semibold">{name}</p>
                        <span className="text-xs sm:text-sm text-gray-500">{role}</span>
                    </div>
                </div>
            </div>

        </>
    )
}

export default CreatorCard