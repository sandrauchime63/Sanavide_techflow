'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Download, ExternalLink, Search, Filter, FileText, BookOpen, CheckSquare, Wrench } from 'lucide-react';

const ResourcesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const resources = [
    {
      id: 1,
      title: 'Web Development Best Practices Guide',
      description: 'A comprehensive guide covering modern web development best practices, from code organization to deployment strategies.',
      shortDescription: 'Complete guide to modern web development practices',
      type: 'guide',
      category: 'Web Development',
      tags: ['HTML', 'CSS', 'JavaScript', 'Best Practices'],
      featured: true,
      downloadCount: 1250,
      fileUrl: '/resources/web-dev-guide.pdf',
      externalUrl: null
    },
    {
      id: 2,
      title: 'AI Integration Checklist',
      description: 'A step-by-step checklist for integrating AI capabilities into your existing applications.',
      shortDescription: 'Step-by-step AI integration checklist',
      type: 'checklist',
      category: 'AI/ML',
      tags: ['AI', 'Machine Learning', 'Integration'],
      featured: true,
      downloadCount: 890,
      fileUrl: '/resources/ai-integration-checklist.pdf',
      externalUrl: null
    },
    {
      id: 3,
      title: 'Software Architecture Template',
      description: 'A template for documenting software architecture decisions and system design.',
      shortDescription: 'Template for documenting software architecture',
      type: 'template',
      category: 'Architecture',
      tags: ['Architecture', 'Documentation', 'Template'],
      featured: false,
      downloadCount: 650,
      fileUrl: '/resources/architecture-template.docx',
      externalUrl: null
    },
    {
      id: 4,
      title: 'React Performance Optimization Guide',
      description: 'Learn how to optimize React applications for better performance and user experience.',
      shortDescription: 'Complete guide to React performance optimization',
      type: 'guide',
      category: 'Frontend',
      tags: ['React', 'Performance', 'Optimization'],
      featured: false,
      downloadCount: 1100,
      fileUrl: '/resources/react-performance-guide.pdf',
      externalUrl: null
    },
    {
      id: 5,
      title: 'Database Design Principles',
      description: 'Essential principles and patterns for designing efficient and scalable databases.',
      shortDescription: 'Database design principles and patterns',
      type: 'whitepaper',
      category: 'Backend',
      tags: ['Database', 'Design', 'SQL'],
      featured: false,
      downloadCount: 750,
      fileUrl: '/resources/database-design-whitepaper.pdf',
      externalUrl: null
    },
    {
      id: 6,
      title: 'API Documentation Generator',
      description: 'A tool to automatically generate comprehensive API documentation from your code.',
      shortDescription: 'Automatic API documentation generator',
      type: 'tool',
      category: 'Tools',
      tags: ['API', 'Documentation', 'Automation'],
      featured: false,
      downloadCount: 420,
      fileUrl: null,
      externalUrl: 'https://github.com/techflow/api-doc-generator'
    },
    {
      id: 7,
      title: 'Security Best Practices Checklist',
      description: 'A comprehensive checklist for implementing security best practices in web applications.',
      shortDescription: 'Security best practices checklist',
      type: 'checklist',
      category: 'Security',
      tags: ['Security', 'Best Practices', 'Web Security'],
      featured: true,
      downloadCount: 980,
      fileUrl: '/resources/security-checklist.pdf',
      externalUrl: null
    },
    {
      id: 8,
      title: 'Docker Deployment Guide',
      description: 'Step-by-step guide for containerizing and deploying applications with Docker.',
      shortDescription: 'Complete Docker deployment guide',
      type: 'guide',
      category: 'DevOps',
      tags: ['Docker', 'Deployment', 'DevOps'],
      featured: false,
      downloadCount: 830,
      fileUrl: '/resources/docker-deployment-guide.pdf',
      externalUrl: null
    }
  ];

  const resourceTypes = [
    { value: 'all', label: 'All Resources', icon: FileText },
    { value: 'guide', label: 'Guides', icon: BookOpen },
    { value: 'checklist', label: 'Checklists', icon: CheckSquare },
    { value: 'template', label: 'Templates', icon: FileText },
    { value: 'whitepaper', label: 'Whitepapers', icon: FileText },
    { value: 'tool', label: 'Tools', icon: Wrench }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    return matchesSearch && matchesType;
  });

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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return BookOpen;
      case 'checklist': return CheckSquare;
      case 'template': return FileText;
      case 'whitepaper': return FileText;
      case 'tool': return Wrench;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'guide': return 'text-blue-500 bg-blue-100 dark:bg-blue-900/30';
      case 'checklist': return 'text-green-500 bg-green-100 dark:bg-green-900/30';
      case 'template': return 'text-purple-500 bg-purple-100 dark:bg-purple-900/30';
      case 'whitepaper': return 'text-orange-500 bg-orange-100 dark:bg-orange-900/30';
      case 'tool': return 'text-red-500 bg-red-100 dark:bg-red-900/30';
      default: return 'text-gray-500 bg-gray-100 dark:bg-gray-900/30';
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
              Resources & <span className="text-gradient">Tools</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Access our collection of guides, templates, checklists, and tools to accelerate your development process
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-800 dark:text-white"
              >
                {resourceTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      {selectedType === 'all' && searchTerm === '' && (
        <section className="py-12 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Featured Resources
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {resources.filter(resource => resource.featured).map((resource) => {
                const TypeIcon = getTypeIcon(resource.type);
                return (
                  <motion.div
                    key={resource.id}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="group"
                  >
                    <div className="card overflow-hidden h-full">
                      <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-4xl opacity-20">
                            {resource.type === 'guide' && '📚'}
                            {resource.type === 'checklist' && '✅'}
                            {resource.type === 'template' && '📄'}
                            {resource.type === 'whitepaper' && '📋'}
                            {resource.type === 'tool' && '🔧'}
                          </div>
                        </div>
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getTypeColor(resource.type)}`}>
                            {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                            Featured
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center space-x-2 mb-3">
                          <TypeIcon className={`w-5 h-5 ${getTypeColor(resource.type).split(' ')[0]}`} />
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                            {resource.category}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-200">
                          {resource.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                          {resource.shortDescription}
                        </p>

                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                          <span>{resource.downloadCount.toLocaleString()} downloads</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {resource.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs font-medium text-gray-700 dark:text-gray-300 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex space-x-3">
                          {resource.fileUrl ? (
                            <a
                              href={resource.fileUrl}
                              download
                              className="flex-1 btn-primary text-center text-sm py-2 inline-flex items-center justify-center group/link"
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Download
                            </a>
                          ) : (
                            <a
                              href={resource.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 btn-primary text-center text-sm py-2 inline-flex items-center justify-center group/link"
                            >
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View Tool
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* All Resources */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {searchTerm || selectedType !== 'all' ? 'Search Results' : 'All Resources'}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              {filteredResources.length} resource{filteredResources.length !== 1 ? 's' : ''} found
            </p>
          </motion.div>

          <motion.div
            key={`${searchTerm}-${selectedType}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredResources.map((resource) => {
              const TypeIcon = getTypeIcon(resource.type);
              return (
                <motion.div
                  key={resource.id}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <div className="card overflow-hidden h-full">
                    <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-4xl opacity-20">
                          {resource.type === 'guide' && '📚'}
                          {resource.type === 'checklist' && '✅'}
                          {resource.type === 'template' && '📄'}
                          {resource.type === 'whitepaper' && '📋'}
                          {resource.type === 'tool' && '🔧'}
                        </div>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getTypeColor(resource.type)}`}>
                          {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                        </span>
                      </div>
                      {resource.featured && (
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full">
                            Featured
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <TypeIcon className={`w-5 h-5 ${getTypeColor(resource.type).split(' ')[0]}`} />
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {resource.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-200">
                        {resource.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                        {resource.shortDescription}
                      </p>

                      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                        <span>{resource.downloadCount.toLocaleString()} downloads</span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {resource.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs font-medium text-gray-700 dark:text-gray-300 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex space-x-3">
                        {resource.fileUrl ? (
                          <a
                            href={resource.fileUrl}
                            download
                            className="flex-1 btn-primary text-center text-sm py-2 inline-flex items-center justify-center group/link"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </a>
                        ) : (
                          <a
                            href={resource.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 btn-primary text-center text-sm py-2 inline-flex items-center justify-center group/link"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Tool
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                No resources found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;



