export default function Features() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 md:max-w-lg">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Healthcare made simple
          </h2>
          <p className="mt-4 text-slate-500">
            Streamlined process designed to get you the care you need without the administrative headache.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Feature 1 */}
          <div className="group relative rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-100/50">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20">
              <iconify-icon icon="solar:smartphone-linear" width="24" />
            </div>
            <h3 className="mb-3 text-lg font-medium text-slate-900">Instant Booking</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Book appointments anytime, anywhere directly from your mobile device without waiting on hold.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group relative rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-100/50">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-900 shadow-sm">
              <iconify-icon icon="solar:verified-check-linear" width="24" />
            </div>
            <h3 className="mb-3 text-lg font-medium text-slate-900">Verified Specialists</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Every doctor is vetted rigorously to ensure you receive the highest standard of medical care.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group relative rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-100/50">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-900 shadow-sm">
              <iconify-icon icon="solar:videocamera-record-linear" width="24" />
            </div>
            <h3 className="mb-3 text-lg font-medium text-slate-900">Telemedicine</h3>
            <p className="text-sm leading-relaxed text-slate-500">
              Connect with doctors virtually for quick consultations from the comfort of your home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}