import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Heart, Sparkles, Smile, CircleDot, AlertCircle, ArrowRight, Check } from 'lucide-react';
import { services } from '../../data/mock';

const iconMap = {
  Stethoscope,
  Heart,
  Sparkles,
  Smile,
  CircleDot,
  AlertCircle
};

const ServiceCard = ({ service, index, isExpanded, onToggle }) => {
  const IconComponent = iconMap[service.icon] || Stethoscope;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <div
        onClick={onToggle}
        className={`relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
          isExpanded ? 'border-[#0077B6]' : 'border-transparent hover:border-[#0077B6]/30'
        }`}
      >
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 5, scale: 1.1 }}
          className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-colors ${
            service.title === 'Emergency Dental Care'
              ? 'bg-red-50 group-hover:bg-red-100'
              : 'bg-[#CAF0F8] group-hover:bg-[#90E0EF]'
          }`}
        >
          <IconComponent
            className={`w-7 h-7 ${
              service.title === 'Emergency Dental Care'
                ? 'text-red-500'
                : 'text-[#0077B6]'
            }`}
          />
        </motion.div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#023E8A] mb-2 group-hover:text-[#0077B6] transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 mb-4 line-clamp-2">
          {service.description}
        </p>

        {/* Expand Indicator */}
        <div className="flex items-center gap-2 text-[#0077B6] font-medium">
          <span className="text-sm">{isExpanded ? 'Show less' : 'Learn more'}</span>
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Expanded Content */}
        <motion.div
          initial={false}
          animate={{
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="pt-4 mt-4 border-t border-gray-100">
            <p className="text-sm font-medium text-gray-700 mb-3">Key Features:</p>
            <ul className="space-y-2">
              {service.features.map((feature, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isExpanded ? 1 : 0, x: isExpanded ? 0 : -10 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <Check className="w-4 h-4 text-[#00A896]" />
                  {feature}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Hover Gradient */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0077B6]/5 to-[#00A896]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-20 lg:py-32 bg-gradient-to-b from-white to-[#F8FDFE]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block bg-[#CAF0F8] text-[#0077B6] px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            Our Services
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#023E8A] mb-4">
            Comprehensive Dental Care
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            From routine checkups to advanced treatments, we provide complete dental solutions
            with the latest technology and a gentle touch.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isExpanded={expandedId === service.id}
              onToggle={() => toggleExpand(service.id)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">Not sure what treatment you need?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-[#0077B6] font-semibold hover:text-[#023E8A] transition-colors"
          >
            Schedule a Consultation
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
