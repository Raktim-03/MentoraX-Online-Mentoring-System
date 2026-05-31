import {
    LuUsers,
    LuUserCheck,
    LuCalendar,
    LuFileText,
    LuTrendingUp
} from "react-icons/lu";

function StatsCard({ title, value, increase }){

    const icons = {

        "Total Mentors" : <LuUsers size={26}/>,

        "Total Mentees" : <LuUserCheck size={26}/>,

        "Meetings" : <LuCalendar size={26}/>,

        "Pairings" : <LuUsers size={26}/>
    };

    return(

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-xl transition duration-300 hover:-translate-y-1">

            <div className="flex items-start justify-between">

                <div>

                    <p className="text-slate-400 dark:text-slate-500 text-sm font-medium">
                        {title}
                    </p>

                    <h1 className="text-4xl font-bold text-slate-800 dark:text-white mt-3">
                        {value}
                    </h1>

                </div>

                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">

                    {icons[title]}

                </div>

            </div>

            <div className="flex items-center gap-2 mt-6">

                <div className="flex items-center gap-1 text-green-500 text-sm font-medium">

                    <LuTrendingUp size={18}/>

                    {increase}

                </div>

                <span className="text-slate-400 dark:text-slate-500 text-sm">
                    vs last month
                </span>

            </div>

        </div>
    );
}

export default StatsCard;