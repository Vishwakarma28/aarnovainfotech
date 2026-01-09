import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: '', 
        email: '',
        password: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Processing...');

        const endpoint = isLogin ? 'http://localhost:5000/api/login' : 'http://localhost:5000/api/signup';
        
        if (isLogin) {
            try {
                const response = await fetch('http://localhost:5000/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: formData.email, password: formData.password })
                });
                const data = await response.json();
                if (data.success) {
                    setStatus('Login Successful!');
                } else {
                    setStatus(data.message || 'Login Failed');
                }
            } catch (err) {
                setStatus('Error connecting to server');
            }
        } else {
            setStatus('Signup Simulated (Backend not implemented for signup storage)');
        }
    };

    return (
        <div className="bg-gray-50 pb-20">
 
            <div className="bg-blue-950 text-white py-20 pb-28 text-center">
                <h1 className="text-4xl font-bold">{isLogin ? 'Welcome Back!' : 'Join Us Today!'}</h1>
            </div>

            <div className="container  mx-auto px-4 -mt-16 flex justify-center">
                <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden">
                
                    <div className="flex">
                        <button
                            className={`flex-1 py-4 font-bold text-center transition ${isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-500 bg-gray-50'}`}
                            onClick={() => { setIsLogin(true); setStatus(''); }}
                        >
                            Login
                        </button>
                        <button
                            className={`flex-1 py-4 font-bold text-center transition ${!isLogin ? 'text-primary border-b-2 border-primary' : 'text-gray-500 bg-gray-50'}`}
                            onClick={() => { setIsLogin(false); setStatus(''); }}
                        >
                            Sign Up
                        </button>
                    </div>

                    <div className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {!isLogin && (
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Full Name</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            className="w-full border border-gray-300 rounded px-4 py-2 pl-10 focus:outline-none focus:border-primary"
                                            placeholder="John Doe"
                                        />
                                        <div className="absolute left-3 top-2.5 text-gray-400">
                                            <Mail className="w-5 h-5" />
                                            
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Email</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded px-4 py-2 pl-10 focus:outline-none focus:border-primary"
                                        placeholder="example@mail.com"
                                        required
                                    />
                                    <div className="absolute left-3 top-2.5 text-gray-400">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-gray-700 font-bold mb-2">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full border border-gray-300 rounded px-4 py-2 pl-10 pr-10 focus:outline-none focus:border-primary"
                                        placeholder="********"
                                        required
                                    />
                                    <div className="absolute left-3 top-2.5 text-gray-400">
                                        <Lock className="w-5 h-5" />
                                    </div>
                                    <button
                                        type="button"
                                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                            </div>

                            {isLogin && (
                                <div className="flex justify-between items-center text-sm">
                                    <label className="flex items-center text-gray-600">
                                        <input type="checkbox" className="mr-2" />
                                        Remember Me
                                    </label>
                                    <a href="#" className="text-secondary hover:underline">Forgot Password?</a>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full bg-primary text-white font-bold py-3 rounded hover:bg-blue-800 transition shadow-lg"
                            >
                                {isLogin ? 'Login' : 'Sign Up'}
                            </button>

                            {status && <p className={`text-center text-sm font-medium ${status.includes('Success') ? 'text-green-600' : 'text-red-500'}`}>{status}</p>}

                            <div className="text-center text-gray-600 mt-4">
                                {isLogin ? "Don't have an account? " : "Already have an account? "}
                                <button
                                    type="button"
                                    className="text-secondary font-bold hover:underline"
                                    onClick={() => { setIsLogin(!isLogin); setStatus(''); }}
                                >
                                    {isLogin ? 'Sign Up' : 'Login'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
