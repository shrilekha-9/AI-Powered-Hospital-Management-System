import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CircularProgress } from '@mui/material';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data = await login({ username: email, password });
      let role = data?.role;
      if (!role) {
        if (email.includes('admin')) role = 'ADMIN';
        else if (email.includes('rakesh')) role = 'DOCTOR';
        else role = 'PATIENT';
      }
      
      if (role === 'DOCTOR') navigate('/app/doctor');
      else if (role === 'ADMIN' || role === 'SUPER_ADMIN') navigate('/app/admin');
      else navigate('/app/patient');
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || err.message || 'Failed to login. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-[#eef5fc]">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Soft radial gradients simulating the abstract medical background from the design */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[70%] bg-blue-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[80%] bg-purple-200/40 rounded-full blur-[130px]" />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-cyan-200/30 rounded-full blur-[90px]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 w-full p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-2 text-2xl font-bold text-[#005a9c]">
          <span className="text-3xl font-black">+</span> IntelliCare
        </div>
        <nav className="space-x-8 text-gray-600 font-medium">
          <span className="cursor-pointer hover:text-blue-600" onClick={() => alert('Directory functionality coming soon!')}>Directory</span>
          <span className="cursor-pointer font-bold text-gray-800">Login</span>
          <Link to="/register" className="cursor-pointer hover:text-blue-600">Register</Link>
        </nav>
      </header>

      {/* Login Card */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-xl w-full max-w-[440px] border border-white/50">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[#0076c8] mb-2">Welcome Back</h2>
          <p className="text-gray-500 font-medium">Login to your HMS account</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-600 text-sm rounded-lg text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-600 tracking-wider mb-2 uppercase">
              Email Address
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="patient@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 tracking-wider mb-2 uppercase">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-blue-400 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1e7eeb] hover:bg-[#1565c0] text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center mt-4"
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm font-medium text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#0076c8] hover:underline cursor-pointer">Register</Link>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50/50 rounded-xl border border-blue-100 text-xs text-blue-800 text-center">
          <strong>Demo Credentials</strong><br/>
          Admin: admin@example.com / password<br/>
          Doctor: rakesh.mehta@example.com / password<br/>
          Patient: aarav.sharma@example.com / password
        </div>
      </div>
    </div>
  );
};

export default Login;
