import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import loginImage from "../../assets/login-page-illustration.jpg";
import toast from "react-hot-toast";

function SignupPage(){

    const [loading, setLoading] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [employeeId, setEmployeeId] = useState("");
    const [designation, setDesignation] = useState("");
    const [department, setDepartment] = useState("");
    const [role, setRole] = useState("mentee");
    const navigate = useNavigate();

    
    const [darkMode, setDarkMode] = useState(
        localStorage.getItem("theme") === "dark"
    );

        useEffect(()=>{
        if(darkMode){
            document.documentElement.classList.add("dark");
            localStorage.setItem(
                "theme",
                "dark"
            );
        }

        else{
            document.documentElement.classList.remove("dark");
            localStorage.setItem(
                "theme",
                "light"
            );
        }

    }, [darkMode]);

    const handleSignup = async(e)=>{
        e.preventDefault();
        try{

            setLoading(true);
            const response = await API.post(
                "/auth/register",
                {
                    name,
                    email,
                    username,
                    password,
                    role,
                    
                    employee_id : employeeId,
                    designation,
                    department
                }
            );

            console.log(response.data);
            toast.success("Account created successfully!");
            navigate("/");

        }
        catch(err){

            setLoading(false);
            console.log(err);
            console.log(err.response?.data);

            toast.error(
                err.response?.data?.message ||
                "Signup failed. Please try again."
            );
        }
    };

    return(

        <div    className={`min-h-screen flex items-center justify-center p-5 transition-colors duration-300 ${
                    darkMode
                    ? "bg-slate-950 text-white"
                    : "bg-slate-100 text-slate-900"
                }`}>

            <div    className={`w-full max-w-7xl rounded-3xl overflow-hidden flex shadow-xl border transition-colors duration-300 ${
                    darkMode
                    ? "bg-slate-900 border-slate-800"
                    : "bg-white border-slate-200"
                }`}>

                <div className="hidden lg:flex lg:w-1/2 p-1">

                    <img
                        src={loginImage}
                        alt="signup"
                        className="w-full h-full object-cover rounded-3xl"
                    />

                </div>

                <div className="w-full lg:w-1/2 flex items-center justify-center p-10">

                    <div   className={`w-full max-w-md rounded-3xl p-8 border transition-colors duration-300 ${
                            darkMode
                            ? "bg-slate-900 border-slate-700"
                            : "bg-white border-slate-300"
                        }`}>

                        <h1 className={`text-4xl font-bold mb-2 ${
                            darkMode
                            ? "text-white"
                            : "text-slate-800"
                        }`}>
                            Create Account
                        </h1>

                        <p className={`mb-8 ${
                                darkMode
                                ? "text-slate-400"
                                : "text-slate-500"
                            }`}>
                            Register yourself to access
                        </p>

                        <form
                            onSubmit={handleSignup}
                            className="space-y-5"
                        >

                            <div>

                                <label className={`block text-sm font-medium mb-2 ${
                                        darkMode
                                        ? "text-slate-300"
                                        : "text-slate-600"
                                    }`}>
                                    Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e)=> setName(e.target.value)}
                                    className={`w-full rounded-2xl px-5 py-3 text-sm border transition ${
                                            darkMode
                                            ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                                            : "bg-slate-50 border-slate-200 text-slate-900"
                                        }`}
                                                                        />

                            </div>

                            <div>

                                <label className={`block text-sm font-medium mb-2 ${
                                            darkMode
                                            ? "text-slate-300"
                                            : "text-slate-600"
                                        }`}>
                                            
                                           Email
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e)=> setEmail(e.target.value)}
                                    className={`w-full rounded-2xl px-5 py-3 text-sm border transition ${
                                        darkMode
                                        ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                                        : "bg-slate-50 border-slate-200 text-slate-900"
                                    }`}
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-medium text-slate-600 mb-2">
                                    Username
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e)=> setUsername(e.target.value)}
                                    className={`w-full rounded-2xl px-5 py-3 text-sm border transition ${
                                        darkMode
                                        ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                                        : "bg-slate-50 border-slate-200 text-slate-900"
                                    }`}
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-medium text-slate-600 mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e)=> setPassword(e.target.value)}
                                    className={`w-full rounded-2xl px-5 py-3 text-sm border transition ${
                                        darkMode
                                        ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                                        : "bg-slate-50 border-slate-200 text-slate-900"
                                    }`}
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-medium text-slate-600 mb-2">
                                    Role
                                </label>

                                <select
                                    value={role}
                                    onChange={(e)=> setRole(e.target.value)}
                                    className={`w-full rounded-2xl px-5 py-3 text-sm border transition ${
                                        darkMode
                                        ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                                        : "bg-slate-50 border-slate-200 text-slate-900"
                                    }`}
                                >

                                    <option value="mentee">
                                        Mentee
                                    </option>

                                    <option value="mentor">
                                        Mentor
                                    </option>

                                    <option value="coordinator">
                                        Coordinator
                                    </option>

                                </select>

                            </div>
                            
                            {
                            role === "coordinator" && (

                                <>

                                    <input
                                        type="text"
                                        placeholder="Employee ID"
                                        value={employeeId}
                                        onChange={(e)=>
                                            setEmployeeId(e.target.value)
                                        }
                                        className={`w-full rounded-xl px-4 py-3 border transition ${
                                            darkMode
                                            ? "bg-slate-800 border-slate-700 text-white placeholder:text-slate-400"
                                            : "bg-white border-slate-300 text-slate-900"
                                        }`}
                                    />

                                    <input
                                        type="text"
                                        placeholder="Designation"
                                        value={designation}
                                        onChange={(e)=>
                                            setDesignation(e.target.value)
                                        }
                                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Department"
                                        value={department}
                                        onChange={(e)=>
                                            setDepartment(e.target.value)
                                        }
                                        className="w-full border border-slate-300 rounded-xl px-4 py-3"
                                    />

                                </>
                            )
                        }

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 rounded-2xl font-medium transition"
                            >

                                {
                                    loading
                                    ? "Creating Account..."
                                    : "Create Account"
                                }

                            </button>

                        </form>

                        <p className={`text-sm mt-6 text-center ${
                            darkMode
                            ? "text-slate-400"
                            : "text-slate-500"
                        }`}>

                            Already have an account?

                            <Link
                                to="/login"
                                className="text-indigo-600 font-medium ml-2"
                            >
                                Login
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default SignupPage;