const GradientCtaPreview = () => {

  return (
    <>
    <div className=" w-full h-full flex items-center justify-center bg-white">
      <div role="region" aria-label="Call to action" className="px-6 py-12  bg-gray-100  min-w-full text-center">
        <h1 className="text-3xl md:text-6xl leading-tight font-thin text-black tracking-tight">
          Build what people remember!
        </h1>
        <p className="mt-4 text-gray-800 text-base md:text-lg leading-relaxed font-thin max-w-prose mx-auto tracking-wide">
          Launch faster with a lean toolkit, delightful UX patterns, and performance-first components — all ready to ship.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <a
            href="#get-started"
            className="inline-flex items-center px-5 py-3  shadow-sm ring-1 ring-gray-200 hover:shadow-md transition-all duration-150 font-normal text-sm bg-[#FF4D29] text-white no-underline"
            aria-label="Get started"
          >
            Get started
          </a>
          <a
            href="#learn-more"
            className="inline-flex items-center px-5 py-3  ring-1 ring-[#FF4D29] hover:bg-gray-100 transition-all duration-150 font-normal text-sm text-gray-800 bg-transparent no-underline"
            aria-label="Learn more"
          >
            Learn more
          </a>
        </div>
      </div>
    </div>
    </>
  )
}

export default GradientCtaPreview