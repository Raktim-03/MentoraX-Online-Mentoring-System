import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPages";
import PairingsPage from "../pages/pairings/PairingsPage";
import MeetingsPage from "../pages/meetings/MeetingsPage";
import ReportsPage from "../pages/reports/ReportsPage";
import SignupPage from "../pages/auth/SignupPage";
import LandingPage from "../pages/LandingPage"
import ProtectedRoute from "./ProtectedRoute";
import RoleProtectedRoute from "./RoleProtectedRoute";
import AdminPage from "../pages/admin/adminPages";

function AppRoutes(){
    return <BrowserRouter>
                <Routes>

                    <Route path="/" element={<LandingPage/>}/>

                    <Route
                        path="/login"
                        element={<LoginPage/>}
                    />

                    <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <DashboardPage/>
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/pairings"
                        element={
                            <RoleProtectedRoute
                                allowedRoles={["coordinator"]}
                            >

                                <PairingsPage/>

                            </RoleProtectedRoute>
                        }
                    />

                    <Route
                        path="/reports"
                        element={
                            <RoleProtectedRoute
                                allowedRoles={[
                                    "mentor",
                                    "coordinator",
                                    "mentee"
                                ]}
                            >

                                <ReportsPage/>

                            </RoleProtectedRoute>
                        }
                    />

                    <Route
                        path="/meetings"
                        element={
                            <ProtectedRoute>
                                <MeetingsPage/>
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin"
                        element={
                            <RoleProtectedRoute
                                allowedRoles={["coordinator"]}
                            >
                                <AdminPage/>
                            </RoleProtectedRoute>
                        }
                    />

                    <Route
                        path="/signup"
                        element={<SignupPage/>}
                    />
                </Routes>
            </BrowserRouter>
}

export default AppRoutes;