import { useEffect, useState } from "react";
import Calendar from "react-calendar";

import API from "../../api/axios";

function UpcomingMeetings(){

    const [meetings, setMeetings] = useState([]);
    const [showCalendar, setShowCalendar] = useState(false);
    const [loading, setLoading] = useState(true);

    //upcoming meetings date in calender
    const meetingDates = meetings.map(
        (meeting)=>
            new Date(meeting.meeting_date)
            .toDateString()
    );

    useEffect(()=>{

        fetchUpcomingMeetings();

    },[]);

    const fetchUpcomingMeetings = async()=>{

        try{

            const response = await API.get(
                "/meetings"
            );

            const upcomingMeetings = response.data

            .filter(

                (meeting)=>

                    (meeting.status || "Upcoming")
                    === "Upcoming"
            )

            .sort(
                (a,b)=>
                new Date(a.meeting_date) -
                new Date(b.meeting_date)
            )

            .slice(0,5);

            setMeetings(upcomingMeetings);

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
                        Upcoming Meetings
                    </h1>

                    <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">
                        Scheduled mentorship sessions
                    </p>

                </div>

                <button
                    onClick={()=> setShowCalendar(true)}
                    className="text-indigo-600 font-medium text-sm hover:text-indigo-700 transition"
                >

                    View Calendar

                </button>

            </div>

            {
                loading

                ? (

                    <div className="text-slate-400 dark:text-slate-500 text-center py-10">

                        Loading meetings...

                    </div>
                )

                : meetings.length === 0

                ? (

                    <div className="text-slate-400 text-center py-10">

                        No upcoming meetings

                    </div>
                )

                : (

                    <div className="flex flex-col gap-5">

                        {
                            meetings.map((meeting, index)=>(

                                <div
                                    key={index}
                                    className="flex items-center justify-between p-5 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">

                                            {
                                                new Date(
                                                    meeting.meeting_date
                                                ).getDate()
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

                                        <p className="font-medium text-slate-600 dark:text-slate-300">

                                            {
                                                new Date(
                                                    meeting.meeting_date
                                                ).toLocaleDateString()
                                            }

                                        </p>

                                        <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">

                                            {
                                                meeting.meeting_time ||
                                                "10:00 AM"
                                            }

                                        </p>

                                    </div>

                                </div>
                            ))
                        }

                    </div>
                )
            }

            {
            showCalendar && (

                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 w-full max-w-2xl border border-slate-200 dark:border-slate-800">

                        <div className="flex items-center justify-between mb-6">

                            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">

                                Meetings Calendar

                            </h1>

                            <button
                                onClick={()=> setShowCalendar(false)}
                                className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white"
                            >

                                ✕

                            </button>

                        </div>

                        <Calendar

                            tileClassName={({ date })=>{

                                const formattedDate =
                                    date.toDateString();

                                if(

                                    meetingDates.includes(
                                        formattedDate
                                    )
                                ){

                                    return "bg-indigo-500 text-white rounded-full";
                                }
                            }}
                        />

                        <div className="mt-6">

                            <p className="text-sm text-slate-500 dark:text-slate-400">

                                Highlighted dates contain scheduled meetings.

                            </p>

                        </div>

                    </div>

                </div>
            )
        }
        </div>
    );
}

export default UpcomingMeetings;