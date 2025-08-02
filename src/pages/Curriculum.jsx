import React, { useState } from 'react';
import { BookOpen, Download, Users, Clock, Award, ChevronDown, ChevronRight, Calendar, Play } from 'lucide-react';

const Curriculum = () => {
  const [activeStream, setActiveStream] = useState('cbse');
  const [expandedLevel, setExpandedLevel] = useState(null);

  const academicGoals = [
    {
      title: 'Critical Thinking',
      description: 'Develop analytical and problem-solving skills through inquiry-based learning'
    },
    {
      title: 'Global Competence',
      description: 'Foster international mindedness and cultural awareness'
    },
    {
      title: 'Digital Literacy',
      description: 'Integrate technology effectively in learning and communication'
    },
    {
      title: 'Leadership Skills',
      description: 'Cultivate confidence, responsibility, and collaborative abilities'
    }
  ];

  const curriculumStreams = {
    cbse: {
      name: 'CBSE',
      fullName: 'Central Board of Secondary Education',
      description: 'The most recognized curriculum in India, preparing students for national competitive exams',
      features: [
        'NCERT curriculum aligned with national standards',
        'Comprehensive assessment and evaluation system',
        'Strong foundation in Mathematics and Sciences',
        'Regular board examinations in classes 10 and 12'
      ],
      subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Studies', 'Computer Science']
    },
    icse: {
      name: 'ICSE',
      fullName: 'Indian Certificate of Secondary Education',
      description: 'Comprehensive curriculum focusing on practical knowledge and application',
      features: [
        'Detailed syllabus with emphasis on English proficiency',
        'Practical and theoretical knowledge balance',
        'Internal assessment and board examinations',
        'Strong focus on analytical and research skills'
      ],
      subjects: ['English', 'Hindi', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography']
    },
    international: {
      name: 'IB',
      fullName: 'International Baccalaureate',
      description: 'Globally recognized program preparing students for international universities',
      features: [
        'Inquiry-based learning approach',
        'Theory of Knowledge (TOK) component',
        'Extended Essay and CAS requirements',
        'International perspective and multilingualism'
      ],
      subjects: ['Language A', 'Language B', 'Mathematics', 'Sciences', 'Individuals & Societies', 'Arts']
    }
  };

  const teachingMethodology = [
    {
      title: 'Experiential Learning',
      description: 'Hands-on activities and real-world applications',
      icon: <Users className="h-6 w-6" />
    },
    {
      title: 'Technology Integration',
      description: 'Smart boards, tablets, and digital resources',
      icon: <BookOpen className="h-6 w-6" />
    },
    {
      title: 'Collaborative Learning',
      description: 'Group projects and peer-to-peer learning',
      icon: <Users className="h-6 w-6" />
    },
    {
      title: 'Assessment for Learning',
      description: 'Continuous evaluation and personalized feedback',
      icon: <Award className="h-6 w-6" />
    }
  ];

  const levelSubjects = {
    primary: {
      title: 'Primary School (Grades 1-5)',
      subjects: [
        { name: 'English Language Arts', description: 'Reading, writing, speaking, and listening skills' },
        { name: 'Mathematics', description: 'Number sense, basic operations, and problem-solving' },
        { name: 'Science Exploration', description: 'Basic scientific concepts through observation and experimentation' },
        { name: 'Social Studies', description: 'Community, culture, and basic geography' },
        { name: 'Arts & Crafts', description: 'Creative expression through various art forms' },
        { name: 'Physical Education', description: 'Physical fitness and motor skills development' }
      ]
    },
    middle: {
      title: 'Middle School (Grades 6-8)',
      subjects: [
        { name: 'English Literature', description: 'Advanced reading comprehension and writing skills' },
        { name: 'Mathematics', description: 'Algebra, geometry, and advanced problem-solving' },
        { name: 'Physics', description: 'Fundamental principles of matter and energy' },
        { name: 'Chemistry', description: 'Basic chemical reactions and laboratory work' },
        { name: 'Biology', description: 'Life sciences and environmental awareness' },
        { name: 'History', description: 'World civilizations and cultural development' },
        { name: 'Geography', description: 'Earth sciences and global perspectives' },
        { name: 'Computer Science', description: 'Programming basics and digital literacy' }
      ]
    },
    senior: {
      title: 'Senior School (Grades 9-12)',
      subjects: [
        { name: 'Advanced English', description: 'Literature analysis and advanced composition' },
        { name: 'Pure Mathematics', description: 'Calculus, statistics, and advanced mathematical concepts' },
        { name: 'Physics', description: 'Mechanics, thermodynamics, and modern physics' },
        { name: 'Chemistry', description: 'Organic, inorganic, and physical chemistry' },
        { name: 'Biology', description: 'Advanced life sciences and biotechnology' },
        { name: 'Economics', description: 'Micro and macroeconomics principles' },
        { name: 'Business Studies', description: 'Entrepreneurship and business management' },
        { name: 'Computer Science', description: 'Advanced programming and data structures' }
      ]
    }
  };

  const enrichmentPrograms = [
    {
      title: 'Coding & Robotics',
      description: 'Python, JavaScript, Arduino programming, and AI fundamentals',
      duration: '2 hours/week',
      age: 'Grades 6-12',
      image: './Curriculum/CurriculumImg1.jpeg'
    },
    {
      title: 'Foreign Languages',
      description: 'French, Spanish, German, and Mandarin Chinese',
      duration: '3 hours/week',
      age: 'Grades 3-12',
      image: './Curriculum/CurriculumImg2.jpeg'
    },
    {
      title: 'Theatre Arts',
      description: 'Drama, public speaking, and performance skills',
      duration: '2 hours/week',
      age: 'Grades 1-12',
      image: './Curriculum/CurriculumImg3.jpeg'
    },
    {
      title: 'Music Academy',
      description: 'Classical, contemporary music, and instrument training',
      duration: '2 hours/week',
      age: 'All grades',
      image: './Curriculum/CurriculumImg4.jpeg'
    },
    {
      title: 'Chess Club',
      description: 'Strategic thinking and competitive chess training',
      duration: '1.5 hours/week',
      age: 'Grades 2-12',
      image: './Curriculum/CurriculumImg5.jpeg'
    },
    {
      title: 'Environmental Club',
      description: 'Sustainability projects and environmental awareness',
      duration: '2 hours/week',
      age: 'Grades 4-12',
      image: './Curriculum/CurriculumImg6.jpeg'
    }
  ];

  const toggleLevel = (level) => {
    setExpandedLevel(expandedLevel === level ? null : level);
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Academic Excellence</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive curriculum designed to nurture intellectual curiosity, 
              critical thinking, and lifelong learning in every student.
            </p>
          </div>
        </div>
      </section>

      {/* Academic Goals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Academic Goals</h2>
            <p className="text-xl text-gray-600">Building tomorrow's leaders through purposeful education</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {academicGoals.map((goal, index) => (
              <div key={index} className="text-center group">
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: 'var(--color-primary-light)' }}
                >
                  <BookOpen 
                    className="h-10 w-10" 
                    style={{ color: 'var(--color-primary)' }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{goal.title}</h3>
                <p className="text-gray-600">{goal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Streams */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Curriculum Streams</h2>
            <p className="text-xl text-gray-600">Choose the educational pathway that best fits your child's future</p>
          </div>

          {/* Stream Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl p-2 shadow-lg">
              {Object.entries(curriculumStreams).map(([key, stream]) => (
                <button
                  key={key}
                  onClick={() => setActiveStream(key)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    activeStream === key
                      ? 'text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  style={activeStream === key ? {
                    backgroundColor: 'var(--color-primary)',
                  } : {}}
                >
                  {stream.name}
                </button>
              ))}
            </div>
          </div>

          {/* Stream Details */}
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {curriculumStreams[activeStream].fullName}
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  {curriculumStreams[activeStream].description}
                </p>
                
                <h4 className="text-xl font-bold text-gray-900 mb-4">Key Features:</h4>
                <ul className="space-y-3">
                  {curriculumStreams[activeStream].features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div 
                        className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                      ></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div 
                className="rounded-2xl p-8 text-white"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <h4 className="text-2xl font-bold mb-6">Core Subjects</h4>
                <div className="grid grid-cols-1 gap-3">
                  {curriculumStreams[activeStream].subjects.map((subject, index) => (
                    <div key={index} className="bg-white bg-opacity-20 rounded-lg p-3 backdrop-blur-sm">
                      <span className="font-medium">{subject}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Teaching Methodology</h2>
            <p className="text-xl text-gray-600">Innovative approaches that make learning engaging and effective</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teachingMethodology.map((method, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors duration-300">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'var(--color-primary-light)' }}
                >
                  <div style={{ color: 'var(--color-primary)' }}>
                    {method.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{method.title}</h3>
                <p className="text-gray-600">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Level-wise Subject Flowcharts */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Level-wise Curriculum</h2>
            <p className="text-xl text-gray-600">Detailed subject breakdown across all grade levels</p>
          </div>

          <div className="space-y-6">
            {Object.entries(levelSubjects).map(([key, level]) => (
              <div key={key} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleLevel(key)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-2xl font-bold text-gray-900">{level.title}</h3>
                  {expandedLevel === key ? (
                    <ChevronDown className="h-6 w-6 text-gray-600" />
                  ) : (
                    <ChevronRight className="h-6 w-6 text-gray-600" />
                  )}
                </button>
                
                {expandedLevel === key && (
                  <div className="px-8 pb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {level.subjects.map((subject, index) => (
                        <div key={index} className="border rounded-xl p-4 hover:shadow-md transition-shadow duration-200">
                          <h4 
                            className="font-semibold mb-2"
                            style={{ color: 'var(--color-primary)' }}
                          >
                            {subject.name}
                          </h4>
                          <p className="text-gray-600 text-sm">{subject.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Academic Calendar 2024-25</h2>
              <p className="text-lg text-gray-600 mb-8">
                Stay updated with important dates, events, and academic schedules throughout the year.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="font-semibold text-gray-900">New Session Begins</div>
                    <div className="text-gray-600 text-sm">April 1, 2024</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Mid-term Examinations</div>
                    <div className="text-gray-600 text-sm">September 15-30, 2024</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="font-semibold text-gray-900">Annual Examinations</div>
                    <div className="text-gray-600 text-sm">March 1-20, 2025</div>
                  </div>
                </div>
              </div>

              <button 
                className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                <Download className="h-5 w-5 mr-2" />
                Download Full Calendar
              </button>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <img
                src="./Curriculum/CurriculumImg7.jpeg"
                alt="Students in classroom"
                className="w-full h-64 object-cover rounded-xl mb-6"
              />
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Academic Session</h3>
                <p className="text-gray-600">
                  Our academic year is carefully planned to maximize learning outcomes 
                  while providing adequate breaks for student well-being.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enrichment Programs */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">After-School Enrichment</h2>
            <p className="text-xl text-gray-600">Expand horizons beyond the classroom with our diverse programs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {enrichmentPrograms.map((program, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white bg-opacity-90 rounded-full p-2">
                    <Clock className="h-4 w-4 text-gray-600" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {program.duration}
                    </span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {program.age}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Curriculum;