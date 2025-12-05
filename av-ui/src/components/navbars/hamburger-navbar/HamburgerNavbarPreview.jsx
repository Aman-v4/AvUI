import React, { useState } from 'react'
const HamburgerNavbarPreview = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleNavbar = () => {
    setIsOpen(!isOpen)
  }

 
  const navItems = [
    { name: 'Home', href: '#home', delay: 'delay-300' },        // The classic starter
    { name: 'About', href: '#about', delay: 'delay-400' },      // Tell your story
    { name: 'Services', href: '#services', delay: 'delay-500' }, // What you do best
    { name: 'Portfolio', href: '#portfolio', delay: 'delay-600' }, // Show off your work
    { name: 'Contact', href: '#contact', delay: 'delay-700' }   // Let's be friends!
  ]

  const renderNavItem = (item, index) => (
    <li 
      key={index}
      className={`transform transition-all duration-500  ${isOpen ? `translate-y-0 opacity-100 ${item.delay}` : 'translate-y-8 opacity-0'}`}
    >
      <a 
        href={item.href} 
        onClick={toggleNavbar}
        className="text-white text-left text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl ml-20 font-black tracking-wide hover:text-black/50 hover:scale-95 transition-all ease-in-out duration-300 block "
      >
        {item.name}
      </a>
    </li>
  )

  return (
    <>
      <style jsx>{`
        .circle-animation {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 0;
          height: 0;
          background: #FF4D29; 
          border-radius: 50%;
          transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform-origin: center;
        }
        .navbar-overlay.open .circle-animation {
          width: 300vh;  /* Gets REALLY big */
          height: 300vh; /* Like, seriously big */
          top: calc(20px - 100vh);
          right: calc(20px - 100vh);
        }
        
        .hamburger-line {
          transition: all 0.3s ease;
        }
        
        .close-line {
          transition: all 0.3s ease;
        }
      `}</style>
      
      <div className="absolute top-5 right-5 z-50">
        <button 
          className="relative w-8 h-8 flex flex-col justify-center items-center bg-transparent border-none cursor-pointer"
          onClick={toggleNavbar}
        >
          {!isOpen ? (
            <>
              <span className="hamburger-line w-6 h-0.5 bg-gray-800 block mb-1"></span>
              <span className="hamburger-line w-6 h-0.5 bg-gray-800 block mb-1"></span>
              <span className="hamburger-line w-6 h-0.5 bg-gray-800 block"></span>
            </>
          ) : (
            <>
              <span className="close-line w-6 h-0.5 bg-white block absolute transform rotate-45"></span>
              <span className="close-line w-6 h-0.5 bg-white block absolute transform -rotate-45"></span>
            </>
          )}
        </button>
      </div>

      <div className={`navbar-overlay absolute inset-0 z-40 ${isOpen ? 'open pointer-events-auto' : 'pointer-events-none'}`}>
        <div className="circle-animation"></div>
        <nav className={`relative z-20 h-full flex xl:items-end items-center justify-center xl:justify-start lg:max-w-screen-xl mx-auto transition-all duration-1000 ${isOpen ? 'opacity-100 delay-200 visible' : 'opacity-0 invisible'}`}>
          <ul className="text-center space-y-0 mb-10">
            {navItems.map((item, index) => renderNavItem(item, index))}
          </ul>
        </nav>
      </div>
    </>
  )
}

export default HamburgerNavbarPreview