import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

const Footer = () => {
  const { theme, changeTheme } = useTheme();

  const themeButtons = [
    {
      color: "blue",
      emoji: "🔵",
      bgColor: "bg-blue-500",
      hoverColor: "hover:bg-blue-600",
    },
    {
      color: "green",
      emoji: "🟢",
      bgColor: "bg-green-500",
      hoverColor: "hover:bg-green-600",
    },
    {
      color: "orange",
      emoji: "🟧",
      bgColor: "bg-orange-500",
      hoverColor: "hover:bg-orange-600",
    },
    {
      color: "red",
      emoji: "🔴",
      bgColor: "bg-red-500",
      hoverColor: "hover:bg-red-600",
    },
  ];

  const quickLinks = [
    { name: "Homebase", path: "/" },
    { name: "Identity", path: "/identity" },
    { name: "Curriculum", path: "/curriculum" },
    { name: "Admissions", path: "/admissions" },
  ];

  const resources = [
    { name: "Student World", path: "/student-world" },
    { name: "Explore Moments", path: "/explore-moments" },
    { name: "Reach Us", path: "/reach-us" },
    { name: "HelpDesk", path: "/helpdesk" },
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <GraduationCap
                className="h-8 w-8"
                style={{ color: "var(--color-primary)" }}
              />
              <div>
                <h3 className="text-lg font-bold text-gray-900">OB365</h3>
                <p className="text-sm text-gray-600">International School</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nurturing young minds with excellence in education, character
              building, and holistic development since 1995.
            </p>
            <div className="flex space-x-3">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-blue-500 cursor-pointer transition-colors duration-200" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors duration-200" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-pink-500 cursor-pointer transition-colors duration-200" />
              <Youtube className="h-5 w-5 text-gray-400 hover:text-red-500 cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              {resources.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>123 Education Lane, Knowledge City, KC 12345</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@silveroakschool.edu</span>
              </div>
            </div>
          </div>
        </div>

        {/* Theme Switcher */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">
                Theme Colors:
              </span>
              <div className="flex space-x-2">
                {themeButtons.map((themeBtn) => (
                  <button
                    key={themeBtn.color}
                    onClick={() => changeTheme(themeBtn.color)}
                    className={`w-8 h-8 rounded-full ${themeBtn.bgColor} ${
                      themeBtn.hoverColor
                    } 
                      transition-all duration-300 transform hover:scale-110 flex items-center justify-center
                      ${
                        theme === themeBtn.color
                          ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                          : ""
                      }
                    `}
                    title={`Switch to ${themeBtn.color} theme`}
                  >
                    <span className="text-sm">{themeBtn.emoji}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="text-sm text-gray-600">
              © 2024 OB365 International School. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
