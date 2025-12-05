const ButtonThreePreview = () => {
  return (
    <>
      <div className="flex items-center justify-center h-[500px] w-full">
      <button
          class="cursor-pointer bg-[#FF4D29] px-6 py-3 text-lg text-white font-medium group"
        >
          <div class="relative overflow-hidden">
            <p
              class="group-hover:-translate-y-7 duration-[1.125s] ease-[cubic-bezier(0.19,1,0.22,1)] tracking-wide"
            >
              SUBMIT
            </p>
            <p
              class="absolute top-7 left-0 group-hover:top-0 duration-[1.125s] flex justify-center text-center ease-[cubic-bezier(0.19,1,0.22,1)] tracking-wide"
            >
              SUBMIT
            </p>
          </div>
        </button>
      </div>
    </>
  )
}

export default ButtonThreePreview