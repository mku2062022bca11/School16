import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Search, HelpCircle, Book, Users, AlertCircle, Clock } from 'lucide-react';

const HelpDesk = () => {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const faqCategories = [
    { id: 'all', name: 'All Topics', count: 15, icon: <HelpCircle className="h-5 w-5" /> },
    { id: 'academic', name: 'Academic', count: 5, icon: <Book className="h-5 w-5" /> },
    { id: 'attendance', name: 'Attendance', count: 3, icon: <Clock className="h-5 w-5" /> },
    { id: 'discipline', name: 'Discipline', count: 4, icon: <AlertCircle className="h-5 w-5" /> },
    { id: 'general', name: 'General', count: 3, icon: <Users className="h-5 w-5" /> }
  ];

  const faqs = [
    {
      id: 1,
      category: 'attendance',
      question: 'What is the minimum attendance requirement for students?',
      answer: 'Students must maintain a minimum of 85% attendance throughout the academic year. This is mandatory for promotion to the next grade and for appearing in final examinations. Attendance is calculated based on the number of working days in the academic session.',
      tags: ['attendance', 'promotion', 'examinations']
    },
    {
      id: 2,
      category: 'attendance',
      question: 'How do I apply for leave for my child?',
      answer: 'Leave applications must be submitted through the school portal or by sending a written application to the class teacher. For planned leave (more than 3 days), prior approval is required. Medical leave requires a doctor\'s certificate. Emergency leave can be applied retrospectively within 48 hours.',
      tags: ['leave', 'medical', 'application']
    },
    {
      id: 3,
      category: 'attendance',
      question: 'What happens if my child has medical issues affecting attendance?',
      answer: 'Students with chronic medical conditions can apply for medical consideration. Submit medical certificates from a registered physician along with a written request to the Principal. The school may provide alternative arrangements like online classes or extended deadlines for assignments.',
      tags: ['medical', 'health', 'accommodation']
    },
    {
      id: 4,
      category: 'academic',
      question: 'What is the school\'s policy on retest/makeup examinations?',
      answer: 'Retests are allowed only in exceptional circumstances such as serious illness or family emergencies. Students must apply within 7 days of the missed examination with proper documentation. A retest fee of ₹500 per subject applies. Maximum one retest per subject per semester is allowed.',
      tags: ['retest', 'examination', 'makeup', 'fee']
    },
    {
      id: 5,
      category: 'academic',
      question: 'How are grades calculated and what is the grading system?',
      answer: 'Our school follows CBSE grading system with grades A1, A2, B1, B2, C1, C2, D1, D2, and E. Internal assessment (20%) + Term exams (80%) = Final grade. Internal assessment includes class tests, assignments, projects, and participation. Grade point average is calculated for overall performance.',
      tags: ['grading', 'assessment', 'cbse', 'calculation']
    },
    {
      id: 6,
      category: 'academic',
      question: 'What support is available for students struggling academically?',
      answer: 'We offer remedial classes, peer tutoring, counseling sessions, and personalized learning plans. Teachers provide extra attention during doubt-clearing sessions. Parents are regularly updated about progress. Special educator support is available for students with learning differences.',
      tags: ['support', 'remedial', 'tutoring', 'counseling']
    },
    {
      id: 7,
      category: 'academic',
      question: 'How can students access their academic records and reports?',
      answer: 'Academic records are available through the student portal. Report cards are issued at the end of each term and can be downloaded from the portal. Physical copies are provided during parent-teacher meetings. Academic transcripts for higher education can be requested from the office.',
      tags: ['records', 'reports', 'portal', 'transcripts']
    },
    {
      id: 8,
      category: 'academic',
      question: 'What is the homework and assignment policy?',
      answer: 'Homework is designed to reinforce classroom learning. Primary students: 30-45 minutes daily. Middle school: 1-1.5 hours daily. Senior school: 2-3 hours daily. Assignments must be submitted on time. Late submissions result in grade deduction. Weekend homework is minimal to ensure work-life balance.',
      tags: ['homework', 'assignments', 'time', 'policy']
    },
    {
      id: 9,
      category: 'discipline',
      question: 'What are the school\'s discipline guidelines and code of conduct?',
      answer: 'Students must maintain respectful behavior, follow dress code, use appropriate language, and respect school property. Mobile phones must be switched off during school hours. Bullying, cheating, or aggressive behavior is strictly prohibited. Discipline actions range from warnings to suspension based on severity.',
      tags: ['discipline', 'conduct', 'behavior', 'rules']
    },
    {
      id: 10,
      category: 'discipline',
      question: 'What is the uniform policy and dress code?',
      answer: 'School uniform is mandatory on all working days. Summer uniform: White shirt, grey trousers/skirt, school tie, black shoes. Winter: Additional school blazer/sweater. Sports uniform for PE classes. Hair should be neat and tidy. Minimal jewelry allowed. Uniform can be purchased from authorized vendors.',
      tags: ['uniform', 'dress code', 'appearance', 'vendors']
    },
    {
      id: 11,
      category: 'discipline',
      question: 'How does the school handle bullying and harassment?',
      answer: 'Zero tolerance policy for bullying. Immediate investigation upon complaint. Counseling for both victim and perpetrator. Parents are informed and involved in resolution. Serious cases may result in suspension. Anonymous reporting system available. Regular anti-bullying workshops conducted.',
      tags: ['bullying', 'harassment', 'safety', 'reporting']
    },
    {
      id: 12,
      category: 'discipline',
      question: 'What items are prohibited on school premises?',
      answer: 'Prohibited items include: weapons, tobacco products, alcohol, drugs, inappropriate material, expensive jewelry, electronic games, and non-educational electronic devices. Mobile phones must be in silent mode. Confiscated items will be returned to parents only.',
      tags: ['prohibited', 'items', 'safety', 'mobile phones']
    },
    {
      id: 13,
      category: 'general',
      question: 'How does the school transport system work?',
      answer: 'School buses cover major residential areas with designated stops. GPS tracking available for safety. Trained drivers and conductors ensure student safety. Transport fee is charged annually. Route changes require one month notice. Emergency contact system in place for delays.',
      tags: ['transport', 'bus', 'safety', 'gps', 'routes']
    },
    {
      id: 14,
      category: 'general',
      question: 'What meals are provided in the school cafeteria?',
      answer: 'Nutritious vegetarian and non-vegetarian meals available. Weekly menu displayed on notice board and portal. Special dietary requirements accommodated with prior notice. Outside food not allowed for safety reasons. Monthly meal plans available at subsidized rates.',
      tags: ['meals', 'cafeteria', 'nutrition', 'menu', 'dietary']
    },
    {
      id: 15,
      category: 'general',
      question: 'How does the lost and found system work?',
      answer: 'Lost items should be reported to the office immediately. Found items are kept in the lost and found section for 30 days. Items can be claimed with proper identification. Valuable items like watches, phones are kept separately. Unclaimed items are donated to charity after the retention period.',
      tags: ['lost', 'found', 'items', 'office', 'claim']
    }
  ];

  const quickStats = [
    { label: 'Total FAQs', value: '15+', icon: <HelpCircle className="h-6 w-6" /> },
    { label: 'Categories', value: '4', icon: <Book className="h-6 w-6" /> },
    { label: 'Avg Response Time', value: '24hrs', icon: <Clock className="h-6 w-6" /> },
    { label: 'Support Satisfaction', value: '98%', icon: <Users className="h-6 w-6" /> }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (faqId) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">HelpDesk</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to frequently asked questions about academics, attendance, 
              discipline policies, and general school operations.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {quickStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{ backgroundColor: 'var(--color-primary-light)' }}
                >
                  <div style={{ color: 'var(--color-primary)' }}>
                    {stat.icon}
                  </div>
                </div>
                <div 
                  className="text-2xl font-bold mb-1"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            {/* Search Bar */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-offset-2 transition-all duration-200"
                style={{ '--tw-ring-color': 'var(--color-primary)' }}
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'text-white shadow-lg'
                      : 'text-gray-700 bg-white hover:bg-gray-100'
                  }`}
                  style={selectedCategory === category.id ? {
                    backgroundColor: 'var(--color-primary)',
                  } : {}}
                >
                  {category.icon}
                  <span>{category.name}</span>
                  <span className="text-xs">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <div key={faq.id} className="bg-gray-50 rounded-2xl overflow-hidden hover:bg-gray-100 transition-colors duration-200">
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between"
                >
                  <div className="flex-1 pr-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <span 
                        className="text-xs px-2 py-1 rounded-full text-white font-medium capitalize"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                      >
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                  </div>
                  <div className="flex-shrink-0">
                    {expandedFAQ === faq.id ? (
                      <ChevronDown className="h-6 w-6 text-gray-600" />
                    ) : (
                      <ChevronRight className="h-6 w-6 text-gray-600" />
                    )}
                  </div>
                </button>
                
                {expandedFAQ === faq.id && (
                  <div className="px-8 pb-6">
                    <div className="prose prose-gray max-w-none">
                      <p className="text-gray-700 leading-relaxed mb-4">{faq.answer}</p>
                      <div className="flex flex-wrap gap-2">
                        {faq.tags.map((tag, tagIndex) => (
                          <span 
                            key={tagIndex}
                            className="text-xs px-2 py-1 bg-gray-200 text-gray-600 rounded-lg"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {filteredFAQs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No FAQs Found</h3>
              <p className="text-gray-600 mb-6">
                Try adjusting your search terms or browse different categories.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-md"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Still Need Help Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Still Need Help?</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Can't find what you're looking for? Our support team is here to help 
              with any additional questions or concerns.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: 'var(--color-primary-light)' }}
                >
                  <HelpCircle 
                    className="h-8 w-8" 
                    style={{ color: 'var(--color-primary)' }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Contact Support</h3>
                <p className="text-gray-600 mb-4">Get direct help from our support team</p>
                <button 
                  className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-md"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  Contact Us
                </button>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: 'var(--color-primary-light)' }}
                >
                  <Book 
                    className="h-8 w-8" 
                    style={{ color: 'var(--color-primary)' }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Student Handbook</h3>
                <p className="text-gray-600 mb-4">Download comprehensive school policies</p>
                <button 
                  className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-md"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  Download PDF
                </button>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: 'var(--color-primary-light)' }}
                >
                  <Users 
                    className="h-8 w-8" 
                    style={{ color: 'var(--color-primary)' }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Schedule Meeting</h3>
                <p className="text-gray-600 mb-4">Book an appointment with administration</p>
                <button 
                  className="px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 hover:shadow-md"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HelpDesk;