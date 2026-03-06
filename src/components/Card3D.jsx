import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Award, BookOpen, Users, Target, Clock, Globe, Star, TrendingUp, Zap, Play, Video, FileText, Download, BarChart3 } from 'lucide-react';

const Card3D = ({ 
  title, 
  content, 
  date, 
  month, 
  icon, 
  onClick, 
  className = "",
  children,
  variant = "default",
  badgeIcon
}) => {
  const cardVariants = {
    default: {
      gradient: "linear-gradient(135deg, transparent 18.75%, rgba(59, 130, 246, 0.1) 0 31.25%, transparent 0), repeating-linear-gradient(45deg, rgba(59, 130, 246, 0.05) -6.25% 6.25%, rgba(139, 92, 246, 0.1) 0 18.75%)",
      contentBg: "rgba(59, 130, 246, 0.8)",
      accent: "rgb(59, 130, 246)",
      border: "rgb(59, 130, 246)"
    },
    violet: {
      gradient: "linear-gradient(135deg, transparent 18.75%, rgba(139, 92, 246, 0.1) 0 31.25%, transparent 0), repeating-linear-gradient(45deg, rgba(139, 92, 246, 0.05) -6.25% 6.25%, rgba(59, 130, 246, 0.1) 0 18.75%)",
      contentBg: "rgba(139, 92, 246, 0.8)",
      accent: "rgb(139, 92, 246)",
      border: "rgb(139, 92, 246)"
    },
    cyan: {
      gradient: "linear-gradient(135deg, transparent 18.75%, rgba(6, 182, 212, 0.1) 0 31.25%, transparent 0), repeating-linear-gradient(45deg, rgba(6, 182, 212, 0.05) -6.25% 6.25%, rgba(59, 130, 246, 0.1) 0 18.75%)",
      contentBg: "rgba(6, 182, 212, 0.8)",
      accent: "rgb(6, 182, 212)",
      border: "rgb(6, 182, 212)"
    }
  };

  const style = cardVariants[variant];

  return (
    <div className={`parent-3d ${className}`}>
      <div className="card-3d">
        <div className="content-box-3d">
          {icon && (
            <div className="card-icon-3d">
              {icon}
            </div>
          )}
          <span className="card-title-3d">{title}</span>
          <p className="card-content-3d">{content}</p>
          {onClick && (
            <span className="see-more-3d" onClick={onClick}>
              See More <ArrowRight className="w-3 h-3 inline ml-1" />
            </span>
          )}
          {children}
        </div>
        {badgeIcon && (
          <div className="date-box-3d">
            {badgeIcon}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card3D;
