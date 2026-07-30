import { useNavigate, NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  return (
    <div className="sidebar">
      <div className="panel-logo">
        <div className="panel-icon">
          <i className="fa-solid fa-plus"></i>
        </div>
        <h2>Blood Bank Admin</h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className="sidebar-link">
          Dashboard
        </NavLink>

        <NavLink to="/donor" className="sidebar-link">
          Donors
        </NavLink>

        <NavLink to="/requestor" className="sidebar-link">
          Requests
        </NavLink>

        <NavLink to="/query" className="sidebar-link">
          Queries
        </NavLink>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
