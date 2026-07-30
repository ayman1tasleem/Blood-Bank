import { Routes, Route } from "react-router-dom";
import Signup from "../src/pages/Authentication/Signup";
import Login from "../src/pages/Authentication/Login";
import Home from "./pages/Home";
import Profile from "./Components/Profile/Profile";
import Dashboard from "../src/pages/Admin/Dashboard";
import Request from "../src/pages/RequestForm/Request";
import Donate from "../src/pages/DonationForm/Donate";
import Donor from "../src/pages/Donors/Donor";
import Requestor from "./pages/Requestors/Requestor";
import Query from "./pages/Query/Query";
import ProtectedRoute from "./Routes/ProtectedRoute";
import AdminRoute from "./Routes/AdminRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/request"
        element={
          <ProtectedRoute>
            <Request />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donate"
        element={
          <ProtectedRoute>
            <Donate />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor"
        element={
          <AdminRoute>
            <Donor />
          </AdminRoute>
        }
      />
      <Route
        path="/requestor"
        element={
          <AdminRoute>
            <Requestor />
          </AdminRoute>
        }
      />
      <Route
        path="/query"
        element={
          <AdminRoute>
            <Query />
          </AdminRoute>
        }
      />
    </Routes>
  );
}

export default App;
