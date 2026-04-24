/**
 * Website Content Configuration - Ali Sir Academy
 */

export const siteContent = {
  brand: {
    name: "Ali Sir Academy",
    tagline: "Empowering Students Through Simplified Science",
    logoText: "Ali Sir Academy",
  },
  
  navigation: [
    { label: "Home", path: "/" },
    { label: "About Ali Sir", path: "/about" },
    { label: "The Book", path: "/book" },
    { label: "Contact", path: "/contact" },
  ],
  
  hero: {
    title: "Master 10th Science with NCERT DECODER",
    subtitle: "Simplified language, complete NCERT syllabus, and board-ready insights personally prescribed by Ali Sir.",
    ctaPrimary: "Order NCERT DECODER",
    ctaSecondary: "About Ali Sir",
    launchDate: "Out Now / Sept 2026",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=1200", 
  },
  
  about: {
    name: "Arbaz Akhtar (Ali Sir)",
    title: "MSc Chemistry | Founder & Educator",
    credentials: "MSc Chemistry",
    organization: "Founder of Servants of Imam Hussain A.S organisation",
    bioShort: "Arbaz Akhtar, popularly known as Ali Sir, is an MSc Chemistry expert dedicated to making Class 10th Science easy and accessible for all.",
    bioFull: `Arbaz Akhtar (Ali Sir) is a dedicated scholar and educator with a mission to bridge the gap between complex science and student understanding.
    
    Academic Journey:
    - High School & Intermediate: Hira Public School, Hanswar, Ambedkar Nagar.
    - Graduation: Zoology and Botany from RMLAU University, Faizabad.
    - Post Graduation: MSc Chemistry from RMLAU University, Faizabad.
    
    "A best book can change the life of a student." This philosophy led to the creation of the NCERT DECODER. Written in easy language, it is designed specifically for board exam preparation and self-study, ensuring students can grasp concepts independently.
    
    "The books can't replace a teacher, but I'm sure my book will feel you the presence of a teacher." - Ali Sir.
    
    Ali Sir is also the Founder of the 'Servants of Imam Hussain A.S organisation', reflecting his deep commitment to social service and community building.`,
    image: "/images/ali_sir.jpg", 
  },
  
  book: {
    title: "NCERT DECODER",
    subtitle: "Class 10th Science Study Material",
    tagline: "The Presence of a Teacher in Every Page.",
    description: "Ali Sir Academy represents study material of class 10th science with easy language including the complete syllabus of NCERT. Written personally by Ali Sir, this book is designed for excellence in board exams through self-study.",
    features: [
      "A best book can change the life of a student.",
      "This book is prescribed by Ali sir.",
      "Written in easy language to make better understanding for the students.",
      "The books can't replace a teacher but I'm sure my book will feel you the presence of a teacher.",
      "Best science book for board exam preparation.",
      "The main purpose of this book is to increase the students knowledge in low costs."
    ],
    details: {
      subject: "Science",
      target: "Class 10th (NCERT)",
      language: "Easy English / Hindi-English Mix",
      launch: "September 2026",
    },
    galleryPlaceholder: [
      { id: 1, label: "NCERT DECODER Cover", url: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=400" },
      { id: 2, label: "Sample Page 1", url: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400" },
      { id: 3, label: "Sample Page 2", url: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400" },
      { id: 4, label: "Detailed Explanations", url: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=400" },
    ],
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
  },
  
  contact: {
    email: "sabiralijlp5@gmail.com",
    address: "FAIZABAD / AMBEDKAR NAGAR, Uttar Pradesh, India",
    mobile: "8726608091",
    socials: [
      { platform: "YouTube", url: "#" },
      { platform: "Instagram", url: "#" },
      { platform: "Telegram", url: "#" },
    ],
  },
  
  footer: {
    copyright: `© ${new Date().getFullYear()} Ali Sir Academy. All rights reserved.`,
  }
};
