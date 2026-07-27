import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CircularProgress } from '@mui/material';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('PATIENT');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Mock registration delay
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/'); // Redirect to login
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-[#eef5fc]">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[70%] bg-blue-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[80%] bg-purple-200/40 rounded-full blur-[130px]" />
        <div className="absolute top-[20%] right-[10%] w-[40%] h-[40%] bg-cyan-200/30 rounded-full blur-[90px]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 w-full p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-2 text-2xl font-bold text-[#005a9c] cursor-pointer" onClick={() => navigate('/')}>
          <span className="text-3xl font-black">+</span> IntelliCare
        </div>
        <nav className="space-x-8 text-gray-600 font-medium">
          <Link to="/" className="cursor-pointer hover:text-blue-600">Login</Link>
          <span className="cursor-pointer font-bold text-gray-800">Register</span>
        </nav>
      </header>

      {/* Register Card */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-xl w-full max-w-[480px] border border-white/50">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[#0076c8] mb-2">Create Account</h2>
          <p className="text-gray-500 font-medium">Join the IntelliCare network today.</p>
        </div>

        {success ? (
          <div className="p-8 text-center text-green-700 bg-green-50 rounded-2xl border border-green-200">
            <h3 className="text-xl font-bold mb-2">Registration Successful!</h3>
            <p className="font-medium text-sm">Redirecting you to the login page...</p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-600 tracking-wider mb-2 uppercase">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 tracking-wider mb-2 uppercase">
                Account Type
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition"
              >
                <option value="PATIENT">Patient</option>
                <option value="DOCTOR">Doctor</option>
              </select>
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
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white transition"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1e7eeb] hover:bg-[#1565c0] text-white font-bold py-3.5 rounded-xl shadow-md transition flex items-center justify-center mt-4"
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
            </button>
          </form>
        )}

        <div className="mt-8 text-center text-sm font-medium text-gray-600">
          Already have an account?{' '}
          <Link to="/" className="text-[#0076c8] hover:underline cursor-pointer">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
