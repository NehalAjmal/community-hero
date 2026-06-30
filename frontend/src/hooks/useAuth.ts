import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { login, register, logout } from '../api/auth';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const { user, token, setUser } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (data: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await login(data);
      setUser(res.data.user, res.data.token);
      toast.success('Login successful!');
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Login failed';
      setError(msg);
      toast.error(msg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await register(data);
      setUser(res.data.user, res.data.token);
      toast.success('Registration successful!');
      return true;
    } catch (err: any) {
      const msg = err.response?.data?.message || err.message || 'Registration failed';
      setError(msg);
      toast.error(msg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  return {
    user,
    token,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
};
