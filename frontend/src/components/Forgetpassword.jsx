import { useState } from 'react';
import { Mail, MessageSquare, ArrowLeft, Shield, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const [resetMethod, setResetMethod] = useState('email'); // 'email' or 'otp'
  const [step, setStep] = useState(1); // 1: enter email/phone, 2: verify OTP, 3: reset password
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    otp: ['', '', '', '', '', ''],
    newPassword: '',
    confirmPassword: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOtpChange = (index, value) => {
    if (value.length <= 1) {
      const newOtp = [...formData.otp];
      newOtp[index] = value;
      setFormData(prev => ({
        ...prev,
        otp: newOtp
      }));
      
      // Auto focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  const handleSendReset = () => {
    if (resetMethod === 'email') {
      // Simulate email sent
      setStep(resetMethod === 'email' ? 3 : 2);
    } else {
      // For OTP, go to verification step
      setStep(2);
    }
  };

  const handleVerifyOtp = () => {
    setStep(3);
  };

  const handleResetPassword = () => {
    // Handle password reset logic
    alert('Password reset successful!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-800">
                Just<span className="text-green-500">Park</span>.lk
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to='/'><button className='text-gray-600 hover:text-green-500 font-medium'>Home</button></Link>
              <a href="#" className="text-gray-600 hover:text-green-500 font-medium">About</a>
              <a href="#" className="text-gray-600 hover:text-green-500 font-medium">Services</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">🌐 EN</span>
              <a href="#" className="text-gray-600 hover:text-green-500">Contact Sales</a>

            <Link to='/login'>
              <button className=' text-gray-600  hover:text-green-500'>Login</button>
            </Link>
            <Link to='/signup'>
              <button className='bg-green-500 text-white px-4 py-2 rounded-full hover:bg-green-600 transition-colors'>
                Sign up free →
                </button>
            </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          
          {/* Form Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                {step === 1 ? 'Forgot Password?' : step === 2 ? 'Verify OTP' : 'Reset Password'}
              </h1>
              <p className="text-gray-600 text-lg">
                {step === 1 
                  ? "Don't worry! Choose how you'd like to reset your password."
                  : step === 2 
                  ? "Enter the verification code sent to your device."
                  : "Create a new secure password for your account."
                }
              </p>
            </div>

            {/* Step 1: Choose Reset Method */}
            {step === 1 && (
              <div className="space-y-6">
                {/* Method Selection */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setResetMethod('email')}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center gap-3 font-medium ${
                      resetMethod === 'email'
                        ? 'border-green-500 bg-green-500 text-white shadow-lg'
                        : 'border-gray-200 hover:border-green-500 hover:shadow-md'
                    }`}
                  >
                    <Mail size={20} />
                    Email
                  </button>
                  <button
                    onClick={() => setResetMethod('otp')}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center gap-3 font-medium ${
                      resetMethod === 'otp'
                        ? 'border-green-500 bg-green-500 text-white shadow-lg'
                        : 'border-gray-200 hover:border-green-500 hover:shadow-md'
                    }`}
                  >
                    <MessageSquare size={20} />
                    SMS OTP
                  </button>
                </div>

                {/* Input Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {resetMethod === 'email' ? 'Email Address' : 'Phone Number'}
                  </label>
                  <input
                    type={resetMethod === 'email' ? 'email' : 'tel'}
                    placeholder={resetMethod === 'email' ? 'Enter your email address' : 'Enter your phone number'}
                    value={resetMethod === 'email' ? formData.email : formData.phone}
                    onChange={(e) => handleInputChange(resetMethod === 'email' ? 'email' : 'phone', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none transition-colors bg-gray-50 focus:bg-white"
                  />
                </div>

                <button
                  onClick={handleSendReset}
                  className="w-full bg-green-500 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-green-600 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                >
                  {resetMethod === 'email' ? 'Send Reset Link' : 'Send OTP'}
                </button>
              </div>
            )}

            {/* Step 2: OTP Verification */}
            {step === 2 && resetMethod === 'otp' && (
              <div className="space-y-6">
                <div className="text-center">
                  <p className="text-gray-600 mb-6">
                    We sent a 6-digit code to {formData.phone}
                  </p>
                  
                  <div className="flex justify-center gap-3 mb-6">
                    {formData.otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength="1"
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        className="w-14 h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-colors"
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-500">
                    Didn't receive the code? 
                    <button className="text-green-500 hover:underline ml-1">
                      Resend OTP
                    </button>
                  </p>
                </div>

                <button
                  onClick={handleVerifyOtp}
                  className="w-full bg-green-500 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-green-600 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                >
                  Verify OTP
                </button>
              </div>
            )}

            {/* Step 3: Reset Password */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter your new password"
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none transition-colors bg-gray-50 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="Confirm your new password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none transition-colors bg-gray-50 focus:bg-white"
                  />
                </div>

                <button
                  onClick={handleResetPassword}
                  className="w-full bg-green-500 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-green-600 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                >
                  Reset Password
                </button>
              </div>
            )}

            {/* Back to Login */}
            <div className="mt-8 text-center">
              <Link to='/login'><button>
                <ArrowLeft size={16} />
                Back to Login
               </button></Link> 
            </div>
          </div>

          {/* Illustration Section */}
          <div className="hidden lg:flex flex-col items-center justify-center space-y-8">
            {/* Animated Security Illustration */}
            <div className="relative w-96 h-80 bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 rounded-3xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-transparent"></div>
              
              {/* Floating Security Icons */}
              <div className="relative z-10">
                <div className="animate-bounce">
                  <Shield size={80} className="text-white/90" />
                </div>
                
                <div className="absolute -top-4 -right-4 animate-pulse">
                  <Lock size={24} className="text-white/70" />
                </div>
                
                <div className="absolute -bottom-4 -left-4 animate-pulse delay-1000">
                  <Mail size={24} className="text-white/70" />
                </div>
              </div>
              
              {/* Background Decorations */}
              <div className="absolute top-4 left-4 w-8 h-8 bg-white/10 rounded-full animate-pulse"></div>
              <div className="absolute bottom-8 right-8 w-12 h-12 bg-white/10 rounded-full animate-pulse delay-500"></div>
              <div className="absolute top-1/2 left-2 w-6 h-6 bg-white/10 rounded-full animate-pulse delay-700"></div>
            </div>

            {/* Brand Section */}
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-gray-800">
                Just<span className="text-green-500">Park</span>.lk
              </h2>
              <p className="text-gray-600 max-w-md text-lg leading-relaxed">
                Secure password recovery to get you back to hassle-free parking. Your account security is our priority.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}