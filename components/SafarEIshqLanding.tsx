export default function SafarEIshqLanding() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-neutral-900 flex items-center justify-center shadow-md">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor" aria-hidden>
                <path d="M12.5 2c-4.9 0-9 4.1-9 9s4.1 9 9 9c2.4 0 4.6-.9 6.2-2.4-5.7-.2-10.2-4.9-10.2-10.6C8.5 4.6 10.2 2.9 12.5 2z"/>
              </svg>
            </div>
            <span className="font-semibold tracking-tight">Safar‑e‑Ishq Foundation</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#mission" className="hover:text-neutral-600">Mission</a>
            <a href="#how" className="hover:text-neutral-600">How it works</a>
            <a href="#features" className="hover:text-neutral-600">Services</a>
            <a href="#volunteer" className="hover:text-neutral-600">Volunteer</a>
            <a href="#donate" className="hover:text-neutral-600">Donate</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#donate" className="inline-flex items-center rounded-xl px-4 py-2 text-sm font-medium bg-neutral-900 text-white shadow hover:bg-neutral-800">Donate</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Making Ziyarat <span className="bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">affordable, safe</span> & dignified
              </h1>
              <p className="mt-4 text-neutral-700 text-lg">
                We connect Zawaar of Imam Hussain (a.s.) to verified accommodation and transportation across Iraq—so the journey is love, not hardship.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#how" className="rounded-xl px-5 py-3 text-sm font-medium bg-neutral-900 text-white shadow hover:bg-neutral-800">Find options</a>
                <a href="#volunteer" className="rounded-xl px-5 py-3 text-sm font-medium border border-neutral-300 bg-white hover:bg-neutral-100">Become a volunteer</a>
              </div>
              <div className="mt-6 text-sm text-neutral-600">
                <span className="font-medium">Trusted:</span> Najaf • Karbala • Kadhmain • Samarra
              </div>
            </div>
            {/* Hero Card */}
            <div className="relative">
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-3 gap-4">
                  <Stat label="Pilgrims assisted" value="120,000+"/>
                  <Stat label="Partner stays" value="1,300+"/>
                  <Stat label="Routes mapped" value="240+"/>
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card icon={<BedIcon/>} title="Verified Stays" desc="Hostels, hotels, and community homes checked for safety & fair pricing."/>
                  <Card icon={<BusIcon/>} title="Affordable Transport" desc="Shared shuttles, private cars, city transfers—vetted drivers only."/>
                </div>
                <div className="mt-4 text-xs text-neutral-500">*Data illustrative for demo*</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section id="mission" className="py-16 md:py-24 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10 items-start">
            <div className="md:col-span-1">
              <h2 className="text-2xl font-bold">Our Mission</h2>
              <p className="mt-3 text-neutral-700">To serve Zawaar with sincerity (Ikhlas), transparency, and dignity—making every step towards Karbala easier.</p>
            </div>
            <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
              <Value title="Ikhlas" desc="Service for the sake of Allah and the Ahl al‑Bayt (a.s.)."/>
              <Value title="Amanat" desc="Transparent pricing, verified partners, independent audits."/>
              <Value title="Khidmat" desc="24/7 helpline, multilingual volunteers on the ground."/>
              <Value title="Ittehad" desc="Uniting donors, volunteers, and partners across the world."/>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-16 md:py-24 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">How it works</h2>
          <div className="mt-8 grid md:grid-cols-4 gap-6">
            <Step num={1} title="Register" desc="Create your Zawaar profile (SIF ID)."/>
            <Step num={2} title="Browse" desc="Compare verified stays and rides by price, safety, and distance."/>
            <Step num={3} title="Book" desc="Reserve instantly or via our helpline."/>
            <Step num={4} title="Travel" desc="Get 24/7 support from Field Angels along the route."/>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="features" className="py-16 md:py-24 bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ServiceCard
              icon={<BedIcon/>}
              title="Accommodation Network"
              bullets={[
                'Bulk‑rate partnerships in Najaf, Karbala, Kadhmain, Samarra',
                'Cleanliness & safety checklists',
                'Community homes for large groups',
              ]}
            />
            <ServiceCard
              icon={<BusIcon/>}
              title="Transportation Network"
              bullets={[
                'Shuttles & private rides between holy cities',
                'Dynamic shared‑ride pricing',
                'Verified drivers & route safety updates',
              ]}
            />
          </div>
        </div>
      </section>

      {/* VOLUNTEER */}
      <section id="volunteer" className="py-16 md:py-24 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 md:p-10 shadow-sm grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold">Become a Field Angel</h3>
              <p className="mt-2 text-neutral-700">Help pilgrims with directions, translation, and emergencies along the route—especially during Arbaeen and Muharram.</p>
              <ul className="mt-4 text-sm list-disc pl-5 space-y-1 text-neutral-700">
                <li>Multilingual helpline shifts (Arabic, Urdu, English, Farsi)</li>
                <li>On‑ground aid at Najaf & Karbala hubs</li>
                <li>Training & safety briefings provided</li>
              </ul>
            </div>
            <div className="flex md:justify-end">
              <a href="#" className="h-12 inline-flex items-center justify-center rounded-xl px-6 font-medium bg-neutral-900 text-white shadow hover:bg-neutral-800">Sign up to volunteer</a>
            </div>
          </div>
        </div>
      </section>

      {/* DONATE */}
      <section id="donate" className="py-16 md:py-24 bg-white border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold">Your sadaqah changes journeys</h3>
              <p className="mt-2 text-neutral-700">Sponsor a Zaa’ir night, fund a shuttle, or support our verification teams. 100% donor transparency with quarterly reports.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a className="rounded-xl px-5 py-3 text-sm font-medium bg-neutral-900 text-white shadow hover:bg-neutral-800" href="#">Donate once</a>
                <a className="rounded-xl px-5 py-3 text-sm font-medium border border-neutral-300 bg-white hover:bg-neutral-100" href="#">Monthly donor</a>
              </div>
              <p className="mt-3 text-xs text-neutral-500">Zakat eligibility depends on local guidance—please consult your scholar.</p>
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <h4 className="font-semibold">Where donations go</h4>
              <ul className="mt-3 text-sm space-y-2 text-neutral-700">
                <li>• Accommodation subsidies for low‑income pilgrims</li>
                <li>• Fuel & fleet costs for shared shuttles</li>
                <li>• Helpline & translation services</li>
                <li>• Safety verification & audits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="font-semibold">Safar‑e‑Ishq Foundation</div>
              <p className="mt-2 text-neutral-600">Registered non‑profit serving Zawaar across Iraq.</p>
            </div>
            <div>
              <div className="font-semibold">Contact</div>
              <p className="mt-2 text-neutral-600">WhatsApp + Helpline: +964 • Email: salam@safareishq.org</p>
            </div>
            <div>
              <div className="font-semibold">Legal</div>
              <p className="mt-2 text-neutral-600">Privacy • Terms • Donation policy • Annual report</p>
            </div>
          </div>
          <div className="mt-8 text-xs text-neutral-500">© {new Date().getFullYear()} Safar‑e‑Ishq Foundation. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-4 text-center bg-neutral-50">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-neutral-600 mt-1 uppercase tracking-wide">{label}</div>
    </div>
  );
}

