import React, { useState, useRef, useEffect } from 'react'

const Sidebar = ({
  components,
  selectedComponent,
  onComponentSelect,
  sidebarOpen,
  setSidebarOpen
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [indicatorStyle, setIndicatorStyle] = useState({})
  const itemRefs = useRef([])
  const containerRef = useRef(null)

  const updateIndicator = (index) => {
    if (index !== null && itemRefs.current[index] && containerRef.current) {
      const item = itemRefs.current[index]
      const container = containerRef.current
      const itemRect = item.getBoundingClientRect()
      const containerRect = container.getBoundingClientRect()
      
      setIndicatorStyle({
        opacity: 1,
        transform: `translateY(${itemRect.top - containerRect.top + (itemRect.height / 2) - 10}px)`,
        height: `20px`,
      })
    } else {
      setIndicatorStyle({
        opacity: 0,
        transform: 'translateY(0px)',
        height: '0px',
      })
    }
  }

  useEffect(() => {
    updateIndicator(hoveredIndex)
  }, [hoveredIndex])

  const handleMouseEnter = (index) => {
    setHoveredIndex(index)
  }

  const handleMouseLeave = () => {
    setHoveredIndex(null)
  }

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 fixed inset-y-0 left-0 z-50 w-80 border-r border-gray-200 bg-white h-screen flex flex-col transition-transform duration-300 ease-in-out lg:transition-none`}>
        <div className="p-6 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 ">
              <img src="/avui_logo2.png" alt="AV Logo" className="h-14 " />
              <img src="/av-ui_text.png" alt="av-ui" className="h-6 " />
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative flex-1 overflow-y-auto overflow-x-hidden px-6 pb-6" ref={containerRef}>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Components</h2>

          <div
            className="absolute left-6 top-0 w-0.5 bg-[#FF4D29] transition-all duration-300 ease-out z-10"
            style={indicatorStyle}
          />

          {components.map((component, index) => (
            <button
              key={component.id}
              ref={(el) => (itemRefs.current[index] = el)}
              onClick={() => {
                onComponentSelect(component.id)
                setSidebarOpen(false)
              }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              className={`w-full text-left p-2 hover:translate-x-1.25 transition-all ease-in-out  rounded-md  duration-150 cursor-pointer relative ${
                selectedComponent === component.id
                  ? ' bg-[#FF4D29]/10 text-black'
                  : 'text-gray-700 hover:text-black'
              }`}
            >
              <div className="font-medium text-sm">{component.name}</div>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

export default Sidebar