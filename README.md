# Tuition Management Platform

A modern, production-quality React application for managing tuition/coaching courses with an AI-powered chat assistant.

## Features

### Student Features
- **Authentication**: Login and registration with form validation
- **Course Browsing**: Browse available courses with filtering and search
- **Course Details**: Detailed course information with enrollment options
- **Student Dashboard**: Track progress, view enrolled courses, and manage learning
- **AI Chat Assistant**: Get help with course information and recommendations

### Admin Features
- **Admin Authentication**: Secure admin login with dedicated interface
- **Course Management**: Add, edit, and manage courses
- **Student Management**: View and manage student enrollments
- **Analytics Dashboard**: Track revenue, progress, and performance metrics
- **Video Management**: Upload and manage course videos

### Technical Features
- **Modern UI/UX**: Glassmorphism, smooth animations, micro-interactions
- **Responsive Design**: Fully responsive across all devices
- **Page Transitions**: Smooth animations using Framer Motion
- **AI Chat Simulation**: Frontend-only AI responses with realistic typing indicators
- **Component Architecture**: Reusable, scalable React components

## 🛠 Tech Stack

- **React.js** (Vite) - Frontend framework
- **React Router DOM v6+** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion v10+** - Animation library
- **Lucide React** - Icon library

## 📦 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── CourseCard.jsx
│   ├── AnimatedButton.jsx
│   ├── PageTransition.jsx
│   └── AIChatWidget.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── AdminLogin.jsx
│   ├── Courses.jsx
│   ├── CourseDetails.jsx
│   ├── StudentDashboard.jsx
│   └── AdminDashboard.jsx
├── data/               # Mock data
│   ├── courses.js
│   └── aiResponses.js
├── App.jsx            # Main app component with routing
└── main.jsx           # Entry point
```

## 🎯 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tuition-platform
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

##  Demo Accounts

### Student Login
- **Email**: student@edu.com
- **Password**: student123

### Admin Login
- **Email**: admin@edu.com
- **Password**: admin123

## AI Chat Assistant

The AI chat assistant provides simulated responses for common queries:

**Sample Questions:**
- "Which course is best for beginners?"
- "What is the duration of MERN course?"
- "Tell me about Python course"
- "What are the course prices?"

The assistant includes:
- Typing indicators
- Follow-up suggestions
- Contextual responses
- Smooth animations

## Design Features

- **Modern SaaS-style UI**: Clean, professional interface
- **Glassmorphism Effects**: Subtle blur and transparency
- **Smooth Animations**: Page transitions, hover effects, micro-interactions
- **Color Scheme**: Blue and purple gradients with clean whites
- **Typography**: Inter font family for optimal readability
- **Responsive Layout**: Mobile-first design approach

## Responsive Design

- **Mobile**: Optimized for phones with collapsible navigation
- **Tablet**: Adaptive layouts for medium screens
- **Desktop**: Full-featured experience with sidebars

## 🔄 Component Architecture

### Key Components

- **Navbar**: Responsive navigation with user menu
- **Sidebar**: Collapsible sidebar for dashboard navigation
- **CourseCard**: Reusable course display component
- **AnimatedButton**: Custom button with loading states
- **AIChatWidget**: Floating chat interface with animations
- **PageTransition**: Smooth page transition wrapper

##  Animations

- **Page Transitions**: Fade and slide effects between routes
- **Chat Animations**: Message bubbles, typing indicators
- **Hover Effects**: Scale and shadow transitions
- **Loading States**: Smooth loading animations
- **Micro-interactions**: Button presses, form interactions

## Data Management

### Mock Data Structure

**Courses**: Array of course objects with properties:
- id, title, description, instructor
- duration, level, price, rating
- enrolled students, topics, schedule
- category, prerequisites, image

**AI Responses**: Predefined responses for common queries with follow-up suggestions

## Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Tailwind CSS
- Custom animations and utilities
- Extended color palette
- Custom components

### Framer Motion
- Page transition variants
- Stagger animations
- Spring physics

## Future Enhancements

- [ ] Real backend integration
- [ ] Advanced AI integration
- [ ] Payment processing
- [ ] Video streaming
- [ ] Advanced analytics
- [ ] Dark mode support
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Framer Motion for the animation library
- Lucide for the beautiful icon set

---

**Built with using React, Tailwind CSS, and Framer Motion**
