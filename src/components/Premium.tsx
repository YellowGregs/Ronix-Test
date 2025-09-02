import React from 'react';
import { Crown, Shield, Zap, Star, Check, ExternalLink, AlertTriangle, DollarSign, Sparkles, Gift, Infinity, Smartphone, Monitor, Apple } from 'lucide-react';
import { FaPaypal, FaBitcoin, FaDiscord, FaWindows, FaApple, FaAndroid } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import Footer from './Footer';

const Premium: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const discord_click = () => {
    window.open('https://discord.gg/ronixhub', '_blank');
  };

  const premiumTiers = [
    {
      id: 'basic',
      name: 'Early Access Basic',
      price: '$5',
      period: 'one-time',
      boosts: '2 boosts',
      color: '#F59E0B',
      icon: <Star size={24} />,
      badge: 'VIP',
      features: [
        'Full Premium Access to all Ronix products',
        'Cross-Platform Support: Windows, macOS, iOS, Android + Ronix Hub',
        'No Key Required - instant activation',
        'Priority Customer Support'
      ],
      platforms: [
        { icon: <FaWindows size={16} />, name: 'Windows' },
        { icon: <FaApple size={16} />, name: 'macOS' },
        { icon: <FaApple size={16} />, name: 'iOS' },
        { icon: <FaAndroid size={16} />, name: 'Android' }
      ]
    },
    {
      id: 'plus',
      name: 'Early Access Plus',
      price: '$30',
      period: 'one-time',
      boosts: '10 boosts',
      color: '#8B5CF6',
      icon: <Zap size={24} />,
      badge: 'MOST POPULAR',
      isPopular: true,
      features: [
        'ALL Basic Tier features',
        'Premium Unlock: early updates',
        'Infinite HWID Resets',
        '8 Permanent Keys - per product',
        'Include all Ronix products no key version'
      ],
      platforms: [
        { icon: <FaWindows size={16} />, name: 'Windows' },
        { icon: <FaApple size={16} />, name: 'macOS' },
        { icon: <FaApple size={16} />, name: 'iOS' },
        { icon: <FaAndroid size={16} />, name: 'Android' }
      ]
    },
    {
      id: 'crimson',
      name: 'Early Access Crimson',
      price: '$75',
      period: 'one-time',
      boosts: '25 boosts',
      color: '#DC2626',
      icon: <Crown size={24} />,
      badge: 'ULTIMATE',
      isCrimson: true,
      features: [
        'ALL Basic & Plus Tier features',
        'Exclusive Beta Access: Ronix Windows & Android Beta before public release',
        'Access to all Ronix beta products (use Ronix before anyone else)',
        'Earliest possible updates & features',
        'Ultimate Priority Support'
      ],
      platforms: [
        { icon: <FaWindows size={16} />, name: 'Windows' },
        { icon: <FaApple size={16} />, name: 'macOS' },
        { icon: <FaApple size={16} />, name: 'iOS' },
        { icon: <FaAndroid size={16} />, name: 'Android' }
      ]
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
      description: 'Boost our Discord server'
    }
  ];

  return (
    <>
      <section className="min-h-screen relative overflow-hidden pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          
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
            
            <p className="text-lg sm:text-xl text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed">
              Unlock the full potential of Ronix with premium features and unlimited access across all platforms
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {premiumTiers.map((tier, index) => (
              <div 
                key={tier.id}
                className={`relative backdrop-blur-sm rounded-3xl p-8 border transition-all duration-300 hover:scale-105 overflow-visible group/card ${
                  tier.isCrimson ? 'hover:shadow-red-500/30' : ''
                }`}
                style={{ 
                  borderColor: tier.isPopular ? `${tier.color}60` : `${tier.color}40`,
                  background: tier.isCrimson 
                    ? `linear-gradient(135deg, ${tier.color}12, rgba(0,0,0,0.6), ${tier.color}08)`
                    : `linear-gradient(135deg, ${tier.color}10, rgba(0,0,0,0.5))`,
                  boxShadow: tier.isCrimson 
                    ? `0 20px 40px ${tier.color}30, 0 0 80px ${tier.color}20`
                    : tier.isPopular 
                    ? `0 25px 50px ${tier.color}25, inset 0 1px 0 rgba(255,255,255,0.1)`
                    : `0 15px 30px ${tier.color}15`
                }}
              >
                {tier.isCrimson && (
                  <>
                    <div className="absolute inset-0 pointer-events-none">
                      <div 
                        className="absolute top-4 left-4 w-8 h-12 opacity-60 animate-pulse"
                        style={{
                          background: `linear-gradient(45deg, transparent 40%, ${tier.color}80 50%, transparent 60%)`,
                          clipPath: 'polygon(20% 0%, 40% 20%, 30% 35%, 60% 35%, 70% 50%, 45% 50%, 55% 70%, 30% 70%, 40% 100%, 20% 80%, 30% 65%, 0% 65%)',
                          animationDuration: '2s',
                          animationDelay: '0s',
                        }}
                      />
                      
                      <div 
                        className="absolute top-6 right-6 w-6 h-10 opacity-50 animate-pulse"
                        style={{
                          background: `linear-gradient(-45deg, transparent 40%, ${tier.color}70 50%, transparent 60%)`,
                          clipPath: 'polygon(20% 0%, 40% 20%, 30% 35%, 60% 35%, 70% 50%, 45% 50%, 55% 70%, 30% 70%, 40% 100%, 20% 80%, 30% 65%, 0% 65%)',
                          animationDuration: '2.5s',
                          animationDelay: '0.8s',
                        }}
                      />
                      
                      <div 
                        className="absolute bottom-8 left-6 w-5 h-8 opacity-40 animate-pulse"
                        style={{
                          background: `linear-gradient(30deg, transparent 40%, ${tier.color}60 50%, transparent 60%)`,
                          clipPath: 'polygon(20% 0%, 40% 20%, 30% 35%, 60% 35%, 70% 50%, 45% 50%, 55% 70%, 30% 70%, 40% 100%, 20% 80%, 30% 65%, 0% 65%)',
                          animationDuration: '3s',
                          animationDelay: '1.5s',
                        }}
                      />
                      
                      <div 
                        className="absolute top-12 right-12 w-2 h-2 rounded-full animate-ping"
                        style={{
                          backgroundColor: tier.color,
                          boxShadow: `0 0 10px ${tier.color}80`,
                          animationDuration: '1.5s',
                          animationDelay: '0.3s',
                        }}
                      />
                      
                      <div 
                        className="absolute bottom-16 right-8 w-1.5 h-1.5 rounded-full animate-ping"
                        style={{
                          backgroundColor: tier.color,
                          boxShadow: `0 0 8px ${tier.color}70`,
                          animationDuration: '2s',
                          animationDelay: '1s',
                        }}
                      />
                      
                      <div 
                        className="absolute top-20 left-12 w-1 h-1 rounded-full animate-ping"
                        style={{
                          backgroundColor: tier.color,
                          boxShadow: `0 0 6px ${tier.color}60`,
                          animationDuration: '1.8s',
                          animationDelay: '2s',
                        }}
                      />
                    </div>
                    
                    <div 
                      className="absolute -inset-1 rounded-3xl opacity-0 group-hover/card:opacity-100 transition-all duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${tier.color}20, transparent, ${tier.color}15)`,
                        filter: 'blur(2px)',
                      }}
                    />
                    <div 
                      className="absolute inset-0 rounded-3xl opacity-30 animate-pulse"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${tier.color}15, transparent 70%)`,
                        animationDuration: '3s',
                      }}
                    />
                  </>
                )}

                {(tier.isPopular || tier.isCrimson) && (
                  <div 
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full text-xs font-bold backdrop-blur-md border z-10"
                    style={{ 
                      backgroundColor: tier.color,
                      color: 'white',
                      borderColor: 'rgba(255,255,255,0.2)',
                      boxShadow: `0 8px 25px ${tier.color}40`
                    }}
                  >
                    {tier.badge}
                  </div>
                )}

                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <div 
                      className="w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto mb-4 transition-all duration-300 hover:scale-110"
                      style={{ 
                        borderColor: `${tier.color}40`,
                        backgroundColor: `${tier.color}15`,
                        boxShadow: `0 10px 25px ${tier.color}25`
                      }}
                    >
                      <div style={{ color: tier.color }}>
                        {tier.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2 font-orbitron">
                      {tier.name}
                    </h3>
                    
                    <div className="flex items-baseline justify-center gap-1 mb-2">
                      <span className="text-3xl font-black text-white">{tier.price}</span>
                      <span className="text-gray-400 text-sm">{tier.period}</span>
                    </div>
                    
                    <div 
                      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: `${tier.color}20`,
                        color: tier.color
                      }}
                    >
                      {tier.boosts}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <div 
                          className="flex items-center justify-center w-5 h-5 rounded-full mt-0.5 flex-shrink-0"
                          style={{ backgroundColor: '#10B98120' }}
                        >
                          <Check size={12} className="text-green-500" />
                        </div>
                        <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3 text-sm">Supported Platforms:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {tier.platforms.map((platform, platformIndex) => (
                        <div 
                          key={platformIndex}
                          className="flex items-center gap-2 p-2 rounded-lg border"
                          style={{
                            backgroundColor: `${tier.color}10`,
                            borderColor: `${tier.color}30`
                          }}
                        >
                          <div style={{ color: tier.color }}>
                            {platform.icon}
                          </div>
                          <span className="text-gray-300 text-xs">{platform.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 
                className="text-2xl sm:text-3xl font-bold mb-4 font-orbitron flex items-center justify-center gap-2"
                style={{ color: colors.primary }}
              >
                <DollarSign size={24} />
                Payment Options
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Choose your preferred payment method to upgrade to premium
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
              {paymentMethods.map((method, index) => (
                <div 
                  key={index}
                  className="bg-black/40 backdrop-blur-sm rounded-2xl p-6 border text-center transition-all duration-300 hover:scale-105"
                  style={{ 
                    borderColor: `${method.color}30`,
                    background: `linear-gradient(135deg, ${method.color}08, rgba(0,0,0,0.4))`
                  }}
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ 
                      backgroundColor: `${method.color}20`,
                      border: `1px solid ${method.color}40`
                    }}
                  >
                    <div style={{ color: method.color }}>
                      {method.icon}
                    </div>
                  </div>
                  <h4 className="text-white font-semibold text-lg mb-2">{method.name}</h4>
                  <p className="text-gray-400 text-sm">{method.description}</p>
                </div>
              ))}
            </div>

            <div 
              className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6 max-w-3xl mx-auto"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Gift size={20} className="text-blue-400" />
                <span className="text-blue-300 font-semibold text-lg">Ready to upgrade?</span>
              </div>
              <p className="text-blue-200 text-center leading-relaxed">
                Open a premium ticket in our Discord server to get started with your premium subscription
              </p>
            </div>
          </div>

          <div className="text-center mb-16">
            <button
              onClick={discord_click}
              className="group relative flex items-center justify-center gap-4 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 overflow-hidden mx-auto"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                boxShadow: `0 15px 40px ${colors.primary}40`,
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

              <div className="relative z-10 flex items-center gap-4">
                <FaDiscord size={24} />
                <span>Open Premium Ticket</span>
                <ExternalLink size={20} />
              </div>
            </button>

            <p className="text-gray-400 mt-4 text-lg">
              Join our Discord and create a ticket to purchase premium
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div 
              className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8"
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <Shield size={24} className="text-red-500" />
                <h3 className="text-red-400 font-bold text-xl font-orbitron">IMPORTANT NOTICE</h3>
              </div>
              
              <div className="text-center space-y-4">
                <p className="text-red-200 text-lg leading-relaxed">
                  <strong>REMEMBER:</strong> If you use any fraudulent money, you will be refunded and reported for fraud.
                </p>
                <p className="text-red-300 text-base">
                  We do <strong>NOT</strong> allow fraud under any circumstances and maintain strict security protocols.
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
