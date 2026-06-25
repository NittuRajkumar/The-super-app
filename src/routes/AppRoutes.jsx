import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import useStore from '../store/useStore'
import Loader from '../components/Loader'

const Register = lazy(() => import('../pages/Register'))
const Categories = lazy(() => import('../pages/Categories'))
const Dashboard = lazy(() => import('../pages/Dashboard'))
const Movies = lazy(() => import('../pages/Movies'))

function ProtectedRoute({ children, condition, redirectTo }) {
  return condition ? children : <Navigate to={redirectTo} replace />
}

function AppRoutes() {
  const { user, categories } = useStore()
  const isRegistered = Boolean(user?.username)
  const hasCategories = categories?.length >= 3

  return (
    <Suspense fallback={<Loader />}> 
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/categories"
          element={
            <ProtectedRoute condition={isRegistered} redirectTo="/register">
              <Categories />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute condition={isRegistered && hasCategories} redirectTo="/categories">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/movies"
          element={
            <ProtectedRoute condition={isRegistered && hasCategories} redirectTo="/categories">
              <Movies />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/register" replace />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
