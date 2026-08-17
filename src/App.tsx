import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import TeamsPage from './pages/TeamsPage.tsx';
import GetMyTeamsPage from './pages/GetMyTeamsPage';
import CreateTeamPage from "./pages/CreateTeamPage.tsx";
import GetOwnedTeamsPage from "./pages/GetOwnedTeamsPage.tsx";
import GetManageableTeamsPage from "./pages/GetManageableTeamsPage.tsx";
import GetAllUsersByAdminPage from "./pages/GetAllUsersByAdminPage.tsx";
import GetAllTeamsByAdminPage from "./pages/GetAllTeamsByAdminPage.tsx";
import AddMemberPage from "./pages/AddMemberPage.tsx";
import RemoveMemberPage from './pages/RemoveMemberPage.tsx';
import UpdateMemberRolePage from './pages/UpdateMemberRolePage.tsx';
import TransferOwnershipPage from './pages/TransferOwnershipPage';
import TransferOwnershipAndLeavePage
    from './pages/TransferOwnershipAndLeavePage';
import GetTeamMembersPage from './pages/GetTeamMembersPage';
import MainMenuPage from "./pages/MainMenuPage.tsx";
import MembersPage from './pages/MembersPage';
import AdministrationPage from './pages/AdministrationPage';
import GetMemberTeamsPage from './pages/GetMemberTeamsPage';
import RemoveTeamPage from './pages/RemoveTeamPage';
function App() {
    return (
        <>
            <Navbar />

            <div className="container mt-5">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route
                        path="/main-menu"
                        element={
                            <ProtectedRoute>
                                <MainMenuPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams"
                        element={
                            <ProtectedRoute>
                                <TeamsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/my"
                        element={
                            <ProtectedRoute>
                                <GetMyTeamsPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/my-owned"
                        element={
                            <ProtectedRoute>
                                <GetOwnedTeamsPage />
                            </ProtectedRoute>
                        }
                    />


                    <Route
                        path="/teams/create"
                        element={
                            <ProtectedRoute>
                                <CreateTeamPage/>
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/teams/remove-team"
                        element={
                            <ProtectedRoute>
                                <RemoveTeamPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/teams/my-manageable"
                        element={
                            <ProtectedRoute>
                                <GetManageableTeamsPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/teams/my-member"
                        element={
                            <ProtectedRoute>
                                <GetMemberTeamsPage />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/users/admin/select-list"
                        element={
                            <ProtectedRoute>
                                <GetAllUsersByAdminPage/>
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/teams/admin/select-list"
                        element={
                            <ProtectedRoute>
                                <GetAllTeamsByAdminPage />
                            </ProtectedRoute>
                        }
                    />


                    <Route
                        path="/teams/members"
                        element={
                            <ProtectedRoute>
                                <GetTeamMembersPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/members"
                        element={
                            <ProtectedRoute>
                                <MembersPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/add-member"
                        element={
                            <ProtectedRoute>
                                <AddMemberPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/remove-member"
                        element={
                            <ProtectedRoute>
                                <RemoveMemberPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/update-member-role"
                        element={
                            <ProtectedRoute>
                                <UpdateMemberRolePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/administration"
                        element={
                            <ProtectedRoute>
                                <AdministrationPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/transfer-ownership"
                        element={
                            <ProtectedRoute>
                                <TransferOwnershipPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/teams/transfer-ownership-and-leave"
                        element={
                            <ProtectedRoute>
                                <TransferOwnershipAndLeavePage />
                            </ProtectedRoute>
                        }
                    />


                </Routes>
            </div>
        </>
    );
}

export default App;