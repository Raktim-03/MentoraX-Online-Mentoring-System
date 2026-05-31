import { useState, useEffect } from "react";
import { LuMenu, LuSearch, LuBell } from "react-icons/lu";
import Sidebar from "./Sidebar";

function DashboardLayout({ children, title }){

    const user = JSON.parse(
        localStorage.getItem("user")
    );
    const [openSidebar, setOpenSidebar] = useState(false);

    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );

    useEffect(()=>{

        if(darkMode){

            document.documentElement.classList.add("dark");
        }

        else{

            document.documentElement.classList.remove("dark");
        }

        localStorage.setItem(
            "theme",
            darkMode ? "dark" : "light"
        );

    }, [darkMode]);

    return(

        <div className="min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">

            <Sidebar
                openSidebar={openSidebar}
                closeSidebar={()=> setOpenSidebar(false)}
            />

            <div className="ml-0 lg:ml-72 flex flex-col min-h-screen">

                <div className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-30 transition-colors duration-300">

                    <div className="flex items-center gap-5">

                        <button
                            onClick={()=> setOpenSidebar(true)}
                            className="text-3xl text-slate-600 lg:hidden"
                        >
                            <LuMenu/>
                        </button>

                        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white hidden md:block">
                            {title}
                        </h1>

                        <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 px-5 py-3 rounded-2xl w-96">

                            <LuSearch className="text-slate-400 text-lg"/>

                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="bg-transparent outline-none ml-3 text-sm w-full text-slate-600 dark:text-slate-300 placeholder:text-slate-400"
                            />

                        </div>

                    </div>

                    <div className="flex items-center gap-5">

                        <button
                            onClick={() =>
                                setDarkMode(!darkMode)
                            }

                            className="bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition"

                        >
                            <span className="text-xl">

                                {
                                    darkMode
                                    ? "☀️"
                                    : "🌙"
                                }

                            </span>

                        </button>

                        <button className="relative bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl hover:bg-slate-200 dark:hover:bg-slate-700 transition">

                            <LuBell className="text-xl text-slate-600 dark:text-slate-300"/>

                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full">
                            </span>

                        </button>

                        <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700">

                            <div className="w-11 h-11 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>

                            <div className="hidden sm:block">

                                <h1 className="font-semibold text-slate-700 dark:text-white text-sm">
                                    {user?.name}
                                </h1>

                                <p className="text-xs text-slate-400">
                                    {user?.role}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="p-8 transition-colors duration-300">

                    {children}

                </div>

            </div>

        </div>
    );
}

export default DashboardLayout;