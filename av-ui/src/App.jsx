import React, { useState } from 'react'
import Sidebar from "./sidebar/Sidebar"
import ComponentTemplate from "./components/ComponentTemplate"
import { componentRegistry, components } from "./data/componentRegistry"

function App() {
  const [selectedComponent, setSelectedComponent] = useState('hamburger-navbar')
  const [sidebarOpen, setSidebarOpen] = useState(false)


  const handleComponentSelect = (componentId) => {
    setSelectedComponent(componentId)
  }

  const renderCurrentComponent = () => {
    const componentData = componentRegistry[selectedComponent]

    if (!componentData) {
      return <div>Component not found</div>
    }

    return (
      <ComponentTemplate
        componentName={componentData.name}
        componentTitle={componentData.title}
        PreviewComponent={componentData.PreviewComponent}
        documentation={componentData.documentation}
      />
    )
  }

  return (
    <div className="min-h-screen lg:h-screen">
      {/* Persistent Sidebar */}
      <Sidebar
        components={components}
        selectedComponent={selectedComponent}
        onComponentSelect={handleComponentSelect}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="lg:ml-80 flex flex-col h-screen">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b border-gray-200 p-4 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Component Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderCurrentComponent()}
        </div>
      </div>
    </div>
  )
}

export default App
