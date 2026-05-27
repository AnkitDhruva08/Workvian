import { useState } from "react";

const Register = () => {
    const [name, setName] = useState<string>("");
    const [company, setCompany] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [phone, setPhone] = useState<string>("");
    const [agreed, setAgreed] = useState<boolean>(false);
    const [showPassword, setShowPassword] = useState<boolean>(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-8 font-sans">

            {/* Card wrapper */}
            <div className="flex w-full max-w-[1000px] bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">

                {/* ── Left Panel ── */}
                <div className="flex-1 flex flex-col justify-center px-10 py-12 min-w-0">

                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
                                <rect x="6" y="4" width="14" height="18" rx="2" fill="white" opacity="0.9" />
                                <rect x="9" y="8" width="8" height="1.5" rx="0.75" fill="#6366f1" />
                                <rect x="9" y="11" width="6" height="1.5" rx="0.75" fill="#6366f1" />
                                <rect x="9" y="14" width="7" height="1.5" rx="0.75" fill="#6366f1" />
                                <rect x="12" y="8" width="10" height="14" rx="2" fill="white" stroke="#6366f1" strokeWidth="0.5" opacity="0.7" />
                                <rect x="15" y="12" width="4" height="1.2" rx="0.6" fill="#6366f1" opacity="0.6" />
                                <rect x="15" y="15" width="5" height="1.2" rx="0.6" fill="#6366f1" opacity="0.6" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400 leading-none">Smart Ai</p>
                            <p className="text-xl font-black text-gray-900 leading-tight tracking-tight">Workvian</p>
                        </div>
                    </div>

                    {/* Heading */}
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h1>
                    <p className="text-sm text-gray-500 mb-7">Enter your credentials to access your account</p>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Name  */}
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="block w-full px-4 py-3.5 text-sm text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-gray-400 transition-colors"
                            />
                        </div>

                        {/* Company  */}
                        <div className="space-y-1.5">
                            <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                                Company
                            </label>
                            <input
                                id="company"
                                type="text"
                                placeholder="Company Name"
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                required
                                className="block w-full px-4 py-3.5 text-sm text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-gray-400 transition-colors"
                            />
                        </div>

                        {/* Phone  */}
                        <div className="space-y-1.5">
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                                Phone
                            </label>
                            <input
                                id="phone"
                                type="text"
                                placeholder="Phone Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                className="block w-full px-4 py-3.5 text-sm text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-gray-400 transition-colors"
                            />
                        </div>
                        {/* Email */}
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="block w-full px-4 py-3.5 text-sm text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-gray-400 transition-colors"
                            />
                        </div>

                        {/* Password */}
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                <button
                                    type="button"
                                    className="text-xs font-semibold text-indigo-500 hover:underline"
                                >
                                    Forgot password?
                                </button>
                            </div>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="block w-full px-4 py-3.5 pr-12 text-sm text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-gray-400 transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.97 9.97 0 012.084-3.411M6.53 6.53A9.97 9.97 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.965 9.965 0 01-4.083 5.012M6.53 6.53L3 3m3.53 3.53l11.94 11.94M3 3l18 18" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-1.5">
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                                Confirm Password
                            </label>
                            <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="block w-full px-4 py-3.5 text-sm text-gray-800 border border-gray-300 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 placeholder:text-gray-400 transition-colors"
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-sm font-bold tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Social sign in */}
                    <div className="mt-6 flex items-center gap-3">
                        <span className="text-sm text-gray-500">or sign in using</span>

                        {/* Google */}
                        <button
                            type="button"
                            className="w-9 h-9 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                            <svg width="18" height="18" viewBox="0 0 48 48">
                                <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.86l6.1-6.1C34.46 3.1 29.53 1 24 1 14.82 1 7.01 6.7 3.65 14.68l7.1 5.52C12.44 14.06 17.77 9.5 24 9.5z" />
                                <path fill="#4285F4" d="M46.1 24.5c0-1.64-.15-3.22-.43-4.75H24v9h12.41c-.54 2.89-2.17 5.34-4.62 6.99l7.1 5.52C43.08 37.3 46.1 31.3 46.1 24.5z" />
                                <path fill="#FBBC05" d="M10.75 28.2A14.48 14.48 0 0110 24c0-1.47.25-2.89.7-4.2l-7.1-5.52A23.88 23.88 0 001 24c0 3.83.92 7.46 2.55 10.68l7.2-6.48z" />
                                <path fill="#34A853" d="M24 47c5.53 0 10.18-1.83 13.57-4.96l-7.1-5.52C28.7 38.27 26.47 39 24 39c-6.23 0-11.56-4.56-13.25-10.8l-7.2 6.48C7.01 42.3 14.82 47 24 47z" />
                            </svg>
                        </button>

                        {/* LinkedIn */}
                        <button
                            type="button"
                            className="w-9 h-9 bg-blue-600 hover:bg-blue-700 rounded flex items-center justify-center transition-colors"
                        >
                            <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.36 4.24 5.43v6.31zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM3.56 20.45h3.55V9H3.56v11.45z" />
                            </svg>
                        </button>

                        {/* Microsoft */}
                        <button
                            type="button"
                            className="w-9 h-9 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                            <svg width="16" height="16" viewBox="0 0 21 21">
                                <rect x="1" y="1" width="9" height="9" fill="#F25022" />
                                <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
                                <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
                                <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
                            </svg>
                        </button>
                    </div>

                    {/* Sign in link */}
                    <p className="mt-5 text-sm text-gray-500">
                        Have an account?{" "}
                        <button type="button" className="text-indigo-500 font-semibold hover:underline">
                            Sign in
                        </button>
                    </p>
                </div>

                {/* ── Right Panel ── */}
                <div className="hidden lg:flex flex-col justify-center bg-indigo-50 px-12 py-16 min-w-[360px] max-w-md">

                    {/* Brand mark */}
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <span className="text-xl font-black text-indigo-600 tracking-tight">Workvian</span>
                    </div>

                    {/* Testimonial quote */}
                    <blockquote className="text-gray-800 text-lg font-medium leading-relaxed mb-8">
                        "We were looking for a solution that was constantly evolving. Smart EMS is straightforward and helped us automate some painful HR tasks"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-12 rounded-full bg-indigo-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                            <svg className="w-8 h-8 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-gray-900">Giles Warburton</p>
                            <p className="text-xs text-gray-500">Managing Director / Project Delivery</p>
                        </div>
                    </div>

                    {/* Award badges grid */}
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: "Quality Choice", sub: "2025", color: "bg-blue-600" },
                            { label: "Leader", sub: "Winter 2025", color: "bg-red-500" },
                            { label: "Best For Startups", sub: "2025", color: "bg-indigo-500" },
                            { label: "Gartner Peer Insights", sub: "Customers' Choice", color: "bg-yellow-500" },
                        ].map((badge, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100 min-h-[80px]"
                            >
                                <div className={`w-8 h-8 ${badge.color} rounded-full flex items-center justify-center mb-1.5`}>
                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                </div>
                                <p className="text-[10px] font-bold text-gray-700 leading-tight">{badge.label}</p>
                                <p className="text-[9px] text-gray-400 mt-0.5">{badge.sub}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Help button */}
            <button
                type="button"
                className="fixed bottom-6 right-6 w-10 h-10 rounded-full bg-gray-700 hover:bg-gray-800 text-white text-base font-bold flex items-center justify-center shadow-md transition-colors cursor-pointer"
            >
                ?
            </button>
        </div>
    );
};

export default Register;