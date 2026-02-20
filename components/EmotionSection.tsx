const SLIDER_DOTS = 14;
const SLIDER_FILL_PERCENTAGE = 28;
const EMOJI_POSITION = 28;

export default function EmotionSection() {
  return (
    <div
      className="
        w-[calc(100vw-36px)] sm:w-[340px] md:w-[400px] lg:w-[460px]
        rounded-[18px] sm:rounded-xl md:rounded-2xl
        p-5 sm:p-5 md:p-6
        bg-gradient-to-r from-white/90 to-[#dff7ea]/70
        backdrop-blur-lg
        shadow-[0_15px_30px_rgba(0,0,0,0.06)]
        border border-gray-200
        relative
      "
    >
      {/* Heart Image */}
      <div className="absolute top-3 sm:top-4 md:top-5 right-3 sm:right-4 md:right-5">
        <img
          src="/greenheart.png"
          alt="Green Heart"
          className="w-7 sm:w-8 md:w-10 h-7 sm:h-8 md:h-10 object-contain drop-shadow-sm"
        />
      </div>

      {/* Title */}
      <h2 className="text-base sm:text-lg md:text-xl font-normal text-gray-600 mb-3 sm:mb-4 md:mb-5 pr-8">
        How was Your Day, Today ?
      </h2>

      {/* Labels */}
      <div className="flex justify-between text-[10px] sm:text-xs md:text-sm text-gray-400 mb-2 px-1">
        <span>Sad</span>
        <span>Well</span>
        <span>Very Happy</span>
      </div>

      {/* Slider */}
      <div className="relative mb-5">
        <div className="
          relative
          rounded-full
          border border-dashed border-gray-400
          py-2 px-4
          bg-gradient-to-r from-[#efe8b8] to-[#f9f9f9]
        ">
          <div className="relative flex items-center">
            {/* LEFT FILLED PART */}
            <div 
              style={{ width: `${SLIDER_FILL_PERCENTAGE}%` }}
              className="absolute left-0 top-1/2 -translate-y-1/2 h-full bg-[#efe8b8] rounded-full" 
            />

            {/* RIGHT DOTS */}
            <div className="flex justify-between items-center w-full relative z-10">
              {Array.from({ length: SLIDER_DOTS }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2.5 h-2.5 rounded-full border-[2.5px] border-black bg-white ${
                    i < 4 ? "opacity-0" : ""
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Emoji Thumb */}
        <div 
          style={{ left: `${EMOJI_POSITION}%` }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="
            w-7 h-7
            bg-white
            rounded-full
            flex items-center justify-center
            text-sm
            shadow-md
            border border-gray-300
          ">
            😄
          </div>
        </div>
      </div>

      {/* Reason Title */}
      <h3 className="text-sm sm:text-base md:text-lg font-normal text-gray-600 mb-3 sm:mb-4">
        What was the Reason to be ?
      </h3>

      {/* Input with Button */}
      <div className="relative mb-3 sm:mb-4 md:mb-5">
        <input
          type="text"
          placeholder="Ask Lovable to create a landing"
          aria-label="Reason for emotion"
          className="
            w-full
            rounded-full
            bg-white/80
            border border-gray-200
            px-3 sm:px-4 py-2 sm:py-3
            text-xs sm:text-sm
            text-gray-600
            outline-none
            pr-10 sm:pr-12 md:pr-14
            focus:ring-2 focus:ring-green-300 focus:bg-white
            transition-all duration-200
          "
        />

        <button
          type="button"
          aria-label="Submit emotion reason"
          className="
            absolute
            right-1 sm:right-1.5
            top-1/2
            -translate-y-1/2
            w-8 sm:w-9 h-8 sm:h-9
            rounded-full
            bg-gradient-to-r from-[#22c55e] to-[#16a34a]
            text-white
            text-xs sm:text-sm
            shadow-md
            flex items-center justify-center
            hover:shadow-lg hover:from-[#1ea952] hover:to-[#15923d]
            transition-all duration-200
            active:scale-95
          "
        >
          ➤
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 sm:gap-2.5 md:gap-3">
        <span className="px-3 sm:px-4 py-1 text-[11px] sm:text-xs rounded-full border border-red-200 bg-red-50 text-gray-600 whitespace-nowrap hover:bg-red-100 transition-colors">
          Procrastination
        </span>

        <span className="px-3 sm:px-4 py-1 text-[11px] sm:text-xs rounded-full border border-pink-200 bg-pink-50 text-gray-600 whitespace-nowrap hover:bg-pink-100 transition-colors">
          Social issues
        </span>

        <span className="px-3 sm:px-4 py-1 text-[11px] sm:text-xs rounded-full border border-blue-200 bg-blue-50 text-gray-600 whitespace-nowrap hover:bg-blue-100 transition-colors">
          Relationship issues
        </span>

        <span className="px-3 sm:px-4 py-1 text-[11px] sm:text-xs rounded-full border border-yellow-200 bg-yellow-50 text-gray-600 whitespace-nowrap hover:bg-yellow-100 transition-colors">
          Anxiety
        </span>
      </div>
    </div>
  );
}