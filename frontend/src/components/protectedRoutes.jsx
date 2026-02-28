import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux"

const ProtectedRoute = ({ children, requireAdmin }) => {
  const { user } = useSelector((state) => state.auth)

  if (!user) {
    return <Navigate to="/login" />
  }

  if (requireAdmin && user.role !== "admin") {
    return <Navigate to="/dashboard" />
  }

  return <>{children}</>
}

export default ProtectedRoute
