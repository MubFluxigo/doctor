export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
      <div className="absolute top-0 right-0 -z-10 h-[600px] w-[600px] translate-x-1/3 -translate-y-1/4 rounded-full bg-blue-50/50 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] -translate-x-1/3 translate-y-1/4 rounded-full bg-indigo-50/50 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        {/* Left - Text */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            Accepting new patients
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-6xl mb-6">
            Book Your Doctor <br className="hidden lg:block" />
            <span className="text-slate-400">Appointment</span> Easily.
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-slate-500">
            Access trusted healthcare professionals instantly. Simple booking, verified doctors, and quality care tailored to your schedule.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:scale-[1.02]">
              Find a Doctor
              <iconify-icon icon="solar:arrow-right-linear" className="transition-transform group-hover:translate-x-1" />
            </button>
            <button className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-all">
              <iconify-icon icon="solar:play-circle-linear" width="18" />
              How it works
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
            <div>
              <p className="text-2xl font-semibold tracking-tight text-slate-900">100+</p>
              <p className="text-xs text-slate-500">Specialists</p>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div>
              <p className="text-2xl font-semibold tracking-tight text-slate-900">5k+</p>
              <p className="text-xs text-slate-500">Patients</p>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop" alt="" />
                <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="" />
                <img className="h-8 w-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" alt="" />
              </div>
              <p className="text-xs font-medium text-slate-900">4.9/5 Rating</p>
            </div>
          </div>
        </div>

        {/* Right - Image + Floating Card */}
        <div className="relative lg:h-full">
          <div className="relative overflow-hidden rounded-2xl bg-white p-2 shadow-2xl shadow-slate-200/50 border border-slate-100">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2664&auto=format&fit=crop"
              alt="Doctor Consultation"
              className="aspect-[4/3] w-full rounded-xl object-cover"
            />

            <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-slate-100 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-8 sm:left-8 sm:right-auto sm:w-64 animate-pulse">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <iconify-icon icon="solar:calendar-check-linear" width="20" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">Appointment Confirmed</p>
                  <p className="text-xs text-slate-500">Dr. Sarah Smith • 10:00 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}