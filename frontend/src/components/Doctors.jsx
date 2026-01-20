import DoctorCard from './DoctorCard';

const doctors = [
  {
    name: 'Dr. James Wilson',
    specialty: 'Cardiology',
    experience: '12 years',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=500&fit=crop',
    available: true,
  },
  {
    name: 'Dr. Alice Chen',
    specialty: 'Neurology',
    experience: '8 years',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&h=500&fit=crop',
    available: true,
  },
  {
    name: 'Dr. Robert Fox',
    specialty: 'Pediatrics',
    experience: '15 years',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&h=500&fit=crop',
    available: false,
    nextAvailable: '2 PM',
  },
  {
    name: 'Dr. Emily Stone',
    specialty: 'Dermatology',
    experience: '5 years',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500&h=500&fit=crop',
    available: true,
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Available Doctors</h2>
            <p className="mt-2 text-slate-500 text-sm">Top specialists available for booking today.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white transition-colors">All</button>
            <button className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">Cardiology</button>
            <button className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">Dermatology</button>
            <button className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">Available Today</button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doc, i) => (
            <DoctorCard key={i} {...doc} />
          ))}
        </div>
      </div>
    </section>
  );
}