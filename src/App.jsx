import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPages from "./pages/Users/landing-page";
import SuperDashboard from "./pages/Super-admin/Dashboard";
import AdminPage from "./pages/Super-admin/Admin";
import SuperHeader from "./components/SuperAdmin/Header";
import Navigations from "./components/SuperAdmin/navigation";

{
  /* SAD means Super Admin Dashboard */
}
function SAD() {
  return (
    <>
      <SuperHeader />
      <Navigations />
      <SuperDashboard />
    </>
  );
}

function SADPlayers() {
  return (
    <>
      <SuperHeader />
      <Navigations />
      <SuperDashboard />
    </>
  );
}

function SADTournaments() {
  return (
    <>
      <SuperHeader />
      <Navigations />
      <SuperDashboard />
    </>
  );
}

function SADHistory() {
  return (
    <>
      <SuperHeader />
      <Navigations />
      <SuperDashboard />
    </>
  );
}

function SADAdmin() {
  return (
    <>
      <SuperHeader />
      <Navigations />
      <AdminPage />
    </>
  );
}

function UserPages() {
  return (
    <>
      <LandingPages />
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserPages />} />

        {/* Super Admin Routes */}
        <Route path="/Super/Dashboard" element={<SAD />} />
        <Route path="/Super/Players" element={<SADPlayers />} />
        <Route path="/Super/Tournaments" element={<SADTournaments />} />
        <Route path="/Super/History" element={<SADHistory />} />
        <Route path="/Super/Admin" element={<SADAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;
