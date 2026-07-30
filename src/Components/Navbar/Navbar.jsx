import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        alert("Logout Successful");
        setIsMobileMenuOpen(false);
        navigate("/");
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  const handleSectionClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div
        className="logo"
        onClick={() => {
          closeMobileMenu();
          navigate("/");
        }}
        style={{ cursor: "pointer" }}
      >
        <div className="icon">
          <i className="fa-solid fa-plus"></i>
        </div>
        <h2>Blood Bank</h2>
      </div>

      {/* Hamburger Toggle Button */}
      <button
        className={`hamburger ${isMobileMenuOpen ? "active" : ""}`}
        onClick={toggleMobileMenu}
        aria-label="Toggle navigation menu"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      {/* Navigation Content Wrapper */}
      <div className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
        <ul>
          <li>
            <Link to="/" onClick={closeMobileMenu}>
              Home
            </Link>
          </li>
          <li>
            <span
              className="nav-link-item"
              onClick={() => handleSectionClick("about")}
            >
              Why Donate
            </span>
          </li>
          <li>
            <Link to="/donate" onClick={closeMobileMenu}>
              Become Donor
            </Link>
          </li>
          <li>
            <Link to="/request" onClick={closeMobileMenu}>
              Request Blood
            </Link>
          </li>
          <li>
            <span
              className="nav-link-item"
              onClick={() => handleSectionClick("contact")}
            >
              Contact
            </span>
          </li>
        </ul>

        <div className="nav-actions">
          {user && (
            <Link
              to="/profile"
              className="profile-link"
              onClick={closeMobileMenu}
            >
              {user.email.charAt(0).toUpperCase()}
            </Link>
          )}

          {user ? (
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={closeMobileMenu}>
              <button className="logout-btn">Login</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
