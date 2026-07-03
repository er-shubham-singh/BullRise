"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { User, Mail, Phone, Camera, AlertCircle, CheckCircle, ArrowLeft } from "lucide-react";
import api from "@/config/api";

export default function ProfilePage() {
  const { user, loading: authLoading, updateUser } = useAuth() || {};
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobileNo: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  // Sync state with authenticated user
  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push("/login");
      } else {
        setFormData({
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          mobileNo: user.mobileNo || "",
        });
        setImagePreview(user.profileImage || "");
      }
    }
  }, [user, authLoading, router]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitLoading(true);

    if (!formData.firstName || !formData.lastName) {
      setError("First Name and Last Name are required.");
      setSubmitLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("lastName", formData.lastName);
      data.append("mobileNo", formData.mobileNo);
      
      if (imageFile) {
        data.append("profileImage", imageFile);
      }

      const res = await api.put("/auth/profile", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.data?.success) {
        updateUser(res.data.user);
        setSuccess("Profile updated successfully!");
        setImageFile(null);
        setTimeout(() => setSuccess(""), 4000);
      } else {
        setError(res.data?.error || "Failed to update profile");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Error occurred while updating profile.");
    } finally {
      setSubmitLoading(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-text-main">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-text-desc text-sm">Loading your profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-24 px-4 relative overflow-hidden transition-colors duration-300">
      {/* Background ambient lights */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10 space-y-6">
        
        {/* Back Link */}
        <div>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm text-text-muted hover:text-primary font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
        </div>

        {/* Profile Card */}
        <Card className="bg-background-card border border-border backdrop-blur-xl p-8 rounded-2xl shadow-2xl transition-all duration-300">
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-text-main">My Profile</h1>
            <p className="text-sm text-text-muted mt-1">
              Update your account details and profile photo.
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-950/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm mb-6 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 bg-emerald-950/10 border border-emerald-500/20 text-emerald-500 p-3 rounded-lg text-sm mb-6 animate-in fade-in duration-200">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Avatar upload */}
            <div className="flex flex-col items-center gap-3">
              <div 
                onClick={triggerFileInput}
                className="relative w-28 h-28 rounded-full border-2 border-primary/20 hover:border-primary cursor-pointer overflow-hidden group shadow-lg transition-all"
              >
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="Avatar preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 text-primary flex items-center justify-center font-black text-3xl select-none uppercase">
                    {user.firstName?.[0]}
                  </div>
                )}
                
                {/* Upload overlay */}
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-6 h-6 mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
                </div>
              </div>

              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />
              
              <button
                type="button"
                onClick={triggerFileInput}
                className="text-xs font-bold text-primary hover:underline"
              >
                Choose profile photo
              </button>
            </div>

            {/* Input Grid */}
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
                    placeholder="Enter first name"
                    className="w-full pl-10 pr-4 py-3 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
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
                    placeholder="Enter last name"
                    className="w-full pl-10 pr-4 py-3 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                Email Address (Permanent)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full pl-10 pr-4 py-3 bg-background border border-border/80 rounded-xl text-text-muted outline-none text-sm cursor-not-allowed"
                />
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
                  className="w-full pl-10 pr-4 py-3 bg-background-alt border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-3 rounded-xl font-bold transition-all duration-200 mt-2 cursor-pointer"
              isLoading={submitLoading}
            >
              Save Profile Changes
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
