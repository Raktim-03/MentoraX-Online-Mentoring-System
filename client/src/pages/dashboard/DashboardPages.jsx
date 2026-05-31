import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatsCard from "../../components/dashboard/StatsCard";
import RecentMeetings from "../../components/dashboard/RecentMeetings";
import ActivityTimeline from "../../components/dashboard/ActivityTimeline";
import UpcomingMeetings from "../../components/dashboard/UpcomingMeetings";
import API from "../../api/axios";





function DashboardPages(){

    const user = JSON.parse(
        localStorage.getItem("user")
    );
    const [stats, setStats] = useState({

        total_mentors : 0,
        total_mentees : 0,
        total_meetings : 0,
        total_pairings : 0
    });

    useEffect(()=>{

        fetchStats();

    },[]);

    const fetchStats = async()=>{

        try{

            const response = await API.get(
                "/dashboard/stats"
            );

            setStats(response.data);

        }
        catch(err){

            console.log(err);
        }
    };

    return(

        <DashboardLayout title="Dashboard">

            <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-2">
                Welcome Back, {user?.name}
            </h1>

            <p className="text-slate-500 dark:text-slate-400 mb-8">
                Logged in as {user?.role}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                <StatsCard
                    title="Total Mentors"
                    value={stats.total_mentors}
                    increase={stats.total_mentors + " this month"}
                />

                <StatsCard
                    title="Total Mentees"
                    value={stats.total_mentees}
                    increase ={stats.total_mentees + " this month" }
                />

                <StatsCard
                    title="Meetings"
                    value={stats.total_meetings}
                    increase={stats.total_meetings + " this month"}
                />

                <StatsCard
                    title="Pairings"
                    value={stats.total_pairings}
                    increase={stats.total_pairings + " this month"}
                />


            </div>

            <div className="mt-8 grid grid-cols-1 xl:grid-cols-2 gap-6">

                <RecentMeetings/>

                <ActivityTimeline/>

            </div>

            <div className="mt-8">

                <UpcomingMeetings/>

            </div>

        </DashboardLayout>
    );
}

export default DashboardPages;