import React, { useState } from "react";
import {
  Play,
  Award,
  Target,
  Heart,
  Users,
  Lightbulb,
  Shield,
  Globe,
} from "lucide-react";

const Identity = () => {
  const [playingVideo, setPlayingVideo] = useState(false);
  const [activeValue, setActiveValue] = useState(0);

  const timeline = [
    {
      year: "1995",
      title: "Foundation",
      description:
        "OB365 International School was established with a vision to provide world-class education.",
    },
    {
      year: "2000",
      title: "First Graduation",
      description:
        "Our first batch of students graduated with exceptional results, setting the foundation for excellence.",
    },
    {
      year: "2005",
      title: "International Recognition",
      description:
        "Received accreditation from Cambridge International Education for our curriculum standards.",
    },
    {
      year: "2010",
      title: "Campus Expansion",
      description:
        "Expanded to a 25-acre campus with state-of-the-art facilities and modern infrastructure.",
    },
    {
      year: "2015",
      title: "Digital Learning",
      description:
        "Pioneered digital education with smart classrooms and e-learning platforms.",
    },
    {
      year: "2020",
      title: "Global Partnerships",
      description:
        "Established partnerships with international schools for student exchange programs.",
    },
    {
      year: "2024",
      title: "Innovation Hub",
      description:
        "Launched our Innovation Hub focusing on AI, Robotics, and Future Skills development.",
    },
  ];

  const coreValues = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Excellence",
      description:
        "Striving for the highest standards in academics, character, and personal development.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Compassion",
      description:
        "Fostering empathy, kindness, and understanding in all our interactions.",
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation",
      description:
        "Encouraging creative thinking and embracing new ideas and technologies.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Integrity",
      description:
        "Upholding honesty, responsibility, and ethical behavior in all aspects of school life.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community",
      description:
        "Building strong relationships and fostering a sense of belonging for everyone.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Mindset",
      description:
        "Preparing students to be responsible global citizens and leaders.",
    },
  ];

  const teamMembers = [
    {
      name: "Dr. Margaret Thompson",
      role: "Principal",
      image:
        "./Identity/IdentityImg1.jpeg",
      quote:
        "Education is the most powerful weapon which you can use to change the world.",
      bio: "With over 25 years in education, Dr. Thompson brings visionary leadership and passion for student success.",
    },
    {
      name: "Mr. Rajesh Gupta",
      role: "Vice Principal - Academics",
      image:
        "./Identity/IdentityImg2.jpeg",
      quote:
        "Every child is gifted, they just unwrap their gifts at different times.",
      bio: "M.Ed., Ph.D. in Educational Psychology with expertise in curriculum development and student assessment.",
    },
    {
      name: "Ms. Sarah Wilson",
      role: "Head of Student Affairs",
      image:
        "./Identity/IdentityImg3.jpeg",
      quote:
        "The best teachers are those who show you where to look, but don't tell you what to see.",
      bio: "Specializes in student counseling and holistic development with international experience.",
    },
    {
      name: "Mr. David Chen",
      role: "Director of Innovation",
      image:
        "./Identity/IdentityImg4.jpeg",
      quote: "Innovation distinguishes between a leader and a follower.",
      bio: "Former Silicon Valley engineer turned educator, leading our STEM and technology initiatives.",
    },
    {
      name: "Ms. Priya Sharma",
      role: "Head of Arts & Culture",
      image:
        "./Identity/IdentityImg5.jpeg",
      quote: "Art is not what you see, but what you make others see.",
      bio: "Award-winning artist and educator promoting creativity and cultural awareness in students.",
    },
  ];

  const awards = [
    "Best Private School Award 2023 - Education Excellence Board",
    "Innovation in Teaching Award 2022 - National Education Council",
    "Outstanding Campus Infrastructure 2021 - School Development Authority",
    "Excellence in Student Development 2020 - International School Alliance",
    "Green School Certification 2019 - Environmental Education Foundation",
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Our Identity
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the story, values, and people that make OB365
              International School a beacon of educational excellence and
              character development.
            </p>
          </div>
        </div>
      </section>

      {/* School Journey Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Journey Through Time
            </h2>
            <p className="text-xl text-gray-600">
              Milestones that shaped our legacy of excellence
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-1/2 transform -translate-x-0.5 h-full w-1 hidden md:block"
              style={{ backgroundColor: "var(--color-primary)" }}
            ></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 md:pr-8 md:pl-8">
                    <div
                      className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
                        index % 2 === 0 ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      <div
                        className="text-2xl font-bold mb-2"
                        style={{ color: "var(--color-primary)" }}
                      >
                        {item.year}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0 hidden md:block">
                    <div
                      className="w-4 h-4 rounded-full border-4 border-white shadow-lg"
                      style={{ backgroundColor: "var(--color-primary)" }}
                    ></div>
                  </div>

                  <div className="flex-1 md:pr-8 md:pl-8">
                    {/* Empty space for alternating layout */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Principal's Message
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  "Welcome to OB365 International School, where we believe that
                  every child is unique and has the potential to achieve
                  greatness. Our mission is to nurture young minds through a
                  holistic approach to education that emphasizes academic
                  excellence, character development, and global citizenship."
                </p>
                <p>
                  "In our 29 years of educational journey, we have consistently
                  evolved to meet the changing needs of our students and
                  society. We prepare our students not just for examinations,
                  but for life itself."
                </p>
                <p>
                  "I invite you to explore our campus, meet our dedicated
                  faculty, and discover why OB365 continues to be the preferred
                  choice for families seeking quality education."
                </p>
              </div>
              <div className="mt-8">
                <div className="text-lg font-semibold text-gray-900">
                  Dr. Margaret Thompson
                </div>
                <div className="text-gray-600">Principal</div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src="./Identity/IdentityImg6.jpeg"
                  alt="Principal"
                  className="w-full h-80 object-cover"
                />
                {!playingVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                    <button
                      onClick={() => setPlayingVideo(true)}
                      className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                    >
                      <Play className="h-6 w-6 text-gray-900 ml-1" />
                    </button>
                  </div>
                )}
                {playingVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black">
                    <div className="text-white text-center">
                      <p className="mb-4">Video Message from Principal</p>
                      <p className="text-sm text-gray-300">
                        [This would be a real video in production]
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 lg:p-12">
              <div className="flex items-center mb-6">
                <Target
                  className="h-10 w-10 mr-4"
                  style={{ color: "var(--color-primary)" }}
                />
                <h3 className="text-3xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be a globally recognized institution that empowers students
                to become confident, creative, and compassionate leaders who
                will shape a better tomorrow for humanity through innovation,
                integrity, and inclusive excellence.
              </p>
            </div>

            <div
              className="rounded-2xl p-8 lg:p-12 text-white"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <div className="flex items-center mb-6">
                <Heart className="h-10 w-10 mr-4 text-white" />
                <h3 className="text-3xl font-bold">Our Mission</h3>
              </div>
              <p className="text-lg leading-relaxed opacity-90">
                To provide a nurturing environment that fosters academic
                excellence, character development, and global citizenship
                through innovative teaching methods, comprehensive curriculum,
                and values-based education that prepares students for success in
                an interconnected world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Wheel */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
                  activeValue === index ? "ring-2 ring-offset-2" : ""
                }`}
                style={
                  activeValue === index
                    ? { ringColor: "var(--color-primary)" }
                    : {}
                }
                onClick={() => setActiveValue(index)}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: "var(--color-primary-light)" }}
                >
                  <div style={{ color: "var(--color-primary)" }}>
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Meet the visionaries leading our educational mission
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative mb-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 rounded-full transition-all duration-300"></div>
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p
                      className="font-medium mb-4"
                      style={{ color: "var(--color-primary)" }}
                    >
                      {member.role}
                    </p>
                    <p className="text-gray-600 text-sm mb-4 italic">
                      "{member.quote}"
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-600">
              Celebrating our achievements and milestones
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {awards.map((award, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 bg-white rounded-xl p-6 shadow-lg"
                >
                  <Award
                    className="h-6 w-6 mt-1 flex-shrink-0"
                    style={{ color: "var(--color-primary)" }}
                  />
                  <p className="text-gray-800 font-medium">{award}</p>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Recognition Highlights
              </h3>
              <div className="space-y-6">
                <div
                  className="border-l-4 pl-6"
                  style={{ borderColor: "var(--color-primary)" }}
                >
                  <h4 className="font-semibold text-gray-900">
                    Academic Excellence
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Consistently ranked among top 10 schools in the region
                  </p>
                </div>
                <div
                  className="border-l-4 pl-6"
                  style={{ borderColor: "var(--color-primary)" }}
                >
                  <h4 className="font-semibold text-gray-900">
                    Infrastructure
                  </h4>
                  <p className="text-gray-600 text-sm">
                    State-of-the-art facilities recognized nationally
                  </p>
                </div>
                <div
                  className="border-l-4 pl-6"
                  style={{ borderColor: "var(--color-primary)" }}
                >
                  <h4 className="font-semibold text-gray-900">Innovation</h4>
                  <p className="text-gray-600 text-sm">
                    Pioneer in digital learning and STEM education
                  </p>
                </div>
                <div
                  className="border-l-4 pl-6"
                  style={{ borderColor: "var(--color-primary)" }}
                >
                  <h4 className="font-semibold text-gray-900">
                    Community Impact
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Outstanding contribution to community development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Identity;
