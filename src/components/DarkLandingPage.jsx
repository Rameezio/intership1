import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Award,
  Clock,
  Users,
  Star,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';
import Card3D from './Card3D';

const DarkLandingPage = () => {
  const { scrollY } = useScroll();



  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3, // Faster container animation
        staggerChildren: 0.05, // Reduced stagger
        ease: "easeOut"
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4, // Faster animation
        delay: 0.1,    // Even shorter delay
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.5,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 0 40px rgba(59, 130, 246, 0.4)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        duration: 0.1,
        ease: "easeOut"
      }
    }
  };

  const secondaryButtonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.9,
        ease: "easeOut"
      }
    },
    hover: {
      x: 5,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const featureCardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 0 50px rgba(59, 130, 246, 0.2)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const iconVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        delay: 0.3,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const words = ["Learn", "Without", "Limits"];

  const features = [
    {
      icon: BookOpen,
      title: "Expert Instructors",
      description: "Learn from industry leaders and experienced professionals",
      color: "blue"
    },
    {
      icon: Award,
      title: "Premium Certificates",
      description: "Earn certificates recognized by top companies worldwide",
      color: "violet"
    },
    {
      icon: Clock,
      title: "Flexible Learning",
      description: "Study at your own pace with lifetime access to courses",
      color: "cyan"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Students", color: "blue" },
    { number: "1,000+", label: "Courses", color: "violet" },
    { number: "200+", label: "Instructors", color: "cyan" },
    { number: "98%", label: "Success Rate", color: "blue" }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Bright Background Elements */}
          <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-400/80 to-violet-400/80 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-br from-violet-400/70 to-cyan-400/70 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 left-1/4 w-72 h-72 bg-gradient-to-br from-cyan-400/60 to-blue-400/60 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/3 w-64 h-64 bg-gradient-to-br from-purple-400/60 to-pink-400/60 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="mb-12"
          >
            {/* Animated Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <div className="flex flex-wrap justify-center items-center gap-2">
                {words.map((word, index) => (
                  <motion.span
                    key={index}
                    variants={wordVariants}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
              <motion.span
                variants={wordVariants}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 mt-2"
              >
                Redefined
              </motion.span>
            </h1>

            {/* Subtitle */}
            <motion.p
              variants={subtitleVariants}
              className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Transform your career with premium courses from world-class instructors.
              Experience education that feels like it's from the future.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={containerVariants}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.a
                href="/courses"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative px-8 py-4 bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl font-medium flex items-center space-x-2">
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.a>

              <motion.a
                href="/about"
                variants={secondaryButtonVariants}
                whileHover="hover"
                whileTap="tap"
                className="relative group px-8 py-4 border border-gray-700 rounded-xl font-medium text-gray-300 hover:text-white transition-all duration-300"
              >
                <span className="relative z-10">Learn More</span>
                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-400 to-violet-400"
                />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">EduPlatform</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience the future of online learning with cutting-edge features
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card3D
                  key={index}
                  title={feature.title}
                  content={feature.description}
                  badgeIcon={<Icon className="w-6 h-6" />}
                  icon={<Icon className="w-8 h-8 text-white" />}
                  className={index % 3 === 0 ? '' : index % 3 === 1 ? 'violet' : 'cyan'}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Learners</span> Worldwide
            </h2>
            <p className="text-xl text-gray-400">
              Join thousands of successful students transforming their careers
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={statsVariants}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400 mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 text-lg font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-violet-600/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-gray-900/60 backdrop-blur-xl rounded-3xl p-12 border border-gray-800/50">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block mb-6"
                >
                  <Sparkles className="w-12 h-12 text-blue-400" />
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Ready to Transform Your Career?
                </h2>

                <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                  Join thousands of students who are already learning from the best instructors in the world.
                </p>

                <motion.a
                  href="/register"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-violet-500 rounded-xl font-medium text-white group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity rounded-xl"></div>
                  <Zap className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Get Started Free</span>
                  <ArrowRight className="w-5 h-5 relative z-10" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-500 text-sm">
          This UI should feel like a VC-funded, flagship product.
        </p>
      </div>
    </div>
  );
};

export default DarkLandingPage;