function Card({ icon, title, desc }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-5 bg-neutral-50">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">{icon}</div>
        <div className="font-semibold">{title}</div>
      </div>
      <p className="mt-2 text-sm text-neutral-700">{desc}</p>
    </div>
  );
}

function Value({ title, desc }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-5 bg-neutral-50">
      <div className="font-semibold">{title}</div>
      <p className="mt-1 text-sm text-neutral-700">{desc}</p>
    </div>
  );
}

function Step({ num, title, desc }) {
  return (
    <div className="relative rounded-2xl border border-neutral-200 p-5 bg-white">
      <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-neutral-900 text-white text-sm font-bold flex items-center justify-center shadow">{num}</div>
      <div className="font-semibold mt-2">{title}</div>
      <p className="mt-1 text-sm text-neutral-700">{desc}</p>
    </div>
  );
}

function ServiceCard({ icon, title, bullets }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-5 bg-neutral-50">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-10 w-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">{icon}</div>
        <div className="font-semibold">{title}</div>
      </div>
      <ul className="list-disc pl-5 text-sm space-y-1 text-neutral-700">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function BedIcon(){
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 7h7a3 3 0 0 1 3 3v7H3V7z"/>
      <path d="M13 12h8a2 2 0 0 1 2 2v3H13v-5z"/>
      <path d="M3 7V4"/>
    </svg>
  );
}

function BusIcon(){
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="4" width="18" height="12" rx="2"/>
      <path d="M7 20h0M17 20h0"/>
      <path d="M3 12h18"/>
    </svg>
  );
}
