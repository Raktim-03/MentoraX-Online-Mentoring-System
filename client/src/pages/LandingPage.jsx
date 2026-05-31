import { useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";

import {
    LuGraduationCap,
    LuUsers,
    LuCalendarDays,
    LuShieldCheck,
    LuChartColumn,
    LuFileText,
    LuArrowRight
} from "react-icons/lu";

function LandingPage(){

    //darkmode
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );

    useEffect(()=>{
        if(darkMode){
            document.documentElement.classList.add("dark");
            localStorage.setItem(
                "theme",
                "dark"
            );
        }

        else{
            document.documentElement.classList.remove("dark");
            localStorage.setItem(
                "theme",
                "light"
            );
        }
    }, [darkMode]);

    const navigate = useNavigate();
    const features = [

        {
            title : "Smart Pairing",

            description :
            "Match mentors and mentees efficiently based on expertise, interests, and academic goals.",

            icon : <LuUsers size={26}/>
        },

        {
            title : "Meeting Scheduler",

            description :
            "Schedule mentorship meetings seamlessly with reminders and meeting tracking.",

            icon : <LuCalendarDays size={26}/>
        },

        {
            title : "Role-Based Access",

            description :
            "Dedicated dashboards and permissions for mentors, mentees, and coordinators.",

            icon : <LuShieldCheck size={26}/>
        },

        {
            title : "Progress Tracking",

            description :
            "Track mentorship growth, meeting activities, and overall student development.",

            icon : <LuChartColumn size={26}/>
        },

        {
            title : "Smart Reports",

            description :
            "Generate and manage mentorship reports with severity and progress insights.",

            icon : <LuFileText size={26}/>
        },

        {
            title : "Dashboard Analytics",

            description :
            "Visualize mentorship statistics, meetings, and engagement through analytics.",

            icon : <LuChartColumn size={26}/>
        }
    ];

    return(

        <div
            className={`min-h-screen transition-colors duration-300 ${
                darkMode
                ? "bg-slate-950 text-white"
                : "bg-slate-50 text-slate-900"
            }`}
        >

            {/* NAVBAR */}

            <nav className={`w-full border-b ${
                darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}>

                <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

                    {/* LOGO */}

                    <div className="flex items-center gap-3">

                        <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">

                            <LuGraduationCap size={24}/>

                        </div>

                        <div>

                            <h1 className={`text-2xl font-bold ${
                                darkMode
                                ? "text-white"
                                : "text-slate-900"
                            }`}>

                                MentoraX

                            </h1>

                            <p className="text-slate-400 text-sm">

                                Mentoring Platform

                            </p>

                        </div>

                    </div>

                    {/* BUTTONS */}

                    <div className="flex items-center gap-4">

                        <button
                            onClick={()=> navigate("/login")}
                            className="text-slate-900 dark:text-white text-sm font-semibold hover:text-indigo-600 transition"
                        >

                            Sign In

                        </button>

                        <button
                            onClick={()=> navigate("/signup")}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl text-sm font-semibold transition shadow-md"
                        >

                            Get Started

                        </button>

                        <button
                            onClick={()=> setDarkMode(!darkMode)}
                            className="w-10 h-10 rounded-2xl border border-slate-300 dark:border-slate-700 flex items-center justify-center bg-white dark:bg-slate-800 text-slate-700 dark:text-white transition"
                        >
                            {
                                darkMode ? "☀️" : "🌙"
                            }

                        </button>

                    </div>

                </div>

            </nav>

            {/* HERO SECTION */}

            <section className="max-w-7xl mx-auto px-8 py-20 text-center">

                <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full text-sm font-medium mb-8">

                    <LuGraduationCap size={16}/>

                    Academic Mentorship Platform

                </div>

                <h1 className="text-5xl font-black text-slate-900 dark:text-white leading-tight max-w-4xl mx-auto">

                    Connect, Guide and
                    <br/>
                    Succeed Together

                </h1>

                <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl mx-auto mt-8">

                    A comprehensive platform for managing mentor-mentee relationships
                    in academic institutions. Schedule meetings, track progress
                    and build meaningful academic connections.

                </p>

                {/* CTA BUTTONS */}

                <div className="flex items-center justify-center gap-5 mt-12">

                    <button
                        onClick={()=> navigate("/signup")}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-2xl text-base font-semibold transition shadow-lg"
                    >

                        Start Your Journey

                        <LuArrowRight size={20}/>

                    </button>

                    <button
                        onClick={()=> navigate("/login")}
                        className="bg-white dark:bg-slate-900 border border-slate-300 hover:border-indigo-400 px-7 py-3 rounded-2xl text-base font-semibold text-slate-900 dark:text-white transition shadow-sm"
                    >

                        Sign in to Dashboard

                    </button>

                </div>

            </section>

            {/* FEATURES SECTION */}

            <section className="bg-slate-100 dark:bg-slate-950 py-20">

                <div className="max-w-7xl mx-auto px-8">

                    <div className="text-center mb-16">

                        <h1 className="text-4xl font-black text-slate-900 dark:text-white">

                            Everything You Need for Successful Mentorship

                        </h1>

                        <p className="text-lg text-slate-600 max-w-3xl mx-auto mt-6 leading-relaxed">

                            Our platform provides all the tools mentors,
                            mentees, and coordinators need to create impactful
                            mentoring relationships.

                        </p>

                    </div>

                    {/* FEATURE CARDS */}

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

                        {
                            features.map((feature, index)=>(

                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-7 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                                >

                                    <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">

                                        {feature.icon}

                                    </div>

                                    <h1 className="text-2xl font-bold text-slate-900  dark:text-white mb-4">

                                        {feature.title}

                                    </h1>

                                    <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">

                                        {feature.description}

                                    </p>

                                </div>
                            ))
                        }

                    </div>

                </div>

            </section>

            {/* CTA SECTION */}

            <section className="py-20">

                <div className="max-w-4xl mx-auto px-8 text-center">

                    <h1 className="text-4xl font-black text-slate-900 dark:text-white leading-tight">

                        Ready to Transform
                        <br/>
                        Your Mentorship Program?

                    </h1>

                    <p className="text-lg text-slate-600 dark:text-slate-300 mt-6 leading-relaxed">

                        Join institutions using MentorConnect
                        to create meaningful mentor-mentee relationships.

                    </p>

                    <button
                        onClick={()=> navigate("/signup")}
                        className="mt-10 inline-flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition shadow-lg"
                    >

                        Get Started Today

                        <LuArrowRight size={22}/>

                    </button>

                </div>

            </section>

            {/* FOOTER */}

            <footer className="border-t border-slate-200 bg-white dark:bg-slate-900">

                <div className="max-w-7xl mx-auto px-8 py-8 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">

                            <LuGraduationCap size={20}/>

                        </div>

                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">

                            MentoraX

                        </h1>

                    </div>

                    <p className="text-slate-500 dark:text-slate-400 text-sm">

                        Built for academic excellence.

                    </p>

                </div>

            </footer>

        </div>
    );
}

export default LandingPage;