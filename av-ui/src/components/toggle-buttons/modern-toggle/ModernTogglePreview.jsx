const ModernTogglePreview = () => {
  return (
    <>
      <div className="flex justify-center items-center h-full w-full">
        <label className="relative inline-block w-14 h-8 cursor-pointer">
          <input type="checkbox" className="peer sr-only" />
          <span className="absolute inset-0 bg-gray-300 rounded-full transition-all duration-300 peer-checked:bg-green-500/70"></span>
          <span className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-all duration-300 shadow-[10px_0_40px_rgba(0,0,0,0.1)] peer-checked:translate-x-6 peer-checked:shadow-[-10px_0_40px_rgba(0,0,0,0.1)] peer-active:w-12 peer-checked:peer-active:translate-x-0"></span>
        </label>
      </div>
    </>
  );
};

export default ModernTogglePreview;
