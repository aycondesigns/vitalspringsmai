import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  FileText,
  Globe,
  Menu,
  Moon,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
  Check,
  ArrowUpRight,
  Stethoscope,
} from 'lucide-react';
import heroConsultationImg from '../assets/images/hero_nigerian_consultation_1797676742619.jpg';
import featureRecordsImg from '../assets/images/feature_digital_records_1797676742862.jpg';
import featureFamilyImg from '../assets/images/feature_family_care_1797676744143.jpg';
import featureHospitalImg from '../assets/images/feature_emergency_clinic_1797676744123.jpg';
import pharmacyCareImg from '../assets/images/ng_pharmacy_care_1797677199751.jpg';
import diagnosticLabImg from '../assets/images/ng_diagnostic_lab_1797677200710.jpg';
import maternalCheckupImg from '../assets/images/ng_maternal_checkup_1797677200390.jpg';
import emergencyTeamImg from '../assets/images/ng_emergency_team_1797677200759.jpg';
import { AppLanguage, ThemeMode } from '../types/models';
import { LANGUAGE_OPTIONS } from '../data/i18n';
import { BrandMark } from '../components/BrandMark';
import { EASE_PREMIUM, SectionReveal } from '../components/MotionPrimitives';
import { HEALTHCARE_CENTRES } from '../data/seedData';

interface LandingPageProps {
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onGetStarted: () => void;
  onSignIn: () => void;
  onExploreDemo: () => void;
  onExploreClinician: () => void;
}

const NAV_LINKS = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#features', label: 'Features' },
  { href: '#hospitals', label: 'Hospitals' },
  { href: '#trust', label: 'Trust & Access' },
];

const FEATURE_HOSPITALS = HEALTHCARE_CENTRES.slice(0, 4);

