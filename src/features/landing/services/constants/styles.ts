export const SERVICES = Object.freeze({
  SECTION: "relative overflow-hidden bg-forest-900",
  CONTAINER: "max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-16 py-16 sm:py-24 lg:py-44",
  HEADER: "text-center max-w-2xl mx-auto mb-12 sm:mb-16 lg:mb-28",
  EYEBROW: "text-xs tracking-[0.35em] uppercase text-gold-400 font-sans mb-4 sm:mb-6",
  HEADLINE: "font-serif text-[2rem] sm:text-[2.5rem] lg:text-[4rem] leading-[1.05] text-stone-50 font-normal mb-4 sm:mb-6",
  HEADLINE_WRAPPER: "overflow-hidden",
  SUBHEADLINE: "text-stone-400 text-sm sm:text-base lg:text-lg leading-relaxed font-light",
  GRID: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-forest-800",
  GRID_DESKTOP: "grid grid-cols-2 lg:grid-cols-4 gap-px bg-forest-800",
  GRID_MOBILE: "",
  GRID_MOBILE_CARD: "",
  CARD: "group relative p-6 sm:p-8 lg:p-10 bg-forest-900 flex flex-col gap-5 sm:gap-6 transition-colors duration-500 hover:bg-forest-800 cursor-default h-full",
  CARD_ACCENT: "w-8 h-px bg-gold-500 transition-all duration-500 group-hover:w-16",
  CARD_ICON: "text-gold-500 w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-500 group-hover:scale-110",
  CARD_TITLE:
    "font-serif text-lg sm:text-xl text-stone-100 group-hover:text-gold-300 transition-colors duration-300",
  CARD_DESC:
    "text-stone-500 text-sm leading-relaxed font-light group-hover:text-stone-400 transition-colors duration-300",
  CTA_WRAPPER: "text-center mt-12 sm:mt-16 lg:mt-28",
  CTA_BUTTON:
    "inline-flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 border border-gold-500/50 text-gold-400 text-xs sm:text-sm font-medium tracking-widest uppercase transition-all duration-500 hover:bg-gold-500 hover:text-forest-950 hover:border-gold-500",
} as const);
