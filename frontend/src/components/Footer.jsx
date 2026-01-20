export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white">
                <iconify-icon icon="solar:health-linear" width="14" />
              </div>
              <span className="text-sm font-semibold tracking-tight text-slate-900">MEDIBOOK</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-500">
              Making healthcare accessible, reliable, and simple for everyone.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Home</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Find a Doctor</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

          {/* Socials (currently minimal) */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Socials</h3>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors">
                <iconify-icon icon="solar:facebook-linear" width="20" />
              </a>
              {/* You can add more: twitter, instagram, linkedin, etc. */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}