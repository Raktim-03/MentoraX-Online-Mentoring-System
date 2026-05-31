import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import API from "../../api/axios";
import { LuFileCheck,LuTrash2  } from "react-icons/lu";
import toast from "react-hot-toast";

function ReportsPage(){

    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [pairingId, setPairingId] = useState("");
    const [type, setType] = useState("progress");
    const [severity, setSeverity] = useState("medium");

    //create report
    const handleCreateReport = async()=>{
        if(!pairingId){
            alert("Please enter pairing ID");
            return;
        }

        try{
            await API.post(
                "/reports",
                {
                    pairing_id : pairingId,
                    type,
                    severity
                }
            );

            toast.success("Report created successfully")
            fetchReports();
            setShowModal(false);
            setPairingId("");
            setType("progress");
            setSeverity("medium");
        }
        catch(err){
            console.log(err);
            toast.error(
                err.response?.data?.message || "Something went wrong"
            )
        }
    };

    //delete report
    const handleDeleteReport = async(id)=>{
        try{
            await API.delete(
                `/reports/${id}`
            );
            fetchReports();
        }
        catch(err){
            console.log(err);
        }
        toast.success("Report deleted successfully")
    };

    useEffect(()=>{
        fetchReports();

    },[]);

    const fetchReports = async()=>{
        try{
            const response = await API.get(
                "/reports"
            );
            setReports(response.data);

        }
        catch(err){
            console.log(err);
        }
        finally{
            setLoading(false);
        }
    };

    return(
        <DashboardLayout title="Reports">
            <div className="flex items-center justify-between mb-8">
                <div>

                    <h1 className="text-4xl font-bold text-slate-800 dark:text-white">
                        Reports
                    </h1>

                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        Manage submitted mentorship reports
                    </p>

                </div>

                <button 
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl transition"
                    onClick={() => setShowModal(true)}
                >
                    Create Report
                </button>

            </div>
            {
                loading
                ? (

                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-400 dark:text-slate-500">
                        Loading reports...
                    </div>
                )

                : reports.length === 0

                ? (

                    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-400 dark:text-slate-500">
                        No reports available
                    </div>
                )

                : (

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                        {
                            reports.map((report, index)=>(
                                <div
                                    key={index}
                                    className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 hover:shadow-xl transition duration-300"
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div>
                                            <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">
                                                {report.title}
                                            </h1>

                                            <div className="flex items-center gap-2 text-green-600 mt-2">
                                                <LuFileCheck size={24}/>
                                            </div>

                                        </div>

                                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                                            report.severity === "high"
                                            ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                                            : report.severity === "medium"
                                            ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400"
                                            : "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                                        }`}>

                                            {report.severity}

                                        </span>

                                    </div>

                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">
                                                Student
                                            </p>
                                            <h1 className="font-medium text-slate-700 dark:text-white mt-1">
                                                {
                                                    report.mentee_name ||
                                                    report.mentee
                                                }
                                            </h1>

                                        </div>

                                        <div>
                                            <p className="text-sm text-slate-400 dark:text-slate-500">
                                                Mentor
                                            </p>
                                            <h1 className="font-medium text-slate-700 mt-1">
                                                {
                                                    report.mentor_name ||
                                                    report.mentor
                                                }
                                            </h1>

                                        </div>
                                    </div>

                                    < div className="flex items-center gap-5 mt-6">

                                            <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${
                                                report.type === "progress"
                                                ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                                                : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                                            }`}>

                                                {
                                                    report.type.charAt(0).toUpperCase()
                                                    +
                                                    report.type.slice(1)
                                                }

                                            </div>
                                         
                                            <button
                                                onClick={()=> handleDeleteReport(report.report_id)}
                                                className="flex items-center gap-2 bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 px-4 py-2 rounded-2xl transition">
                                                <LuTrash2 size={17}/>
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
                            Create Report

                        </h1>

                        <div className="flex flex-col gap-4">

                            <input
                                type="number"
                                placeholder="Pairing ID"
                                value={pairingId}
                                onChange={(e)=> setPairingId(e.target.value)}
                                className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl px-4 py-3"className="border border-slate-300 rounded-2xl px-4 py-3"
                            />

                            <select
                                value={type}
                                onChange={(e)=> setType(e.target.value)}
                                className="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-white rounded-2xl px-4 py-3"
                            >

                                <option value="progress">

                                    Progress

                                </option>

                                <option value="problem">

                                    Problem

                                </option>

                            </select>

                            <select
                                value={severity}
                                onChange={(e)=> setSeverity(e.target.value)}
                                className="border border-slate-300 rounded-2xl px-4 py-3"
                            >

                                <option value="low">
                                    Low
                                </option>

                                <option value="medium">
                                    Medium
                                </option>

                                <option value="high">
                                    High
                                </option>

                            </select>
                        </div>

                        <div className="flex items-center justify-end gap-4 mt-6">
                            <button
                                onClick={()=> setShowModal(false)}
                                className="px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleCreateReport}
                                className="px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white"
                            >

                                Create Report

                            </button>

                        </div>

                    </div>

                </div>
            )
        }

        </DashboardLayout>
    );
}

export default ReportsPage;