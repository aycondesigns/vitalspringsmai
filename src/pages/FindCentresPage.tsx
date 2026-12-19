import { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Phone,
  Clock,
  Navigation,
  LocateFixed,
  Mail,
  Building2,
  Stethoscope,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import hospitalHeroImg from '../assets/images/feature_emergency_clinic_1797676744123.jpg';
import { AppLanguage } from '../types/models';
import { HEALTHCARE_CENTRES } from '../data/seedData';
import { UI_COPY } from '../data/i18n';
import { calculateDistanceKm } from '../utils/format';
import { SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

interface FindCentresPageProps {
  language: AppLanguage;
}

const SERVICE_FILTERS = [
  'All Services',
  'Emergency',
  'Maternity',
  'Paediatrics',
  'Surgery',
  'Laboratory',
  'Ultrasound / Radiology',
  'Pharmacy',
];

const GEO_COPY: Record<
  AppLanguage,
  {
    unsupported: string;
    requesting: string;
    sorted: string;
    denied: string;
  }
> = {
  en: {
    unsupported: 'Location services are not supported in this browser.',
    requesting: 'Finding hospitals nearest to you...',
    sorted: 'Sorted by approximate distance from your current location.',
    denied: 'Location permission declined. Showing all Kwara State healthcare centres.',
  },
  yo: {
    unsupported: 'Ẹ̀rọ ayélujára yìí kò ní iṣẹ́ ìwá ibùgbé.',
    requesting: 'Ń wá àwọn ilé-ìwòsàn tó sún mọ́ ọ...',
    sorted: 'A ṣètò wọn gẹ́gẹ́ bí ìjìnnà sí ibi tí o wà.',
    denied: 'A kò gba àṣẹ ibùgbé. A ń fi gbogbo ilé-ìwòsàn Ìpínlẹ̀ Kwara hàn.',
  },
  ha: {
    unsupported: 'Wannan burauza ba ta goyan bayan gano wuri.',
    requesting: 'Ana neman asibitocin da ke kusa da kai...',
    sorted: 'An jera su gwargwadon nisa daga wurin da kake.',
    denied: 'Ba a bayar da izinin wuri ba. Ana nuna dukkan asibitocin Jihar Kwara.',
  },
  nup: {
    unsupported: 'Burauza nana kò de ìwá ibùgbé a.',
    requesting: 'E wá asibiti tò sún mọ́ wo...',
    sorted: 'A ṣètò wun ebi ìjìnnà sí ibi tò wo wà.',
    denied: 'A kò gà yè àṣẹ ibùgbé. A e fi asibiti Kwara State kpòrò hàn.',
  },
  bba: {
    unsupported: 'Burauza wi u ǹ yeru wɑ̃ sɔ̃.',
    requesting: 'A dɔkitaa yeru wãa sɑɑ...',
    sorted: 'A sɑ̃ wun yeru sɑɑ sɔɔ.',
    denied: 'A ǹ yeru gɛ̀rɛ. A dɔkitaa yeru Kwara State kpuro sɔ̃.',
  },
  bqc: {
    unsupported: 'Burauza dɔ̃ e gɛ̀ yeru wá.',
    requesting: 'Ń ò asibiti tò sún mọ́ ò wá...',
    sorted: 'A sɑ̃ ò yeru lɛ̀sɛ̀.',
    denied: 'À kò yeru gɛ̀rɛ. Ń asibiti Kwara State gbɛ̀kpɛ́ hàn.',
  },
  ff: {
    unsupported: 'Ndee burauza jaɓataa gano nokku.',
    requesting: 'Eɗo yiyla opitaaluuji ɓadiiɗi maa...',
    sorted: 'Jerete e no ɓadtii nokku maa.',
    denied: 'Yamiroore nokku salaama. Eɗo holla opitaaluuji Kwara State fof.',
  },
};

function matchesService(services: string[], filter: string): boolean {
  if (filter === 'All Services') return true;
  const hay = services.join(' ').toLowerCase();
  switch (filter) {
    case 'Emergency':
      return hay.includes('emergency') || hay.includes('trauma') || hay.includes('urgent');
    case 'Maternity':
      return (
        hay.includes('matern') ||
        hay.includes('antenatal') ||
        hay.includes('obstetric') ||
        hay.includes('labour') ||
        hay.includes('fertility')
      );
    case 'Paediatrics':
      return hay.includes('paediatric') || hay.includes('child') || hay.includes('neonatal');
    case 'Surgery':
      return hay.includes('surg') || hay.includes('c-section');
    case 'Laboratory':
      return hay.includes('lab') || hay.includes('pathology') || hay.includes('haematology');
    case 'Ultrasound / Radiology':
      return (
        hay.includes('ultrasound') ||
        hay.includes('radiology') ||
        hay.includes('x-ray') ||
        hay.includes('imaging')
      );
    case 'Pharmacy':
      return hay.includes('pharmacy');
    default:
      return true;
  }
}

export function FindCentresPage({ language }: FindCentresPageProps) {
  const copy = UI_COPY[language];
  const geoCopy = GEO_COPY[language];

  const [search, setSearch] = useState('');
  const [lgaFilter, setLgaFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All Services');
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<string>('');
  const [locating, setLocating] = useState(false);

  const lgas = useMemo(
    () => ['All', ...Array.from(new Set(HEALTHCARE_CENTRES.map((c) => c.lga)))],
    [],
  );

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setGeoStatus(geoCopy.unsupported);
      return;
    }
    setLocating(true);
    setGeoStatus(geoCopy.requesting);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setGeoStatus(geoCopy.sorted);
        setLocating(false);
      },
      () => {
        setGeoStatus(geoCopy.denied);
        setLocating(false);
      },
    );
  };

  const centres = useMemo(
    () =>
      HEALTHCARE_CENTRES.filter((c) => lgaFilter === 'All' || c.lga === lgaFilter)
        .filter((c) => !emergencyOnly || c.emergencyUnit)
        .filter((c) => matchesService(c.services, serviceFilter))
        .filter((c) => {
          if (!search.trim()) return true;
          const q = search.toLowerCase();
          return (
            c.name.toLowerCase().includes(q) ||
            c.address.toLowerCase().includes(q) ||
            c.lga.toLowerCase().includes(q) ||
            c.type.toLowerCase().includes(q) ||
            c.services.some((s) => s.toLowerCase().includes(q))
          );
        })
        .map((c) => ({
          ...c,
          distanceKm: userCoords
            ? calculateDistanceKm(userCoords.lat, userCoords.lon, c.latitude, c.longitude)
            : null,
        }))
        .sort((a, b) => {
          if (a.distanceKm !== null && b.distanceKm !== null) return a.distanceKm - b.distanceKm;
          return 0;
        }),
    [lgaFilter, emergencyOnly, serviceFilter, search, userCoords],
  );

  return (
    <div className="space-y-6">
      {/* Editorial Hero Banner with Authentic Nigerian Hospital Photography */}
      <SectionReveal y={8}>
        <div className="relative rounded-2xl overflow-hidden bg-[#083B2B] text-white border border-[#0E4A36]">
          <img
            src={hospitalHeroImg}
            alt="Modern Nigerian teaching hospital exterior with forest green accents"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062118]/92 via-[#083B2B]/84 to-[#083B2B]/60" />

          <div className="relative z-10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-[#DDF4E8] font-medium">
                <ShieldCheck className="h-4 w-4 text-[#40BFA0] shrink-0" />
                <span>Verified Kwara State Healthcare Directory</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Hospitals &amp; Specialist Centres Near You
              </h2>
              <p className="text-xs sm:text-sm text-[#DDF4E8]/85 leading-relaxed">
                Explore real hospitals across Kwara State with direct phone lines, operating hours,
                available medical services, and one-tap directions.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLocate}
              disabled={locating}
              className="h-11 px-4 rounded-xl bg-white text-[#083B2B] hover:bg-[#DDF4E8] disabled:opacity-70 text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              {locating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LocateFixed className="h-4 w-4" />
              )}
              <span>{locating ? 'Locating...' : copy.centres.useLocation}</span>
            </button>
          </div>
        </div>
      </SectionReveal>

      {/* Search & Organized Filters */}
      <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="grid sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="h-4 w-4 text-[#556660] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search hospital name, area, or service (e.g. maternity, lab)..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#CFD9D4] bg-[#F8FAF7] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={lgaFilter}
              onChange={(e) => setLgaFilter(e.target.value)}
              aria-label="Filter by LGA"
              className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            >
              {lgas.map((lga) => (
                <option key={lga} value={lga}>
                  {lga === 'All' ? 'All LGAs' : `${lga} LGA`}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              aria-label="Filter by medical service"
              className="w-full h-10 px-3 rounded-xl border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            >
              {SERVICE_FILTERS.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EDF2EE] dark:border-[#1E3129]">
          <p className="text-xs text-[#556660] dark:text-[#9EB5AA] tabular-nums">
            Showing <strong className="text-[#202B27] dark:text-[#ECF4F0]">{centres.length}</strong>{' '}
            of {HEALTHCARE_CENTRES.length} hospitals
            {geoStatus ? ` · ${geoStatus}` : ''}
          </p>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={emergencyOnly}
              onChange={(e) => setEmergencyOnly(e.target.checked)}
              className="rounded border-[#CFD9D4] text-[#087F5B] focus:ring-[#087F5B]"
            />
            <span>{copy.centres.emergencyUnitOnly}</span>
          </label>
        </div>
      </div>

      {/* Results grid */}
      {centres.length === 0 ? (
        <div className="bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-12 text-center space-y-2.5">
          <Building2 className="h-8 w-8 text-[#087F5B] dark:text-[#40BFA0] mx-auto" />
          <p className="text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]">
            {copy.centres.noResults}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setLgaFilter('All');
              setServiceFilter('All Services');
              setEmergencyOnly(false);
            }}
            className="text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <StaggerGrid className="grid md:grid-cols-2 gap-4" stagger={0.04}>
          {centres.map((centre) => {
            const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${centre.name}, ${centre.address}, ${centre.state} State, Nigeria`,
            )}`;
            return (
              <StaggerItem key={centre.id}>
                <article className="h-full bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-[#087F5B] transition-colors">
                  <div className="space-y-3">
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-medium text-[#556660] dark:text-[#9EB5AA] tabular-nums">
                        {centre.type} · {centre.lga}, {centre.state}
                        {centre.distanceKm !== null ? ` · ~${centre.distanceKm.toFixed(1)} km` : ''}
                        {centre.emergencyUnit && (
                          <span className="text-[#087F5B] dark:text-[#40BFA0] font-semibold">
                            {' '}
                            · 24/7 Emergency
                          </span>
                        )}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0] leading-snug">
                        {centre.name}
                      </h3>
                    </div>

                    <div className="space-y-1.5 text-xs text-[#556660] dark:text-[#9EB5AA]">
                      <p className="flex items-start gap-2">
                        <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#087F5B] dark:text-[#40BFA0]" />
                        <span>{centre.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-[#087F5B] dark:text-[#40BFA0]" />
                        <span>{centre.hours}</span>
                      </p>
                      <div className="flex items-start gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#087F5B] dark:text-[#40BFA0]" />
                        <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-mono tabular-nums">
                          <a
                            href={`tel:${centre.phone.replace(/\s+/g, '')}`}
                            className="font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
                          >
                            {centre.phone}
                          </a>
                          {centre.altPhones?.map((alt) => (
                            <a
                              key={alt}
                              href={`tel:${alt.replace(/\s+/g, '')}`}
                              className="text-[#556660] dark:text-[#9EB5AA] hover:text-[#087F5B] hover:underline"
                            >
                              {alt}
                            </a>
                          ))}
                        </div>
                      </div>
                      {centre.email && (
                        <p className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 shrink-0 text-[#087F5B] dark:text-[#40BFA0]" />
                          <a
                            href={`mailto:${centre.email}`}
                            className="text-[#087F5B] dark:text-[#6CE0BC] hover:underline truncate"
                          >
                            {centre.email}
                          </a>
                        </p>
                      )}
                    </div>

                    {/* Services offered */}
                    <div className="pt-3 border-t border-[#EDF2EE] dark:border-[#1E3129] space-y-2">
                      <p className="text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] flex items-center gap-1.5">
                        <Stethoscope className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                        <span>Services offered</span>
                      </p>
                      <ul className="grid sm:grid-cols-2 gap-x-3 gap-y-1 text-xs text-[#556660] dark:text-[#9EB5AA]">
                        {centre.services.map((svc) => (
                          <li key={svc} className="flex items-start gap-1.5 leading-snug">
                            <span className="h-1 w-1 rounded-full bg-[#40BFA0] shrink-0 mt-1.5" />
                            <span>{svc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#EDF2EE] dark:border-[#1E3129]">
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold transition-colors"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>{copy.centres.openDirections}</span>
                    </a>
                    <a
                      href={`tel:${centre.phone.replace(/\s+/g, '')}`}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#CFD9D4] dark:border-[#2D463D] hover:border-[#087F5B] text-xs font-semibold text-[#202B27] dark:text-[#ECF4F0] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                      <span>{copy.centres.call}</span>
                    </a>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      )}
    </div>
  );
}
