export default function Header() {
  return (
    <div className="flex justify-between items-center px-4 sm:px-6 md:px-10 py-4 sm:py-6">
      {/* Menu Button */}
      <button 
        type="button"
        aria-label="Open menu"
        className="
          w-9 sm:w-10 h-9 sm:h-10 rounded-full 
          bg-white/70 backdrop-blur-sm shadow-sm 
          flex items-center justify-center 
          hover:bg-white/90 active:scale-95
          transition-all duration-200
        "
      >
        <div className="space-y-[2px] sm:space-y-[3px]">
          <div className="w-3.5 sm:w-4 h-[2px] bg-gray-500 rounded"></div>
          <div className="w-3.5 sm:w-4 h-[2px] bg-gray-500 rounded"></div>
        </div>
      </button>

      {/* Comfort Toolkit Button */}
      <button 
        type="button"
        aria-label="Open comfort toolkit"
        className="
          flex items-center gap-2 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full 
          border border-[#b9e3d0] 
          bg-white/60 
          backdrop-blur-sm 
          text-xs sm:text-sm text-gray-600 
          shadow-sm 
          hover:bg-white/90 active:scale-95
          transition-all duration-200
        "
      >
        <img
          src="/green-heart.png"
          alt="Green Heart"
          className="w-5 sm:w-6 h-5 sm:h-6 object-contain"
        />
        <span className="hidden sm:inline">Comfort Toolkit</span>
        <span className="sm:hidden">Toolkit</span>
      </button>
    </div>
  );
}
