import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import API from "../../api/axios";

function AdminPage(){

    const [users, setUsers] = useState([]);
    const [mentors, setMentors] = useState([]);
    const [mentees, setMentees] = useState([]);
    const [coordinators, setCoordinators] = useState([]);
    const [pairings, setPairings] = useState([]);
    const [activeTab, setActiveTab] = useState("users");

    useEffect(()=>{

        fetchData();

    },[]);

    const fetchData = async()=>{

        try{

            const [
                usersRes,
                mentorsRes,
                menteesRes,
                coordinatorsRes,
                pairingsRes
            ] = await Promise.all([

                API.get("/admin/users"),
                API.get("/admin/mentors"),
                API.get("/admin/mentees"),
                API.get("/admin/coordinators"),
                API.get("/admin/pairings")

            ]);

            setUsers(usersRes.data);
            setMentors(mentorsRes.data);
            setMentees(menteesRes.data);
            setCoordinators(coordinatorsRes.data);
            setPairings(pairingsRes.data);

        }
        catch(err){

            console.log(err);
        }
    };

    return(

        <DashboardLayout title="Admin Panel">

            <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-8">
                System Data
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
                <p className="text-slate-400 text-sm">Users</p>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white mt-2">
                    {users.length}
                </h1>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
                <p className="text-slate-400 text-sm">Mentors</p>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white mt-2">
                    {mentors.length}
                </h1>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
                <p className="text-slate-400 text-sm">Mentees</p>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white mt-2">
                    {mentees.length}
                </h1>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
                <p className="text-slate-400 text-sm">Coordinators</p>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white mt-2">
                    {coordinators.length}
                </h1>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
                <p className="text-slate-400 text-sm">Pairings</p>
                <h1 className="text-4xl font-bold text-slate-800 dark:text-white mt-2">
                    {pairings.length}
                </h1>
            </div>

        </div>

            <div className="flex flex-wrap gap-3 mb-8">

            {
                ["users","mentors","mentees","coordinators","pairings"]
                .map(tab => (

                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`
                            px-5 py-3 rounded-2xl font-medium transition
                            ${
                                activeTab === tab
                                ? "bg-indigo-600 text-white"
                                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
                            }
                        `}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>

                ))
            }

        </div>

            {
                activeTab === "users" &&
                <UsersTable users={users}/>
            }

            {
                activeTab === "mentors" &&
                <MentorsTable mentors={mentors}/>
            }

            {
                activeTab === "mentees" &&
                <MenteesTable mentees={mentees}/>
            }

            {
                activeTab === "coordinators" &&
                <CoordinatorsTable coordinators={coordinators}/>
            }

            {
                activeTab === "pairings" &&
                <PairingsTable pairings={pairings}/>
            }

        </DashboardLayout>
    );
}

function TableWrapper({ title, children }){

    return(

        <div className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-3xl
            overflow-hidden
        ">

            <div className="
                px-8
                py-6
                border-b
                border-slate-200
                dark:border-slate-800
            ">

                <h2 className="
                    text-2xl
                    font-bold
                    text-slate-800
                    dark:text-white
                ">
                    {title}
                </h2>

            </div>

            <div className="p-6">

                {children}

            </div>

        </div>
    );
}

function UsersTable({users}){

    return(

        <TableWrapper title="Users">


            <table className="w-full ">

                <thead className="bg-slate-50 dark:bg-slate-800 ">
                    <tr>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tl-2xl">
                            User ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Name
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Username
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tr-2xl">
                            Role
                        </th>

                    </tr>

                </thead>
                <tbody >

                {
                    users.map((user)=>(

                        <tr 
                            key={user.user_id}
                            className="
                                border-b
                                border-slate-100
                                dark:border-slate-800
                                hover:bg-slate-50
                                dark:hover:bg-slate-800
                                transition 
                            "
                        >

                            <td className="py-4 px-6">

                                <span className="
                                    px-3
                                    py-1
                                    rounded-lg
                                    bg-indigo-100
                                    dark:bg-indigo-900/30
                                    text-indigo-600
                                    dark:text-indigo-400
                                    text-sm
                                    font-semibold
                                ">
                                    {user.user_id}
                                </span>

                            </td>

                            <td className="font-medium text-slate-800 dark:text-white px-5">
                                {user.name}
                            </td>

                            <td className="text-slate-500 dark:text-slate-400 px-6">
                                {user.username}
                            </td>

                            <td  className="pl-5 py-4">

                                <span
                                    className={`
                                        px-3 py-1 rounded-full text-xs font-medium

                                        ${
                                            user.role === "mentor"
                                            ? "bg-blue-100 text-blue-600"
                                            : user.role === "mentee"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-orange-100 text-orange-600"
                                        }
                                    `}
                                >
                                    {user.role}
                                </span>

                            </td>

                        </tr>
                    ))
                }

                </tbody>

            </table>

        </TableWrapper>
    );
}

