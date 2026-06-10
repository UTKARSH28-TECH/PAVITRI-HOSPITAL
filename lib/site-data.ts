import {
  Award,
  BadgePlus,
  Bone,
  CalendarCheck2,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Syringe,
  UserRound,
  Users
} from 'lucide-react';

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' }
];

export const stats = [
  { value: '10+', label: 'Years of Care', icon: Award },
  { value: '1000+', label: 'Happy Patients', icon: Users },
  { value: '24/7', label: 'Support Access', icon: ShieldCheck },
  { value: 'Modern', label: 'Diagnostics', icon: Microscope }
];

export const aboutPoints = [
  'Patient-centered healthcare built around trust, comfort, and clear communication.',
  'Modern medical facilities designed for efficient consultations and diagnostics.',
  'Experienced doctors delivering careful diagnosis and treatment planning.',
  'Community-focused services for families across Giridih and Jharkhand.'
];

export const milestones = [
  { title: 'Serving Giridih families', detail: 'Accessible healthcare with a personal touch.' },
  { title: 'Advanced diagnostics', detail: 'Reliable testing support for quicker decisions.' },
  { title: 'Orthopedic leadership', detail: 'Focused expertise in bone and joint health.' }
];

export const doctorSpecialties = [
  'Orthopedics',
  'Bone Health',
  'Joint Care',
  'Fracture Management',
  'Trauma Care',
  'Arthritis Treatment'
];

export const services = [
  {
    title: 'Orthopedic Care',
    description: 'Treatment for bone, joint, and musculoskeletal disorders.',
    icon: Bone
  },
  {
    title: 'Bone Health Assessment',
    description: 'Advanced bone mineral density testing and osteoporosis screening.',
    icon: BadgePlus
  },
  {
    title: 'Trauma & Fracture Care',
    description: 'Emergency and specialized orthopedic treatment when it matters most.',
    icon: Syringe
  },
  {
    title: 'Diagnostic Services',
    description: 'Accurate testing and modern diagnostics for better care pathways.',
    icon: Microscope
  },
  {
    title: 'Cardiac Care',
    description: 'Preventive and specialized support for long-term heart health.',
    icon: HeartPulse
  },
  {
    title: 'Prenatal Checkups',
    description: 'Comprehensive maternal healthcare services for safer pregnancies.',
    icon: CalendarCheck2
  },
  {
    title: 'General Consultation',
    description: 'Routine healthcare, screenings, and practical medical guidance.',
    icon: Stethoscope
  },
  {
    title: 'Health Checkup Packages',
    description: 'Regular wellness programs to support preventive healthcare.',
    icon: UserRound
  }
];

export const features = [
  'Experienced Medical Team',
  'Advanced Diagnostic Equipment',
  'Personalized Treatment Plans',
  'Compassionate Care',
  'Affordable Healthcare',
  'Patient Safety First',
  'Modern Facilities',
  'Trusted Local Hospital'
];

export const testimonials = [
  {
    name: 'Rohit Kumar',
    role: 'Orthopedic patient',
    rating: 5,
    quote:
      'The orthopedic consultation was thorough, and the treatment plan was explained clearly. The staff was attentive throughout.'
  },
  {
    name: 'Anita Devi',
    role: 'Family visitor',
    rating: 5,
    quote:
      'Clean facilities, friendly staff, and a calm environment made the whole experience reassuring for our family.'
  },
  {
    name: 'Sanjay Verma',
    role: 'Follow-up patient',
    rating: 5,
    quote:
      'Dr. Ritesh Kumar Sinha took time to understand my issue and the follow-up care felt professional and compassionate.'
  },
  {
    name: 'Priya Saha',
    role: 'Checkup patient',
    rating: 5,
    quote:
      'The appointment process was smooth, and the diagnostic support gave us confidence in the next steps.'
  }
];

export const contactCards = [
  { title: 'Phone', detail: '+91 XXXXXXXXXX' },
  { title: 'Email', detail: 'info@pavitrihospital.com' },
  { title: 'Working Hours', detail: 'Mon-Sat: 9 AM - 7 PM' }
];

export const departments = [
  'Orthopedics',
  'Cardiology',
  'General Medicine',
  'Women\'s Health',
  'Diagnostics',
  'Health Checkup'
];