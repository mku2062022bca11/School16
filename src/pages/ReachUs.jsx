import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Briefcase,
  Camera,
} from "lucide-react";

const ReachUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    message: "",
  });

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone Number",
      details: ["+91 98765 43210", "+91 98765 43211 (Admissions)"],
      action: "Call Now",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Address",
      details: ["info@silveroakschool.edu", "admissions@silveroakschool.edu"],
      action: "Send Email",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "School Address",
      details: ["123 Education Lane", "Knowledge City, KC 12345"],
      action: "Get Directions",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Office Hours",
      details: ["Mon - Fri: 8:00 AM - 5:00 PM", "Sat: 9:00 AM - 2:00 PM"],
      action: "Plan Visit",
    },
  ];

  const visitingHours = [
    { day: "Monday - Friday", time: "8:00 AM - 5:00 PM", status: "Open" },
    { day: "Saturday", time: "9:00 AM - 2:00 PM", status: "Open" },
    { day: "Sunday", time: "Closed", status: "Closed" },
    { day: "Public Holidays", time: "Closed", status: "Closed" },
  ];

  const categoryOptions = [
    { value: "", label: "Select Category" },
    { value: "admissions", label: "Admissions Inquiry" },
    { value: "academic", label: "Academic Information" },
    { value: "fees", label: "Fee Related Query" },
    { value: "transport", label: "Transportation" },
    { value: "extracurricular", label: "Extracurricular Activities" },
    { value: "grievance", label: "Grievance/Complaint" },
    { value: "feedback", label: "Feedback/Suggestion" },
    { value: "other", label: "Other" },
  ];

  const quickLinks = [
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Careers",
      description: "Join our teaching and administrative team",
      link: "#careers",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: <Camera className="h-6 w-6" />,
      title: "Media Inquiries",
      description: "Press releases and media information",
      link: "#media",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Alumni Network",
      description: "Connect with our alumni community",
      link: "#alumni",
      color: "bg-green-50 text-green-600",
    },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://facebook.com/silveroakschool",
      icon: "📘",
    },
    { name: "Twitter", url: "https://twitter.com/silveroakschool", icon: "🐦" },
    {
      name: "Instagram",
      url: "https://instagram.com/silveroakschool",
      icon: "📷",
    },
    { name: "YouTube", url: "https://youtube.com/silveroakschool", icon: "📺" },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/company/silveroakschool",
      icon: "💼",
    },
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission here
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", category: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Reach Us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're here to help! Get in touch with us for admissions,
              inquiries, or any information about OB365 International School.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-600">
              Multiple ways to connect with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:bg-gray-100 transition-colors duration-300"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "var(--color-primary-light)" }}
                >
                  <div style={{ color: "var(--color-primary)" }}>
                    {info.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {info.title}
                </h3>
                <div className="space-y-1 mb-4">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
                <button
                  className="px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 hover:shadow-md"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  {info.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-offset-2 transition-all duration-200"
                      style={{ "--tw-ring-color": "var(--color-primary)" }}
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-offset-2 transition-all duration-200"
                      style={{ "--tw-ring-color": "var(--color-primary)" }}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Inquiry Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-offset-2 transition-all duration-200"
                    style={{ "--tw-ring-color": "var(--color-primary)" }}
                    required
                  >
                    {categoryOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-offset-2 transition-all duration-200 resize-none"
                    style={{ "--tw-ring-color": "var(--color-primary)" }}
                    placeholder="Please provide details about your inquiry..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-8">
              {/* Embedded Map */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Find Us Here
                </h3>
                <div className="bg-gray-200 rounded-xl h-64 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 mx-auto mb-2 text-gray-500" />
                    <p className="text-gray-600">Interactive Map</p>
                    <p className="text-sm text-gray-500">
                      123 Education Lane, Knowledge City, KC 12345
                    </p>
                  </div>
                </div>
              </div>

              {/* Visiting Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Visiting Hours
                </h3>
                <div className="space-y-3">
                  {visitingHours.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                    >
                      <div>
                        <div className="font-medium text-gray-900">
                          {schedule.day}
                        </div>
                        <div className="text-sm text-gray-600">
                          {schedule.time}
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          schedule.status === "Open"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {schedule.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Quick Links
            </h2>
            <p className="text-xl text-gray-600">
              Direct access to specific departments and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 text-center hover:bg-gray-100 transition-colors duration-300"
              >
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${link.color}`}
                >
                  {link.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {link.title}
                </h3>
                <p className="text-gray-600 mb-6">{link.description}</p>
                <button
                  className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media and Chat */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Social Media */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Follow Us
              </h3>
              <p className="text-gray-600 mb-6">
                Stay connected with us on social media for the latest updates,
                events, and achievements.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300"
                  >
                    <span className="text-2xl">{social.icon}</span>
                    <span className="font-medium text-gray-900">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Chat Support */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Live Chat Support
              </h3>
              <p className="text-gray-600 mb-6">
                Need immediate assistance? Our support team is available during
                school hours to help with your queries.
              </p>

              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-gray-900">
                      Support Team Online
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">Mon-Fri 8AM-5PM</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  "Hello! How can we help you today? Our team is ready to assist
                  with admissions, academics, or any other questions."
                </p>
                <div className="text-xs text-gray-500">
                  Typically replies within 5 minutes
                </div>
              </div>

              <button
                className="w-full flex items-center justify-center py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Start Live Chat
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReachUs;
