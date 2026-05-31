import { useEffect, useState } from "react";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";

function RecentMeetings(){

    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(()=>{
        fetchMeetings();
    },[]);

    const fetchMeetings = async()=>{
        try{
            const response = await API.get(
                "/meetings"
            );

            setMeetings(response.data);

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
            <div className="flex items-center justify-between mb-6">
                <div>

                    <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">
                        Recent Meetings
                    </h1>

                    <p className="text-slate-400 dark:text-slate-500 dark:text-slate-500 text-sm mt-1">
                        Latest mentor-mentee interactions
                    </p>

                </div>

                <button 
                    onClick={()=> navigate("/meetings")}
                    className="text-indigo-600 font-medium text-sm hover:text-indigo-700 transition">
                    View All
                </button>

            </div>

            {
                loading

                ? (

                    <div className="text-slate-400 text-center py-10">
                        Loading meetings...
                    </div>
                )

                : meetings.length === 0

                ? (

                    <div className="text-slate-400 text-center py-10">
                        No recent meetings found
                    </div>
                )

                : (

                    <div className="flex flex-col gap-5">
                        {
                            meetings

                            .sort(
                                (a,b)=>
                                new Date(b.meeting_date) -
                                new Date(a.meeting_date)
                            )

                            .slice(0,3)

                            .map((meeting, index)=>(

                                <div
                                    key={index}
                                    className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                                >

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold text-lg">

                                            {
                                                (
                                                    meeting.mentor_name ||
                                                    meeting.mentor ||
                                                    "M"
                                                )

                                                .charAt(0)

                                                .toUpperCase()
                                            }

                                        </div>

                                        <div>

                                            <h1 className="font-semibold text-slate-700 dark:text-white">

                                                {
                                                    meeting.title ||
                                                    "Mentorship Meeting"
                                                }

                                            </h1>

                                            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">

                                                {
                                                    meeting.mentor_name ||
                                                    meeting.mentor
                                                }

                                                {" • "}

                                                {
                                                    meeting.mentee_name ||
                                                    meeting.mentee
                                                }

                                            </p>

                                        </div>

                                    </div>

                                    <div className="text-right">

                                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">

                                            {
                                                new Date(
                                                    meeting.meeting_date
                                                ).toLocaleDateString()
                                            }

                                        </p>

                                        <span className={`px-4 py-1 rounded-full text-xs font-medium ${
                                            meeting.status === "Completed"
                                            ? "bg-green-100 text-green-600"
                                            : meeting.status === "Upcoming"
                                            ? "bg-yellow-100 text-yellow-600"
                                            : "bg-slate-200 text-slate-600"
                                        }`}>

                                            {meeting.status || "Upcoming"}

                                        </span>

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

export default RecentMeetings;