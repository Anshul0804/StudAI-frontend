import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import { 
  Eye, 
  EyeOff, 
  UserPlus, 
  Sparkles, 
  Brain, 
  CheckCircle,
  BookOpen,
  Target,
  Zap,
  Lock,
  Mail,
  User,
  ArrowRight,
  Shield,
  TrendingUp
} from "lucide-react";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    password: "" 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    
    // Calculate password strength
    if (name === "password") {
      let strength = 0;
      if (value.length >= 8) strength += 1;
      if (/[A-Z]/.test(value)) strength += 1;
      if (/[0-9]/.test(value)) strength += 1;
      if (/[^A-Za-z0-9]/.test(value)) strength += 1;
      setPasswordStrength(strength);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    // Password validation
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return;
    }
    
    try {
      setLoading(true);
      const data = await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });

      login(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStrengthColor = (strength) => {
    if (strength <= 1) return "bg-red-500";
    if (strength === 2) return "bg-amber-500";
    if (strength === 3) return "bg-emerald-400";
    return "bg-emerald-500";
  };

  const getStrengthText = (strength) => {
    if (strength <= 1) return "Weak";
    if (strength === 2) return "Fair";
    if (strength === 3) return "Good";
    return "Strong";
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Section - Enhanced */}
      <div className="lg:w-1/2 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 text-white p-8 lg:p-12 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full animate-pulse delay-500"></div>
        </div>

        <div className="relative z-10 h-full flex flex-col justify-between">
          {/* Branding */}
          <div className="flex items-center space-x-3 mb-12">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold tracking-tight">StudyAI</span>
              <span className="block text-sm text-emerald-200 font-medium mt-0.5">
                Start Your Learning Journey
              </span>
            </div>
          </div>

          {/* Hero Content */}
          <div className="max-w-lg">
            <div className="mb-10">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Join 10,000+ Successful Learners
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                Build Your Knowledge
                <span className="block text-emerald-200">With AI Guidance</span>
              </h1>
              <p className="text-lg text-emerald-100 leading-relaxed opacity-90">
                Create your account and unlock personalized learning paths, AI-generated content, and progress tracking designed for your success.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
              {[
                {
                  icon: <TrendingUp className="w-5 h-5" />,
                  title: "95% Success Rate",
                  desc: "Higher retention with AI methods"
                },
                {
                  icon: <BookOpen className="w-5 h-5" />,
                  title: "50K+ Resources",
                  desc: "AI-generated study materials"
                },
                {
                  icon: <Target className="w-5 h-5" />,
                  title: "Personalized Paths",
                  desc: "Custom learning roadmaps"
                },
                {
                  icon: <Shield className="w-5 h-5" />,
                  title: "Progress Tracking",
                  desc: "Visualize your improvement"
                }
              ].map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3 p-4 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]">
                  <div className="p-2 rounded-lg bg-emerald-500/20">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{benefit.title}</h3>
                    <p className="text-sm text-emerald-200/80 mt-0.5">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-emerald-400 border-2 border-emerald-800"></div>
                ))}
              </div>
              <div>
                <p className="text-sm text-emerald-100 italic">
                  "StudyArchitect helped me improve my grades by 40% in just 3 months!"
                </p>
                <p className="text-xs text-emerald-200/80 mt-1">— Alex, Medical Student</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Enhanced Form */}
      <div className="lg:w-1/2 flex items-center justify-center bg-gradient-to-b from-white to-gray-50 p-6 lg:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-10">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-2xl flex items-center justify-center shadow-lg mb-3">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">StudyArchitect</span>
              <span className="text-sm text-gray-500 font-medium mt-1">
                Create Your Account
              </span>
            </div>
          </div>

          {/* Form Container */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 mb-4">
                <UserPlus className="w-6 h-6 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Start Learning Today
              </h2>
              <p className="text-gray-600 mt-2">
                Create your free account and unlock AI-powered learning
              </p>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50 focus:outline-none transition-all placeholder-gray-400"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-gray-50 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50 focus:outline-none transition-all placeholder-gray-400"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={form.password}
                    onChange={onChange}
                    className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-gray-50 border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50 focus:outline-none transition-all placeholder-gray-400"
                    placeholder="Create a strong password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                
                {/* Password Strength Meter */}
                {form.password && (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Password strength:</span>
                      <span className={`text-xs font-semibold ${
                        passwordStrength <= 1 ? 'text-red-600' :
                        passwordStrength === 2 ? 'text-amber-600' :
                        'text-emerald-600'
                      }`}>
                        {getStrengthText(passwordStrength)}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${getStrengthColor(passwordStrength)}`}
                        style={{ width: `${(passwordStrength / 4) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 space-y-1">
                      <p className="flex items-center">
                        <CheckCircle className={`w-3 h-3 mr-1 ${form.password.length >= 8 ? 'text-emerald-500' : 'text-gray-300'}`} />
                        At least 8 characters
                      </p>
                      <p className="flex items-center">
                        <CheckCircle className={`w-3 h-3 mr-1 ${/[A-Z]/.test(form.password) ? 'text-emerald-500' : 'text-gray-300'}`} />
                        One uppercase letter
                      </p>
                      <p className="flex items-center">
                        <CheckCircle className={`w-3 h-3 mr-1 ${/[0-9]/.test(form.password) ? 'text-emerald-500' : 'text-gray-300'}`} />
                        One number
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start space-x-3">
                <button
                  type="button"
                  className="mt-1"
                >
                  <div className="w-5 h-5 rounded border-2 border-gray-300 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </button>
                <p className="text-sm text-gray-600">
                  I agree to the{" "}
                  <Link to="/terms" className="text-emerald-600 hover:text-emerald-700 font-medium">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-emerald-600 hover:text-emerald-700 font-medium">
                    Privacy Policy
                  </Link>
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                  <p className="text-red-700 text-sm flex items-center">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full group px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Free Account
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Or sign up with</span>
              </div>
            </div>

            {/* Social Sign Up */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                className="px-4 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">Google</span>
              </button>
              <button
                type="button"
                className="px-4 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="#000000" viewBox="0 0 24 24">
                  <path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10S2 17.514 2 12 6.486 2 12 2zm0-2C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4 17h-2v-5h2v5zm-1-6.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM12 8c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                </svg>
                <span className="text-sm font-medium text-gray-700">GitHub</span>
              </button>
            </div>

            {/* Login Link */}
            <div className="text-center pt-6 border-t border-gray-100">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-emerald-600 hover:text-emerald-700 font-semibold inline-flex items-center"
                >
                  Sign in here
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </p>
            </div>
          </div>

          {/* Security Assurance */}
          <div className="text-center mt-6">
            <div className="inline-flex items-center space-x-4 text-xs text-gray-500">
              <span className="flex items-center">
                <Shield className="w-3 h-3 mr-1" />
                256-bit SSL Encryption
              </span>
              <span className="flex items-center">
                <Lock className="w-3 h-3 mr-1" />
                Your data is secure
              </span>
              <span className="flex items-center">
                <Sparkles className="w-3 h-3 mr-1" />
                No credit card required
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}