export function LandingPage({
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  onGetStarted,
  onSignIn,
  onExploreDemo,
  onExploreClinician,
}: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAF7] text-[#202B27] dark:bg-[#0B1210] dark:text-[#ECF4F0] transition-colors">
      {/* Strict 3-zone sticky top bar */}
      <header className="sticky top-0 z-40 border-b border-[#E0E7E3] dark:border-[#22362F] bg-[#F8FAF7]/92 dark:bg-[#0B1210]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="shrink-0 focus-visible:outline-none">
            <BrandMark size="sm" />
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#556660] hover:text-[#087F5B] dark:text-[#9EB5AA] dark:hover:text-[#6CE0BC] whitespace-nowrap shrink-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onSignIn}
              className="hidden sm:inline-flex items-center px-3 py-2 text-sm font-semibold text-[#202B27] hover:text-[#087F5B] dark:text-[#ECF4F0] dark:hover:text-[#6CE0BC] whitespace-nowrap shrink-0 transition-colors"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={onGetStarted}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm shadow-[#087F5B]/15"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden h-9 w-9 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] flex items-center justify-center text-[#202B27] dark:text-[#ECF4F0]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#062118]/50 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="fixed inset-y-0 right-0 w-72 max-w-[85vw] bg-white dark:bg-[#121E1A] border-l border-[#E0E7E3] dark:border-[#22362F] flex flex-col p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#E0E7E3] dark:border-[#22362F]">
                <BrandMark size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="h-8 w-8 rounded-lg flex items-center justify-center text-[#556660] hover:bg-[#EEF8F2] dark:hover:bg-[#182722]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="py-5 space-y-1 flex-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#202B27] dark:text-[#ECF4F0] hover:bg-[#EEF8F2] dark:hover:bg-[#182722]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="space-y-2.5 pt-4 border-t border-[#E0E7E3] dark:border-[#22362F]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onGetStarted();
                  }}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#087F5B] text-white text-sm font-semibold"
                >
                  Get Started
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSignIn();
                  }}
                  className="w-full py-2.5 px-4 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0]"
                >
                  Sign In
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <main id="top">
        {/* Hero — Asymmetric Editorial Split */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                Digital Healthcare Repository · Nigeria
              </p>

              <h1
                className="font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-[#202B27] dark:text-[#ECF4F0] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
              >
                Your health records, understood clearly and ready when seconds matter.
              </h1>

              <p className="text-base sm:text-lg text-[#556660] dark:text-[#9EB5AA] leading-relaxed max-w-xl">
                Store lab reports and prescriptions in one secure place, understand medical jargon
                with Vitality AI in seven Nigerian languages, and share critical allergy or
                emergency details through your personal QR card.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-sm font-semibold shadow-sm shadow-[#087F5B]/20 transition-all active:scale-[0.98]"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreDemo}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-[#121E1A] border border-[#E0E7E3] dark:border-[#22362F] hover:border-[#087F5B] text-[#202B27] dark:text-[#ECF4F0] text-sm font-semibold transition-all active:scale-[0.98]"
                >
                  <span>Explore Platform</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#E0E7E3] dark:border-[#22362F] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#556660] dark:text-[#9EB5AA]">
                <span>12 real Kwara State hospitals</span>
                <span className="text-[#CBD6D0] dark:text-[#2D463D]" aria-hidden="true">·</span>
                <span>7 Nigerian languages</span>
                <span className="text-[#CBD6D0] dark:text-[#2D463D]" aria-hidden="true">·</span>
                <span>Built for patient-controlled access</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: EASE_PREMIUM }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#E0E7E3] dark:border-[#22362F] bg-[#DDF4E8] dark:bg-[#182722] shadow-xl shadow-[#083B2B]/8 aspect-[16/11] sm:aspect-[16/10]">
                <img
                  src={heroConsultationImg}
                  alt="Nigerian physician reviewing digital health records on a tablet with a patient"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#062118]/75 via-[#062118]/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-[#DDF4E8]">Emergency & Clinic Ready</p>
                    <p className="font-display text-sm sm:text-base font-bold leading-snug">
                      Original documents paired with clear local-language guidance.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works — Clean Editorial Band */}
        <section
          id="how-it-works"
          className="border-y border-[#E0E7E3] dark:border-[#22362F] bg-white dark:bg-[#121E1A]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
            <SectionReveal className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC] mb-2">
                How VitalSprings Works
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] text-balance">
                Three steps from scattered papers to organised care.
              </h2>
            </SectionReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {[
                {
                  num: '01',
                  title: 'Upload & organise records',
                  body: 'Save PDFs, scans, and clear photos of laboratory results, prescriptions, imaging reports, and discharge notes inside your Health Vault.',
                  icon: FileText,
                },
                {
                  num: '02',
                  title: 'Understand with Vitality AI',
                  body: 'Ask Vitality to translate complex medical terminology into plain language across English, Yorùbá, Hausa, Nupe, Baatonum, Bokobaru, or Fulfulde.',
                  icon: Sparkles,
                },
                {
                  num: '03',
                  title: 'Share safely in emergencies',
                  body: 'Keep blood group, genotype, allergies, medications, and next-of-kin details ready behind your printable VitalSprings QR health card.',
                  icon: QrCode,
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <SectionReveal
                    key={step.num}
                    delay={i * 0.08}
                    className="pt-6 border-t-2 border-[#DDF4E8] dark:border-[#22362F] flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC] tabular-nums">
                        {step.num}
                      </span>
                      <Icon className="h-5 w-5 text-[#40BFA0]" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#202B27] dark:text-[#ECF4F0]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#556660] dark:text-[#9EB5AA]">
                      {step.body}
                    </p>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Feature Editorial Bands */}
        <section id="features" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-20 sm:space-y-28">
          {/* Band 1: Digital Health Records + Clinician Context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <SectionReveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-[#E0E7E3] dark:border-[#22362F] bg-[#DDF4E8] dark:bg-[#182722] aspect-[4/3]">
                <img
                  src={featureRecordsImg}
                  alt="Nigerian doctor and nurse reviewing a patient's organised digital health vault on a tablet"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                Personal Health Vault
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] text-balance">
                Every lab report and prescription preserved beside its plain-language summary.
              </h2>
              <p className="text-base text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                Clinicians always need the original document. VitalSprings keeps your authentic PDF
                or image untouched while extracting allergies, conditions, and medications you can
                review and approve before updating your profile.
              </p>
              <ul className="space-y-2.5 text-sm text-[#202B27] dark:text-[#ECF4F0]">
                {[
                  'One-click formatted PDF medical summary exports',
                  'Categorised vault with search, grid, and timeline views',
                  'Medication reminders and urgent care referral support via Vitality',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#087F5B] dark:text-[#40BFA0] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onExploreDemo}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
                >
                  <span>Try the patient vault</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <span className="text-[#CBD6D0] dark:text-[#2D463D]" aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onExploreClinician}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202B27] dark:text-[#ECF4F0] hover:text-[#087F5B]"
                >
                  <Stethoscope className="h-4 w-4" />
                  <span>Open clinician view</span>
                </button>
              </div>
            </SectionReveal>
          </div>

          {/* Band 2: Emergency Readiness & Family Care */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <SectionReveal className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                Family & Emergency Readiness
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] text-balance">
                Critical health context ready for the people caring for you.
              </h2>
              <p className="text-base text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                When a patient arrives at an emergency unit unable to speak, clinicians can scan
                their VitalSprings QR card to view allergies, blood group, genotype, active
                medications, and emergency contacts—with every access logged.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-3 border-t border-[#E0E7E3] dark:border-[#22362F]">
                <div>
                  <p className="font-mono text-2xl font-bold text-[#087F5B] dark:text-[#6CE0BC] tabular-nums">
                    112 / 199
                  </p>
                  <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-1">
                    One-tap Nigerian emergency numbers built into the app
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-[#087F5B] dark:text-[#6CE0BC] tabular-nums">
                    QR + ID
                  </p>
                  <p className="text-xs text-[#556660] dark:text-[#9EB5AA] mt-1">
                    Printable card that links straight to authorised care view
                  </p>
                </div>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#087F5B] hover:bg-[#075941] text-white text-sm font-semibold transition-colors"
                >
                  <span>Create your health card</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#E0E7E3] dark:border-[#22362F] bg-[#DDF4E8] dark:bg-[#182722] aspect-[4/3]">
                <img
                  src={featureFamilyImg}
                  alt="Nigerian mother holding her smiling child during a clinic checkup with a paediatrician"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Authentic Nigerian Healthcare Visual Showcase */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-16 sm:pb-24 space-y-8">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                Healthcare Across Nigeria
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] text-balance">
                Built around the people, clinics, and moments that matter.
              </h2>
            </div>
            <p className="text-sm text-[#556660] dark:text-[#9EB5AA] max-w-sm">
              From diagnostic labs and community pharmacies to maternity care and emergency teams,
              VitalSprings keeps every step connected.
            </p>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                src: diagnosticLabImg,
                alt: 'Nigerian female medical laboratory scientist examining a slide under a microscope',
                label: 'Diagnostic Labs',
                caption: 'Understand blood counts and pathology reports in plain language.',
              },
              {
                src: pharmacyCareImg,
                alt: 'Nigerian pharmacist explaining medication dosage to a smiling patient',
                label: 'Pharmacy Care',
                caption: 'Track active prescriptions and set daily medication reminders.',
              },
              {
                src: maternalCheckupImg,
                alt: 'Nigerian nurse measuring blood pressure of a smiling expectant mother',
                label: 'Maternal & Clinic Visits',
                caption: 'Keep antenatal notes, visits, and wellness checks in one place.',
              },
              {
                src: emergencyTeamImg,
                alt: 'Nigerian doctors and nurse ready outside a teaching hospital with an ambulance',
                label: 'Emergency Readiness',
                caption: 'Share allergies, blood group, and contacts instantly via QR.',
              },
            ].map((item, idx) => (
              <SectionReveal key={item.label} delay={idx * 0.06} className="group space-y-3">
                <div className="rounded-2xl overflow-hidden border border-[#E0E7E3] dark:border-[#22362F] bg-[#DDF4E8] dark:bg-[#182722] aspect-[4/3]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-[#202B27] dark:text-[#ECF4F0]">
                    {item.label}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#556660] dark:text-[#9EB5AA]">
                    {item.caption}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </section>

        {/* Hospital Discovery Section */}
        <section
          id="hospitals"
          className="border-y border-[#E0E7E3] dark:border-[#22362F] bg-[#EEF8F2] dark:bg-[#101C18]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <SectionReveal className="lg:col-span-5 space-y-5">
                <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                  Kwara State Hospital Directory
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] text-balance">
                  Real hospitals, phone lines, and services near you.
                </h2>
                <p className="text-sm sm:text-base text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                  Locate teaching hospitals, general hospitals, specialist centres, and 24-hour
                  clinics across Ilorin, Offa, Omu-Aran, Jebba, and Lafiagi with verified contact
                  numbers and direct map directions.
                </p>
                <div className="rounded-2xl overflow-hidden border border-[#BFE8D4] dark:border-[#22362F] aspect-[16/10] bg-white dark:bg-[#121E1A]">
                  <img
                    src={featureHospitalImg}
                    alt="Modern Nigerian teaching hospital exterior surrounded by palms in morning light"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </SectionReveal>

              <div className="lg:col-span-7 divide-y divide-[#CFE4D9] dark:divide-[#22362F] border-t border-b border-[#CFE4D9] dark:border-[#22362F]">
                {FEATURE_HOSPITALS.map((centre, i) => (
                  <SectionReveal
                    key={centre.id}
                    delay={i * 0.05}
                    className="py-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-medium text-[#087F5B] dark:text-[#6CE0BC]">
                        {centre.type} · {centre.lga}, {centre.state}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
                        {centre.name}
                      </h3>
                      <p className="text-sm text-[#556660] dark:text-[#9EB5AA]">
                        {centre.services.slice(0, 4).join(' · ')}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-[#202B27] dark:text-[#ECF4F0]">
                        <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                          <Phone className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                          {centre.phone}
                        </span>
                        <span className="text-[#556660] dark:text-[#9EB5AA]">{centre.hours}</span>
                      </div>
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${centre.name}, ${centre.address}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline whitespace-nowrap shrink-0"
                    >
                      <Building2 className="h-3.5 w-3.5" />
                      <span>Directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </SectionReveal>
                ))}

                <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-[#556660] dark:text-[#9EB5AA]">
                    Showing 4 of {HEALTHCARE_CENTRES.length} Kwara State healthcare centres
                  </span>
                  <button
                    type="button"
                    onClick={onExploreDemo}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC] hover:underline"
                  >
                    <span>Browse full directory</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust, Privacy & Multilingual Accessibility */}
        <section id="trust" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-22">
          <SectionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-[#087F5B] dark:text-[#6CE0BC]">
                Built for Trust & Inclusion
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B27] dark:text-[#ECF4F0] text-balance">
                Healthcare information should speak your language.
              </h2>
              <p className="text-sm sm:text-base text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                From the interface to AI explanations of lab reports, VitalSprings supports seven
                languages spoken across Kwara State and Nigeria.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2.5 pt-5 border-t border-[#E0E7E3] dark:border-[#22362F]">
                <Globe className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0]" />
                <h3 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
                  7 Supported Languages
                </h3>
                <p className="text-sm text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                  {LANGUAGE_OPTIONS.map((l) => l.label).join(' · ')}
                </p>
              </div>
              <div className="space-y-2.5 pt-5 border-t border-[#E0E7E3] dark:border-[#22362F]">
                <ShieldCheck className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0]" />
                <h3 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
                  Patient-Approved Profiles
                </h3>
                <p className="text-sm text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                  AI-extracted allergies, conditions, and medications never overwrite your record
                  until you review and approve them.
                </p>
              </div>
              <div className="space-y-2.5 pt-5 border-t border-[#E0E7E3] dark:border-[#22362F]">
                <QrCode className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0]" />
                <h3 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
                  Audited Clinician Access
                </h3>
                <p className="text-sm text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                  Clinician logins support email verification and record every QR lookup inside the
                  access log.
                </p>
              </div>
              <div className="space-y-2.5 pt-5 border-t border-[#E0E7E3] dark:border-[#22362F]">
                <Sparkles className="h-5 w-5 text-[#087F5B] dark:text-[#40BFA0]" />
                <h3 className="font-display text-lg font-bold text-[#202B27] dark:text-[#ECF4F0]">
                  Vitality AI Safety First
                </h3>
                <p className="text-sm text-[#556660] dark:text-[#9EB5AA] leading-relaxed">
                  Educational explanations only—never diagnoses. Serious symptoms prompt immediate
                  referral to qualified Nigerian hospitals and doctors.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Closing Conversion Band */}
          <SectionReveal className="mt-16 rounded-2xl bg-[#083B2B] text-white px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
                Start organising your medical history today.
              </h2>
              <p className="text-sm sm:text-base text-[#DDF4E8]/90">
                Create a patient or clinician account, or explore VitalSprings instantly using a
                demo profile.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#DDF4E8] text-[#083B2B] text-sm font-semibold transition-colors"
              >
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 hover:bg-white/10 text-white text-sm font-semibold transition-colors"
              >
                <span>Sign In</span>
              </button>
            </div>
          </SectionReveal>
        </section>
      </main>

      {/* Quiet Structured Footer */}
      <footer className="border-t border-[#E0E7E3] dark:border-[#22362F] bg-white dark:bg-[#0E1815]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <BrandMark size="sm" />
              <p className="text-xs text-[#556660] dark:text-[#9EB5AA] max-w-sm">
                Patient-centred digital health repository strengthening medical access and
                emergency readiness across Nigeria.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-1.5 text-xs text-[#556660] dark:text-[#9EB5AA]">
                <Globe className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0]" />
                <select
                  value={language}
                  onChange={(e) => onLanguageChange(e.target.value as AppLanguage)}
                  aria-label="Language"
                  className="bg-[#F8FAF7] dark:bg-[#182722] border border-[#E0E7E3] dark:border-[#22362F] rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#202B27] dark:text-[#ECF4F0]"
                >
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] text-xs font-medium text-[#202B27] dark:text-[#ECF4F0] hover:bg-[#EEF8F2] dark:hover:bg-[#182722] transition-colors"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#40BFA0]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#087F5B]" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-[#EDF2EE] dark:border-[#1E3129] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#556660] dark:text-[#9EB5AA]">
            <p>
              VitalSprings &amp; Vitality AI provide informational support only and do not replace
              qualified medical professionals.
            </p>
            <p className="font-mono tabular-nums shrink-0">
              Nigeria Emergency: 112 · 199
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
