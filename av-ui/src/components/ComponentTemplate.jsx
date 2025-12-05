import React, { useState } from 'react'

const ComponentTemplate = ({
  componentName,
  componentTitle,
  PreviewComponent,
  documentation
}) => {
  const [codeExpanded, setCodeExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-4 lg:p-8">
      {/* Introduction */}
      <div className="text-left">
        <div className='border-b-1 border-gray-300 mb-6'>
          <h1 className="text-3xl lg:text-5xl xl:text-7xl font-bold text-gray-900 mb-4">
            <span className='text-[#FF4D29]/70' style={{fontFamily: 'system-ui, -apple-system, sans-serif'}}>{componentTitle.toUpperCase()}</span>
          </h1>
          <p className="text-md font-md text-gray-700 mb-6">{documentation.introduction}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">
            {documentation.category}
          </span>
          <span className="bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">
            Responsive
          </span>
          <span className="bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium px-3 py-1 rounded-full">
            Animated
          </span>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-md border border-gray-200  overflow-hidden">
        <div className="bg-white px-6 py-4 border-b border-gray-200">
          <h2 className="text-md tracking-wide font-md text-gray-900">Preview</h2>
        </div>
        <div className="h-[400px] lg:h-[500px] bg-white relative overflow-hidden">
          <div className="absolute inset-0">
            <PreviewComponent />
          </div>
        </div>
      </div>

      {/* Features */}
      {/* <div className="bg-white rounded-md border border-gray-200  p-6">
        <h2 className="text-2xl font-semibold text-gray-900 tracking-wide mb-6">Key Features</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {documentation.features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <div className="w-3 h-3 bg-orange-500 opacity-50 mr-4 flex-shrink-0"></div>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div> */}

      {/* Usage */}
      <div className="bg-white rounded-md border border-gray-200  p-6">
        <h2 className="text-2xl font-semibold text-gray-900 tracking-wide mb-6">Installation & Usage</h2>
        <div className="space-y-4">
          <div className='mb-10'>
            <h3 className="text-lg font-medium text-gray-900 mb-3">Requirements</h3>
            <ul className="space-y-2">
              {documentation.dependencies.map((dep, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-3 h-3 bg-orange-500 opacity-50 mr-4 flex-shrink-0"></span>
                  <span className="text-gray-700">{dep}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Implementation</h3>
            <div className=" rounded-lg p-4 border border-gray-300">
              <pre className="text-black text-sm overflow-x-auto" style={{fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'}}>
                <code>{documentation.usage.basicExample}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Code */}
      <div className="bg-white rounded-md border border-gray-200  overflow-hidden">
        <div className=" px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900 tracking-wide">Complete Component Code</h2>
          <div className="flex items-center gap-2">
            <div className="relative group">
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(documentation.code)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  } catch (err) {
                    console.error('Failed to copy: ', err)
                  }
                }}
                className="inline-flex border border-gray-200 items-center px-3 py-1 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
              >
                {copied ? (
                  <svg className="h-4 w-4 text-green-600" style={{animation: 'spin 0.5s linear'}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
              </button>
              <div className="absolute  right-full top-1/2 transform -translate-y-1/2 mr-2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                {copied ? 'Copied!' : 'Copy'}
              </div>
            </div>
            <button
              onClick={() => setCodeExpanded(!codeExpanded)}
              className="inline-flex border border-gray-200 items-center px-3 py-1 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
            >
              {codeExpanded ? 'Collapse' : 'Expand'}
              <svg className={`ml-2 h-4 w-4 transition-transform ${codeExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
        <div
          className={`bg-white overflow-y-auto overflow-x-hidden transition-all rounded-md border border-gray-300 m-6 duration-300 ease-in-out ${codeExpanded ? 'max-h-[2000px]' : 'max-h-60'}`}
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255, 77, 41, 0.7) transparent'
          }}
        >
          <pre className="text-black p-6 text-sm whitespace-pre-wrap break-words" style={{fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'}}>
            <code>{documentation.code}</code>
          </pre>
        </div>
      </div>

      {/* Customization */}
      <div className="bg-white rounded-md border border-gray-200  p-6">
        <h2 className="text-2xl font-semibold text-gray-900 tracking-wide mb-6">Customization Options</h2>
        <div className="space-y-4">
          {Object.entries(documentation.customization).map(([key, customization], index) => {
            return (
              <div key={key} className=" p-4">
                <h4 className="font-semibold text-gray-900 mb-2 ">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </h4>
                <p className="text-gray-700 text-sm mb-2">
                  {customization.description}
                </p>
                {customization.example && (
                  <div>
                    <pre className="text-black text-xs overflow-x-auto border border-gray-300 rounded-md p-4" style={{fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'}}>
                      <code>{customization.example}</code>
                    </pre>
                  </div>
                )}
                {customization.options && (
                  <div className="flex flex-wrap gap-2">
                    {customization.options.map((option, optIndex) => (
                      <span key={optIndex} className=" text-black px-2 py-2 text-sm border border-gray-300 rounded-md p-4">
                        {option}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  )
}

export default ComponentTemplate