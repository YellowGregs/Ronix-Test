import React from 'react';
import { Crown, Shield, Zap, Star, Check, ExternalLink, DollarSign, Sparkles, Gift, Infinity } from 'lucide-react';
import { FaPaypal, FaBitcoin, FaDiscord, FaWindows, FaApple, FaAndroid } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import Footer from './Footer';

const Premium: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();

  const discord_click = () => {
    window.open('https://discord.gg/28GW4vf4cF', '_blank');
  };

  const premiumTiers = [
    {
      id: 'basic',
      name: 'Early Access Basic',
      price: '$5',
      period: 'one-time',
      boosts: '2 boosts',
      color: '#F59E0B',
      icon: <Star size={28} />,
      badge: 'VIP',
      features: [
        'Full Premium Access to all Ronix products',
        'Cross-Platform Support: Windows, macOS, iOS, Android + Ronix Hub',
        'No Key Required - instant activation',
        'Priority Customer Support'
      ],
      platforms: [
        { icon: <FaWindows size={18} />, name: 'Windows' },
        { icon: <FaApple size={18} />, name: 'macOS' },
        { icon: <FaApple size={18} />, name: 'iOS' },
        { icon: <FaAndroid size={18} />, name: 'Android' }
      ]
    },
    {
      id: 'plus',
      name: 'Early Access Plus',
      price: '$30',
      period: 'one-time',
      boosts: '10 boosts',
      color: '#8B5CF6',
      icon: <Zap size={28} />,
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
        { icon: <FaWindows size={18} />, name: 'Windows' },
        { icon: <FaApple size={18} />, name: 'macOS' },
        { icon: <FaApple size={18} />, name: 'iOS' },
        { icon: <FaAndroid size={18} />, name: 'Android' }
      ]
    },
    {
      id: 'crimson',
      name: 'Early Access Crimson',
      price: '$75',
      period: 'one-time',
      boosts: '25 boosts',
      color: '#DC2626',
      icon: <Crown size={28} />,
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
        { icon: <FaWindows size={18} />, name: 'Windows' },
        { icon: <FaApple size={18} />, name: 'macOS' },
        { icon: <FaApple size={18} />, name: 'iOS' },
        { icon: <FaAndroid size={18} />, name: 'Android' }
      ]
    }
  ];

  const paymentMethods = [
    {
      name: 'PayPal',
      icon: <FaPaypal size={24} />,
      color: '#0070BA',
      description: 'Secure payment processing'
    },
    {
      name: 'Cryptocurrency',
      icon: <FaBitcoin size={24} />,
      color: '#F7931A',
      description: 'Any cryptocurrency accepted'
    },
    {
      name: 'Server Boosting',
      icon: <FaDiscord size={24} />,
      color: '#5865F2',
      description: 'Boost our Discord server'
    }
  ];

  return (
    <>
      <section className="min-h-screen relative overflow-hidden pt-28 pb-16 px-4 sm:px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-24 left-[5%] text-4xl opacity-10 animate-spooky-float" style={{ animationDelay: '0s' }}>
            🎃
          </div>
          <div className="absolute top-40 right-[6%] text-3xl opacity-8 animate-spooky-float" style={{ animationDelay: '2s' }}>
            👻
          </div>
          <div className="absolute bottom-32 left-[8%] text-3xl opacity-10 animate-spooky-float" style={{ animationDelay: '4s' }}>
            🦇
          </div>
          <div className="absolute bottom-48 right-[7%] text-4xl opacity-12 animate-spooky-float" style={{ animationDelay: '6s' }}>
            🕷️
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 animate-fadeInUp">
            <div className="flex items-center justify-center mb-8">
              <div
                className="relative p-5 rounded-3xl border group transition-all duration-500 hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}20, rgba(0,0,0,0.5))`,
                  borderColor: `${colors.primary}60`,
                  boxShadow: `0 20px 40px ${colors.primary}30, 0 0 60px ${colors.primary}20`,
                }}
              >
                <Crown size={36} className="text-yellow-400 group-hover:rotate-12 transition-transform duration-500" />
                <div
                  className="absolute inset-0 rounded-3xl opacity-50 blur-2xl animate-pulse"
                  style={{
                    background: `radial-gradient(circle, ${colors.primary}50, transparent)`,
                    animationDuration: '3s'
                  }}
                />
              </div>
            </div>

            <h1
              className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl mb-5"
              style={{
                color: colors.primary,
                textShadow: `0 0 40px ${colors.primary}60, 0 5px 15px rgba(0,0,0,0.5)`,
              }}
            >
              Ronix Premium
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mb-3 max-w-3xl mx-auto leading-relaxed font-light">
              Unlock the full potential of Ronix with premium features
            </p>
            <p className="text-base text-gray-400 max-w-2xl mx-auto">
              Unlimited access across all platforms with exclusive benefits
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            {premiumTiers.map((tier, index) => (
              <div
                key={tier.id}
                className={`relative backdrop-blur-xl rounded-3xl p-8 border-2 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 group/card ${
                  tier.isPopular ? 'lg:-translate-y-4' : ''
                }`}
                style={{
                  borderColor: tier.isPopular ? `${tier.color}70` : `${tier.color}40`,
                  background: tier.isCrimson
                    ? `linear-gradient(135deg, ${tier.color}18, rgba(0,0,0,0.8), ${tier.color}12)`
                    : `linear-gradient(135deg, ${tier.color}15, rgba(0,0,0,0.7))`,
                  boxShadow: tier.isCrimson
                    ? `0 25px 50px -12px ${tier.color}40, 0 0 100px -25px ${tier.color}30, inset 0 1px 0 rgba(255,255,255,0.1)`
                    : tier.isPopular
                    ? `0 25px 50px -12px ${tier.color}35, inset 0 1px 0 rgba(255,255,255,0.08)`
                    : `0 20px 40px -12px ${tier.color}25, inset 0 1px 0 rgba(255,255,255,0.05)`
                }}
              >
                {tier.isCrimson && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                    <div
                      className="absolute top-6 left-8 w-1 h-20 opacity-70 animate-pulse"
                      style={{
                        background: `linear-gradient(to bottom, transparent, ${tier.color}, ${tier.color}80, transparent)`,
                        boxShadow: `0 0 12px ${tier.color}`,
                        animationDuration: '1s',
                        filter: 'blur(1px)'
                      }}
                    />

                    <div
                      className="absolute top-10 right-6 w-1 h-24 opacity-60 animate-pulse"
                      style={{
                        background: `linear-gradient(to bottom, transparent, ${tier.color}CC, ${tier.color}70, transparent)`,
                        boxShadow: `0 0 10px ${tier.color}CC`,
                        animationDuration: '1.5s',
                        animationDelay: '0.5s',
                        filter: 'blur(1px)'
                      }}
                    />

                    <div
                      className="absolute bottom-8 left-6 w-1 h-16 opacity-50 animate-pulse"
                      style={{
                        background: `linear-gradient(to bottom, transparent, ${tier.color}AA, ${tier.color}50, transparent)`,
                        boxShadow: `0 0 8px ${tier.color}AA`,
                        animationDuration: '2s',
                        animationDelay: '1s',
                        filter: 'blur(1px)'
                      }}
                    />

                    <div
                      className="absolute inset-0 rounded-3xl opacity-30 animate-pulse"
                      style={{
                        background: `conic-gradient(from 0deg, transparent, ${tier.color}15, transparent)`,
                        animation: 'spin 10s linear infinite',
                        animationDuration: '3s'
                      }}
                    />
                  </div>
                )}

                {(tier.isPopular || tier.isCrimson) && (
                  <div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 rounded-full text-xs font-bold backdrop-blur-md border z-10"
                    style={{
                      backgroundColor: tier.color,
                      color: 'white',
                      borderColor: 'rgba(255,255,255,0.3)',
                      boxShadow: `0 10px 30px ${tier.color}50`
                    }}
                  >
                    {tier.badge}
                  </div>
                )}

                <div className="relative z-10">
                  <div className="text-center mb-8">
                    <div
                      className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center mx-auto mb-5 transition-all duration-500 hover:scale-110 hover:rotate-6 relative ${
                        tier.isCrimson ? 'animate-pulse' : ''
                      }`}
                      style={{
                        borderColor: `${tier.color}60`,
                        backgroundColor: tier.isCrimson ? `${tier.color}25` : `${tier.color}18`,
                        boxShadow: tier.isCrimson
                          ? `0 20px 40px ${tier.color}45, 0 0 80px ${tier.color}35`
                          : `0 15px 30px ${tier.color}30`,
                        animationDuration: tier.isCrimson ? '2s' : undefined
                      }}
                    >
                      {tier.isCrimson && (
                        <div
                          className="absolute inset-0 rounded-2xl animate-ping"
                          style={{
                            background: `linear-gradient(135deg, ${tier.color}40, transparent)`,
                            animationDuration: '3s',
                          }}
                        />
                      )}
                      <div style={{ color: tier.color }}>
                        {tier.icon}
                      </div>
                    </div>

                    <h3 className={`text-xl font-bold text-white mb-3 font-orbitron ${
                      tier.isCrimson ? 'animate-pulse' : ''
                    }`} style={{
                      textShadow: tier.isCrimson ? `0 0 25px ${tier.color}90, 0 0 50px ${tier.color}50` : undefined,
                      animationDuration: tier.isCrimson ? '2s' : undefined
                    }}>
                      {tier.name}
                    </h3>

                    <div className="flex items-baseline justify-center gap-2 mb-3">
                      <span className={`text-3xl font-black ${
                        tier.isCrimson ? 'animate-pulse' : ''
                      }`} style={{
                        color: tier.color,
                        textShadow: tier.isCrimson ? `0 0 20px ${tier.color}70` : `0 0 15px ${tier.color}50`,
                        animationDuration: tier.isCrimson ? '2s' : undefined
                      }}>{tier.price}</span>
                      <span className="text-gray-400 text-base">{tier.period}</span>
                    </div>

                    <div
                      className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                        tier.isCrimson ? 'animate-pulse' : ''
                      }`}
                      style={{
                        backgroundColor: tier.isCrimson ? `${tier.color}30` : `${tier.color}25`,
                        color: tier.color,
                        boxShadow: tier.isCrimson ? `0 0 20px ${tier.color}60` : `0 0 10px ${tier.color}40`,
                        border: `1px solid ${tier.color}40`,
                        animationDuration: tier.isCrimson ? '2s' : undefined
                      }}
                    >
                      {tier.boosts}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3 group/feature">
                        <div
                          className="flex items-center justify-center w-6 h-6 rounded-full mt-0.5 flex-shrink-0 transition-all duration-300 group-hover/feature:scale-110"
                          style={{ backgroundColor: '#10B98125' }}
                        >
                          <Check size={14} className="text-green-400" />
                        </div>
                        <span className="text-gray-300 text-sm leading-relaxed group-hover/feature:text-white transition-colors duration-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-4 text-sm flex items-center gap-2">
                      <Sparkles size={16} style={{ color: tier.color }} />
                      Supported Platforms
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {tier.platforms.map((platform, platformIndex) => (
                        <div
                          key={platformIndex}
                          className="flex items-center gap-2 p-3 rounded-xl border transition-all duration-300 hover:scale-105 group/platform"
                          style={{
                            backgroundColor: `${tier.color}12`,
                            borderColor: `${tier.color}35`
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = `${tier.color}20`;
                            e.currentTarget.style.borderColor = `${tier.color}60`;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = `${tier.color}12`;
                            e.currentTarget.style.borderColor = `${tier.color}35`;
                          }}
                        >
                          <div style={{ color: tier.color }} className="group-hover/platform:scale-110 transition-transform duration-300">
                            {platform.icon}
                          </div>
                          <span className="text-gray-300 text-xs font-medium group-hover/platform:text-white transition-colors duration-300">{platform.name}</span>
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
                className="text-2xl sm:text-3xl font-bold mb-3 font-orbitron flex items-center justify-center gap-3"
                style={{ color: colors.primary }}
              >
                <DollarSign size={24} />
                Payment Options
              </h2>
              <p className="text-gray-300 text-base max-w-2xl mx-auto">
                Choose your preferred payment method to upgrade to premium
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-5xl mx-auto mb-8">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border text-center transition-all duration-500 hover:scale-105 group"
                  style={{
                    borderColor: `${method.color}40`,
                    background: `linear-gradient(135deg, ${method.color}10, rgba(0,0,0,0.5))`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${method.color}80`;
                    e.currentTarget.style.boxShadow = `0 20px 40px ${method.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${method.color}40`;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
                    style={{
                      backgroundColor: `${method.color}25`,
                      border: `2px solid ${method.color}50`,
                      boxShadow: `0 10px 30px ${method.color}30`
                    }}
                  >
                    <div style={{ color: method.color }}>
                      {method.icon}
                    </div>
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2 group-hover:scale-105 transition-transform duration-300">{method.name}</h4>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">{method.description}</p>
                </div>
              ))}
            </div>

            <div
              className="bg-blue-500/15 border-2 border-blue-500/40 rounded-2xl p-6 max-w-4xl mx-auto"
              style={{
                boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)'
              }}
            >
              <div className="flex items-center justify-center gap-3 mb-3">
                <Gift size={20} className="text-blue-400" />
                <span className="text-blue-300 font-bold text-lg">Ready to upgrade?</span>
              </div>
              <p className="text-blue-200 text-center text-base leading-relaxed">
                Open a premium ticket in our Discord server to get started with your premium subscription
              </p>
            </div>
          </div>

          <div className="text-center mb-16">
            <button
              onClick={discord_click}
              className="group relative flex items-center justify-center gap-3 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:scale-105 overflow-hidden mx-auto shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryDark})`,
                boxShadow: `0 20px 50px ${colors.primary}50`,
                border: `2px solid ${colors.primary}80`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 25px 60px ${colors.primary}70, 0 0 80px ${colors.primary}40`;
                e.currentTarget.style.border = `2px solid ${colors.primaryLight}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 20px 50px ${colors.primary}50`;
                e.currentTarget.style.border = `2px solid ${colors.primary}80`;
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700"
                style={{
                  background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)`,
                  animation: 'shimmer 2s ease-in-out infinite',
                }}
              />

              <div className="relative z-10 flex items-center gap-3">
                <FaDiscord size={24} />
                <span>Open Premium Ticket</span>
                <ExternalLink size={20} />
              </div>
            </button>

            <p className="text-gray-400 mt-5 text-base">
              Join our Discord and create a ticket to purchase premium
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div
              className="bg-red-500/15 border-2 border-red-500/40 rounded-2xl p-8"
              style={{
                boxShadow: '0 20px 40px rgba(220, 38, 38, 0.25)'
              }}
            >
              <div className="flex items-center justify-center gap-3 mb-5">
                <Shield size={24} className="text-red-400" />
                <h3 className="text-red-400 font-bold text-xl font-orbitron">IMPORTANT NOTICE</h3>
              </div>

              <div className="text-center space-y-3">
                <p className="text-red-200 text-base leading-relaxed">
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
