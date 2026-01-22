import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Phone, Mail, User, MessageSquare, AlertTriangle, Check, Send, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { clinicInfo, serviceOptions } from '../../data/mock';
import { toast } from 'sonner';

const AppointmentSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
    isEmergency: false
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
      else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
        newErrors.phone = 'Enter a valid 10-digit phone number';
      }
    }
    if (step === 2) {
      if (!formData.service) newErrors.service = 'Please select a service';
      if (!formData.date) newErrors.date = 'Please select a date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Appointment request submitted successfully!', {
      description: 'We will contact you shortly to confirm your appointment.'
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      message: '',
      isEmergency: false
    });
    setCurrentStep(1);
    setIsSubmitted(false);
    setErrors({});
  };

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM'
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-gradient-to-b from-white to-[#CAF0F8]/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block bg-[#CAF0F8] text-[#0077B6] px-4 py-2 rounded-full text-sm font-medium mb-4"
              >
                Book Appointment
              </motion.span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#023E8A] mb-4">
                Schedule Your Visit
              </h2>
              <p className="text-gray-600 text-lg">
                Book your appointment online and take the first step towards a healthier smile.
                We'll confirm your slot within 2 hours.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <motion.a
                href={`tel:${clinicInfo.phone}`}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-[#0077B6]/10 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-[#0077B6]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call Us</p>
                  <p className="font-semibold text-[#023E8A]">{clinicInfo.phone}</p>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md"
              >
                <div className="w-12 h-12 bg-[#00A896]/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#00A896]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Working Hours</p>
                  <p className="font-semibold text-[#023E8A]">{clinicInfo.workingHours.weekdays}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-md"
              >
                <div className="w-12 h-12 bg-[#0077B6]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#0077B6]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold text-[#023E8A]">{clinicInfo.address}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Appointment Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className={`bg-white rounded-3xl shadow-2xl p-8 transition-all duration-300 ${
              formData.isEmergency ? 'ring-2 ring-red-400' : ''
            }`}>
              {/* Emergency Toggle */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b">
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`w-5 h-5 ${formData.isEmergency ? 'text-red-500' : 'text-gray-400'}`} />
                  <Label htmlFor="emergency" className={formData.isEmergency ? 'text-red-600 font-semibold' : 'text-gray-600'}>
                    This is an emergency
                  </Label>
                </div>
                <Checkbox
                  id="emergency"
                  checked={formData.isEmergency}
                  onCheckedChange={(checked) => handleInputChange('isEmergency', checked)}
                  className="border-red-300 data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500"
                />
              </div>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', duration: 0.5 }}
                      className="w-20 h-20 bg-[#00A896] rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <Check className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#023E8A] mb-2">Appointment Requested!</h3>
                    <p className="text-gray-600 mb-6">
                      We've received your request and will contact you at {formData.phone} to confirm.
                    </p>
                    <Button onClick={resetForm} variant="outline" className="text-[#0077B6] border-[#0077B6] hover:bg-[#CAF0F8]">
                      Book Another Appointment
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {/* Progress Indicator */}
                    <div className="flex items-center justify-between mb-8">
                      {[1, 2, 3].map((step) => (
                        <div key={step} className="flex items-center">
                          <motion.div
                            initial={false}
                            animate={{
                              backgroundColor: currentStep >= step ? '#0077B6' : '#E5E7EB',
                              scale: currentStep === step ? 1.1 : 1
                            }}
                            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium"
                          >
                            <span className={currentStep >= step ? 'text-white' : 'text-gray-500'}>
                              {step}
                            </span>
                          </motion.div>
                          {step < 3 && (
                            <div className={`w-16 sm:w-24 h-1 mx-2 rounded ${
                              currentStep > step ? 'bg-[#0077B6]' : 'bg-gray-200'
                            }`} />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Step 1: Personal Info */}
                    <AnimatePresence mode="wait">
                      {currentStep === 1 && (
                        <motion.div
                          key="step1"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-4"
                        >
                          <div>
                            <Label htmlFor="name" className="text-gray-700">Full Name *</Label>
                            <div className="relative mt-1">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                placeholder="Enter your full name"
                                className={`pl-10 h-12 ${errors.name ? 'border-red-500' : ''}`}
                              />
                            </div>
                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                          </div>

                          <div>
                            <Label htmlFor="phone" className="text-gray-700">Phone Number *</Label>
                            <div className="relative mt-1">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                id="phone"
                                value={formData.phone}
                                onChange={(e) => handleInputChange('phone', e.target.value)}
                                placeholder="Enter your phone number"
                                className={`pl-10 h-12 ${errors.phone ? 'border-red-500' : ''}`}
                              />
                            </div>
                            {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                          </div>

                          <div>
                            <Label htmlFor="email" className="text-gray-700">Email (Optional)</Label>
                            <div className="relative mt-1">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                placeholder="Enter your email"
                                className="pl-10 h-12"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 2: Service & Date */}
                      {currentStep === 2 && (
                        <motion.div
                          key="step2"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-4"
                        >
                          <div>
                            <Label className="text-gray-700">Select Service *</Label>
                            <Select
                              value={formData.service}
                              onValueChange={(value) => handleInputChange('service', value)}
                            >
                              <SelectTrigger className={`h-12 mt-1 ${errors.service ? 'border-red-500' : ''}`}>
                                <SelectValue placeholder="Choose a service" />
                              </SelectTrigger>
                              <SelectContent>
                                {serviceOptions.map((service) => (
                                  <SelectItem key={service} value={service}>
                                    {service}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
                          </div>

                          <div>
                            <Label htmlFor="date" className="text-gray-700">Preferred Date *</Label>
                            <div className="relative mt-1">
                              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                              <Input
                                id="date"
                                type="date"
                                value={formData.date}
                                onChange={(e) => handleInputChange('date', e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                                className={`pl-10 h-12 ${errors.date ? 'border-red-500' : ''}`}
                              />
                            </div>
                            {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                          </div>

                          <div>
                            <Label className="text-gray-700">Preferred Time</Label>
                            <Select
                              value={formData.time}
                              onValueChange={(value) => handleInputChange('time', value)}
                            >
                              <SelectTrigger className="h-12 mt-1">
                                <SelectValue placeholder="Select a time slot" />
                              </SelectTrigger>
                              <SelectContent>
                                {timeSlots.map((time) => (
                                  <SelectItem key={time} value={time}>
                                    {time}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </motion.div>
                      )}

                      {/* Step 3: Message */}
                      {currentStep === 3 && (
                        <motion.div
                          key="step3"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="space-y-4"
                        >
                          <div>
                            <Label htmlFor="message" className="text-gray-700">Additional Notes (Optional)</Label>
                            <div className="relative mt-1">
                              <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                              <Textarea
                                id="message"
                                value={formData.message}
                                onChange={(e) => handleInputChange('message', e.target.value)}
                                placeholder="Describe your dental concern or any specific requirements..."
                                className="pl-10 min-h-[120px] resize-none"
                              />
                            </div>
                          </div>

                          {/* Summary */}
                          <div className="bg-[#F8FDFE] rounded-xl p-4 space-y-2">
                            <h4 className="font-semibold text-[#023E8A]">Appointment Summary</h4>
                            <p className="text-sm text-gray-600"><strong>Name:</strong> {formData.name}</p>
                            <p className="text-sm text-gray-600"><strong>Phone:</strong> {formData.phone}</p>
                            <p className="text-sm text-gray-600"><strong>Service:</strong> {formData.service}</p>
                            <p className="text-sm text-gray-600"><strong>Date:</strong> {formData.date}</p>
                            {formData.time && <p className="text-sm text-gray-600"><strong>Time:</strong> {formData.time}</p>}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-8">
                      {currentStep > 1 && (
                        <Button type="button" variant="outline" onClick={prevStep}>
                          Back
                        </Button>
                      )}
                      <div className="ml-auto">
                        {currentStep < 3 ? (
                          <Button type="button" onClick={nextStep} className="bg-[#0077B6] hover:bg-[#023E8A]">
                            Continue
                          </Button>
                        ) : (
                          <Button
                            type="submit"
                            disabled={isSubmitting}
                            className={`${
                              formData.isEmergency
                                ? 'bg-red-500 hover:bg-red-600'
                                : 'bg-[#0077B6] hover:bg-[#023E8A]'
                            } min-w-[140px]`}
                          >
                            {isSubmitting ? (
                              <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                              <>
                                <Send className="w-4 h-4 mr-2" />
                                Submit Request
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
