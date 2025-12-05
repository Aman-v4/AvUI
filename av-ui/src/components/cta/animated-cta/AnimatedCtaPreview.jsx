const AnimatedCtaPreview = () => {
  return (
    <>
      <div className="flex justify-center w-full h-full items-center bg-white p-10 ">
        <div className="relative bg-[#FF7A01] rounded-lg overflow-hidden px-12 py-16 md:py-32 min-w-full ">
          <div className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[950px] h-[950px] rounded-full bg-[#ff913d] animate-[slideFromRight_0.8s_ease-out_0s_1_forwards]"></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[800px] h-[800px] rounded-full bg-orange-300 animate-[slideFromRight_0.8s_ease-out_0.1s_1_forwards] opacity-0"></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[650px] h-[650px] rounded-full bg-orange-200 animate-[slideFromRight_0.8s_ease-out_0.2s_1_forwards] opacity-0"></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] rounded-full bg-orange-100 animate-[slideFromRight_0.8s_ease-out_0.3s_1_forwards] opacity-0"></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[350px] h-[350px] rounded-full bg-orange-50 animate-[slideFromRight_0.8s_ease-out_0.4s_1_forwards] opacity-0"></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-[200px] h-[200px] rounded-full bg-white animate-[slideFromRight_0.8s_ease-out_0.5s_1_forwards] opacity-0"></div>
          </div>




          <div className="relative z-10 w-fit">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-wide">
              Let's Get In Touch.
            </h2>
            <p className="text-gray-200 text-base md:text-lg mb-8 max-w-md">
              Your laboratory instruments should serve you, not the other way
              around. We're happy to help you.
            </p>




            <div className="flex flex-wrap gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-900 transition-colors flex items-center cursor-pointer">
                Book a discovery call
              </button>
              <button className="bg-white text-black px-6 py-3 rounded-md font-medium hover:bg-gray-200 transition-colors flex items-center cursor-pointer">
                Test Your Samples
              </button>
            </div>
          </div>
        </div>
      </div>


      <style jsx>{`
        @keyframes slideFromRight {
          0% {
            right: -100%;
            opacity: 0;
          }
          60% {
            right: 5%;
            opacity: 1;
          }
          80% {
            right: -5%;
          }
          100% {
            right: 0;
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};


export default AnimatedCtaPreview;
