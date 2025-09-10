'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';

const PortfolioPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform for Fashion Retailer',
      description: 'A comprehensive e-commerce platform with AI-powered recommendations and seamless checkout experience.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      category: 'E-commerce',
      client: 'StyleHub Fashion',
      projectUrl: 'https://stylehub.example.com',
      githubUrl: 'https://github.com/techflow/stylehub',
      featured: true
    },
    {
      id: 2,
      title: 'AI-Powered Customer Support System',
      description: 'An intelligent customer support system using natural language processing for instant responses.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'OpenAI API', 'FastAPI', 'PostgreSQL'],
      category: 'AI/ML',
      client: 'TechCorp Solutions',
      projectUrl: 'https://support.techcorp.com',
      githubUrl: 'https://github.com/techflow/ai-support',
      featured: true
    },
    {
      id: 3,
      title: 'Healthcare Management System',
      description: 'A comprehensive healthcare management system with patient records and telemedicine capabilities.',
      image: '/api/placeholder/600/400',
      technologies: ['Django', 'React', 'PostgreSQL', 'WebRTC'],
      category: 'Healthcare',
      client: 'MediCare Clinic',
      projectUrl: 'https://medicare.example.com',
      githubUrl: 'https://github.com/techflow/healthcare',
      featured: true
    },
    {
      id: 4,
      title: 'Real Estate Management Platform',
      description: 'A modern platform for real estate agents to manage properties, clients, and transactions.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      category: 'Web Development',
      client: 'PropertyMax Realty',
      projectUrl: 'https://propertymax.example.com',
      githubUrl: 'https://github.com/techflow/propertymax',
      featured: false
    },
    {
      id: 5,
      title: 'Food Delivery Mobile App',
      description: 'A mobile application for food delivery with real-time tracking and payment integration.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'Mobile',
      client: 'QuickBite Delivery',
      projectUrl: 'https://quickbite.example.com',
      githubUrl: 'https://github.com/techflow/quickbite',
      featured: false
    },
    {
      id: 6,
      title: 'Learning Management System',
      description: 'An educational platform with video streaming, quizzes, and progress tracking.',
      image: '/api/placeholder/600/400',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS S3'],
      category: 'Education',
      client: 'EduTech Academy',
      projectUrl: 'https://edutech.example.com',
      githubUrl: 'https://github.com/techflow/edutech',
      featured: false
    }
  ];

  const categories = ['all', 'E-commerce', 'AI/ML', 'Healthcare', 'Web Development', 'Mobile', 'Education'];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
              Our <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Explore our recent work and see how we've helped businesses transform their digital presence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
              <Filter className="w-5 h-5" />
              <span className="font-medium">Filter by category:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                }`}
              >
                {category === 'all' ? 'All Projects' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="card overflow-hidden h-full">
                  {/* Project Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl opacity-20">
                        {project.category === 'E-commerce' && '🛒'}
                        {project.category === 'AI/ML' && '🤖'}
                        {project.category === 'Healthcare' && '🏥'}
                        {project.category === 'Web Development' && '🌐'}
                        {project.category === 'Mobile' && '📱'}
                        {project.category === 'Education' && '🎓'}
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 dark:bg-gray-800/90 text-xs font-semibold text-gray-700 dark:text-gray-300 rounded-full">
                        {project.category}
                      </span>
                    </div>
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-200">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                      {project.description}
                    </p>

                    {/* Client */}
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Client: <span className="font-semibold">{project.client}</span>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs font-medium text-gray-700 dark:text-gray-300 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex space-x-3">
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 btn-primary text-center text-sm py-2 inline-flex items-center justify-center group/link"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline text-sm py-2 px-4 inline-flex items-center justify-center group/link"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PortfolioPage;



