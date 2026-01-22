import React from 'react';
import { motion } from 'framer-motion';
import { Phone, AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { clinicInfo, emergencySymptoms } from '../../data/mock';

const EmergencySection = () => {
  return (
    <section id="emergency" className="py-20 lg:py-32 bg-gradient-to-b from-[#FEF2F2] to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0v40M0 20h40' stroke='%23DC2626' stroke-width='1' fill='none'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full"
            >
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">Emergency Dental Care</span>
            </motion.div>

            {/* Headline */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Dental Emergency?
              <br />
              <span className="text-red-600">We're Here 24/7</span>
            </h2>

            <p className="text-gray-600 text-lg max-w-lg">
              Don't suffer in silence. Our emergency dental team is ready to provide
              immediate relief and treatment for urgent dental issues.
            </p>

            {/* Emergency CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href={`tel:${clinicInfo.phone}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg shadow-red-600/30 transition-colors"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Phone className="w-6 h-6" />
                </motion.div>
                Call Now: {clinicInfo.phone}
              </motion.a>

              <motion.a
                href={`https://wa.me/${clinicInfo.whatsapp}?text=I%20have%20a%20dental%20emergency`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg shadow-green-600/30 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </motion.a>
            </div>

            {/* Hours */}
            <div className="flex items-center gap-3 text-gray-600">
              <Clock className="w-5 h-5 text-red-500" />
              <span>Sunday Emergency Hours: {clinicInfo.workingHours.sunday}</span>
            </div>
          </motion.div>

          {/* Right Content - Symptoms */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Common Dental Emergencies
            </h3>
            <p className="text-gray-600 mb-6">
              If you're experiencing any of these symptoms, don't wait. Contact us immediately:
            </p>

            <div className="space-y-4">
              {emergencySymptoms.map((symptom, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors group"
                >
                  <div className="w-8 h-8 bg-red-100 group-hover:bg-red-200 rounded-full flex items-center justify-center flex-shrink-0 transition-colors">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{symptom}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ x: 5 }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-red-600 font-semibold mt-6 hover:text-red-700 transition-colors"
            >
              Book Emergency Appointment
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;
