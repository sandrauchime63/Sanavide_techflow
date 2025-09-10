'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Code, Brain, Users, CheckCircle } from 'lucide-react';

const ServicesPreview = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailored software solutions built to your exact specifications using cutting-edge technologies.',
      features: ['Web Applications', 'Mobile Apps', 'API Development', 'Cloud Solutions'],
      href: '/services#custom',
      color: 'primary'
    },
    {
      icon: Brain,
      title: 'AI Software Development',
      description: 'Harness the power of artificial intelligence to transform your business with intelligent applications.',
      features: ['Machine Learning', 'NLP Solutions', 'Computer Vision', 'Predictive Analytics'],
      href: '/services#ai',
      color: 'secondary'
    },
    {
      icon: Users,
      title: 'Talent Hiring',
      description: 'Connect with pre-vetted, experienced developers who match your technical requirements and culture.',
      features: ['Pre-vetted Profiles', 'Skill Assessment', 'Cultural Fit', 'Flexible Engagement'],
      href: '/services#talent',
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
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We offer comprehensive software development services to help you achieve your digital goals
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="card p-8 h-full">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                      service.color === 'primary' 
                        ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-500' 
                        : service.color === 'secondary'
                        ? 'bg-secondary-100 dark:bg-secondary-900/30 text-secondary-500'
                        : 'bg-green-100 dark:bg-green-900/30 text-green-500'
                    }`}
                  >
                    <Icon className="w-8 h-8" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={service.href}
                    className={`inline-flex items-center text-sm font-semibold transition-colors duration-200 group-hover:gap-2 ${
                      service.color === 'primary' 
                        ? 'text-primary-500 hover:text-primary-600' 
                        : service.color === 'secondary'
                        ? 'text-secondary-500 hover:text-secondary-600'
                        : 'text-green-500 hover:text-green-600'
                    }`}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="btn-primary inline-flex items-center group"
          >
            View All Services
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;



