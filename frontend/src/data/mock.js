// Mock Data for Aggarwal Dental Clinic Website

export const clinicInfo = {
  name: "Aggarwal Dental Clinic",
  tagline: "Trusted Dental Care in Jalandhar",
  subTagline: "Advanced, painless & emergency dental treatments",
  phone: "+91 98142 97187",
  email: "info@aggarwaldentalclinic.com",
  address: "241/1, Near ESI Hospital Chowk, Shaheed Udham Singh Nagar, Jalandhar, Punjab – 144001",
  plusCode: "8HFC+8W Jalandhar, Punjab",
  googleRating: 5.0,
  reviewCount: 3,
  whatsapp: "9814297187",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3407.8!2d75.5!3d31.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAggarwal%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1234567890",
  workingHours: {
    weekdays: "9:00 AM - 8:00 PM",
    saturday: "9:00 AM - 6:00 PM",
    sunday: "10:00 AM - 2:00 PM (Emergency Only)"
  }
};

export const services = [
  {
    id: 1,
    title: "General Dentistry",
    description: "Comprehensive dental checkups, cleanings, and preventive care for the whole family.",
    icon: "Stethoscope",
    features: ["Routine Checkups", "Dental Cleaning", "Cavity Filling", "Preventive Care"]
  },
  {
    id: 2,
    title: "Root Canal Treatment",
    description: "Painless root canal procedures using advanced techniques and modern equipment.",
    icon: "Heart",
    features: ["Painless Procedure", "Single Visit RCT", "Advanced Technology", "Post-care Support"]
  },
  {
    id: 3,
    title: "Teeth Whitening",
    description: "Professional teeth whitening for a brighter, confident smile.",
    icon: "Sparkles",
    features: ["Instant Results", "Safe Procedure", "Long-lasting", "Custom Treatment"]
  },
  {
    id: 4,
    title: "Braces & Aligners",
    description: "Orthodontic solutions including traditional braces and invisible aligners.",
    icon: "Smile",
    features: ["Traditional Braces", "Clear Aligners", "Retainers", "Progress Tracking"]
  },
  {
    id: 5,
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions with natural-looking implants.",
    icon: "CircleDot",
    features: ["Permanent Solution", "Natural Look", "High Success Rate", "Minimal Discomfort"]
  },
  {
    id: 6,
    title: "Emergency Dental Care",
    description: "Immediate care for dental emergencies including severe pain and injuries.",
    icon: "AlertCircle",
    features: ["24/7 Availability", "Immediate Relief", "Trauma Care", "Same-day Treatment"]
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    review: "Best Dr and staff. Very professional and caring approach. Highly recommended for dental treatments.",
    date: "2 months ago"
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    review: "Best clinic in Jalandhar. The hygiene standards are exceptional and the treatment was painless.",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Amit Singh",
    rating: 5,
    review: "Best experience. Got my root canal done here, absolutely painless. The staff is very supportive.",
    date: "3 weeks ago"
  }
];

export const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop",
    alt: "Modern dental clinic reception",
    category: "Clinic Interior"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop",
    alt: "Advanced dental equipment",
    category: "Equipment"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop",
    alt: "Dental treatment room",
    category: "Treatment Room"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop",
    alt: "Comfortable waiting area",
    category: "Waiting Area"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop",
    alt: "Sterilization equipment",
    category: "Sterilization"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&h=400&fit=crop",
    alt: "Patient consultation",
    category: "Consultation"
  }
];

export const trustBadges = [
  { id: 1, text: "5.0 Google Rating", icon: "Star" },
  { id: 2, text: "Trusted by Jalandhar Families", icon: "Users" },
  { id: 3, text: "Patient-First Care", icon: "Heart" },
  { id: 4, text: "Advanced Equipment", icon: "Cpu" }
];

export const emergencySymptoms = [
  "Severe tooth pain that won't subside",
  "Broken, chipped, or knocked-out tooth",
  "Swelling in jaw or face",
  "Bleeding gums that won't stop",
  "Dental abscess or infection",
  "Lost filling or crown"
];

export const serviceOptions = [
  "General Checkup",
  "Root Canal Treatment",
  "Teeth Whitening",
  "Braces & Aligners",
  "Dental Implants",
  "Emergency Care",
  "Other"
];
