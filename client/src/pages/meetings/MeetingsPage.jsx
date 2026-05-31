import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import API from "../../api/axios";
import { LuCalendarDays, LuTrash2 } from "react-icons/lu";
import toast from "react-hot-toast";

function MeetingsPage(){
    const [showModal, setShowModal] = useState(false);
    const [pairingId, setPairingId] = useState("");
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [meetingDate, setMeetingDate] = useState("");
    const [meetingTime, setMeetingTime] = useState("");
    const [venue, setVenue] = useState("");

    //create meeting form states
    const handleCreateMeeting = async()=>{

        try{
            await API.post(
                "/meetings",
                {
                    pairing_id : pairingId,
                    meeting_date : meetingDate,
                    meeting_time : meetingTime,
                    venue
                }
            );

            toast.success("Meeting created successfully");

            fetchMeetings();
            setShowModal(false);
            setPairingId("");
            setMeetingDate("");
            setMeetingTime("");
            setVenue("");
        }
        catch(err){
            console.log(err);
            toast.error(
                err.response?.data?.message || "Something went wrong"
            )
        }
    };

    //delete meeting
    const handleDeleteMeeting = async(id)=>{
        try{
            await API.delete(
                `/meetings/${id}`
            );
            
            fetchMeetings();
            toast.success("Meeting deleted");
        }
        catch(err){
            console.log(err);
        }
    };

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

        <DashboardLayout title="Meetings">
            <div className="flex items-center justify-between mb-8">
                <div>

                    <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
                        Meetings
                    </h1>

                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        Manage mentor-mentee meeting schedules
                    </p>

                </div>

                <button
                    onClick={()=> setShowModal(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl transition">

                    Schedule Meeting

                </button>

            </div>

            {
                loading

                ? (

                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-400 dark:text-slate-500">

                        Loading meetings...

                    </div>
                )

                : meetings.length === 0

                ? (

                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-400 dark:text-slate-500">

                        No meetings scheduled yet

                    </div>
                )

                : (

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {
                            meetings.map((meeting, index)=>(
                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-xl transition duration-300"
                                >

                                    <div className="flex items-start justify-between mb-6">
                                        <div>
                                            <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">
                                                {meeting.title}
                                            </h1>

                                            <p className="text-slate-400 dark:text-slate-500 mt-2">
                                                {
                                                    new Date(
                                                        meeting.meeting_date
                                                    ).toLocaleDateString()
                                                }

                                                {" • "}
                                                {meeting.meeting_time}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium">
                                            <LuCalendarDays size={16}/>
                                            <span>
                                                Meeting
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">
                                                Mentor
                                            </p>
                                            <h1 className="font-medium text-slate-700 mt-1">
                                                {
                                                    meeting.mentor_name ||
                                                    meeting.mentor
                                                }
                                            </h1>
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">
                                                Mentee
                                            </p>
                                            <h1 className="font-medium text-slate-700 dark:text-white mt-1">
                                                {
                                                    meeting.mentee_name ||
                                                    meeting.mentee
                                                }
                                            </h1>
                                        </div>
                                        <button
                                            onClick={()=> handleDeleteMeeting(meeting.meeting_id)}
                                            className="flex items-center gap-2 bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 px-4 py-2 rounded-2xl transition"
                                        >

                                            <LuTrash2 size={16}/>

                                    </button>
                                    </div>
                                </div>
                            ))
                        }

                    </div>
                )
            }


            {
                showModal && (

                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 w-full max-w-lg">
                            <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
                                Schedule Meeting
                            </h1>
                    <div className="flex flex-col gap-4">
                        <input
                            type="number"
                            placeholder="Pairing ID"
                            value={pairingId}
                            onChange={(e)=> setPairingId(e.target.value)}
                            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl px-4 py-3"
                        />

                        <input
                            type="date"
                            value={meetingDate}
                            onChange={(e)=> setMeetingDate(e.target.value)}
                           className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl px-4 py-3"
                        />

                        <input
                            type="time"
                            value={meetingTime}
                            onChange={(e)=> setMeetingTime(e.target.value)}
                            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl px-4 py-3"
                        />

                        <input
                            type="text"
                            placeholder="Venue"
                            value={venue}
                            onChange={(e)=> setVenue(e.target.value)}
                            className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl px-4 py-3"
                        />

                    </div>

                    <div className="flex items-center justify-end gap-4 mt-6">
                        <button
                            onClick={()=> setShowModal(false)}
                            className="px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleCreateMeeting}
                            className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white"
                        >
                            Create Meeting
                        </button>
                    </div>
                </div>
            </div>
        )
    }

        </DashboardLayout>
    );
}

export default MeetingsPage;