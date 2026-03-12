import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PawPrint, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../context/ToastContext';

import { useAuth } from '../context/AuthContext';

export default function Login() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API Call
        try {
            if (!formData.email || !formData.password) {
                throw new Error('Please enter both email and password');
            }

            const response = await fetch('http://localhost:8080/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Login failed');
            }

            const userData = await response.json();
            login(userData);

            addToast({
                title: 'Welcome Back!',
                message: 'You have successfully logged in.',
                type: 'success'
            });
            navigate('/');
        } catch (err) {
            addToast({
                title: 'Login Failed',
                message: err.message || 'Invalid credentials',
                type: 'error'
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">
                        <PawPrint size={24} />
                    </div>
                    <h1 className="text-2xl mb-2">Welcome Back</h1>
                    <p className="text-sm text-secondary">Log in to manage your pets and orders.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" style={{ top: '50%', transform: 'translateY(-50%)', left: '12px' }}>
                                <Mail size={18} className="text-tertiary" />
                            </div>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                style={{ paddingLeft: '2.5rem' }}
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group mb-2">
                        <div className="flex justify-between items-center">
                            <label className="form-label">Password</label>
                            <a href="#" className="text-xs font-medium text-primary">Forgot password?</a>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" style={{ top: '50%', transform: 'translateY(-50%)', left: '12px' }}>
                                <Lock size={18} className="text-tertiary" />
                            </div>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                className="form-input"
                                style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                className="absolute right-0 flex items-center pr-3 bg-transparent border-none cursor-pointer"
                                style={{ top: '50%', transform: 'translateY(-50%)', right: '12px' }}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} className="text-tertiary" /> : <Eye size={18} className="text-tertiary" />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full text-base mt-4"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Logging in...' : 'Log In'}
                    </button>
                </form>

                <div className="auth-footer">
                    Don't have an account? <Link to="/signup" className="text-primary font-medium">Sign up here</Link>
                </div>
            </div>
        </div>
    );
}
