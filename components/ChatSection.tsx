export default function ChatSection() {
  return (
    <div className="relative flex flex-col items-center">
      {/* Dog */}
      <img
        src="/lumid-pet.png"
        alt="Lumid AI Pet"
        className="w-[180px] sm:w-56 md:w-56 lg:w-64 object-contain z-0"
      />

      {/* Input Box */}
      <div className="
        relative
        -mt-8 sm:-mt-12 md:-mt-10
        w-[calc(100vw-36px)] sm:w-[85vw] md:w-[650px]
        bg-white/95
        backdrop-blur-md
        rounded-[29px] sm:rounded-3xl md:rounded-[32px]
        border border-white/40
        shadow-[0_8px_20px_rgba(0,0,0,0.06)]
        px-5 sm:px-6 md:px-8 py-6 sm:py-6 md:py-8
        z-10
      ">
        <input
          type="text"
          placeholder="Ask Lovable to create a landing page for my a..."
          aria-label="Chat input"
          className="
            w-full bg-transparent outline-none text-sm sm:text-sm md:text-[15px] 
            text-gray-500 placeholder:text-gray-400
            focus:text-gray-700 transition-colors
          "
        />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mt-5 sm:mt-6">
          <button 
            type="button"
            aria-label="Understand my emotion"
            className="
              px-4 sm:px-4 py-2 sm:py-1.5 
              rounded-full
              border border-[#c9defa]
              bg-[#eef4ff]
              text-xs text-gray-600
              whitespace-nowrap
              font-medium
              hover:bg-blue-100 
              active:scale-95
              transition-all duration-200
            "
          >
            <span className="hidden sm:inline">Understand My Emotion</span>
            <span className="sm:hidden">My Emotion</span>
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            <button 
              type="button"
              aria-label="Microphone"
              className="
                w-10 sm:w-10 h-10 sm:h-10 rounded-full 
                bg-white shadow-sm flex items-center justify-center 
                text-gray-500 text-xl sm:text-xl 
                hover:bg-gray-50 active:scale-95
                transition-all duration-200
              "
            >
              🎤
            </button>

            <button 
              type="button"
              aria-label="Send message"
              className="
                w-10 sm:w-10 h-10 sm:h-10 rounded-full 
                bg-gradient-to-r from-[#2bb673] to-[#22a864] 
                text-white shadow-md flex items-center justify-center 
                text-xl sm:text-xl 
                hover:shadow-lg hover:from-[#1fa85a] hover:to-[#1c9550]
                active:scale-95
                transition-all duration-200
              "
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}