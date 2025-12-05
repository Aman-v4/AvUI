const AnimatedTogglePreview = () => {
  return (
    <>
      <div className="flex justify-center items-center h-full w-full">
        <label class="relative inline-block h-7 w-[48px] cursor-pointer rounded-full bg-gray-900 transition [-webkit-tap-highlight-color:_transparent] has-[:checked]:bg-green-500/70">
          <input type="checkbox" id="AcceptConditions" class="peer sr-only" />
          <span class="absolute inset-y-0 start-0 m-1 size-5 rounded-full ring-[5px] ring-inset ring-white transition-all peer-checked:start-7 bg-gray-900 peer-checked:w-2 peer-checked:bg-white peer-checked:ring-transparent"></span>
        </label>
      </div>
    </>
  );
};

export default AnimatedTogglePreview;
