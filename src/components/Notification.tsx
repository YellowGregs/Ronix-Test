import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NotificationProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, isVisible, onClose }) => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => { 
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-60 right-4 z-50 animate-slideDown">
      <div  
        className="flex items-center gap-3 bg-black/90 backdrop-blur-sm border rounded-xl p-4 min-w-[300px] shadow-lg"
        style={{
          borderColor: `${colors.primary}60`,
          boxShadow: `0 10px 30px ${colors.primary}30`,
        }}
      >
        <div 
          className="flex items-center justify-center w-8 h-8 rounded-full"
          style={{ backgroundColor: `${colors.primary}20` }}
        >
          <CheckCircle size={18} style={{ color: colors.primary }} />
        </div>
        
        <div className="flex-1">
          <p className="text-white font-medium text-sm">{message}</p>
        </div>
        
        <button
          onClick={onClose}
          className="flex items-center justify-center w-6 h-6 rounded-full transition-all duration-200 hover:bg-white/10"
        >
          <X size={14} className="text-gray-400 hover:text-white" />
        </button>
      </div>
    </div>
  );
};

export default Notification;
