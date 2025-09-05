import React, { useState } from 'react';
import { ExternalLink, Key, Shield, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import KeyModal from './KeyModal';
import Footer from './Footer';

const GetKey: React.FC = () => {
  const { getThemeColors } = useTheme();
  const colors = getThemeColors();
  const [showModal, setShowModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<string>('');

  const keyProviders = [
    {
      name: 'Lootlab',
      logo: 'https://s3-eu-west-1.amazonaws.com/tpd/logos/65786726ba1241d21ae5bdd3/0x0.png',
      url: 'https://ads.luarmor.net/get_key?for=Ronix_Script_Hub_Access-FIDnQWNJRPDQ',
      color: '#8B5CF6',
      description: 'Fast and reliable',
      features: ['Quick Setup', 'High Success Rate', 'Mobile Friendly']
    },
    {
      name: 'Linkvertise',
      logo: 'https://www.stepstone.de/upload_de/logo/E/logoLinkvertise-Inh-Marc-Winter-255864DE-2101131647.gif',
      url: 'https://ads.luarmor.net/get_key?for=Ronix_Script_Hub_Access_2-XuUktzvDqLls',
      color: '#F97316',
      description: 'Fast and reliable',
      features: ['Easy Process', 'Secure Links', 'Fast Delivery']
    }
  ];

  const handleGetKey = (provider: typeof keyProviders[0]) => {
    setSelectedProvider(provider.name);
    setShowModal(true);
  };

  const handleConfirmGetKey = () => {
    const provider = keyProviders.find(p => p.name === selectedProvider);
    if (provider) {
      window.open(provider.url, '_blank');
    }
    setShowModal(false);
    setSelectedProvider('');
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProvider('');
  };

  return (
    <>
      <KeyModal
        isVisible={showModal}
        onClose={handleCloseModal}
        onConfirm={handleConfirmGetKey}
        providerName={selectedProvider}
      />
      
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-12 px-4 sm:px-6 page-transition">
        <div className="text-center z-10 max-w-5xl mx-auto w-full">
          <div className="mb-12">
            <h1 
              className="font-orbitron font-black text-3xl sm:text-4xl md:text-5xl mb-6"
              style={{
                color: colors.primary,
                textShadow: `0 0 30px ${colors.primary}50`,
              }}
            >
              Get Your Key
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
              Choose a key provider below to get your access key for Ronix.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {keyProviders.map((provider, index) => (
              <div
                key={index}
                className="relative bg-black/40 backdrop-blur-sm rounded-2xl p-6 border transition-all duration-300 overflow-hidden"
                style={{ 
                  borderColor: `${provider.color}30`,
                  background: `linear-gradient(135deg, rgba(0,0,0,0.5), rgba(0,0,0,0.3))`,
                }}
              >
                <div className="mb-6">
                  <div 
                    className="w-16 h-16 mx-auto rounded-xl border flex items-center justify-center overflow-hidden"
                    style={{ 
                      borderColor: `${provider.color}40`,
                      backgroundColor: `${provider.color}10`
                    }}
                  >
                    <img 
                      src={provider.logo} 
                      alt={`${provider.name} logo`}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <h3 
                    className="text-xl font-bold mb-2"
                    style={{ color: provider.color }}
                  >
                    {provider.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {provider.description}
                  </p>

                  <div className="space-y-2">
                    {provider.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-2">
                        <div 
                          className="w-4 h-4 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${provider.color}20` }}
                        >
                          <div 
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: provider.color }}
                          ></div>
                        </div>
                        <span className="text-gray-400 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleGetKey(provider)}
                  className="get-key-button w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-xl font-semibold text-base transition-all duration-500 relative overflow-hidden group"
                  style={{
                    background: `linear-gradient(135deg, ${provider.color}, ${provider.color}CC)`,
                    boxShadow: `0 8px 25px ${provider.color}30`,
                  }}
                >
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500"
                    style={{
                      background: `linear-gradient(135deg, ${provider.color}DD, ${provider.color}AA, ${provider.color}DD)`,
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

                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div 
                      className="absolute inset-0 rounded-xl animate-ping"
                      style={{
                        background: `linear-gradient(135deg, ${provider.color}40, transparent)`,
                        animationDuration: '2s',
                      }}
                    ></div>
                  </div>

                  <div className="relative z-10 flex items-center gap-3 group-hover:scale-105 transition-transform duration-300">
                    <div 
                      className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 group-hover:rotate-12"
                      style={{
                        background: `linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))`,
                        boxShadow: `0 0 15px ${provider.color}60`,
                      }}
                    >
                      <Key size={16} className="text-white drop-shadow-lg" />
                    </div>
                    <span className="font-semibold tracking-wide">Get Key</span>
                    <div className="transition-transform duration-300 group-hover:translate-x-1">
                      <ExternalLink size={16} />
                    </div>
                  </div>

                  <div 
                    className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(to right, transparent, ${provider.color}, transparent)`,
                      boxShadow: `0 0 10px ${provider.color}`,
                    }}
                  ></div>
                </button>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto">
            <div 
              className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border"
              style={{ borderColor: `${colors.primary}20` }}
            >
              <h3 
                className="font-semibold mb-4 text-lg text-center flex items-center justify-center gap-2"
                style={{ color: colors.primary }}
              >
                <Shield size={20} />
                How to Get Your Key
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="flex flex-col items-center text-center">
                  <div 
                    className="w-12 h-12 rounded-xl border flex items-center justify-center mb-3"
                    style={{ 
                      borderColor: `${colors.primary}40`,
                      backgroundColor: `${colors.primary}15`
                    }}
                  >
                    <span 
                      className="font-bold text-lg"
                      style={{ color: colors.primary }}
                    >
                      1
                    </span>
                  </div>
                  <h4 className="text-white font-medium mb-2">Choose Provider</h4>
                  <p className="text-gray-400 text-sm">
                    Select either Lootlab or Linkvertise based on your preference.
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div 
                    className="w-12 h-12 rounded-xl border flex items-center justify-center mb-3"
                    style={{ 
                      borderColor: `${colors.primary}40`,
                      backgroundColor: `${colors.primary}15`
                    }}
                  >
                    <span 
                      className="font-bold text-lg"
                      style={{ color: colors.primary }}
                    >
                      2
                    </span>
                  </div>
                  <h4 className="text-white font-medium mb-2">Complete Tasks</h4>
                  <p className="text-gray-400 text-sm">
                    Follow the instructions on the key provider's website.
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div 
                    className="w-12 h-12 rounded-xl border flex items-center justify-center mb-3"
                    style={{ 
                      borderColor: `${colors.primary}40`,
                      backgroundColor: `${colors.primary}15`
                    }}
                  >
                    <span 
                      className="font-bold text-lg"
                      style={{ color: colors.primary }}
                    >
                      3
                    </span>
                  </div>
                  <h4 className="text-white font-medium mb-2">Use Your Key</h4>
                  <p className="text-gray-400 text-sm">
                    Copy the generated key and use it in for Ronix.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-black/20 rounded-xl border flex items-center gap-3" style={{ borderColor: `${colors.primary}15` }}>
                <Zap size={16} style={{ color: colors.primary }} />
                <p className="text-gray-300 text-sm">
                  <strong>Note:</strong> Keys help maintain our service for ronix.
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

export default GetKey;
