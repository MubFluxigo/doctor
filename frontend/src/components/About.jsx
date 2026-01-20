export default function About() {
  return (
    <section id="about" className="py-24 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left - Text + Timeline */}
          <div className="order-2 lg:order-1">
            <h2 className="text-sm font-medium uppercase tracking-wider text-blue-600 mb-2">
              Who We Are
            </h2>
            <h3 className="text-3xl font-semibold tracking-tight text-slate-900 mb-6">
              Bridging the gap between patients and quality care.
            </h3>
            <p className="mb-8 text-slate-500 leading-relaxed">
              Our mission is to democratize access to healthcare by providing a seamless, transparent, and
              efficient booking platform. We envision a world where quality healthcare is just a click away.
            </p>

            {/* Timeline / Steps */}
            <div className="space-y-8 relative pl-6 border-l border-slate-200">
              <div className="relative">
                <span className="absolute -left-[31px] flex h-4 w-4 rounded-full border-4 border-white bg-blue-600 ring-1 ring-slate-200"></span>
                <h4 className="text-sm font-semibold text-slate-900">Search & Select</h4>
                <p className="mt-1 text-xs text-slate-500">Browse through hundreds of verified specialists.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] flex h-4 w-4 rounded-full border-4 border-white bg-slate-300"></span>
                <h4 className="text-sm font-semibold text-slate-900">Choose a Slot</h4>
                <p className="mt-1 text-xs text-slate-500">View real-time availability and pick a time.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] flex h-4 w-4 rounded-full border-4 border-white bg-slate-300"></span>
                <h4 className="text-sm font-semibold text-slate-900">Get Treated</h4>
                <p className="mt-1 text-xs text-slate-500">Receive care in-person or online.</p>
              </div>
            </div>
          </div>

          {/* Right - Images */}
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&h=800&fit=crop"
              className="rounded-2xl object-cover shadow-lg h-64 w-full"
              alt="Medical staff"
            />
            <img
              src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
              className="mt-8 rounded-2xl object-cover shadow-lg h-64 w-full"
              alt="Hospital interior"
            />
          </div>
        </div>
      </div>
    </section>
  );
}