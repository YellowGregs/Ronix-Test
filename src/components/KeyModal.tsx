import React, { useEffect } from 'react';
import { X, AlertCircle, Key, ExternalLink } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface KeyModalProps {
  isVisible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  providerName: string;
}

const KeyModal: React.FC<KeyModalProps> = ({ isVisible, onClose, onConfirm, providerName }) => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-80 p-4 overflow-auto">
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div 
        className="relative bg-black/95 backdrop-blur-md border rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto animate-slideDown shadow-2xl"
        style={{ 
          borderColor: `${colors.primary}40`,
          boxShadow: `0 25px 50px ${colors.primary}30, 0 0 100px ${colors.primary}20`,
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl border flex items-center justify-center"
              style={{ 
                borderColor: `${colors.primary}40`,
                backgroundColor: `${colors.primary}15`
              }}
            >
              <AlertCircle size={20} style={{ color: colors.primary }} />
            </div>
            <div>
              <h3 
                className="font-orbitron font-bold text-lg"
                style={{ color: colors.primary }}
              >
                Key Information
              </h3>
              <p className="text-gray-400 text-sm">Provider: {providerName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 hover:bg-white/10"
          >
            <X size={16} style={{ color: colors.primaryLight }} />
          </button>
        </div>

        <div className="mb-6">
          <div 
            className="bg-black/40 border rounded-xl p-4 mb-4"
            style={{ borderColor: `${colors.primary}20` }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div 
                className="w-8 h-8 rounded-lg border flex items-center justify-center"
                style={{ 
                  borderColor: `${colors.primary}40`,
                  backgroundColor: `${colors.primary}15`
                }}
              >
                <Key size={16} style={{ color: colors.primary }} />
              </div>
              <div>
                <h4 className="text-white font-semibold">Ronix Hub Access Key</h4>
                <p className="text-gray-400 text-sm">Secure authentication key</p>
              </div>
            </div>
            
            <div 
              className="border-t pt-3"
              style={{ borderColor: `${colors.primary}15` }}
            >
              <p className="text-gray-300 text-sm leading-relaxed">
                This key is specifically for <strong style={{ color: colors.primary }}>Ronix Hub.</strong>
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              'Works for Ronix Hub',
              'Easy & Fast',
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: '#10B981' }}
                ></div>
                <span className="text-gray-300 text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-300 border"
            style={{
              borderColor: `${colors.primary}30`,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              color: colors.primaryLight
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = `${colors.primary}60`;
              e.currentTarget.style.backgroundColor = `${colors.primary}10`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = `${colors.primary}30`;
              e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.4)';
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-2 text-white px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-500 group relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
              boxShadow: `0 8px 25px ${colors.primary}30`,
            }}
          >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
              style={{
                background: `linear-gradient(135deg, ${colors.primaryLight}, ${colors.primary})`,
              }}
            ></div>
            
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
              style={{
                background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)`,
                transform: 'translateX(-100%)',
                animation: 'shimmer 1.5s ease-in-out infinite',
              }}
            ></div>
            
            <div className="relative z-10 flex items-center gap-2">
              <span>Continue</span>
              <ExternalLink size={14} />
            </div>
          </button>
        </div>

        <div className="mt-4 p-3 bg-black/20 rounded-lg border" style={{ borderColor: `${colors.primary}15` }}>
          <p className="text-gray-400 text-xs text-center">
            You will be redirected to a website and do a {providerName} to get your key.
          </p>
        </div>
      </div>
    </div>
  );
};

export default KeyModal;
