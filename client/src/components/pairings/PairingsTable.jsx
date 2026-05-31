import { useEffect, useState } from "react";
import API from "../../api/axios";
import toast from "react-hot-toast"

import {
    LuSearch,
    LuEllipsis
} from "react-icons/lu";

function PairingsTable(){

    const [pairings, setPairings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);
    const [mentorId, setMentorId] = useState("");
    const [menteeId, setMenteeId] = useState("");
    const [status, setStatus] = useState("Active");

    useEffect(()=>{

        fetchPairings();

    },[]);

    const fetchPairings = async()=>{
        try{
            const response = await API.get("/pairings");
            setPairings(response.data);
        }
        catch(err){
            console.log(err);
        }
        finally{
            setLoading(false);
        }
    };

    const handleAddPairing = async()=>{
        try{

            await API.post("/pairings", {
                mentor_id : mentorId,
                mentee_id : menteeId,
            });

            toast.success("Pairing done successfully");
            fetchPairings();
            setOpenModal(false);
            setMentorId("");
            setMenteeId("");
            setStatus("Active");

        }
        catch(err){
            console.log(err);
            toast.error(
                err.response?.data?.message || "Something went wrong"
            )
        }
    };

    return(

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 p-6 border-b border-slate-200 dark:border-slate-800">

                <div>

                    <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">
                        Mentor-Mentee Pairings
                    </h1>

                    <p className="text-slate-400 dark:text-slate-500 mt-1">
                        Manage all mentorship assignments
                    </p>

                </div>

                <div className="flex items-center gap-4">

                    <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-2xl w-72">

                        <LuSearch className="text-slate-400"/>

                        <input
                            type="text"
                            placeholder="Search pairings..."
                            className="bg-transparent outline-none ml-3 text-sm w-full text-slate-700 dark:text-slate-300 placeholder:text-slate-400"
                        />

                    </div>

                    <button
                        onClick={()=> setOpenModal(true)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl transition"
                    >
                        Add Pairing
                    </button>

                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead className="bg-slate-50 dark:bg-slate-800">

                        <tr>

                            <th className="text-left px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">
                                Mentor
                            </th>

                            <th className="text-left px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">
                                Mentee
                            </th>

                            <th className="text-left px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">
                                Status
                            </th>

                            <th className="text-right px-6 py-4 text-slate-500 dark:text-slate-400 font-medium">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            loading

                            ? (

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center py-10 text-slate-400"
                                    >
                                        Loading pairings...
                                    </td>

                                </tr>
                            )

                            : (

                                pairings.map((pairing, index)=>(

                                    <tr
                                        key={pairing.pairing_id}
                                        className="border-t border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                                    >

                                        <td className="px-6 py-5">

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-semibold">

                                                    {pairing.mentor_name?.charAt(0)}

                                                </div>

                                                <div>

                                                    <h1 className="font-medium text-slate-700 dark:text-white">
                                                        {pairing.mentor_name}
                                                    </h1>

                                                    <p className="text-xs text-slate-400 dark:text-slate-500">
                                                        Faculty Mentor
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td className="px-6 py-5 text-slate-700 dark:text-slate-300">

                                            {pairing.mentee_name}

                                        </td>

                                        <td className="px-6 py-5 align-middle">

                                            <span className={`inline-flex items-center justify-center w-24 px-4 py-2 rounded-full text-sm font-medium ${
                                                (pairing.status || "Active") === "Active"
                                                ? "bg-green-100 text-green-600"
                                                : pairing.status === "Pending"
                                                ? "bg-yellow-100 text-yellow-600"
                                                : "bg-slate-200 text-slate-600"
                                            }`}>

                                                {pairing.status || "Active"}

                                            </span>

                                        </td>

                                        <td className="px-6 py-5 text-right">

                                            <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition">

                                                <LuEllipsis className="text-slate-500 dark:text-slate-400"/>

                                            </button>

                                        </td>

                                    </tr>
                                ))
                            )
                        }

                    </tbody>

                </table>

            </div>

            {
                openModal && (

                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

                        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 w-full max-w-md">

                            <h1 className="text-2xl font-semibold text-slate-800 dark:text-white mb-6">
                                Add Pairing
                            </h1>

                            <div className="flex flex-col gap-5">

                                <input
                                    type="number"
                                    placeholder="Mentor ID"
                                    value={mentorId}
                                    onChange={(e)=> setMentorId(e.target.value)}
                                    className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white px-5 py-3 rounded-2xl outline-none"
                                />

                                <input
                                    type="number"
                                    placeholder="Mentee ID"
                                    value={menteeId}
                                    onChange={(e)=> setMenteeId(e.target.value)}
                                    className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white px-5 py-3 rounded-2xl outline-none"
                                />

                                <div className="flex items-center justify-end gap-4 pt-4">

                                    <button
                                        onClick={()=> setOpenModal(false)}
                                        className="px-5 py-3 rounded-2xl bg-slate-200 dark:bg-slate-700 dark:text-white"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={handleAddPairing}
                                        className="px-5 py-3 rounded-2xl bg-slate-200 dark:bg-slate-700 dark:text-white"
                                    >
                                        Create
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>
                )
            }

        </div>
    );
}

export default PairingsTable;