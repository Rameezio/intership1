// AI Chat Assistant - Simulated Responses
// This file contains predefined responses for the AI chat assistant
// In a real application, these would come from a backend AI service

export const aiResponses = {
  // Course-related queries
  "best course for beginners": {
    text: "For beginners, I'd recommend either 'Python for Data Science' or 'UI/UX Design Fundamentals'. Both courses start from the basics and have excellent instructor support. The Python course is great if you're interested in programming, while the UI/UX course is perfect for creative minds interested in design.",
    followUp: ["What's the schedule for Python course?", "Tell me more about UI/UX Design", "What are the prerequisites?"]
  },
  "duration of mern course": {
    text: "The MERN Stack Development course runs for 12 weeks. Classes are held on Monday, Wednesday, and Friday from 6:00 PM to 8:00 PM. You'll learn MongoDB, Express, React, and Node.js through hands-on projects.",
    followUp: ["What's the price?", "Who is the instructor?", "What are the prerequisites?"]
  },
  "mern course": {
    text: "The MERN Stack Development course is one of our most popular programs! It covers MongoDB, Express, React, and Node.js - the complete JavaScript stack for web development. The course costs $299 and includes 12 weeks of intensive training with real-world projects.",
    followUp: ["What's the schedule?", "Who is the instructor?", "What will I learn?"]
  },
  "python course": {
    text: "Our Python for Data Science course is perfect for beginners! It's a 10-week program priced at $249. You'll learn Python basics, NumPy, Pandas, Matplotlib, and get an introduction to Machine Learning. Classes are on Tuesdays and Thursdays from 7:00 PM to 9:00 PM.",
    followUp: ["What are the prerequisites?", "Who teaches this course?", "How many students are enrolled?"]
  },
  "course prices": {
    text: "Our course prices range from $199 to $399:\n\n• Digital Marketing Mastery: $199 (6 weeks)\n• Python for Data Science: $249 (10 weeks)\n• UI/UX Design Fundamentals: $279 (8 weeks)\n• MERN Stack Development: $299 (12 weeks)\n• React Native Development: $349 (8 weeks)\n• Java Spring Boot: $399 (14 weeks)\n\nWe also offer installment plans and early bird discounts!",
    followUp: ["Do you offer discounts?", "What payment methods do you accept?", "Is there a refund policy?"]
  },
  
  // General queries
  "enrollment": {
    text: "Enrolling is easy! Just browse our courses, select the one you're interested in, and click the 'Enroll Now' button. You'll need to create an account or log in first. We accept various payment methods including credit cards, debit cards, and online banking.",
    followUp: ["What payment methods do you accept?", "Is there a refund policy?", "Can I pay in installments?"]
  },
  "instructors": {
    text: "We have experienced instructors who are industry experts:\n\n• John Smith - MERN Stack (12+ years experience)\n• Sarah Johnson - Python/Data Science (8+ years)\n• Mike Chen - React Native (10+ years)\n• Emily Davis - Digital Marketing (7+ years)\n• Alex Thompson - UI/UX Design (9+ years)\n• Robert Wilson - Java/Spring Boot (15+ years)",
    followUp: ["Tell me more about John Smith", "What are Sarah Johnson's qualifications?", "Can I contact instructors directly?"]
  },
  "certificate": {
    text: "Yes! All our courses come with a certificate of completion. You'll receive a digital certificate that you can add to your LinkedIn profile and resume. The certificate includes course details, duration, and your performance metrics.",
    followUp: "Is the certificate recognized by employers?"
  },
  
  // Default response for unrecognized queries
  "default": {
    text: "I'm here to help you with information about our courses and programs! You can ask me about:\n\n• Course details and schedules\n• Pricing and enrollment\n• Instructor information\n• Prerequisites and requirements\n• Career prospects\n\nWhat specific information would you like to know?",
    followUp: ["Tell me about your courses", "What are the prices?", "How do I enroll?"]
  }
};

// Function to get AI response based on user query
export const getAIResponse = (userMessage) => {
  const message = userMessage.toLowerCase();
  
  // Check for specific keywords and return appropriate response
  if (message.includes("beginner") || message.includes("start") || message.includes("new")) {
    return aiResponses["best course for beginners"];
  } else if (message.includes("mern") && message.includes("duration")) {
    return aiResponses["duration of mern course"];
  } else if (message.includes("mern")) {
    return aiResponses["mern course"];
  } else if (message.includes("python")) {
    return aiResponses["python course"];
  } else if (message.includes("price") || message.includes("cost") || message.includes("fee")) {
    return aiResponses["course prices"];
  } else if (message.includes("enroll") || message.includes("join") || message.includes("register")) {
    return aiResponses["enrollment"];
  } else if (message.includes("instructor") || message.includes("teacher")) {
    return aiResponses["instructors"];
  } else if (message.includes("certificate") || message.includes("certification")) {
    return aiResponses["certificate"];
  } else {
    return aiResponses["default"];
  }
};

// Typing indicator animation duration (in milliseconds)
export const TYPING_DELAY = 1500;
