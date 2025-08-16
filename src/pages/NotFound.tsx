import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen pt-28 pb-16 flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-96 -right-96 w-[700px] h-[700px] bg-gradient-to-br from-red-500/15 via-orange-500/10 to-yellow-500/12 rounded-full blur-3xl animate-blob-slow opacity-50"></div>
        <div className="absolute -bottom-96 -left-96 w-[800px] h-[800px] bg-gradient-to-tr from-purple-500/10 via-pink-500/8 to-red-500/12 rounded-full blur-3xl animate-blob-slower opacity-40"></div>
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-gradient-to-bl from-orange-400/8 via-red-500/6 to-pink-500/10 rounded-full blur-3xl animate-blob-medium opacity-35"></div>

        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.8 ? '2px' : '1px',
              height: Math.random() > 0.8 ? '2px' : '1px',
              opacity: 0.2 + Math.random() * 0.5,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="relative group hover:scale-105 transition-transform duration-500">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 to-orange-500/20 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
          
          <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800/50 rounded-3xl p-16">
            <div className="flex flex-col items-center space-y-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                <FaExclamationTriangle className="w-16 h-16 text-red-400" />
              </div>
              
              <div className="text-center space-y-6">
                <h1 className="text-8xl md:text-9xl font-bold text-primary-gradient mb-4">
                  404
                </h1>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Page Not Found
                </h2>
                <p className="text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl">
                  Oops! The page you're looking for seems to have drifted into space. 
                  Let's get you back to familiar territory.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/"
                    className="group relative px-8 py-4 bg-primary-gradient rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 transform hover:-translate-y-0.5"
                  >
                    <div className="flex items-center space-x-3">
                      <FaHome className="w-5 h-5 transition-transform duration-300 group-hover:scale-105" />
                      <span>Back to Home</span>
                    </div>
                    <div className="absolute -inset-1 bg-primary-gradient rounded-xl blur opacity-30 -z-10 transition-all duration-300 group-hover:opacity-60 group-hover:blur-lg"></div>
                  </Link>
                  
                  <Link
                    to="/executor"
                    className="px-8 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl font-semibold text-gray-300 hover:text-white hover:border-primary hover:bg-gray-800/70 transition-all duration-300 hover:scale-105 transform hover:-translate-y-0.5"
                  >
                    Go to Executor
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Error Code: 404 | Page Not Found
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;