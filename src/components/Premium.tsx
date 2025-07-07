import React from 'react';
import { Crown, Shield, Zap, Star, Check, ExternalLink, AlertTriangle, DollarSign, Sparkles, Gift, Infinity } from 'lucide-react';
import { FaPaypal, FaBitcoin, FaDiscord } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import Footer from './Footer';

const Premium: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const handleDiscordClick = () => {
    window.open('https://discord.gg/mAUPTKht', '_blank');
  };

  const premiumFeatures = [
    { 
      icon: <Shield size={18} />, 
      title: 'No Key System',
      description: 'Skip the key system completely',
      color: '#10B981'
    },
    { 
      icon: <Infinity size={18} />, 
      title: 'Unlimited Farming',
      description: 'Farm for hours without restrictions',
      color: '#8B5CF6'
    },
    { 
      icon: <Zap size={18} />, 
      title: 'Future Features',
      description: 'Instant access to new features',
      color: '#F59E0B'
    }
  ];

  const paymentMethods = [
    { 
      name: 'PayPal', 
      icon: <FaPaypal size={18} />, 
      color: '#0070BA',
      description: 'Secure payment processing'
    },
    { 
      name: 'Cryptocurrency', 
      icon: <FaBitcoin size={18} />, 
      color: '#F7931A',
      description: 'Any cryptocurrency accepted'
    },
    { 
      name: 'Server Boosting', 
      icon: <FaDiscord size={18} />, 
      color: '#5865F2',
      description: '2x Basic • 10x Premium'
    }
  ];

  return (
    <>
      <section className="min-h-screen relative overflow-hidden pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fadeInUp">
            <div className="flex items-center justify-center mb-6">
              <div 
                className="relative p-4 rounded-2xl border group"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}15, rgba(0,0,0,0.4))`,
                  borderColor: `${colors.primary}40`,
                  boxShadow: `0 15px 30px ${colors.primary}25`,
                }}
              >
                <Crown size={32} className="text-yellow-400 group-hover:scale-110 transition-transform duration-500" />
                <div 
                  className="absolute inset-0 rounded-2xl opacity-40 blur-lg animate-pulse"
                  style={{
                    background: `radial-gradient(circle, ${colors.primary}40, transparent)`,
                  }}
                />
              </div>
            </div>
            
            <h1 
              className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl mb-4"
              style={{
                color: colors.primary,
                textShadow: `0 0 30px ${colors.primary}50`,
              }}
            >
              Ronix Premium
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed">
              Unlock the full potential of Ronix with premium features and unlimited access
            </p>

            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm"
              style={{ 
                backgroundColor: '#F59E0B10',
                borderColor: '#F59E0B30',
                color: '#F59E0B'
              }}
            >
              <AlertTriangle size={16} />
              <span className="font-medium">Currently Android Only</span>
            </div>
          </div>

          {/* Premium Features */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 
                className="text-xl sm:text-2xl font-bold mb-4 font-orbitron flex items-center justify-center gap-2"
                style={{ color: colors.primary }}
              >
                <Sparkles size={20} />
                Premium Benefits
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {premiumFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className="group relative bg-black/40 backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 hover:scale-105 overflow-hidden"
                  style={{ 
                    borderColor: `${colors.primary}20`,
                    background: `linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3))`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${feature.color}60`;
                    e.currentTarget.style.background = `linear-gradient(135deg, ${feature.color}08, rgba(0,0,0,0.4))`;
                    e.currentTarget.style.boxShadow = `0 20px 40px ${feature.color}20`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${colors.primary}20`;
                    e.currentTarget.style.background = `linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3))`;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 mx-auto transition-all duration-300 group-hover:scale-110"
                    style={{ 
                      backgroundColor: `${feature.color}15`,
                      border: `1px solid ${feature.color}30`
                    }}
                  >
                    <div style={{ color: feature.color }}>
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-white font-semibold mb-2 text-center">{feature.title}</h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 text-center text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Plans */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 
                className="text-xl sm:text-2xl font-bold mb-4 font-orbitron flex items-center justify-center gap-2"
                style={{ color: colors.primary }}
              >
                <DollarSign size={20} />
                Choose Your Plan
              </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
              
              {/* Basic Plan */}
              <div 
                className="relative bg-black/40 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: `${colors.primary}20`,
                  background: `linear-gradient(135deg, rgba(0,0,0,0.6), rgba(0,0,0,0.4))`
                }}
              >
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                    <h3 className="text-lg font-bold text-white font-orbitron">Early Access BASIC</h3>
                  </div>
                  <div className="flex items-baseline justify-center gap-1 mb-4">
                    <span className="text-3xl font-black text-white">$5</span>
                    <span className="text-gray-400 text-sm">one-time</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-black/30">
                    <Check size={16} className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">Ronix Android No-Key Version</span>
                  </div>
                </div>
              </div>

              {/* Premium Plan */}
              <div 
                className="relative bg-black/40 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 hover:scale-105"
                style={{ 
                  borderColor: `${colors.primary}60`,
                  background: `linear-gradient(135deg, ${colors.primary}10, rgba(0,0,0,0.4))`
                }}
              >
                <div 
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold"
                  style={{ 
                    backgroundColor: colors.primary,
                    color: 'white'
                  }}
                >
                  MOST POPULAR
                </div>

                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <h3 className="text-lg font-bold text-white font-orbitron">Early Access Premium</h3>
                  </div>
                  <div className="flex items-baseline justify-center gap-1 mb-4">
                    <span className="text-3xl font-black text-white">$30</span>
                    <span className="text-gray-400 text-sm">one-time</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {[
                    'Ronix Android No-Key Version',
                    'Includes 8 permanent keys',
                    'Infinite HlWD RESETS!',
                    'Early access to updates'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-black/30">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 
                className="text-xl sm:text-2xl font-bold mb-4 font-orbitron"
                style={{ color: colors.primary }}
              >
                Payment Options
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-6">
              {paymentMethods.map((method, index) => (
                <div 
                  key={index}
                  className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border text-center transition-all duration-300 hover:scale-105"
                  style={{ 
                    borderColor: `${method.color}30`,
                    background: `linear-gradient(135deg, ${method.color}05, rgba(0,0,0,0.3))`
                  }}
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: `${method.color}20` }}
                  >
                    <div style={{ color: method.color }}>
                      {method.icon}
                    </div>
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-1">{method.name}</h4>
                  <p className="text-gray-400 text-xs">{method.description}</p>
                </div>
              ))}
            </div>

            <div 
              className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 max-w-2xl mx-auto"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Gift size={16} className="text-blue-400" />
                <span className="text-blue-300 font-semibold">Ready to upgrade?</span>
              </div>
              <p className="text-blue-200 text-center text-sm">
                Open a premium ticket in our Discord server to get started
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mb-16">
            <button
              onClick={handleDiscordClick}
              className="group relative flex items-center justify-center gap-3 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all duration-500 hover:scale-105 overflow-hidden mx-auto"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                boxShadow: `0 12px 30px ${colors.primary}40`,
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
                style={{
                  background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)`,
                  transform: 'translateX(-100%)',
                  animation: 'shimmer 2s ease-in-out infinite',
                }}
              ></div>

              <div className="relative z-10 flex items-center gap-3">
                <FaDiscord size={20} />
                <span>Open Premium Ticket</span>
                <ExternalLink size={18} />
              </div>
            </button>

            <p className="text-gray-400 mt-3 text-base">
              Join our Discord and create a ticket to purchase
            </p>
          </div>

          {/* Warning Section */}
          <div className="max-w-2xl mx-auto">
            <div 
              className="bg-red-500/10 border border-red-500/30 rounded-xl p-6"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Shield size={20} className="text-red-500" />
                <h3 className="text-red-400 font-bold text-lg font-orbitron">IMPORTANT</h3>
              </div>
              
              <div className="text-center space-y-2">
                <p className="text-red-200 text-base">
                 <strong>REMEMBER</strong> If you use any fraudulent money, you will be refunded and reported for fraud.
                </p>
                <p className="text-red-300 text-sm">
                  We do <strong>NOT</strong> allow fraud under any circumstances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </>
  );
};

export default Premium;