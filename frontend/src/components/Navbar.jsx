export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm shadow-blue-600/20">
            <iconify-icon icon="solar:health-linear" width="20" strokeWidth="1.5" />
          </div>
          <span className="text-base font-semibold tracking-tight text-slate-900">MEDIBOOK</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:gap-x-8">
          <a href="#home" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Home</a>
          <a href="#about" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">About</a>
          <a href="#doctors" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Doctors</a>
          <a href="#contact" className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">Contact</a>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#doctors"
            className="hidden rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-900 shadow-sm hover:border-blue-200 hover:text-blue-600 transition-all md:block"
          >
            Patient Portal
          </a>
          <a
            href="#doctors"
            className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white shadow-md shadow-slate-900/10 hover:bg-slate-800 transition-all"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}