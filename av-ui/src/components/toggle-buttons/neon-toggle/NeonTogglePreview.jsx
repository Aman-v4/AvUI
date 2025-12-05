import React, { useState } from 'react'

const NeonTogglePreview = () => {
  const [isToggled, setIsToggled] = useState(false)

  return (
    <>
      <style jsx>{`
        .neon-toggle {
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          position: relative;
          overflow: hidden;
        }

        .neon-toggle:before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 77, 41, 0.3), transparent);
          transition: left 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .neon-toggle:hover:before {
          left: 100%;
        }

        .neon-switch {
          width: 150px;
          height: 75px;
          background: ${isToggled
            ? 'linear-gradient(45deg, #000, #111)'
            : 'linear-gradient(45deg, #222, #333)'
          };
          border: 2px solid ${isToggled ? '#FF4D29' : '#666'};
          border-radius: 37.5px;
          position: relative;
          cursor: pointer;
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          box-shadow: ${isToggled
            ? '0 0 30px rgba(255, 77, 41, 0.8), inset 0 0 20px rgba(255, 77, 41, 0.2)'
            : '0 0 20px rgba(102, 102, 102, 0.3), inset 0 0 10px rgba(255, 255, 255, 0.1)'
          };
        }

        .neon-knob {
          width: 65px;
          height: 65px;
          background: ${isToggled
            ? 'radial-gradient(circle, #FF8A29, #FF4D29)'
            : 'radial-gradient(circle, #888, #666)'
          };
          border: 2px solid ${isToggled ? '#FFA500' : '#999'};
          border-radius: 50%;
          position: absolute;
          top: 4px;
          left: ${isToggled ? '81px' : '4px'};
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          box-shadow: ${isToggled
            ? '0 0 25px rgba(255, 77, 41, 0.9), inset 0 0 15px rgba(255, 255, 255, 0.3)'
            : '0 0 15px rgba(102, 102, 102, 0.5), inset 0 0 10px rgba(255, 255, 255, 0.2)'
          };
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cyber-bg {
          background:
            radial-gradient(circle at 20% 50%, rgba(255, 77, 41, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(0, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(255, 0, 255, 0.1) 0%, transparent 50%),
            linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
        }

        .electric-pulse {
          animation: electricPulse 3s ease-in-out infinite;
        }

        @keyframes electricPulse {
          0%, 100% {
            box-shadow: 0 0 30px rgba(255, 77, 41, 0.8), inset 0 0 20px rgba(255, 77, 41, 0.2);
          }
          50% {
            box-shadow: 0 0 50px rgba(255, 77, 41, 1), inset 0 0 30px rgba(255, 77, 41, 0.4);
          }
        }

        .neon-text {
          text-shadow: ${isToggled
            ? '0 0 20px #FF4D29, 0 0 40px #FF4D29, 0 0 60px #FF4D29'
            : '0 0 20px #666, 0 0 40px #666'
          };
          color: ${isToggled ? '#FF8A29' : '#888'};
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .circuit-lines {
          background-image:
            linear-gradient(90deg, rgba(255, 77, 41, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(255, 77, 41, 0.1) 1px, transparent 1px);
          background-size: 60px 60px;
          animation: circuitFlow 20s linear infinite;
        }

        @keyframes circuitFlow {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }

        .energy-orb {
          animation: energyOrb 4s ease-in-out infinite;
          filter: blur(2px);
        }

        @keyframes energyOrb {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-30px) scale(1.2);
            opacity: 1;
          }
        }

        .glitch-text {
          animation: ${isToggled ? 'glitch 0.3s ease-in-out' : 'none'};
        }

        @keyframes glitch {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-2px); }
          40% { transform: translateX(2px); }
          60% { transform: translateX(-1px); }
          80% { transform: translateX(1px); }
        }

        .cyber-fade {
          animation: cyberFade 2s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
        }

        @keyframes cyberFade {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hologram-effect {
          background: linear-gradient(45deg, transparent 40%, rgba(255, 77, 41, 0.1) 50%, transparent 60%);
          background-size: 20px 20px;
          animation: hologramScan 3s linear infinite;
        }

        @keyframes hologramScan {
          0% { background-position: -40px 0; }
          100% { background-position: 40px 0; }
        }
      `}</style>

      <div className="min-h-screen bg-black cyber-bg circuit-lines flex items-center justify-center p-8 relative overflow-hidden">

        {/* Energy Orbs */}
        <div className="absolute inset-0">
          <div className="energy-orb absolute top-32 left-32 w-8 h-8 bg-orange-500/60 rounded-full" style={{animationDelay: '0s'}}></div>
          <div className="energy-orb absolute top-20 right-40 w-6 h-6 bg-cyan-500/40 rounded-full" style={{animationDelay: '1s'}}></div>
          <div className="energy-orb absolute bottom-40 left-20 w-10 h-10 bg-magenta-500/50 rounded-full" style={{animationDelay: '2s'}}></div>
          <div className="energy-orb absolute bottom-32 right-32 w-7 h-7 bg-orange-400/70 rounded-full" style={{animationDelay: '3s'}}></div>
        </div>

        <div className="max-w-5xl mx-auto text-center space-y-20 relative z-10">

          {/* Main Content */}
          <div className="cyber-fade space-y-12">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tight leading-none neon-text glitch-text">
              NEON TOGGLE
            </h1>

            <p className="text-2xl md:text-3xl text-cyan-400 font-light leading-relaxed max-w-4xl mx-auto">
              Enter the cyber realm with electrifying neon effects, pulsing energy, and futuristic digital aesthetics.
            </p>
          </div>

          {/* Toggle Showcase */}
          <div className="cyber-fade space-y-16" style={{animationDelay: '0.3s'}}>

            {/* System Status */}
            <div className="bg-black/50 border border-orange-500/30 rounded-lg p-6 hologram-effect">
              <div className="text-green-400 text-sm font-mono mb-2">SYSTEM STATUS</div>
              <div className={`text-3xl font-bold font-mono transition-all duration-800 ${isToggled ? 'text-orange-400 glitch-text' : 'text-gray-500'}`}>
                {isToggled ? 'ONLINE' : 'OFFLINE'}
              </div>
            </div>

            {/* Main Neon Toggle */}
            <div className="flex justify-center">
              <div
                className={`neon-switch neon-toggle ${isToggled ? 'electric-pulse' : ''}`}
                onClick={() => setIsToggled(!isToggled)}
              >
                <div className="neon-knob">
                  {isToggled ? (
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
                    </svg>
                  ) : (
                    <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 012 0v3.586l2.707-2.707a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 10.586V7z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            <p className="text-xl text-cyan-300 font-mono">
              &gt; CLICK TO ACTIVATE NEON PROTOCOL
            </p>

          </div>

          {/* Cyber Features */}
          <div className="cyber-fade grid grid-cols-1 md:grid-cols-3 gap-8" style={{animationDelay: '0.6s'}}>
            {[
              { icon: '⚡', title: 'ELECTRIC PULSE', desc: 'High-voltage energy effects' },
              { icon: '🔋', title: 'POWER CORE', desc: 'Unlimited energy source' },
              { icon: '💫', title: 'CYBER GLOW', desc: 'Futuristic neon aesthetics' }
            ].map((feature, index) => (
              <div key={index} className="bg-black/30 border border-cyan-500/30 rounded-lg p-8 hover:border-orange-500/50 transition-all duration-500 hover:scale-105 hologram-effect">
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-4 font-mono">{feature.title}</h3>
                <p className="text-cyan-300/70 font-light">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Power Specifications */}
          <div className="cyber-fade bg-black/50 border border-orange-500/30 rounded-2xl p-12" style={{animationDelay: '0.9s'}}>
            <h2 className="text-4xl font-bold text-orange-400 mb-12 font-mono">POWER SPECIFICATIONS</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { metric: 'VOLTAGE', value: '⚡9000V', desc: 'Maximum power output' },
                { metric: 'FREQUENCY', value: '∞Hz', desc: 'Infinite refresh rate' },
                { metric: 'LUMINANCE', value: '★MAX', desc: 'Peak brightness level' },
                { metric: 'EFFICIENCY', value: '💯%', desc: 'Perfect energy transfer' }
              ].map((spec, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-cyan-400 mb-2 font-mono">{spec.value}</div>
                  <div className="text-xl font-medium text-cyan-400 mb-2 font-mono">{spec.metric}</div>
                  <div className="text-cyan-300/60 font-light text-sm">{spec.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Terminal Output */}
          <div className="cyber-fade bg-black border border-green-500/30 rounded-lg p-8 text-left font-mono" style={{animationDelay: '1.2s'}}>
            <div className="text-green-400 text-sm mb-4">TERMINAL OUTPUT:</div>
            <div className="space-y-2 text-green-300">
              <div>&gt; Initializing neon toggle protocol...</div>
              <div>&gt; Loading cyber aesthetics... [COMPLETE]</div>
              <div>&gt; Establishing energy matrix... [COMPLETE]</div>
              <div className={isToggled ? 'text-orange-400' : 'text-gray-500'}>
                &gt; Status: {isToggled ? 'FULLY OPERATIONAL' : 'STANDBY MODE'}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default NeonTogglePreview