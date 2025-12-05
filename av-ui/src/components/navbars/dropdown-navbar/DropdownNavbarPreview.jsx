import React, { useState } from 'react'

const FullWidthDropdownNavbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false)
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false)
  const [isMobileServicesDropdownOpen, setIsMobileServicesDropdownOpen] = useState(false)
  const [isMobileProductsDropdownOpen, setIsMobileProductsDropdownOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const toggleMobileServicesDropdown = () => {
    setIsMobileServicesDropdownOpen(!isMobileServicesDropdownOpen)
  }

  const toggleMobileProductsDropdown = () => {
    setIsMobileProductsDropdownOpen(!isMobileProductsDropdownOpen)
  }

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ]

  const servicesDropdownItems = [
    { name: 'Web Development', href: '#web-dev', description: 'Modern web applications' },
    { name: 'Mobile Apps', href: '#mobile', description: 'iOS & Android apps' },
    { name: 'UI/UX Design', href: '#design', description: 'User-centered design' },
    { name: 'E-commerce', href: '#ecommerce', description: 'Online store solutions' },
    { name: 'API Development', href: '#api', description: 'RESTful & GraphQL APIs' },
    { name: 'Cloud Services', href: '#cloud', description: 'AWS, Azure, GCP' },
    { name: 'DevOps', href: '#devops', description: 'CI/CD & automation' },
    { name: 'Consulting', href: '#consulting', description: 'Technical expertise' },
    { name: 'Support', href: '#support', description: '24/7 assistance' }
  ]

  const productsDropdownItems = [
    { name: 'SaaS Platform', href: '#saas', description: 'Complete business solution' },
    { name: 'Analytics Tool', href: '#analytics', description: 'Data insights & reports' },
    { name: 'CRM System', href: '#crm', description: 'Customer management' },
    { name: 'Project Manager', href: '#project', description: 'Team collaboration' },
    { name: 'Marketing Suite', href: '#marketing', description: 'Campaign automation' },
    { name: 'Security Scanner', href: '#security', description: 'Vulnerability assessment' },
    { name: 'Code Editor', href: '#editor', description: 'Developer tools' },
    { name: 'AI Assistant', href: '#ai', description: 'Smart automation' },
    { name: 'API Gateway', href: '#gateway', description: 'Service management' }
  ]

  return (
    <>
      <nav className="bg-white shadow-md relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-gray-800">LOGO</h1>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1">
              <div className="flex items-center space-x-8">
                {navItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="relative text-gray-700 hover:text-[#FF4D29] px-3 py-1 text-sm font-medium transition-colors duration-200 group"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-3 h-0.5 bg-[#FF4D29] w-0 group-hover:w-2/4 transition-all duration-300 ease-out"></span>
                  </a>
                ))}

                {/* Services Dropdown */}
                <div className="relative group">
                  <button
                    className="relative text-gray-700 hover:text-[#FF4D29] px-3 py-1 text-sm font-medium transition-colors duration-200 flex items-center group cursor-pointer"
                    onClick={() => {
                      setIsServicesDropdownOpen(!isServicesDropdownOpen)
                      setIsProductsDropdownOpen(false)
                    }}
                  >
                    Services
                    <svg
                      className={`ml-1 h-4 w-4 transition-transform duration-200 ${isServicesDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span className="absolute bottom-0 left-3 h-0.5 bg-[#FF4D29] w-0 group-hover:w-2/4 transition-all duration-300 ease-out"></span>
                  </button>
                </div>

                {/* Products Dropdown */}
                <div className="relative group">
                  <button
                    className="relative text-gray-700 hover:text-[#FF4D29] px-3 py-1 text-sm font-medium transition-colors duration-200 flex items-center group cursor-pointer"
                    onClick={() => {
                      setIsProductsDropdownOpen(!isProductsDropdownOpen)
                      setIsServicesDropdownOpen(false)
                    }}
                  >
                    Products
                    <svg
                      className={`ml-1 h-4 w-4 transition-transform duration-200 ${isProductsDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                    <span className="absolute bottom-0 left-3 h-0.5 bg-[#FF4D29] w-0 group-hover:w-2/4 transition-all duration-300 ease-out"></span>
                  </button>
                </div>
              </div>
            </div>

            {/* Login/Signup Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="#login"
                className="text-gray-700 hover:text-[#FF4D29] px-3 py-1 text-sm font-medium transition-colors duration-200"
              >
                Login
              </a>
              <a
                href="#signup"
                className="bg-[#FF4D29] hover:bg-[#e63e1f] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Sign Up
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-700 hover:text-blue-600 focus:outline-none focus:text-blue-600"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}>
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-gray-700 hover:text-[#FF4D29] block px-3 py-2 text-base font-medium transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}

              {/* Mobile Services Dropdown */}
              <div>
                <button
                  onClick={toggleMobileServicesDropdown}
                  className="w-full text-left text-gray-700 hover:text-[#FF4D29] px-3 py-2 text-base font-medium transition-colors duration-200 flex items-center justify-between"
                >
                  Services
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${isMobileServicesDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div className={`transition-all duration-300 ease-in-out ${
                  isMobileServicesDropdownOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                }`}>
                  <div className="pl-6 space-y-1">
                    {servicesDropdownItems.map((item, index) => (
                      <a
                        key={index}
                        href={item.href}
                        className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-[#FF4D29] transition-colors duration-150 hover:bg-orange-50 rounded-md"
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          setIsMobileServicesDropdownOpen(false)
                        }}
                      >
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-xs text-gray-500">{item.description}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Products Dropdown */}
              <div>
                <button
                  onClick={toggleMobileProductsDropdown}
                  className="w-full text-left text-gray-700 hover:text-[#FF4D29] px-3 py-2 text-base font-medium transition-colors duration-200 flex items-center justify-between"
                >
                  Products
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${isMobileProductsDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div className={`transition-all duration-300 ease-in-out ${
                  isMobileProductsDropdownOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                }`}>
                  <div className="pl-6 space-y-1">
                    {productsDropdownItems.map((item, index) => (
                      <a
                        key={index}
                        href={item.href}
                        className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-[#FF4D29] transition-colors duration-150 hover:bg-orange-50 rounded-md"
                        onClick={() => {
                          setIsMobileMenuOpen(false)
                          setIsMobileProductsDropdownOpen(false)
                        }}
                      >
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-xs text-gray-500">{item.description}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Login/Signup Buttons */}
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                <a
                  href="#login"
                  className="block text-center text-gray-700 hover:text-[#FF4D29] px-3 py-2 text-base font-medium transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </a>
                <a
                  href="#signup"
                  className="block text-center bg-[#FF4D29] hover:bg-[#e63e1f] text-white px-4 py-2 rounded-lg text-base font-medium transition-colors duration-200 shadow-md hover:shadow-lg mx-3"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Full Width Services Dropdown */}
      {isServicesDropdownOpen && (
        <div
          className="hidden md:block absolute left-0 right-0 w-full bg-white border-b border-gray-200 shadow-xl z-50 animate-in slide-in-from-top-2 duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-3 gap-6">
              {servicesDropdownItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="group flex items-start p-4 rounded-lg hover:bg-orange-50 transition-all duration-200 transform hover:scale-105"
                  onClick={() => setIsServicesDropdownOpen(false)}
                >
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 group-hover:text-[#FF4D29] transition-colors duration-200">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Width Products Dropdown */}
      {isProductsDropdownOpen && (
        <div
          className="hidden md:block absolute left-0 right-0 w-full bg-white border-b border-gray-200 shadow-xl z-50 animate-in slide-in-from-top-2 duration-300"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-3 gap-6">
              {productsDropdownItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="group flex items-start p-4 rounded-lg hover:bg-orange-50 transition-all duration-200 transform hover:scale-105"
                  onClick={() => setIsProductsDropdownOpen(false)}
                >
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 group-hover:text-[#FF4D29] transition-colors duration-200">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      
    </>
  )
}

export default FullWidthDropdownNavbar