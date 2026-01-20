export default function DoctorCard({ name, specialty, experience, image, available = true, nextAvailable = null }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md hover:border-blue-200">
      <div className="relative h-48 bg-slate-100">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className={`absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur px-2 py-1 text-[10px] font-semibold border shadow-sm flex items-center gap-1 ${
            available ? 'text-green-600 border-green-100' : 'text-red-600 border-red-100'
          }`}
        >
          <div className={`h-1.5 w-1.5 rounded-full ${available ? 'bg-green-500' : 'bg-red-500'}`} />
          {available ? 'Available' : 'Busy'}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-1 text-xs font-medium text-blue-600">{specialty}</div>
        <h3 className="font-semibold text-slate-900">{name}</h3>
        <p className="text-xs text-slate-500 mb-4">{experience} experience</p>

        {available ? (
          <button className="w-full rounded-lg bg-slate-50 border border-slate-200 py-2 text-xs font-medium text-slate-900 hover:bg-slate-900 hover:text-white transition-colors">
            Book Appointment
          </button>
        ) : (
          <button
            disabled
            className="w-full rounded-lg bg-slate-50 border border-slate-100 py-2 text-xs font-medium text-slate-400 cursor-not-allowed"
          >
            {nextAvailable ? `Next Available: ${nextAvailable}` : 'Not Available'}
          </button>
        )}
      </div>
    </div>
  );
}