function MentorsTable({mentors}){

    return(

        <TableWrapper title="Mentors">

            <table className="w-full">

                <thead className="bg-slate-50 dark:bg-slate-800">

                    <tr>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tl-2xl">
                            User ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Name
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Employee ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tr-2xl">
                            Expertise
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        mentors.map((mentor)=>(

                            <tr
                                key={mentor.user_id}
                                className="
                                    border-b
                                    border-slate-100
                                    dark:border-slate-800
                                    hover:bg-slate-50
                                    dark:hover:bg-slate-800
                                    transition
                                "
                            >

                                <td className="py-4 px-6">

                                    <span className="
                                        px-3
                                        py-1
                                        rounded-lg
                                        bg-indigo-100
                                        dark:bg-indigo-900/30
                                        text-indigo-600
                                        dark:text-indigo-400
                                        text-sm
                                        font-semibold
                                    ">
                                        {mentor.user_id}
                                    </span>

                                </td>

                                <td className="font-medium text-slate-800 dark:text-white px-5">
                                    {mentor.name}
                                </td>

                                <td className="text-slate-500 dark:text-slate-400 px-6">
                                    {mentor.employee_id}
                                </td>

                                <td className="font-medium text-slate-800 dark:text-white px-5">
                                    {mentor.expertise_area}
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </TableWrapper>
    );
}

function MenteesTable({mentees}){

    return(

        <TableWrapper title="Mentees">

            <table className="w-full">

                <thead className="bg-slate-50 dark:bg-slate-800">

                    <tr>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tl-2xl">
                            User ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Name
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Roll No
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tr-2xl">
                            Semester
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        mentees.map((mentee)=>(

                            <tr
                                key={mentee.user_id}
                                className="
                                    border-b
                                    border-slate-100
                                    dark:border-slate-800
                                    hover:bg-slate-50
                                    dark:hover:bg-slate-800
                                    transition
                                "
                            >

                                <td className="py-4 px-6">

                                    <span className="
                                        px-3
                                        py-1
                                        rounded-lg
                                        bg-indigo-100
                                        dark:bg-indigo-900/30
                                        text-indigo-600
                                        dark:text-indigo-400
                                        text-sm
                                        font-semibold
                                    ">
                                        {mentee.user_id}
                                    </span>

                                </td>

                                <td className="font-medium text-slate-800 dark:text-white px-5">
                                    {mentee.name}
                                </td>

                                <td className="text-slate-500 dark:text-slate-400 px-6">
                                    {mentee.roll_number}
                                </td>

                                <td className="text-slate-500 dark:text-slate-400 px-12">
                                    {mentee.semester}
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </TableWrapper>
            );
}

function CoordinatorsTable({coordinators}){

    return(

       <TableWrapper title="Coordinators">

            <table className="w-full">

                <thead className="bg-slate-50 dark:bg-slate-800">

                    <tr>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tl-2xl">
                            User ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Name
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Employee ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tr-2xl">
                            Designation
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        coordinators.map((c)=>(

                            <tr
                                key={c.user_id}
                                className="
                                    border-b
                                    border-slate-100
                                    dark:border-slate-800
                                    hover:bg-slate-50
                                    dark:hover:bg-slate-800
                                    transition
                                "
                            >

                                <td className="py-4 px-6">

                                    <span className="
                                        px-3
                                        py-1
                                        rounded-lg
                                        bg-indigo-100
                                        dark:bg-indigo-900/30
                                        text-indigo-600
                                        dark:text-indigo-400
                                        text-sm
                                        font-semibold
                                    ">
                                        {c.user_id}
                                    </span>

                                </td>

                                <td className="font-medium text-slate-800 dark:text-white px-5">
                                    {c.name}
                                </td>

                                <td className="text-slate-500 dark:text-slate-400 px-6">
                                    {c.employee_id}
                                </td>

                                <td className="font-medium text-slate-800 dark:text-white px-5">
                                    {c.designation}
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </TableWrapper>
    );
}

function PairingsTable({pairings}){

    return(

       <TableWrapper title="Pairings">

            <table className="w-full">

                <thead className="bg-slate-50 dark:bg-slate-800">

                    <tr>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tl-2xl">
                            Pairing ID
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Mentor
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200">
                            Mentee
                        </th>

                        <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-200 rounded-tr-2xl">
                            Status
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        pairings.map((pairing)=>(

                            <tr
                                key={pairing.pairing_id}
                                className="
                                    border-b
                                    border-slate-100
                                    dark:border-slate-800
                                    hover:bg-slate-50
                                    dark:hover:bg-slate-800
                                    transition
                                "
                            >

                                <td className="py-4 px-6">

                                    <span className="
                                        px-3
                                        py-1
                                        rounded-lg
                                        bg-indigo-100
                                        dark:bg-indigo-900/30
                                        text-indigo-600
                                        dark:text-indigo-400
                                        text-sm
                                        font-semibold
                                    ">
                                        {pairing.pairing_id}
                                    </span>

                                </td>

                                <td className="font-medium text-slate-800 dark:text-white px-5">
                                    {pairing.mentor_name}
                                </td>

                                <td className="text-slate-500 dark:text-slate-400 px-6">
                                    {pairing.mentee_name}
                                </td>

                                <td className="pl-5 py-4">

                                    <span
                                        className={`
                                            px-3
                                            py-1
                                            rounded-full
                                            text-xs
                                            font-medium

                                            ${
                                                pairing.status === "active"
                                                ? "bg-green-100 text-green-600"
                                                : "bg-slate-100 text-slate-600"
                                            }
                                        `}
                                    >
                                        {pairing.status}
                                    </span>

                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </TableWrapper>
    );
}

export default AdminPage;