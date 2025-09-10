'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, TrendingUp, Users, Clock, Target, CheckCircle } from 'lucide-react';

const CaseStudiesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const caseStudies = [
    {
      id: 1,
      title: 'E-commerce Platform Transformation',
      project: 'StyleHub Fashion',
      description: 'How we helped a fashion retailer increase online sales by 150% with a modern e-commerce platform.',
      challenge: 'StyleHub Fashion was struggling with an outdated e-commerce system that couldn\'t handle their growing customer base and was causing frequent crashes during peak shopping periods.',
      solution: 'We built a modern, scalable e-commerce platform using React, Node.js, and MongoDB, with AI-powered product recommendations and seamless checkout experience.',
      results: 'The new platform resulted in a 150% increase in online sales, 60% reduction in page load times, and 40% improvement in customer satisfaction scores.',
      metrics: {
        'Sales Increase': '150%',
        'Page Load Time': '-60%',
        'Customer Satisfaction': '+40%',
        'Conversion Rate': '+35%'
      },
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      category: 'E-commerce',
      duration: '6 months',
      teamSize: '5 developers',
      image: '/api/placeholder/600/400',
      projectUrl: 'https://stylehub.example.com',
      featured: true
    },
    {
      id: 2,
      title: 'AI-Powered Customer Support Revolution',
      project: 'TechCorp Solutions',
      description: 'Implementing intelligent chatbots that reduced support response time by 80% and improved customer satisfaction.',
      challenge: 'TechCorp Solutions was overwhelmed with customer support requests, leading to long response times and frustrated customers.',
      solution: 'We developed an AI-powered customer support system using natural language processing that could handle 70% of inquiries automatically while routing complex issues to human agents.',
      results: 'The AI system reduced average response time by 80%, increased customer satisfaction by 45%, and allowed the support team to focus on more complex issues.',
      metrics: {
        'Response Time': '-80%',
        'Customer Satisfaction': '+45%',
        'Automated Resolutions': '70%',
        'Support Efficiency': '+60%'
      },
      technologies: ['Python', 'OpenAI API', 'FastAPI', 'PostgreSQL', 'Docker'],
      category: 'AI/ML',
      duration: '4 months',
      teamSize: '3 developers',
      image: '/api/placeholder/600/400',
      projectUrl: 'https://support.techcorp.com',
      featured: true
    },
    {
      id: 3,
      title: 'Healthcare Management System Modernization',
      project: 'MediCare Clinic',
      description: 'Digitizing patient records and implementing telemedicine capabilities for a multi-location healthcare provider.',
      challenge: 'MediCare Clinic was using paper-based patient records and had no telemedicine capabilities, making it difficult to serve patients during the pandemic.',
      solution: 'We developed a comprehensive healthcare management system with digital patient records, appointment scheduling, and secure telemedicine video consultations.',
      results: 'The system improved patient care efficiency by 50%, reduced administrative overhead by 30%, and enabled the clinic to serve 40% more patients through telemedicine.',
      metrics: {
        'Care Efficiency': '+50%',
        'Administrative Overhead': '-30%',
        'Patient Capacity': '+40%',
        'Patient Satisfaction': '+35%'
      },
      technologies: ['Django', 'React', 'PostgreSQL', 'WebRTC', 'AWS'],
      category: 'Healthcare',
      duration: '8 months',
      teamSize: '6 developers',
      image: '/api/placeholder/600/400',
      projectUrl: 'https://medicare.example.com',
      featured: true
    },
    {
      id: 4,
      title: 'Real Estate Platform Development',
      project: 'PropertyMax Realty',
      description: 'Building a comprehensive platform for real estate agents to manage properties, clients, and transactions.',
      challenge: 'PropertyMax Realty needed a unified platform to manage their growing portfolio of properties and streamline the buying/selling process for their agents.',
      solution: 'We created a modern real estate management platform with property listings, client management, document handling, and transaction tracking.',
      results: 'The platform increased agent productivity by 40%, reduced transaction time by 25%, and improved client satisfaction scores significantly.',
      metrics: {
        'Agent Productivity': '+40%',
        'Transaction Time': '-25%',
        'Client Satisfaction': '+30%',
        'Property Listings': '+60%'
      },
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'AWS'],
      category: 'Web Development',
      duration: '5 months',
      teamSize: '4 developers',
      image: '/api/placeholder/600/400',
      projectUrl: 'https://propertymax.example.com',
      featured: false
    }
  ];

  const categories = ['all', 'E-commerce', 'AI/ML', 'Healthcare', 'Web Development'];

  const filteredCaseStudies = selectedCategory === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Case <span className="text-gradient">Studies</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Discover how we've helped businesses transform their operations and achieve remarkable results through innovative software solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
              <Target className="w-5 h-5" />
              <span className="font-medium">Filter by industry:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                }`}
              >
                {category === 'all' ? 'All Industries' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-16"
          >
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                variants={itemVariants}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full">
                      {study.category}
                    </span>
                    {study.featured && (
                      <span className="px-3 py-1 bg-secondary-400 text-white text-sm font-semibold rounded-full">
                        Featured
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {study.title}
                  </h2>
                  
                  <div className="text-lg text-primary-500 font-semibold mb-4">
                    {study.project}
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {study.description}
                  </p>

                  {/* Challenge */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      The Challenge
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {study.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Our Solution
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">
                      {study.solution}
                    </p>
                  </div>

                  {/* Results */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      The Results
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {study.results}
                    </p>
                    
                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(study.metrics).map(([key, value]) => (
                        <div key={key} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                          <div className="text-lg font-bold text-primary-500">{value}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-300">{key}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-300">{study.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-300">{study.teamSize}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600 dark:text-gray-300">{study.technologies.length} technologies</span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex space-x-4">
                    <a
                      href={study.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary inline-flex items-center group"
                    >
                      View Live Project
                      <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                    <Link
                      href={`/case-studies/${study.id}`}
                      className="btn-outline"
                    >
                      Read Full Case Study
                    </Link>
                  </div>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl opacity-20">
                        {study.category === 'E-commerce' && '🛒'}
                        {study.category === 'AI/ML' && '🤖'}
                        {study.category === 'Healthcare' && '🏥'}
                        {study.category === 'Web Development' && '🌐'}
                      </div>
                    </div>
                    
                    {/* Floating metrics */}
                    <div className="absolute top-8 left-8 bg-white/90 dark:bg-gray-800/90 rounded-lg p-4 shadow-lg">
                      <div className="text-2xl font-bold text-primary-500">
                        {Object.values(study.metrics)[0]}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">
                        {Object.keys(study.metrics)[0]}
                      </div>
                    </div>
                    
                    <div className="absolute bottom-8 right-8 bg-white/90 dark:bg-gray-800/90 rounded-lg p-4 shadow-lg">
                      <div className="text-2xl font-bold text-secondary-400">
                        {Object.values(study.metrics)[1]}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">
                        {Object.keys(study.metrics)[1]}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredCaseStudies.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                No case studies found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;



