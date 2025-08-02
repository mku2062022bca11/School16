import React, { useState } from "react";
import {
  FileText,
  Download,
  CheckCircle,
  DollarSign,
  Gift,
  HelpCircle,
  ChevronDown,
} from "lucide-react";

const Admissions = () => {
  const [selectedClass, setSelectedClass] = useState("primary");
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const admissionSteps = [
    {
      step: 1,
      title: "Inquiry & School Visit",
      description: "Schedule a campus tour and meet our admission counselors",
      timeline: "1-2 weeks before application",
    },
    {
      step: 2,
      title: "Application Submission",
      description: "Complete online application form with required documents",
      timeline: "Application deadline: January 31st",
    },
    {
      step: 3,
      title: "Assessment & Interview",
      description: "Student assessment and parent-child interview session",
      timeline: "February - March",
    },
    {
      step: 4,
      title: "Result Declaration",
      description: "Admission results communicated via email and SMS",
      timeline: "Within 15 days of assessment",
    },
    {
      step: 5,
      title: "Fee Payment & Confirmation",
      description: "Complete admission formalities and fee payment",
      timeline: "Within 7 days of selection",
    },
    {
      step: 6,
      title: "Welcome Orientation",
      description:
        "Attend new student orientation and receive school materials",
      timeline: "March - April",
    },
  ];

  const ageEligibility = {
    nursery: {
      class: "Nursery",
      age: "2.5 - 3.5 years",
      cutoff: "As on March 31st",
    },
    lkg: { class: "LKG", age: "3.5 - 4.5 years", cutoff: "As on March 31st" },
    ukg: { class: "UKG", age: "4.5 - 5.5 years", cutoff: "As on March 31st" },
    grade1: {
      class: "Grade 1",
      age: "5.5 - 6.5 years",
      cutoff: "As on March 31st",
    },
    grade2: {
      class: "Grade 2",
      age: "6.5 - 7.5 years",
      cutoff: "As on March 31st",
    },
    grade3: {
      class: "Grade 3",
      age: "7.5 - 8.5 years",
      cutoff: "As on March 31st",
    },
    grade4: {
      class: "Grade 4",
      age: "8.5 - 9.5 years",
      cutoff: "As on March 31st",
    },
    grade5: {
      class: "Grade 5",
      age: "9.5 - 10.5 years",
      cutoff: "As on March 31st",
    },
  };

  const documentChecklist = [
    {
      document: "Birth Certificate",
      required: true,
      note: "Original + 2 photocopies",
    },
    {
      document: "Previous School Records",
      required: true,
      note: "Report cards & TC (if applicable)",
    },
    {
      document: "Address Proof",
      required: true,
      note: "Utility bill or rent agreement",
    },
    {
      document: "Parent Photo ID",
      required: true,
      note: "Aadhar/Passport/Driving License",
    },
    {
      document: "Student Photographs",
      required: true,
      note: "6 passport size recent photos",
    },
    {
      document: "Medical Records",
      required: true,
      note: "Vaccination certificate & health checkup",
    },
    {
      document: "Caste Certificate",
      required: false,
      note: "For applicable reservation category",
    },
    {
      document: "Income Certificate",
      required: false,
      note: "For scholarship applications",
    },
  ];

  const feeStructure = {
    primary: {
      title: "Primary (Nursery - Grade 5)",
      admission: 25000,
      annual: 85000,
      caution: 10000,
      activities: 15000,
      transport: 25000,
    },
    middle: {
      title: "Middle School (Grades 6-8)",
      admission: 30000,
      annual: 95000,
      caution: 15000,
      activities: 18000,
      transport: 25000,
    },
    senior: {
      title: "Senior School (Grades 9-12)",
      admission: 35000,
      annual: 110000,
      caution: 20000,
      activities: 22000,
      transport: 30000,
    },
  };

  const scholarships = [
    {
      name: "Academic Excellence Scholarship",
      criteria: "95%+ in previous class",
      benefit: "Up to 50% fee waiver",
      duration: "Valid for one academic year",
    },
    {
      name: "Sports Achievement Scholarship",
      criteria: "State/National level sports achievements",
      benefit: "Up to 30% fee waiver",
      duration: "Subject to continued participation",
    },
    {
      name: "Sibling Discount",
      criteria: "Two or more siblings in school",
      benefit: "15% discount on tuition fees",
      duration: "Applicable for younger siblings",
    },
    {
      name: "Need-based Financial Aid",
      criteria: "Family income below ₹5 lakhs per annum",
      benefit: "Up to 40% fee concession",
      duration: "Subject to annual review",
    },
  ];

  const faqs = [
    {
      question: "What is the admission process for new students?",
      answer:
        "The admission process involves filling out an online application, submitting required documents, attending an assessment and interview, and completing fee payment upon selection. The entire process typically takes 4-6 weeks.",
    },
    {
      question: "When do admissions open for the academic year 2024-25?",
      answer:
        "Admissions for the academic year 2024-25 open in November 2023 and close on January 31st, 2024. We recommend applying early as seats are limited.",
    },
    {
      question: "Is there an entrance test for admission?",
      answer:
        "Yes, students applying for Grade 1 and above need to take an age-appropriate assessment test. For Nursery to UKG, we conduct interactive sessions to understand the child's readiness.",
    },
    {
      question: "What documents are required for admission?",
      answer:
        "Essential documents include birth certificate, previous school records, address proof, parent photo ID, student photographs, and medical records. Additional documents may be required based on the category.",
    },
    {
      question: "Are scholarships available for deserving students?",
      answer:
        "Yes, we offer various scholarships including academic excellence, sports achievements, sibling discounts, and need-based financial aid. Students can apply during the admission process.",
    },
    {
      question: "Can I visit the school campus before applying?",
      answer:
        "Absolutely! We encourage parents to visit our campus. You can schedule a guided tour by calling our admission office or booking online through our website.",
    },
  ];

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Join Our School Family
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Begin your child's educational journey with us. Discover our
              admission process, requirements, and how to become part of our
              learning community.
            </p>
            <button
              className="px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              Start Application Process
            </button>
          </div>
        </div>
      </section>

      {/* Admission Journey */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Admission Journey
            </h2>
            <p className="text-xl text-gray-600">
              Step-by-step guide to joining OB365
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-1/2 transform -translate-x-0.5 h-full w-1 hidden lg:block"
              style={{ backgroundColor: "var(--color-primary-light)" }}
            ></div>

            <div className="space-y-12">
              {admissionSteps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 lg:pr-8 lg:pl-8">
                    <div
                      className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 ${
                        index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="text-sm font-medium px-3 py-1 rounded-full text-white"
                          style={{ backgroundColor: "var(--color-primary)" }}
                        >
                          {step.timeline}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>

                  {/* Step number */}
                  <div className="relative flex-shrink-0 hidden lg:block">
                    <div
                      className="w-12 h-12 rounded-full border-4 border-white shadow-lg flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: "var(--color-primary)" }}
                    >
                      {step.step}
                    </div>
                  </div>

                  <div className="flex-1 lg:pr-8 lg:pl-8">
                    {/* Empty space for alternating layout */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Age Eligibility */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Age Eligibility Chart
            </h2>
            <p className="text-xl text-gray-600">
              Class-wise admission criteria and age requirements
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead
                  className="text-white"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Class</th>
                    <th className="px-6 py-4 text-left font-semibold">
                      Age Range
                    </th>
                    <th className="px-6 py-4 text-left font-semibold">
                      Age Calculation
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(ageEligibility).map(
                    ([key, criteria], index) => (
                      <tr
                        key={key}
                        className={`${
                          index % 2 === 0 ? "bg-gray-50" : "bg-white"
                        } hover:bg-gray-100 transition-colors duration-200`}
                      >
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {criteria.class}
                        </td>
                        <td className="px-6 py-4 text-gray-700">
                          {criteria.age}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {criteria.cutoff}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Document Checklist */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Document Checklist
            </h2>
            <p className="text-xl text-gray-600">
              Required documents for admission application
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {documentChecklist.map((doc, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    {doc.required ? (
                      <CheckCircle
                        className="h-5 w-5"
                        style={{ color: "var(--color-primary)" }}
                      />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {doc.document}
                      {doc.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </h3>
                    <p className="text-gray-600 text-sm">{doc.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              <span className="text-red-500">*</span> Mandatory documents
              required for all applications
            </p>
            <button
              className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <Download className="h-5 w-5 mr-2" />
              Download Checklist PDF
            </button>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Fee Structure 2024-25
            </h2>
            <p className="text-xl text-gray-600">
              Transparent pricing for quality education
            </p>
          </div>

          {/* Class Group Selector */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl p-2 shadow-lg">
              {Object.entries(feeStructure).map(([key, structure]) => (
                <button
                  key={key}
                  onClick={() => setSelectedClass(key)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    selectedClass === key
                      ? "text-white shadow-lg"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  style={
                    selectedClass === key
                      ? {
                          backgroundColor: "var(--color-primary)",
                        }
                      : {}
                  }
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Fee Details */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div
              className="px-8 py-6 text-white"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <h3 className="text-2xl font-bold">
                {feeStructure[selectedClass].title}
              </h3>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="font-medium text-gray-900">
                      Admission Fee
                    </span>
                    <span className="font-bold text-gray-900">
                      ₹{feeStructure[selectedClass].admission.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="font-medium text-gray-900">
                      Annual Tuition Fee
                    </span>
                    <span className="font-bold text-gray-900">
                      ₹{feeStructure[selectedClass].annual.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="font-medium text-gray-900">
                      Caution Deposit
                    </span>
                    <span className="font-bold text-gray-900">
                      ₹{feeStructure[selectedClass].caution.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="font-medium text-gray-900">
                      Activity Fee
                    </span>
                    <span className="font-bold text-gray-900">
                      ₹{feeStructure[selectedClass].activities.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="font-medium text-gray-900">
                      Transport Fee (Optional)
                    </span>
                    <span className="font-bold text-gray-900">
                      ₹{feeStructure[selectedClass].transport.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b-2 border-gray-300">
                    <span className="text-lg font-bold text-gray-900">
                      Total (excluding transport)
                    </span>
                    <span
                      className="text-xl font-bold"
                      style={{ color: "var(--color-primary)" }}
                    >
                      ₹
                      {(
                        feeStructure[selectedClass].admission +
                        feeStructure[selectedClass].annual +
                        feeStructure[selectedClass].caution +
                        feeStructure[selectedClass].activities
                      ).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Merit Scholarships
            </h2>
            <p className="text-xl text-gray-600">
              Recognizing and rewarding excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scholarships.map((scholarship, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "var(--color-primary-light)" }}
                  >
                    <Gift
                      className="h-6 w-6"
                      style={{ color: "var(--color-primary)" }}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {scholarship.name}
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">
                          Criteria:{" "}
                        </span>
                        <span className="text-gray-600">
                          {scholarship.criteria}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">
                          Benefit:{" "}
                        </span>
                        <span
                          className="font-semibold"
                          style={{ color: "var(--color-primary)" }}
                        >
                          {scholarship.benefit}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">
                          Duration:{" "}
                        </span>
                        <span className="text-gray-600">
                          {scholarship.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloadable Forms */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Download Forms
            </h2>
            <p className="text-xl text-gray-600">
              Get started with your admission application
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <FileText
                className="h-16 w-16 mx-auto mb-6"
                style={{ color: "var(--color-primary)" }}
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Admission Form
              </h3>
              <p className="text-gray-600 mb-6">
                Complete application form for new admissions
              </p>
              <button
                className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <DollarSign
                className="h-16 w-16 mx-auto mb-6"
                style={{ color: "var(--color-primary)" }}
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Fee Structure
              </h3>
              <p className="text-gray-600 mb-6">
                Detailed fee breakdown for all classes
              </p>
              <button
                className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </button>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <Gift
                className="h-16 w-16 mx-auto mb-6"
                style={{ color: "var(--color-primary)" }}
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Scholarship Form
              </h3>
              <p className="text-gray-600 mb-6">
                Application for merit and need-based scholarships
              </p>
              <button
                className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Admission FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our admission process
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-600 transform transition-transform duration-200 ${
                      expandedFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedFAQ === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">
              Still have questions? We're here to help!
            </p>
            <button
              className="inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:shadow-lg transform hover:scale-105"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <HelpCircle className="h-5 w-5 mr-2" />
              Contact Admission Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
