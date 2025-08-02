import React, { useState } from "react";
import {
  User,
  Lock,
  Calendar,
  Download,
  BookOpen,
  ExternalLink,
  Bell,
  Eye,
  EyeOff,
} from "lucide-react";

const StudentWorld = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [selectedTimeTable, setSelectedTimeTable] = useState("monday");

  const timetableData = {
    monday: [
      {
        time: "8:00-8:45",
        subject: "Mathematics",
        teacher: "Ms. Sarah Johnson",
        room: "Room 201",
      },
      {
        time: "8:45-9:30",
        subject: "English",
        teacher: "Mr. David Wilson",
        room: "Room 105",
      },
      {
        time: "9:30-10:15",
        subject: "Science",
        teacher: "Dr. Priya Sharma",
        room: "Lab 1",
      },
      { time: "10:15-10:30", subject: "Break", teacher: "", room: "" },
      {
        time: "10:30-11:15",
        subject: "Social Studies",
        teacher: "Ms. Rachel Green",
        room: "Room 302",
      },
      {
        time: "11:15-12:00",
        subject: "Computer Science",
        teacher: "Mr. Alex Chen",
        room: "Computer Lab",
      },
      {
        time: "12:00-12:45",
        subject: "Physical Education",
        teacher: "Coach Martin",
        room: "Sports Ground",
      },
      { time: "12:45-1:30", subject: "Lunch Break", teacher: "", room: "" },
      {
        time: "1:30-2:15",
        subject: "Art & Craft",
        teacher: "Ms. Lisa Brown",
        room: "Art Studio",
      },
      {
        time: "2:15-3:00",
        subject: "Music",
        teacher: "Mr. James Taylor",
        room: "Music Room",
      },
    ],
    tuesday: [
      {
        time: "8:00-8:45",
        subject: "Science",
        teacher: "Dr. Priya Sharma",
        room: "Lab 1",
      },
      {
        time: "8:45-9:30",
        subject: "Mathematics",
        teacher: "Ms. Sarah Johnson",
        room: "Room 201",
      },
      {
        time: "9:30-10:15",
        subject: "English",
        teacher: "Mr. David Wilson",
        room: "Room 105",
      },
      { time: "10:15-10:30", subject: "Break", teacher: "", room: "" },
      {
        time: "10:30-11:15",
        subject: "Hindi",
        teacher: "Mrs. Kavita Gupta",
        room: "Room 203",
      },
      {
        time: "11:15-12:00",
        subject: "Social Studies",
        teacher: "Ms. Rachel Green",
        room: "Room 302",
      },
      {
        time: "12:00-12:45",
        subject: "Library Period",
        teacher: "Ms. Anna Thomas",
        room: "Library",
      },
      { time: "12:45-1:30", subject: "Lunch Break", teacher: "", room: "" },
      {
        time: "1:30-2:15",
        subject: "Computer Science",
        teacher: "Mr. Alex Chen",
        room: "Computer Lab",
      },
      {
        time: "2:15-3:00",
        subject: "Physical Education",
        teacher: "Coach Martin",
        room: "Sports Ground",
      },
    ],
    wednesday: [
      {
        time: "8:00-8:45",
        subject: "English",
        teacher: "Mr. David Wilson",
        room: "Room 105",
      },
      {
        time: "8:45-9:30",
        subject: "Science",
        teacher: "Dr. Priya Sharma",
        room: "Lab 1",
      },
      {
        time: "9:30-10:15",
        subject: "Mathematics",
        teacher: "Ms. Sarah Johnson",
        room: "Room 201",
      },
      { time: "10:15-10:30", subject: "Break", teacher: "", room: "" },
      {
        time: "10:30-11:15",
        subject: "Art & Craft",
        teacher: "Ms. Lisa Brown",
        room: "Art Studio",
      },
      {
        time: "11:15-12:00",
        subject: "Music",
        teacher: "Mr. James Taylor",
        room: "Music Room",
      },
      {
        time: "12:00-12:45",
        subject: "Social Studies",
        teacher: "Ms. Rachel Green",
        room: "Room 302",
      },
      { time: "12:45-1:30", subject: "Lunch Break", teacher: "", room: "" },
      {
        time: "1:30-2:15",
        subject: "Hindi",
        teacher: "Mrs. Kavita Gupta",
        room: "Room 203",
      },
      {
        time: "2:15-3:00",
        subject: "Computer Science",
        teacher: "Mr. Alex Chen",
        room: "Computer Lab",
      },
    ],
    thursday: [
      {
        time: "8:00-8:45",
        subject: "Mathematics",
        teacher: "Ms. Sarah Johnson",
        room: "Room 201",
      },
      {
        time: "8:45-9:30",
        subject: "Physical Education",
        teacher: "Coach Martin",
        room: "Sports Ground",
      },
      {
        time: "9:30-10:15",
        subject: "English",
        teacher: "Mr. David Wilson",
        room: "Room 105",
      },
      { time: "10:15-10:30", subject: "Break", teacher: "", room: "" },
      {
        time: "10:30-11:15",
        subject: "Science",
        teacher: "Dr. Priya Sharma",
        room: "Lab 1",
      },
      {
        time: "11:15-12:00",
        subject: "Computer Science",
        teacher: "Mr. Alex Chen",
        room: "Computer Lab",
      },
      {
        time: "12:00-12:45",
        subject: "Hindi",
        teacher: "Mrs. Kavita Gupta",
        room: "Room 203",
      },
      { time: "12:45-1:30", subject: "Lunch Break", teacher: "", room: "" },
      {
        time: "1:30-2:15",
        subject: "Social Studies",
        teacher: "Ms. Rachel Green",
        room: "Room 302",
      },
      {
        time: "2:15-3:00",
        subject: "Library Period",
        teacher: "Ms. Anna Thomas",
        room: "Library",
      },
    ],
    friday: [
      {
        time: "8:00-8:45",
        subject: "Science",
        teacher: "Dr. Priya Sharma",
        room: "Lab 1",
      },
      {
        time: "8:45-9:30",
        subject: "Mathematics",
        teacher: "Ms. Sarah Johnson",
        room: "Room 201",
      },
      {
        time: "9:30-10:15",
        subject: "Social Studies",
        teacher: "Ms. Rachel Green",
        room: "Room 302",
      },
      { time: "10:15-10:30", subject: "Break", teacher: "", room: "" },
      {
        time: "10:30-11:15",
        subject: "English",
        teacher: "Mr. David Wilson",
        room: "Room 105",
      },
      {
        time: "11:15-12:00",
        subject: "Art & Craft",
        teacher: "Ms. Lisa Brown",
        room: "Art Studio",
      },
      {
        time: "12:00-12:45",
        subject: "Music",
        teacher: "Mr. James Taylor",
        room: "Music Room",
      },
      { time: "12:45-1:30", subject: "Lunch Break", teacher: "", room: "" },
      {
        time: "1:30-2:15",
        subject: "Computer Science",
        teacher: "Mr. Alex Chen",
        room: "Computer Lab",
      },
      {
        time: "2:15-3:00",
        subject: "Assembly/Club Activities",
        teacher: "Various",
        room: "Auditorium",
      },
    ],
  };

  const downloadableNotes = [
    {
      subject: "Mathematics",
      topic: "Algebra Fundamentals",
      grade: "Grade 8",
      size: "2.4 MB",
      format: "PDF",
    },
    {
      subject: "Science",
      topic: "Cell Structure and Functions",
      grade: "Grade 7",
      size: "3.1 MB",
      format: "PDF",
    },
    {
      subject: "English",
      topic: "Grammar and Composition",
      grade: "Grade 9",
      size: "1.8 MB",
      format: "PDF",
    },
    {
      subject: "Social Studies",
      topic: "Indian History - Mughal Empire",
      grade: "Grade 8",
      size: "4.2 MB",
      format: "PDF",
    },
    {
      subject: "Computer Science",
      topic: "Introduction to Programming",
      grade: "Grade 10",
      size: "2.9 MB",
      format: "PDF",
    },
    {
      subject: "Hindi",
      topic: "Kavita Sangrah",
      grade: "Grade 7",
      size: "1.5 MB",
      format: "PDF",
    },
  ];

  const eLearningTools = [
    {
      name: "Google Classroom",
      description:
        "Access assignments, submit homework, and collaborate with teachers",
      icon: "https://upload.wikimedia.org/wikipedia/commons/5/59/Google_Classroom_Logo.png",
      url: "https://classroom.google.com",
    },
    {
      name: "Khan Academy",
      description: "Personalized learning dashboard with practice exercises",
      icon: "https://cdn.kastatic.org/images/khan-logo-dark-background-2.png",
      url: "https://khanacademy.org",
    },
    {
      name: "BYJU'S Learning",
      description: "Interactive video lessons and adaptive learning",
      icon: "https://byjus.com/wp-content/uploads/2019/01/byjus-logo.png",
      url: "https://byjus.com",
    },
    {
      name: "Vedantu",
      description: "Live online tutoring and doubt clearing sessions",
      icon: "https://www.vedantu.com/cdn/images/favicon-192x192.png",
      url: "https://vedantu.com",
    },
    {
      name: "Unacademy",
      description: "Comprehensive courses and test preparation",
      icon: "https://static.uacdn.net/production/_next/static/images/logo.svg",
      url: "https://unacademy.com",
    },
    {
      name: "Duolingo",
      description: "Language learning made fun and interactive",
      icon: "https://d35aaqx5ub95lt.cloudfront.net/images/leagues/duolingo_logo_duo.svg",
      url: "https://duolingo.com",
    },
  ];

  const resultNotices = [
    {
      title: "Mid-term Examination Results - Grade 8",
      date: "February 15, 2024",
      type: "Results Published",
      description:
        "Mid-term examination results for Grade 8 students are now available.",
    },
    {
      title: "Annual Sports Day Winners",
      date: "February 10, 2024",
      type: "Achievements",
      description:
        "Congratulations to all winners of the Annual Sports Day 2024.",
    },
    {
      title: "Science Project Exhibition Results",
      date: "February 8, 2024",
      type: "Competition Results",
      description:
        "Results of the Inter-School Science Project Exhibition announced.",
    },
    {
      title: "Monthly Assessment - January 2024",
      date: "February 1, 2024",
      type: "Assessment",
      description:
        "January monthly assessment results available for all grades.",
    },
  ];

  const parentLinks = [
    {
      title: "Parent Portal Login",
      description: "Access your child's academic progress and reports",
    },
    {
      title: "Fee Payment Gateway",
      description: "Pay school fees online securely",
    },
    {
      title: "Parent-Teacher Meeting",
      description: "Schedule appointments with teachers",
    },
    {
      title: "Transport Tracking",
      description: "Real-time school bus location tracking",
    },
    {
      title: "Grievance Portal",
      description: "Submit and track complaints or suggestions",
    },
    {
      title: "School Calendar",
      description: "View important dates and events",
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login attempt:", loginData);
  };

  const handleInputChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Student World
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your personalized learning hub with timetables, resources,
              assignments, and everything you need for academic success.
            </p>
          </div>
        </div>
      </section>

      {/* Student Timetable */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Class Timetable
            </h2>
            <p className="text-xl text-gray-600">
              Your weekly schedule at a glance
            </p>
          </div>

          {/* Day Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl p-2 shadow-lg">
              {Object.keys(timetableData).map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedTimeTable(day)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 capitalize ${
                    selectedTimeTable === day
                      ? "text-white shadow-lg"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  style={
                    selectedTimeTable === day
                      ? {
                          backgroundColor: "var(--color-primary)",
                        }
                      : {}
                  }
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Timetable */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div
              className="px-6 py-4 text-white font-semibold text-lg capitalize"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {selectedTimeTable} Schedule
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Subject
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Teacher
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Room
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {timetableData[selectedTimeTable].map((period, index) => (
                    <tr
                      key={index}
                      className={`hover:bg-gray-50 transition-colors duration-200 ${
                        period.subject === "Break" ||
                        period.subject === "Lunch Break"
                          ? "bg-yellow-50"
                          : ""
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {period.time}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`text-sm font-medium ${
                            period.subject === "Break" ||
                            period.subject === "Lunch Break"
                              ? "text-yellow-600"
                              : "text-gray-900"
                          }`}
                        >
                          {period.subject}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {period.teacher}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {period.room}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable Notes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Study Materials
            </h2>
            <p className="text-xl text-gray-600">
              Download notes, assignments, and study resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {downloadableNotes.map((note, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "var(--color-primary-light)" }}
                  >
                    <BookOpen
                      className="h-6 w-6"
                      style={{ color: "var(--color-primary)" }}
                    />
                  </div>
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                    {note.format}
                  </span>
                </div>

                <h3 className="font-semibold text-gray-900 mb-2">
                  {note.topic}
                </h3>
                <div className="text-sm text-gray-600 mb-4">
                  <div>
                    {note.subject} • {note.grade}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Size: {note.size}
                  </div>
                </div>

                <button
                  className="w-full flex items-center justify-center py-2 px-4 rounded-lg font-medium text-white transition-all duration-300 hover:shadow-md"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E-Learning Tools */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              E-Learning Tools
            </h2>
            <p className="text-xl text-gray-600">
              Access your favorite learning platforms and resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eLearningTools.map((tool, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mr-4">
                    <ExternalLink
                      className="h-6 w-6"
                      style={{ color: "var(--color-primary)" }}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {tool.name}
                  </h3>
                </div>

                <p className="text-gray-600 mb-6">{tool.description}</p>

                <button
                  className="w-full flex items-center justify-center py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-md"
                  style={{ backgroundColor: "var(--color-primary)" }}
                  onClick={() => window.open(tool.url, "_blank")}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Access Platform
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Noticeboard */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Results & Announcements
            </h2>
            <p className="text-xl text-gray-600">
              Stay updated with the latest results and important notices
            </p>
          </div>

          <div className="space-y-6">
            {resultNotices.map((notice, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: "var(--color-primary-light)" }}
                    >
                      <Bell
                        className="h-6 w-6"
                        style={{ color: "var(--color-primary)" }}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {notice.title}
                        </h3>
                        <span
                          className="text-xs px-2 py-1 rounded-full text-white"
                          style={{ backgroundColor: "var(--color-primary)" }}
                        >
                          {notice.type}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{notice.description}</p>
                      <div className="text-sm text-gray-500">{notice.date}</div>
                    </div>
                  </div>
                  <button
                    className="px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 hover:shadow-md"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Information Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Parent Resources
            </h2>
            <p className="text-xl text-gray-600">
              Quick access to parent portals and information
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parentLinks.map((link, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-current transition-colors duration-300">
                    {link.title}
                  </h3>
                  <ExternalLink
                    className="h-5 w-5 text-gray-400 group-hover:text-current transition-colors duration-300"
                    style={{ color: "var(--color-primary)" }}
                  />
                </div>
                <p className="text-gray-600">{link.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentWorld;
