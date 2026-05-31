import {
    LuLayoutDashboard,
    LuUsers,
    LuCalendar,
    LuFileText,
    LuLogOut,
    LuX,
    LuGraduationCap
} from "react-icons/lu";

import { Link, useLocation, NavLink, useNavigate } from "react-router-dom";

function Sidebar({ openSidebar, closeSidebar }){
    const location = useLocation();
    const navigate = useNavigate(); 
    const user = JSON.parse(
        localStorage.getItem("user")
    );
    //for logout
    const handleLogout = ()=>{                  
            localStorage.removeItem("token");

            navigate("/");
        };
    return(
        <>
            {
                openSidebar && (
                    <div
                        className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                        onClick={closeSidebar}
                    >
                    </div>
                )
            }

            <div className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 text-slate-700 p-6 transition-transform duration-300 ${
                openSidebar
                ? "translate-x-0"
                : "-translate-x-full lg:translate-x-0"
            }`}>

                <div className="flex items-center justify-between mb-14">

                    <div>
                        <h1 className="text-3xl font-bold text-indigo-600">
                            MentoraX
                        </h1>
                        <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
                            Mentoring Platform
                        </p>
                    </div>

                    <button
                        onClick={closeSidebar}
                        className="text-3xl lg:hidden text-slate-700 dark:text-slate-300"
                    >
                        <LuX/>
                    </button>

                </div>

                
                <nav className="flex flex-col gap-2">

                    <NavLink
                        to="/dashboard"
                        className={({isActive})=>
                            `flex items-center gap-4 px-5 py-4 rounded-2xl transition font-medium ${
                                isActive
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`
                        }
                    >

                        <LuLayoutDashboard size={22}/>

                        <span>
                            Dashboard
                        </span>

                    </NavLink>

                    {
                user?.role === "coordinator" && (

                    <NavLink
                        to="/pairings"
                        className={({isActive})=>
                            `flex items-center gap-4 px-5 py-4 rounded-2xl transition font-medium ${
                                isActive
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`
                        }
                    >

                        <LuUsers size={22}/>

                        <span>
                            Pairings
                        </span>

                    </NavLink>
                )
            }

                    <NavLink
                        to="/meetings"
                        className={({isActive})=>
                            `flex items-center gap-4 px-5 py-4 rounded-2xl transition font-medium ${
                                isActive
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`
                        }
                    >

                        <LuCalendar size={22}/>

                        <span>
                            Meetings
                        </span>

                    </NavLink>

                    <NavLink
                        to="/reports"
                        className={({isActive})=>
                            `flex items-center gap-4 px-5 py-4 rounded-2xl transition font-medium ${
                                isActive
                                ? "bg-indigo-600 text-white shadow-lg"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`
                        }
                    >

                        <LuFileText size={22}/>

                        <span>
                            Reports
                        </span>

                    </NavLink>

                    {
                        user?.role === "coordinator" && (

                            <NavLink
                                to="/admin"
                                className={({isActive})=>
                                    `flex items-center gap-4 px-5 py-4 rounded-2xl transition font-medium ${
                                        isActive
                                        ? "bg-indigo-600 text-white shadow-lg"
                                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                                    }`
                                }
                            >

                                <LuUsers size={22}/>

                                <span>
                                    Admin Panel
                                </span>

                            </NavLink>
                        )
                    }

                </nav>

                <button 
                    onClick = {handleLogout}
                    className="mt-auto absolute bottom-10 left-6 flex items-center gap-4 hover:bg-red-50 hover:text-red-500 px-5 py-4 rounded-2xl transition w-[calc(100%-48px)] font-medium">
                    <LuLogOut size={22}/>
                    <span>
                        Logout
                    </span>
                </button>

            </div>

        </>
    );
}

export default Sidebar;