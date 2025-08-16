import React from 'react';

const GradientBlobs: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden">
      <div className="absolute -top-96 -right-96 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/20 via-cyan-500/15 to-purple-500/10 rounded-full blur-3xl animate-blob-slow opacity-70"></div>
      <div className="absolute -bottom-96 -left-96 w-[900px] h-[900px] bg-gradient-to-tr from-purple-500/15 via-pink-500/10 to-blue-500/20 rounded-full blur-3xl animate-blob-slower opacity-60"></div>
      
      <div className="absolute top-1/4 right-1/3 w-[600px] h-[600px] bg-gradient-to-bl from-cyan-400/12 via-blue-500/8 to-indigo-500/15 rounded-full blur-3xl animate-blob-medium opacity-50"></div>
      <div className="absolute bottom-1/3 left-1/4 w-[700px] h-[700px] bg-gradient-to-tr from-indigo-500/10 via-purple-500/12 to-pink-500/8 rounded-full blur-3xl animate-blob-reverse opacity-40"></div>
      
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-blue-400/8 via-cyan-300/12 to-teal-400/6 rounded-full blur-3xl animate-blob-gentle opacity-30"></div>
      <div className="absolute top-20 left-20 w-[400px] h-[400px] bg-gradient-to-br from-violet-500/10 to-purple-400/8 rounded-full blur-3xl animate-blob-float opacity-25"></div>
      <div className="absolute bottom-20 right-20 w-[350px] h-[350px] bg-gradient-to-tl from-pink-400/8 to-rose-500/10 rounded-full blur-3xl animate-blob-drift opacity-35"></div>
      
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950/40 via-transparent to-gray-950/60 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-950/10 via-transparent to-purple-950/10 pointer-events-none"></div>
    </div>
  );
};

export default GradientBlobs;