import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FolderHeart,
  FileSearch2,
  MessageSquareHeart,
  QrCode,
  Building2,
  PhoneCall,
  UserRound,
  ScanLine,
  Users,
  ClipboardList,
  LogOut,
  Menu,
  X,
  ArrowLeftRight,
  Globe,
  Moon,
  Sun,
} from 'lucide-react';
import {
  AppLanguage,
  AppRoute,
  HealthcareWorker,
  Patient,
  ThemeMode,
  UserRole,
} from '../types/models';
import { LANGUAGE_OPTIONS, UI_COPY } from '../data/i18n';
import { BrandMark } from './BrandMark';
import { Avatar } from './Avatar';
import { EASE_PREMIUM, PageTransition } from './MotionPrimitives';

interface AppShellProps {
  role: UserRole;
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  currentPatient?: Patient;
  currentWorker?: HealthcareWorker;
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSwitchRoleDemo: (targetRole: UserRole) => void;
  onSignOut: () => void;
  pageTitle: string;
  pageBreadcrumb?: string;
  headerAction?: ReactNode;
  children: ReactNode;
}

interface NavItem {
  id: AppRoute;
  label: string;
  icon: typeof LayoutDashboard;
  accent?: 'danger';
}

export function AppShell({
  role,
  activeRoute,
  onNavigate,
  currentPatient,
  currentWorker,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  onSwitchRoleDemo,
  onSignOut,
  pageTitle,
  pageBreadcrumb,
  headerAction,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const copy = UI_COPY[language];

  const navItems: NavItem[] =
    role === 'patient'
      ? [
          { id: 'dashboard', label: copy.nav.dashboard, icon: LayoutDashboard },
          { id: 'vault', label: copy.nav.vault, icon: FolderHeart },
          { id: 'explain', label: copy.nav.explain, icon: FileSearch2 },
          { id: 'assistant', label: copy.nav.assistant, icon: MessageSquareHeart },
          { id: 'qr-card', label: copy.nav.qrCard, icon: QrCode },
          { id: 'centres', label: copy.nav.centres, icon: Building2 },
          { id: 'emergency', label: copy.nav.emergency, icon: PhoneCall, accent: 'danger' },
          { id: 'profile', label: copy.nav.profile, icon: UserRound },
        ]
      : [
          { id: 'worker-overview', label: copy.nav.workerOverview, icon: LayoutDashboard },
          { id: 'worker-scanner', label: copy.nav.workerScanner, icon: ScanLine },
          { id: 'worker-patients', label: copy.nav.workerPatients, icon: Users },
          { id: 'worker-logs', label: copy.nav.workerLogs, icon: ClipboardList },
          { id: 'worker-centres', label: copy.nav.centres, icon: Building2 },
        ];

  const emergencyShortLabel: Record<AppLanguage, string> = {
    en: 'Emergency',
    yo: 'Pàjáwìrì',
    ha: 'Gaggawa',
    nup: 'Pàjáwìrì',
    bba: 'Kɑ̃rɑɑ',
    bqc: 'Pàjáwìrì',
    ff: 'Koolol',
  };

  const mobileTabs: NavItem[] =
    role === 'patient'
      ? [
          { id: 'dashboard', label: copy.nav.homeShort, icon: LayoutDashboard },
          { id: 'vault', label: copy.nav.vaultShort, icon: FolderHeart },
          { id: 'qr-card', label: copy.nav.qrShort, icon: QrCode },
          { id: 'emergency', label: emergencyShortLabel[language] ?? copy.nav.emergency, icon: PhoneCall, accent: 'danger' },
        ]
      : [
          { id: 'worker-overview', label: copy.nav.overviewShort, icon: LayoutDashboard },
          { id: 'worker-scanner', label: copy.nav.scanShort, icon: ScanLine },
          { id: 'worker-patients', label: copy.nav.patientsShort, icon: Users },
          { id: 'worker-logs', label: copy.nav.logsShort, icon: ClipboardList },
        ];

  const displayName =
    role === 'patient' ? (currentPatient?.fullName ?? 'Patient') : (currentWorker?.name ?? 'Clinician');
  const displaySub =
    role === 'patient' ? (currentPatient?.id ?? '') : (currentWorker?.role ?? 'Clinician');
  const displayAvatar = role === 'patient' ? currentPatient?.avatarUrl : currentWorker?.avatarUrl;

  const handleNavClick = (id: AppRoute) => {
    onNavigate(id);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAF7] text-[#202B27] dark:bg-[#0B1210] dark:text-[#ECF4F0] transition-colors">
      {/* Desktop Deep Forest Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[#083B2B] text-white border-r border-[#0E4A36]">
        <div className="h-16 px-5 flex items-center border-b border-white/10">
          <button
            type="button"
            onClick={() => handleNavClick(role === 'patient' ? 'dashboard' : 'worker-overview')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40BFA0] rounded-lg"
          >
            <BrandMark inverted size="sm" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Primary navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40BFA0] ${
                  active
                    ? 'text-white'
                    : item.accent === 'danger'
                      ? 'text-[#FCA5A5] hover:text-white hover:bg-red-500/20'
                      : 'text-white/75 hover:text-white hover:bg-white/8'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="desktop-nav-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 rounded-xl ${
                      item.accent === 'danger'
                        ? 'bg-red-600/85'
                        : 'bg-[#087F5B] shadow-sm shadow-black/15'
                    }`}
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 shrink-0 ${
                    active
                      ? 'text-[#DDF4E8]'
                      : item.accent === 'danger'
                        ? 'text-[#FCA5A5]'
                        : 'text-white/65'
                  }`}
                />
                <span className="relative z-10 truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-2.5">
          <button
            type="button"
            onClick={() => onSwitchRoleDemo(role === 'patient' ? 'worker' : 'patient')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-white/10 hover:bg-white/16 text-white transition-colors whitespace-nowrap active:scale-[0.98]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" />
            <span>{role === 'patient' ? copy.nav.switchToWorker : copy.nav.switchToPatient}</span>
          </button>

          <div className="flex items-center gap-2.5 px-2 py-1.5">
            <Avatar name={displayName} src={displayAvatar} size="sm" className="border-white/25" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{displayName}</p>
              <p className="text-[11px] text-[#DDF4E8]/75 font-mono truncate tabular-nums">
                {displaySub}
              </p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              title={copy.nav.signOut}
              aria-label={copy.nav.signOut}
              className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/12 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#062118]/55 backdrop-blur-[2px]"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              className="relative w-72 max-w-[85vw] bg-[#083B2B] text-white flex flex-col h-full shadow-2xl"
            >
              <div className="h-14 px-4 flex items-center justify-between border-b border-white/10">
                <BrandMark inverted size="sm" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 rounded-lg text-white/80 hover:bg-white/10"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? item.accent === 'danger'
                            ? 'bg-red-600/85 text-white'
                            : 'bg-[#087F5B] text-white'
                          : item.accent === 'danger'
                            ? 'text-[#FCA5A5] hover:bg-red-500/20'
                            : 'text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#DDF4E8]' : item.accent === 'danger' ? 'text-[#FCA5A5]' : 'text-white/65'
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="p-4 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs text-white/85">
                  <Globe className="h-4 w-4 shrink-0 text-[#40BFA0]" />
                  <select
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value as AppLanguage)}
                    aria-label={copy.labels.language}
                    className="bg-white/10 border border-white/20 rounded-lg px-2 py-1.5 text-xs text-white flex-1"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code} className="text-[#202B27]">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-white/10 hover:bg-white/16 text-white transition-colors"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5 text-[#FCD38D]" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                  <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onSwitchRoleDemo(role === 'patient' ? 'worker' : 'patient');
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium bg-white/12 text-white"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  <span>{role === 'patient' ? copy.nav.switchToWorker : copy.nav.switchToPatient}</span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium border border-white/20 text-white/90 hover:bg-white/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>{copy.nav.signOut}</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 dark:bg-[#121E1A]/95 backdrop-blur-md border-b border-[#E0E7E3] dark:border-[#22362F] px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#087F5B] dark:text-[#6CE0BC] hover:bg-[#EEF8F2] dark:hover:bg-[#182722]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              {pageBreadcrumb && (
                <p className="hidden sm:block text-[11px] font-medium text-[#556660] dark:text-[#9EB5AA] leading-none mb-0.5 truncate">
                  {pageBreadcrumb}
                </p>
              )}
              <h1 className="text-[16px] lg:text-[18px] font-display font-bold text-[#202B27] dark:text-[#ECF4F0] leading-tight truncate">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="h-9 w-9 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] bg-white dark:bg-[#182722] hover:bg-[#EEF8F2] dark:hover:bg-[#1C2E27] text-[#087F5B] dark:text-[#6CE0BC] inline-flex items-center justify-center transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#FBBF24]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="hidden sm:flex items-center gap-1.5 px-2.5 h-9 rounded-lg border border-[#E0E7E3] dark:border-[#22362F] bg-white dark:bg-[#182722] text-xs text-[#556660] dark:text-[#9EB5AA]">
              <Globe className="h-3.5 w-3.5 text-[#087F5B] dark:text-[#40BFA0] shrink-0" aria-hidden="true" />
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as AppLanguage)}
                aria-label={copy.labels.language}
                className="bg-transparent border-0 text-xs font-medium text-[#202B27] dark:text-[#ECF4F0] pr-1 py-1 rounded focus-visible:outline-none cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            {headerAction}
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1220px] mx-auto px-4 lg:px-8 py-5 lg:py-7 pb-24 lg:pb-10">
          <PageTransition routeKey={activeRoute}>{children}</PageTransition>
        </main>
      </div>

      {/* Compact Mobile Bottom Nav with Direct Emergency Access */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-white/95 dark:bg-[#121E1A]/95 backdrop-blur-md border-t border-[#E0E7E3] dark:border-[#22362F] grid grid-cols-4 px-1"
        aria-label="Mobile quick navigation"
      >
        {mobileTabs.map((item) => {
          const Icon = item.icon;
          const active = activeRoute === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                active
                  ? item.accent === 'danger'
                    ? 'text-[#B91C1C] dark:text-[#FCA5A5]'
                    : 'text-[#087F5B] dark:text-[#6CE0BC]'
                  : item.accent === 'danger'
                    ? 'text-[#991B1B]/80 dark:text-[#FCA5A5]/80'
                    : 'text-[#556660] dark:text-[#9EB5AA]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-tab-active"
                  transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                  className={`absolute top-0 inset-x-4 h-[2.5px] rounded-b-full ${
                    item.accent === 'danger' ? 'bg-[#B91C1C]' : 'bg-[#087F5B] dark:bg-[#40BFA0]'
                  }`}
                />
              )}
              <Icon className="h-5 w-5" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
