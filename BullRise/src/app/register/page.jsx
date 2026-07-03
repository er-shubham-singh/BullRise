"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Lock, Phone, User, Mail, ShieldAlert, AlertCircle, CheckCircle, ArrowLeft, Clock } from "lucide-react";
import api from "@/config/api";

export default function RegisterPage() {
  const { register } = useAuth();
  
  // Registration workflow step: "EMAIL", "OTP", "DETAILS"
  const [step, setStep] = useState("EMAIL");
  
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [signupToken, setSignupToken] = useState("");
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobileNo: "",
    password: "",
    confirmPassword: "",
    role: "User",
  });
  
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  
  // OTP Countdown timer state (10 mins = 600s)
  const [timer, setTimer] = useState(600);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (timerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setTimerActive(false);
      setError("OTP has expired. Please request a new one.");
    }
    return () => clearInterval(interval);
  }, [timerActive, timer]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendOTP = async (e) => {
    if (e) e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);
    
    if (!email) {
      setError("Email address is required");
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/auth/send-otp", { email });
      if (res.data?.success) {
        setStep("OTP");
        setTimer(600);
        setTimerActive(true);
        setSuccessMessage("A 6-digit verification code has been sent to your email!");
      } else {
        setError(res.data?.error || "Failed to send OTP");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Error sending OTP. Please check your email and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    if (!otp) {
      setError("Verification code is required");
      setLoading(false);
      return;
    }

    try {
      const res = await api.post("/auth/verify-otp", { email, otp });
      if (res.data?.success) {
        setSignupToken(res.data.signupToken);
        setTimerActive(false);
        setStep("DETAILS");
        setSuccessMessage("Email verified! Let's fill out your profile details.");
      } else {
        setError(res.data?.error || "Invalid OTP code");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Incorrect code or expired session. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    const { firstName, lastName, mobileNo, password, confirmPassword, role } = formData;

    if (!firstName || !lastName || !mobileNo || !password || !confirmPassword) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    const result = await register({
      signupToken,
      firstName,
      lastName,
      mobileNo,
      password,
      confirmPassword,
      role,
    });

    if (!result.success) {
      setError(result.error);
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4 py-12 transition-colors duration-300">
      {/* Background ambient lights */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-block">
            <span className="text-3xl font-black tracking-wider text-text-main">
              BULL<span className="text-primary">RISE</span>
            </span>
          </Link>
          <p className="text-text-desc mt-2 text-sm">
            Create an account to start learning and managing courses.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-background-card border border-border backdrop-blur-xl p-8 rounded-2xl shadow-2xl transition-all duration-300">
          <h2 className="text-2xl font-bold text-text-main mb-6 text-center">Get Started</h2>

          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-8 px-4">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === "EMAIL" ? "bg-primary text-text-white ring-4 ring-primary/20" : "bg-primary/25 text-primary"
              }`}>
                {step !== "EMAIL" ? <CheckCircle className="w-4 h-4" /> : "1"}
              </div>
              <span className="text-[10px] font-bold mt-1 uppercase text-text-muted">Email</span>
            </div>
            <div className={`flex-1 h-0.5 mx-2 bg-border ${step !== "EMAIL" ? "bg-primary" : ""}`} />
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === "OTP" ? "bg-primary text-text-white ring-4 ring-primary/20" : 
                step === "DETAILS" ? "bg-primary/25 text-primary" : "bg-background-alt text-text-muted border border-border"
              }`}>
                {step === "DETAILS" ? <CheckCircle className="w-4 h-4" /> : "2"}
              </div>
              <span className="text-[10px] font-bold mt-1 uppercase text-text-muted">Verify</span>
            </div>
            <div className={`flex-1 h-0.5 mx-2 bg-border ${step === "DETAILS" ? "bg-primary" : ""}`} />
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                step === "DETAILS" ? "bg-primary text-text-white ring-4 ring-primary/20" : "bg-background-alt text-text-muted border border-border"
              }`}>
                3
              </div>
              <span className="text-[10px] font-bold mt-1 uppercase text-text-muted">Profile</span>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-950/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm mb-6 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="flex items-center gap-2 bg-emerald-950/10 border border-emerald-500/20 text-emerald-500 p-3 rounded-lg text-sm mb-6 animate-in fade-in duration-200">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* STEP 1: Email Entry */}
          {step === "EMAIL" && (
            <form onSubmit={handleSendOTP} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full pl-10 pr-4 py-3 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full py-3 rounded-xl font-bold transition-all duration-200 mt-2 cursor-pointer"
                isLoading={loading}
              >
                Send Verification Code
              </Button>
            </form>
          )}

          {/* STEP 2: OTP Verification */}
          {step === "OTP" && (
            <form onSubmit={handleVerifyOTP} className="space-y-5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep("EMAIL")}
                  className="flex items-center gap-1.5 text-xs text-primary font-bold hover:underline"
                >
                  <ArrowLeft className="w-3 h-3" /> Change Email
                </button>
                <span className="text-xs text-text-muted truncate max-w-[200px]">
                  Sent to: <strong>{email}</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Enter 6-Digit Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full pl-10 pr-4 py-3 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm tracking-[4px] font-mono placeholder-tracking-normal"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-text-desc">
                <span className="flex items-center gap-1 text-text-muted">
                  <Clock className="w-3.5 h-3.5 text-primary" /> Code expires in: <strong className={timer < 60 ? "text-red-500 animate-pulse" : "text-text-main"}>{formatTime(timer)}</strong>
                </span>
                
                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={timerActive && timer > 540} // Allow resending after 1 minute has elapsed
                  className={`font-semibold ${timerActive && timer > 540 ? "text-text-muted cursor-not-allowed" : "text-primary hover:underline"}`}
                >
                  Resend Code
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full py-3 rounded-xl font-bold transition-all duration-200 mt-2 cursor-pointer"
                isLoading={loading}
                disabled={timer === 0}
              >
                Verify & Proceed
              </Button>
            </form>
          )}

          {/* STEP 3: Remaining Profile Details */}
          {step === "DETAILS" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    First Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    Last Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Mobile Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="mobileNo"
                    value={formData.mobileNo}
                    onChange={handleInputChange}
                    placeholder="Enter mobile number"
                    className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                  Register As (Role)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm appearance-none cursor-pointer"
                  >
                    <option value="User">Student / User</option>
                    <option value="Admin">Administrator</option>
                  </select>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full py-3 rounded-xl font-bold transition-all duration-200 mt-2 cursor-pointer"
                isLoading={loading}
              >
                Complete Registration
              </Button>
            </form>
          )}

          {/* Form Footer */}
          <div className="mt-6 text-center text-xs text-text-desc">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:text-primary-hover font-semibold transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
