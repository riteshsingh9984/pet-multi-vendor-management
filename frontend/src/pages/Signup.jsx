import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PawPrint, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../context/ToastContext';

import { useAuth } from '../context/AuthContext';

export default function Signup() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'CUSTOMER'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API Call
        try {
            if (!formData.name || !formData.email || !formData.password) {
                throw new Error('Please fill in all required fields');
            }

            const response = await fetch('http://localhost:8080/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Signup failed');
            }

            const userData = await response.json();
            login(userData);

            addToast({
                title: 'Account Created!',
                message: 'Welcome to Pet Care.',
                type: 'success'
            });
            navigate('/');
        } catch (err) {
            addToast({
                title: 'Signup Failed',
                message: err.message || 'Something went wrong',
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
                    <h1 className="text-2xl mb-2">Create an Account</h1>
                    <p className="text-sm text-secondary">Join our pet parent community today.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" style={{ top: '50%', transform: 'translateY(-50%)', left: '12px' }}>
                                <User size={18} className="text-tertiary" />
                            </div>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                style={{ paddingLeft: '2.5rem' }}
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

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

                    <div className="form-group mb-6">
                        <label className="form-label">Password</label>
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

                    <div className="form-group mb-6">
                        <label className="form-label">Account Type</label>
                        <select
                            name="role"
                            className="form-input p-2 rounded-md border border-gray-300 w-full"
                            value={formData.role}
                            onChange={handleChange}
                        >
                            <option value="CUSTOMER">Customer / Pet Parent</option>
                            <option value="VENDOR">Vendor / Service Provider</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-full text-base"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login" className="text-primary font-medium">Log in</Link>
                </div>
            </div>
        </div>
    );
}
