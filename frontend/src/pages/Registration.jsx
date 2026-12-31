
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  UserRound,
  Mail,
  LockKeyhole,
  Phone,
  MapPin,
  Eye,
  EyeOff,
  CheckCircle2,
  GraduationCap,
  ArrowRight
} from "lucide-react";

import "./Registration.css";

const Registration = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    mobile: "",
    location: "",
    experience: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Handle registration form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Registration Data:", formData);

    // API integration will be added next.
  };

  return (
    <div className="signup-page">

      {/* Header */}
      <header className="signup-header">
        <Link to="/" className="signup-logo">
          <span className="logo-icon">
            <BriefcaseBusiness size={25} />
          </span>

          <span>IT Job Finder</span>
        </Link>

        <p>
          Already registered?
          <Link to="/login"> Login here</Link>
        </p>
      </header>

      {/* Main Content */}
      <main className="signup-container">

        {/* Left Information Panel */}
        <aside className="signup-sidebar">

          <div className="sidebar-icon">
            <BriefcaseBusiness size={42} />
          </div>

          <h2>Find Your Dream Job</h2>

          <p className="sidebar-description">
            Create your professional profile and
            connect with the best IT opportunities.
          </p>

          <div className="benefit-list">

            <div className="benefit-item">
              <CheckCircle2 />
              <span>Build your professional profile</span>
            </div>

            <div className="benefit-item">
              <CheckCircle2 />
              <span>Discover jobs near your location</span>
            </div>

            <div className="benefit-item">
              <CheckCircle2 />
              <span>Connect with top recruiters</span>
            </div>

            <div className="benefit-item">
              <CheckCircle2 />
              <span>Track your job applications</span>
            </div>

          </div>

          <div className="sidebar-bottom">
            Your career journey starts here.
          </div>

        </aside>

        {/* Registration Form */}
        <section className="signup-card">

          <div className="form-heading">
            <h1>Create Your Account</h1>

            <p>
              Join IT Job Finder and discover opportunities
              that match your skills.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="signup-field">
              <label htmlFor="fullName">Full Name *</label>

              <div className="input-wrapper">
                <UserRound />

                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="signup-field">
              <label htmlFor="email">Email Address *</label>

              <div className="input-wrapper">
                <Mail />

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="signup-field">
              <label htmlFor="password">Password *</label>

              <div className="input-wrapper">
                <LockKeyhole />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Mobile */}
            <div className="signup-field">
              <label htmlFor="mobile">Mobile Number *</label>

              <div className="input-wrapper">
                <Phone />

                <input
                  id="mobile"
                  type="tel"
                  name="mobile"
                  placeholder="Enter your mobile number"
                  value={formData.mobile}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </div>
            </div>

            {/* Location */}
            <div className="signup-field">
              <label htmlFor="location">Current Location *</label>

              <div className="input-wrapper">
                <MapPin />

                <input
                  id="location"
                  type="text"
                  name="location"
                  placeholder="Enter your city"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Experience */}
            <div className="signup-field">
              <label htmlFor="experience">Work Experience *</label>

              <div className="input-wrapper">
                <GraduationCap />

                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your experience</option>
                  <option value="Fresher">Fresher</option>
                  <option value="0-1">0-1 Years</option>
                  <option value="1-3">1-3 Years</option>
                  <option value="3-5">3-5 Years</option>
                  <option value="5+">5+ Years</option>
                </select>
              </div>
            </div>

            {/* Terms and Conditions */}
            <label className="terms-label">
              <input type="checkbox" required />

              <span>
                I agree to the Terms & Conditions and
                Privacy Policy.
              </span>
            </label>

            {/* Submit Button */}
            <button type="submit" className="signup-button">
              Create Account
              <ArrowRight size={19} />
            </button>

          </form>

          <div className="signup-footer">
            Already have an account?
            <Link to="/login"> Login</Link>
          </div>

        </section>
      </main>
    </div>
  );
};

export default Registration;
