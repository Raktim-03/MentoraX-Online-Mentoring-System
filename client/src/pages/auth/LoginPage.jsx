import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import loginImage from "../../assets/login-page-illustration.jpg";
import toast from "react-hot-toast";

function LoginPage(){

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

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

    const handleLogin = async(e)=>{
        e.preventDefault();
        try{

            setLoading(true);
            const response = await API.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            toast.success("Login successful!");
            navigate("/dashboard");

        }
        catch(err){

            setLoading(false);
            toast.error(
                err.response?.data?.message ||
                "Login failed. Please try again."
            );

            console.log(err);
            console.log(err.response?.data);
        }
    };

    return(

        <div className={`min-h-screen flex items-center justify-center p-5 transition-colors duration-300 ${
            darkMode
            ? "bg-slate-950 text-white"
            : "bg-slate-100 text-slate-900"
        }`}>

            <div  className={`w-full max-w-7xl rounded-3xl overflow-hidden flex shadow-xl border transition-colors duration-300 ${
                darkMode
                ? "bg-slate-900 border-slate-800"
                : "bg-white border-slate-200"
            }`}>

                <div className="hidden lg:flex lg:w-1/2 p-1">

                    <img
                        src={loginImage}
                        alt="login"
                        className="w-full h-full object-cover rounded-3xl"
                    />

                </div>

                <div className="w-full lg:w-1/2 flex items-center justify-center p-10">

                   <div
                    className={`w-full max-w-md rounded-3xl p-8 border transition-colors duration-300 ${
                        darkMode
                        ? "bg-slate-900 border-slate-700"
                        : "bg-white border-slate-300"
                    }`}
                   >

                       <h1 className={`text-4xl font-bold mb-2 ${
                                darkMode
                                ? "text-white"
                                : "text-slate-800"
                            }`}
                        >
                            Welcome Back
                        </h1>

                        <p  className={`mb-8 ${
                            darkMode
                            ? "text-slate-400"
                            : "text-slate-500"
                        }`}>
                            Login to continue
                        </p>

                        <form
                            onSubmit={handleLogin}
                            className="space-y-5"
                        >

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

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white py-3 rounded-2xl font-medium transition"
                            >

                                {
                                    loading
                                    ? "Logging in..."
                                    : "Login"
                                }

                            </button>

                        </form>

                        <p className={`text-sm text-center mt-6 ${
                            darkMode
                            ? "text-slate-400"
                            : "text-slate-500"
                        }`}>

                            Don't have an account?
                            <Link
                                to="/signup"
                                className="text-indigo-600 font-medium ml-2"
                            >
                                Create Account
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default LoginPage;