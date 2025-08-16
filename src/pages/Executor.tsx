import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaTerminal,
  FaDownload,
  FaChevronDown,
  FaWindows,
  FaAndroid,
} from "react-icons/fa";

const Executor: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Parse platform from URL params
  const urlParams = new URLSearchParams(location.search);
  const platformFromUrl = urlParams.get("platform");

  const [selectedPlatform, setSelectedPlatform] = useState<string>("Windows");

  // Sync platform with URL
  useEffect(() => {
    if (platformFromUrl) {
      setSelectedPlatform(
        platformFromUrl.charAt(0).toUpperCase() + platformFromUrl.slice(1)
      );
    } else {
      const newParams = new URLSearchParams(location.search);
      newParams.set("platform", "windows");
      navigate(`${location.pathname}?${newParams.toString()}`, {
        replace: true,
      });
    }
  }, [platformFromUrl, location.pathname, location.search, navigate]);

  const platforms = [
    {
      name: "Windows",
      downloadLink: "https://wearedevs.net/d/Pluto",
      status: "working",
      icon: <FaWindows className="w-4 h-4" />,
    },
    {
      name: "Android",
      downloadLink: "",
      status: "not-available",
      icon: <FaAndroid className="w-4 h-4" />,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "working":
        return "text-green-400 bg-green-400/10 border-green-400/20";
      case "not-available":
        return "text-red-400 bg-red-400/10 border-red-400/20";
      default:
        return "text-gray-400 bg-gray-400/10 border-gray-400/20";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "working":
        return "Available";
      case "not-available":
        return "Not Available";
      default:
        return "Unknown";
    }
  };

  const handlePlatformSelect = (platform: {
    name: string;
    downloadLink: string;
    status: string;
    icon: React.ReactNode;
  }) => {
    setSelectedPlatform(platform.name);
    setIsDropdownOpen(false);

    const newParams = new URLSearchParams(location.search);
    newParams.set("platform", platform.name.toLowerCase());
    navigate(`${location.pathname}?${newParams.toString()}`, { replace: true });
  };

  const selectedPlatformData = platforms.find(
    (p) => p.name === selectedPlatform
  );
  const hasDownloadLink = selectedPlatformData?.downloadLink;

  return (
    <div className="min-h-screen pt-28 pb-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 -z-20 overflow-hidden">
        {/* Simple optimized starfield */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.7 ? '2px' : '1px',
              height: Math.random() > 0.7 ? '2px' : '1px',
              opacity: 0.2 + Math.random() * 0.6,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-primary-glow border border-primary flex items-center justify-center">
              <FaTerminal className="w-8 h-8 text-primary-gradient" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-primary-gradient">Executor</span>
          </h1>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
            Choose your platform and download the executor.
          </p>
        </div>

        {/* Download Section */}
        <div className="max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>

            <div className="relative bg-gray-900/80 backdrop-blur-sm border border-gray-800/50 rounded-3xl p-8">
              <h2 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Download Plutora Executor
              </h2>

              <div className="space-y-6">
                {/* Platform Dropdown */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Select Platform
                  </label>
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full flex items-center justify-between px-6 py-4 glass-premium rounded-xl text-white hover:border-primary transition-all duration-700 group shadow-premium"
                  >
                    <div className="flex items-center space-x-3">
                      {selectedPlatformData?.icon}
                      <span>
                        {selectedPlatform || "Choose your platform"}
                      </span>
                    </div>
                    <FaChevronDown
                      className={`w-4 h-4 transition-all duration-700 ${
                        isDropdownOpen ? "rotate-180" : ""
                      } text-gray-400`}
                    />
                  </button>

                  <div
                    className={`absolute bottom-full left-0 right-0 mb-2 glass-premium rounded-xl shadow-premium z-10 overflow-hidden transition-all duration-700 ease-out origin-bottom ${
                      isDropdownOpen
                        ? "opacity-100 scale-100 translate-y-0 max-h-96"
                        : "opacity-0 scale-95 translate-y-4 pointer-events-none max-h-0"
                    }`}
                  >
                    {platforms.map((platform) => (
                      <button
                        key={platform.name}
                        onClick={() => handlePlatformSelect(platform)}
                        className="w-full px-6 py-4 text-left hover:bg-white/5 transition-all duration-500 flex items-center justify-between group"
                      >
                        <div className="flex items-center space-x-3">
                          {platform.icon}
                          <span className="text-white transition-colors duration-500">
                            {platform.name}
                          </span>
                        </div>
                        <span
                          className={`text-xs px-3 py-1 rounded-full border font-medium transition-all duration-300 ${getStatusColor(
                            platform.status
                          )}`}
                        >
                          {getStatusText(platform.status)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Download Button */}
                <div
                  className={`space-y-4 transition-all duration-500 ease-out ${
                    selectedPlatform
                      ? "opacity-100 max-h-96"
                      : "opacity-0 max-h-0 overflow-hidden"
                  }`}
                >
                  <button
                    onClick={() =>
                      hasDownloadLink &&
                      window.open(selectedPlatformData?.downloadLink, "_blank")
                    }
                    disabled={!hasDownloadLink}
                    className={`w-full flex items-center justify-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-700 transform hover:scale-105 shadow-premium ${
                      hasDownloadLink
                        ? "bg-primary-gradient text-white"
                        : "glass-premium text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    <FaDownload className="w-5 h-5 transition-transform duration-700 group-hover:scale-110" />
                    <span>
                      {hasDownloadLink
                        ? `Download for ${selectedPlatform}`
                        : `${selectedPlatform} - Not Available`}
                    </span>
                  </button>

                  {/* SUNC + Logo row */}
                  <div className="glass-premium rounded-xl p-6 shadow-premium flex items-center justify-between">
                    {/* Left: SUNC info */}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        SUNC Compatibility
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {selectedPlatform === "Windows"
                          ? "Pluto delivers the best script compatibility and performance, with a remarkable 95% sUNC score."
                          : "N/A - SUNC compatibility data not available for this platform."}
                      </p>
                    </div>

                    {/* Middle: Progress Circle */}
                    <div className="ml-6 flex-shrink-0">
                      <div className="relative w-20 h-20">
                        <svg
                          className="w-20 h-20 transform -rotate-90"
                          viewBox="0 0 36 36"
                        >
                          <path
                            className="text-gray-700"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                            d="M18 2.0845
                              a 15.9155 15.9155 0 0 1 0 31.831
                              a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          {hasDownloadLink && (
                            <path
                              className="text-green-400"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeDasharray="95, 100"
                              strokeLinecap="round"
                              fill="none"
                              d="M18 2.0845
                                a 15.9155 15.9155 0 0 1 0 31.831
                                a 15.9155 15.9155 0 0 1 0 -31.831"
                            />
                          )}
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={`text-lg font-bold ${
                              selectedPlatform === "Windows"
                                ? "text-green-400"
                                : "text-gray-500"
                            }`}
                          >
                            {selectedPlatform === "Windows" ? "95%" : "N/A"}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
};

export default Executor;
 