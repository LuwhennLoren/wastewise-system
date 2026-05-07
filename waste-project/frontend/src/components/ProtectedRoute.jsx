import { isLoggedIn } from "../services/auth";

function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    window.location.href = "/login";
    return null;
  }

  return children;
}

export default ProtectedRoute;