import React, { useState } from 'react';
const MinimalTogglePreview = () => {

  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="flex justify-center items-center h-full w-full">
      <label className="relative inline-block w-14 h-8 cursor-pointer ">
        <input
          type="checkbox"
          className="opacity-0 w-0 h-0 peer "
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        <span className="absolute inset-0 bg-gray-200 rounded-full border-gray-300 border overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.215,0.610,0.355,1)] ">
          <span 
            className={`absolute h-5.5 w-5.5 right-1.5 bottom-1 bg-green-500/70 rounded-full transition-all duration-400 ease-[cubic-bezier(0.215,0.610,0.355,1)] ${
              isChecked ? 'translate-y-0' : 'translate-x-[150%]'
            }`}
          />
          <span 
            className={`absolute h-5.5 w-5.5 left-1.5 bottom-1 bg-[#525252] rounded-full transition-all duration-400 ease-[cubic-bezier(0.215,0.610,0.355,1)] ${
              isChecked ? '-translate-x-[150%]' : 'translate-x-0'
            }`}
          />
        </span>
      </label>
    </div>
  )
}

export default MinimalTogglePreview