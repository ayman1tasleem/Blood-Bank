import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

function AdminRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen for Firebase auth initialization
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    // Simple inline loading UI while Firebase restores state
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#8b0000" }}>
        Loading Admin Panel...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.email !== "aymantasleem@gmail.com") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default AdminRoute;
