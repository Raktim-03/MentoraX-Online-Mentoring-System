import { useEffect, useState } from "react";
import API from "../../api/axios";


function ActivityTimeline(){

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        fetchActivities();

    },[]);

    const fetchActivities = async()=>{

        try{

            const meetingsResponse = await API.get(
                "/meetings"
            );

            const reportsResponse = await API.get(
                "/reports"
            );

            const meetingsActivities = meetingsResponse.data.map(

                (meeting)=>({

                    title : "Meeting Scheduled",

                    description : `${
                        meeting.mentor_name ||
                        meeting.mentor
                    } with ${
                        meeting.mentee_name ||
                        meeting.mentee
                    }`,

                    date : meeting.meeting_date,
                    type : "meeting"
                })
            );

            const reportsActivities = reportsResponse.data.map(

                (report)=>({

                    title : "Report Submitted",

                    description : `${
                        report.mentee_name ||
                        report.mentee
                    } submitted a report`,
                    
                    date : "Recently"
                    
                })
            );

            const combinedActivities = [
                ...meetingsActivities,
                ...reportsActivities
            ]

            .sort(
                (a,b)=>
                new Date(b.date) -
                new Date(a.date)
            )

            .slice(0,5);

            setActivities(combinedActivities);

        }
        catch(err){
            console.log(err);
        }
        finally{
            setLoading(false);
        }
    };

    return(

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">

            <div className="mb-6">

                <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">
                    Activity Timeline
                </h1>

                <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
                    Recent platform activities
                </p>

            </div>

            {
                loading

                ? (

                    <div className="text-slate-400 dark:text-slate-500 text-center py-10">
                        Loading activities...
                    </div>
                )

                : activities.length === 0

                ? (

                    <div className="text-slate-400 dark:text-slate-500 text-center py-10">
                        No recent activities
                    </div>
                )

                : (

                    <div className="flex flex-col gap-6">
                        {
                            activities.map((activity, index)=>(

                                <div
                                    key={index}
                                    className="flex gap-4"
                                >

                                    <div className={`w-4 h-4 rounded-full mt-2 ${
                                        activity.type === "meeting"
                                        ? "bg-indigo-500"
                                        : "bg-green-500"
                                    }`}>
                                    </div>

                                    <div>

                                        <h1 className="font-semibold text-slate-700 dark:text-white">
                                            {activity.title}
                                        </h1>

                                        <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                                            {activity.description}
                                        </p>

                                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">

                                            {
                                                activity.type == "meeting"
                                                ? new Date(
                                                    activity.date
                                                ).toLocaleDateString()

                                                : "Recently"
                                            }

                                        </p>
                                    </div>
                                </div>
                            ))
                        }

                    </div>
                )
            }

        </div>
    );
}

export default ActivityTimeline;