'use client';

import { motion } from 'framer-motion';
import { Code, Brain, Users, CheckCircle, ArrowRight, Star } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      id: 'custom',
      icon: Code,
      title: 'Custom Software Development',
      subtitle: 'Tailored solutions for your unique needs',
      description: 'We build custom software applications that perfectly fit your business requirements. From web applications to mobile apps, our team delivers scalable, maintainable solutions using cutting-edge technologies.',
      features: [
        'Custom web applications',
        'Mobile app development (iOS & Android)',
        'API development and integration',
        'Database design and optimization',
        'Cloud deployment and scaling',
        'Ongoing maintenance and support'
      ],
      technologies: ['Python', 'Django', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
      pricing: 'Starting from $5,000 for MVP development',
      process: [
        'Discovery & Planning',
        'Design & Prototyping',
        'Development & Testing',
        'Deployment & Launch',
        'Maintenance & Support'
      ],
      color: 'primary'
    },
    {
      id: 'ai',
      icon: Brain,
      title: 'AI Software Development',
      subtitle: 'Intelligent solutions for the future',
      description: 'Harness the power of artificial intelligence to transform your business. We develop AI-powered applications, machine learning models, and intelligent automation solutions that drive growth and efficiency.',
      features: [
        'Machine learning model development',
        'Natural language processing (NLP)',
        'Computer vision applications',
        'Predictive analytics',
        'AI chatbot development',
        'Intelligent automation'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'scikit-learn', 'FastAPI'],
      pricing: 'Starting from $8,000 for AI integration',
      process: [
        'AI Strategy & Planning',
        'Data Analysis & Preparation',
        'Model Development & Training',
        'Integration & Testing',
        'Deployment & Monitoring'
      ],
      color: 'secondary'
    },
    {
      id: 'talent',
      icon: Users,
      title: 'Talent Hiring',
      subtitle: 'Connect with top developers',
      description: 'Find the perfect developers for your team. We connect you with pre-vetted, experienced software developers who match your technical requirements and company culture.',
      features: [
        'Pre-vetted developer profiles',
        'Technical skill assessment',
        'Cultural fit evaluation',
        'Flexible engagement models',
        'Ongoing support and management',
        'Remote and on-site options'
      ],
      technologies: ['Full-stack developers', 'Frontend specialists', 'Backend experts', 'DevOps engineers', 'AI/ML engineers'],
      pricing: '15% of annual salary for successful placements',
      process: [
        'Requirements Analysis',
        'Candidate Sourcing',
        'Technical Screening',
        'Cultural Assessment',
        'Final Interview & Placement'
      ],
      color: 'green'
    }
  ];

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
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We offer comprehensive software development services to help you achieve your digital goals. 
              From custom applications to AI solutions and talent acquisition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-20"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        service.color === 'primary' 
                          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-500' 
                          : service.color === 'secondary'
                          ? 'bg-secondary-100 dark:bg-secondary-900/30 text-secondary-500'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-500'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {service.title}
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-6">
                      {service.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        What's Included:
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Technologies:
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing */}
                    <div className="mb-6">
                      <div className="flex items-center space-x-2">
                        <Star className="w-5 h-5 text-yellow-500" />
                        <span className="text-lg font-semibold text-gray-900 dark:text-white">
                          {service.pricing}
                        </span>
                      </div>
                    </div>

                    {/* Process */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                        Our Process:
                      </h3>
                      <div className="space-y-2">
                        {service.process.map((step, stepIndex) => (
                          <div key={step} className="flex items-center space-x-3">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                              service.color === 'primary' 
                                ? 'bg-primary-500' 
                                : service.color === 'secondary'
                                ? 'bg-secondary-400'
                                : 'bg-green-500'
                            }`}>
                              {stepIndex + 1}
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-300">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button className={`btn-primary inline-flex items-center group`}>
                      Get Started
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>

                  {/* Visual */}
                  <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <div className={`relative h-96 rounded-2xl overflow-hidden ${
                      service.color === 'primary' 
                        ? 'bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30' 
                        : service.color === 'secondary'
                        ? 'bg-gradient-to-br from-secondary-100 to-secondary-200 dark:from-secondary-900/30 dark:to-secondary-800/30'
                        : 'bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30'
                    }`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ 
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ 
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="text-8xl opacity-20"
                        >
                          {service.id === 'custom' && '💻'}
                          {service.id === 'ai' && '🤖'}
                          {service.id === 'talent' && '👥'}
                        </motion.div>
                      </div>
                      
                      {/* Floating elements */}
                      <div className="absolute top-8 left-8 w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-8 right-8 w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Let's discuss your project requirements and find the perfect solution for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Schedule a Consultation
              </button>
              <button className="btn-outline">
                View Our Portfolio
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;



