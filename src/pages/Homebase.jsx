import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Award,
  Users,
  BookOpen,
  Calendar,
  Star,
  Quote,
} from "lucide-react";

const Homebase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [typewriterText, setTypewriterText] = useState("");
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const typewriterTexts = [
    "Excellence in Education",
    "Nurturing Future Leaders",
    "Building Character & Confidence",
    "Inspiring Academic Achievement",
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Parent of Grade 8 Student",
      image:
        "./Home/HomeImg1.jpeg",
      quote:
        "OB365 has transformed my daughter into a confident, well-rounded individual. The teachers care deeply about each student's growth.",
    },
    {
      name: "Dr. Rajesh Kumar",
      role: "Parent of Grade 10 Student",
      image:
        "./Home/HomeImg2.jpeg",
      quote:
        "The academic standards and extracurricular opportunities at OB365 are exceptional. My son has excelled beyond our expectations.",
    },
    {
      name: "Priya Sharma",
      role: "Alumni Parent",
      image:
        "./Home/HomeImg3.jpeg",
      quote:
        "Both my children graduated from OB365 and are now successful in their chosen fields. The foundation they received here was invaluable.",
    },
  ];

  const announcements = [
    "New Academic Session 2024-25 Admissions Open - Apply Now!",
    "Annual Sports Day scheduled for March 15th, 2024",
    "Science Exhibition winners announced - Congratulations to all participants!",
    "Parent-Teacher Conference scheduled for February 20th, 2024",
    "International School Partnership Program launched",
    "Digital Learning Resources now available on our portal",
  ];

  // Typewriter effect
  useEffect(() => {
    const currentText = typewriterTexts[currentTextIndex];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex <= currentText.length) {
        setTypewriterText(currentText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setCurrentTextIndex((prev) => (prev + 1) % typewriterTexts.length);
          setTypewriterText("");
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [currentTextIndex]);

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed transition-transform duration-20000 hover:scale-105"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(./Home/HomeImg4.jpeg)",
          }}
        ></div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            OB365
            <span className="block text-3xl md:text-5xl font-light mt-2">
              International School
            </span>
          </h1>

          <div className="h-16 flex items-center justify-center">
            <p className="text-xl md:text-2xl font-medium">
              {typewriterText}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <button
            className="mt-8 px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
            style={{ backgroundColor: "var(--color-primary)", color: "white" }}
          >
            Discover Our Story
          </button>
        </div>
      </section>

      {/* School Spotlight */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              School Spotlight
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Celebrating 29 years of educational excellence, innovation, and
              student success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Achievers */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "var(--color-primary-light)" }}
                >
                  <Award
                    className="h-8 w-8"
                    style={{ color: "var(--color-primary)" }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Top Achievers
                </h3>
                <div className="space-y-4">
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      100% Pass Rate
                    </p>
                    <p className="text-gray-600">Board Examinations 2023</p>
                  </div>
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      15 Merit Scholarships
                    </p>
                    <p className="text-gray-600">Top Universities</p>
                  </div>
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      State Level Winners
                    </p>
                    <p className="text-gray-600">Science Olympiad</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Academics */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "var(--color-primary-light)" }}
                >
                  <BookOpen
                    className="h-8 w-8"
                    style={{ color: "var(--color-primary)" }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Academic Excellence
                </h3>
                <div className="space-y-4">
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      CBSE Curriculum
                    </p>
                    <p className="text-gray-600">Internationally Recognized</p>
                  </div>
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      Smart Classrooms
                    </p>
                    <p className="text-gray-600">Digital Learning</p>
                  </div>
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      1:15 Faculty Ratio
                    </p>
                    <p className="text-gray-600">Personalized Attention</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Co-curriculars */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ backgroundColor: "var(--color-primary-light)" }}
                >
                  <Users
                    className="h-8 w-8"
                    style={{ color: "var(--color-primary)" }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Co-Curriculars
                </h3>
                <div className="space-y-4">
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      25+ Club Activities
                    </p>
                    <p className="text-gray-600">Arts, Sports, Science</p>
                  </div>
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      International Tours
                    </p>
                    <p className="text-gray-600">Cultural Exchange</p>
                  </div>
                  <div
                    className="border-l-4 pl-4"
                    style={{ borderColor: "var(--color-primary)" }}
                  >
                    <p className="font-semibold text-gray-900">
                      Leadership Programs
                    </p>
                    <p className="text-gray-600">Student Council</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Announcements Ticker */}
      <section
        className="py-4"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="flex items-center space-x-2 text-white font-semibold mr-6 flex-shrink-0">
              <Calendar className="h-5 w-5" />
              <span>Latest Updates</span>
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="animate-marquee whitespace-nowrap text-white">
                {announcements.map((announcement, index) => (
                  <span key={index} className="mx-8">
                    • {announcement}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Parents Say
            </h2>
            <p className="text-xl text-gray-600">
              Hear from our school community
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200"
                >
                  <ChevronLeft className="h-6 w-6 text-gray-600" />
                </button>

                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-200 ${
                        index === currentSlide ? "w-8" : ""
                      }`}
                      style={{
                        backgroundColor:
                          index === currentSlide
                            ? "var(--color-primary)"
                            : "#D1D5DB",
                      }}
                    />
                  ))}
                </div>

                <button
                  onClick={nextSlide}
                  className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200"
                >
                  <ChevronRight className="h-6 w-6 text-gray-600" />
                </button>
              </div>

              <div className="text-center">
                <Quote className="h-12 w-12 mx-auto mb-6 text-gray-300" />
                <p className="text-xl text-gray-700 mb-8 leading-relaxed italic">
                  "{testimonials[currentSlide].quote}"
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <img
                    src={testimonials[currentSlide].image}
                    alt={testimonials[currentSlide].name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900">
                      {testimonials[currentSlide].name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonials[currentSlide].role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div
                className="text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                29+
              </div>
              <div className="text-gray-600 mt-2">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div
                className="text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                2500+
              </div>
              <div className="text-gray-600 mt-2">Happy Students</div>
            </div>
            <div className="text-center">
              <div
                className="text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                150+
              </div>
              <div className="text-gray-600 mt-2">Qualified Teachers</div>
            </div>
            <div className="text-center">
              <div
                className="text-4xl font-bold"
                style={{ color: "var(--color-primary)" }}
              >
                95%
              </div>
              <div className="text-gray-600 mt-2">Success Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homebase;
