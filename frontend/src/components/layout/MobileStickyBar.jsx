import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, MessageCircle, MapPin } from 'lucide-react';
import { clinicInfo } from '../../data/mock';

const MobileStickyBar = ({ onBookAppointment }) => {
  const actions = [
    {
      icon: Calendar,
      label: 'Book',
      action: onBookAppointment,
      color: 'bg-[#0077B6]',
      hoverColor: 'hover:bg-[#023E8A]'
    },
    {
      icon: Phone,
      label: 'Call',
      action: () => window.location.href = `tel:${clinicInfo.phone}`,
      color: 'bg-[#00A896]',
      hoverColor: 'hover:bg-[#00897B]'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      action: () => window.open(`https://wa.me/${clinicInfo.whatsapp}?text=Hello,%20I%20would%20like%20to%20book%20an%20appointment`, '_blank'),
      color: 'bg-green-600',
      hoverColor: 'hover:bg-green-700'
    },
    {
      icon: MapPin,
      label: 'Directions',
      action: () => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicInfo.address)}`, '_blank'),
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600'
    }
  ];

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, type: 'spring', stiffness: 100 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
    >
      <div className="bg-white/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(0,0,0,0.1)] px-2 py-3 border-t border-gray-100">
        <div className="flex items-center justify-around">
          {actions.map((item, index) => (
            <motion.button
              key={item.label}
              whileTap={{ scale: 0.9 }}
              onClick={item.action}
              className="flex flex-col items-center gap-1"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={`w-12 h-12 ${item.color} ${item.hoverColor} rounded-full flex items-center justify-center shadow-lg transition-colors`}
              >
                <item.icon className="w-5 h-5 text-white" />
              </motion.div>
              <span className="text-xs font-medium text-gray-600">{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default MobileStickyBar;
