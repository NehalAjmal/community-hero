import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

export default function Register() {
  const { register, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    full_name: '',
    username: '',
    email: '',
    password: '',
    city: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await register(formData);
    if (success) {
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-[#A855F7] rounded-full border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 animate-bounce delay-200 hidden md:block opacity-50"></div>
      <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-[#3B82F6] rounded-xl border-4 border-gray-900 shadow-[8px_8px_0px_0px_rgba(17,24,39,1)] -z-10 -rotate-12 hidden md:block opacity-50"></div>

      <div className="max-w-md w-full space-y-8 card-neo p-8 sm:p-10 bg-white">
        <div>
          <div className="flex justify-center mb-6">
            <Link to="/" className="w-16 h-16 bg-[#10B981] border-4 border-gray-900 rounded-2xl flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(17,24,39,1)] hover:-translate-y-1 transition-transform">
              <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
            </Link>
          </div>
          <h2 className="text-center text-4xl font-black text-gray-900 uppercase tracking-tighter">
            Join the Heroes
          </h2>
          <p className="text-center text-sm font-bold text-gray-500 mt-2 uppercase tracking-widest">Create an account</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            <Input
              label="Full Name"
              name="full_name"
              required
              value={formData.full_name}
              onChange={handleChange}
            />
            <Input
              label="Username"
              name="username"
              required
              value={formData.username}
              onChange={handleChange}
            />
            <Input
              label="Email address"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
            />
            <Input
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          {error && (
            <div className="text-sm font-bold text-red-900 bg-[#FECACA] p-4 rounded-xl border-2 border-red-500 shadow-[2px_2px_0px_0px_rgba(239,68,68,1)]">
              {error}
            </div>
          )}

          <Button type="submit" variant="primary" className="w-full py-4 text-lg" isLoading={isLoading}>
            Create Account
          </Button>
          
          <div className="text-center text-sm font-bold mt-6">
            <span className="text-gray-600">Already have an account? </span>
            <Link to="/login" className="text-[#3B82F6] hover:text-blue-800 uppercase underline decoration-2 underline-offset-4">
              Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
