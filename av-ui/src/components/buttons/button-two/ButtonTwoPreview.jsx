const ButtonTwoPreview = () => {

  return (
    <>
    <div className="flex items-center justify-center h-[500px] w-full">
      <button
        class="text-lg w-32 h-12 bg-[#FF4D29]/70 text-white relative overflow-hidden group z-10 hover:text-white duration-1000 cursor-pointer active:scale-80 tracking-wide"
      >
        <span
          class="absolute bg-white w-36 h-36 rounded-full group-hover:scale-100 scale-0 -z-10 -left-2 -top-10 group-hover:duration-500 duration-800 origin-center transform transition-all"
        ></span>
        <span
          class="absolute bg-[#FF4D29] w-36 h-36 -left-2 -top-10 rounded-full group-hover:scale-100 scale-0 -z-10 group-hover:duration-700 duration-500 origin-center transform transition-all"
        ></span>
        SUBMIT
      </button>
    </div>
    </>
  )
}

export default ButtonTwoPreview