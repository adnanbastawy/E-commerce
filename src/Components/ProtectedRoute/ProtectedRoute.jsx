import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
console.log("ProtectedRoute children:", children);

  const token = localStorage.getItem("userToken");

  // ✅ حماية من undefined
  if (!children) {
    return null;
  }

  if (token) {
    return children;
  } else {
    return <Navigate to="/login" replace />;
  }
  
}
