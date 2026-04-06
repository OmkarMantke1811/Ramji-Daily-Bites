import FloatingShape from "./components/FloatingShape.jsx"
import Navbar from "./components/Navbar.jsx"
import { Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom"
import LoginPage from "./pages/LoginPage.jsx"
import SignUpPage from "./pages/SignUpPage.jsx"
import VerifyEmailPage from "./pages/VerifyEmailPage.jsx"
import HomePage from "./pages/HomePage.jsx"
import DashboardPage from "./pages/DashboardPage.jsx"

function AppContent() {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <>
      {/* Global Navbar */}
      <Navbar />

      <div className={isDashboard ? '' : 'min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 flex items-center justify-center relative overflow-hidden'}>
        {!isDashboard && (
          <>
            <FloatingShape color="bg-green-500" size="w-64 h-64" top="-5%" left="10%" delay={0} />
            <FloatingShape color="bg-emrald-500" size="w-48 h-48" top="70%" left="80%" delay={5} />
            <FloatingShape color="bg-lime-500" size="w-32 h-32" top="40%" left="-10%" delay={2} />
          </>
        )}
        
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path="/signup" element={<SignUpPage/>}/>
          <Route path="/login" element={<LoginPage/>}/>
          <Route path="/verify-Email" element={<VerifyEmailPage/>} />
          <Route path="/dashboard" element={<DashboardPage/>} />
        </Routes>
      </div>
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
