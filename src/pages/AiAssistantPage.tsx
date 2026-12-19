import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Send,
  Trash2,
  ShieldAlert,
  Loader2,
  RefreshCw,
  Pill,
  CalendarClock,
  Bell,
  Plus,
  CheckCircle2,
  Circle,
  PhoneCall,
  Navigation,
  Sparkles,
  AlertTriangle,
  X,
} from 'lucide-react';
import {
  AppLanguage,
  AppRoute,
  Appointment,
  ChatMessage,
  MedicalRecord,
  MedicationReminder,
  Patient,
} from '../types/models';
import { HEALTHCARE_CENTRES } from '../data/seedData';
import { UI_COPY } from '../data/i18n';
import { requestAssistantChat } from '../services/api';
import { formatDate } from '../utils/format';

interface AiAssistantPageProps {
  patient: Patient;
  records: MedicalRecord[];
  appointments: Appointment[];
  reminders: MedicationReminder[];
  language: AppLanguage;
  onSaveReminders: (next: MedicationReminder[]) => void;
  onNavigate?: (route: AppRoute) => void;
  onNotify?: (tone: 'success' | 'error' | 'info', message: string) => void;
}

const RED_FLAG_REGEX =
  /\b(chest pain|heart attack|can'?t breathe|difficulty breathing|shortness of breath|severe bleeding|heavy bleeding|unconscious|fainted|fainting|stroke|slurred speech|face droop|seizure|convulsion|anaphylax|severe allerg|throat swelling|suicid|kill myself|self[- ]harm|pregnancy bleeding|blood vomiting|coughing blood|passed out|severe headache|blurry vision|poison)\b/i;

const FREQ_OPTIONS: MedicationReminder['frequency'][] = [
  'Once daily',
  'Twice daily',
  'Three times daily',
  'As needed',
];

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function AiAssistantPage({
  patient,
  records,
  appointments,
  reminders,
  language,
  onSaveReminders,
  onNavigate,
  onNotify,
}: AiAssistantPageProps) {
  const copy = UI_COPY[language];
  const patientReminders = useMemo(
    () => reminders.filter((r) => r.patientId === patient.id),
    [reminders, patient.id],
  );
  const upcomingAppointments = useMemo(
    () =>
      appointments
        .filter((a) => a.status === 'upcoming')
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)),
    [appointments],
  );

  // Pick top 2 real 24/7 hospitals closest to patient's LGA (fallback to UITH & KWASUTH)
  const emergencyHospitals = useMemo(() => {
    const emergencyList = HEALTHCARE_CENTRES.filter((h) => h.emergencyUnit);
    const sameLga = emergencyList.filter(
      (h) => h.lga.toLowerCase() === patient.lga.toLowerCase(),
    );
    const others = emergencyList.filter(
      (h) => h.lga.toLowerCase() !== patient.lga.toLowerCase(),
    );
    return [...sameLga, ...others].slice(0, 2);
  }, [patient.lga]);

  const welcomeMessage =
    language === 'en'
      ? `Hi ${patient.fullName.split(' ')[0] || 'there'}! I'm **Vitality**, your VitalSprings health companion. I can explain your lab reports, remind you about your medications and upcoming appointments, and point you to real nearby hospitals whenever you need a doctor.`
      : copy.assistant.welcome;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: `welcome-${language}`,
      role: 'assistant',
      text: welcomeMessage.replace(/\*\*/g, ''),
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [showUrgentReferral, setShowUrgentReferral] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<'chat' | 'reminders'>('chat');

  // Add reminder form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newMedName, setNewMedName] = useState('');
  const [newDosage, setNewDosage] = useState('');
  const [newTime, setNewTime] = useState('08:00');
  const [newFreq, setNewFreq] = useState<MedicationReminder['frequency']>('Once daily');
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id.startsWith('welcome-')) {
        return [
          {
            id: `welcome-${language}`,
            role: 'assistant',
            text: welcomeMessage.replace(/\*\*/g, ''),
            timestamp: new Date().toISOString(),
          },
        ];
      }
      return prev;
    });
  }, [language, welcomeMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, showUrgentReferral]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    if (RED_FLAG_REGEX.test(trimmed)) {
      setShowUrgentReferral(true);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLastFailedPrompt(null);
    setLoading(true);

    try {
      const response = await requestAssistantChat({
        message: trimmed,
        history: messages,
        patient,
        records,
        appointments: upcomingAppointments,
        reminders: patientReminders.map((r) => ({
          ...r,
          takenToday: r.lastTakenDate === todayIso() ? r.takenToday : false,
        })),
        language,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: 'assistant',
          text: response.reply,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : copy.modal.aiUnavailable;
      setLastFailedPrompt(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: errMsg,
          timestamp: new Date().toISOString(),
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([
      {
        id: `welcome-${language}-${Date.now()}`,
        role: 'assistant',
        text: welcomeMessage.replace(/\*\*/g, ''),
        timestamp: new Date().toISOString(),
      },
    ]);
    setLastFailedPrompt(null);
    setShowUrgentReferral(false);
  };

  const handleAddReminder = (e: FormEvent) => {
    e.preventDefault();
    if (!newMedName.trim()) return;
    const item: MedicationReminder = {
      id: `rem-${Date.now()}`,
      patientId: patient.id,
      medicationName: newMedName.trim(),
      dosageNote: newDosage.trim() || 'Follow doctor prescription',
      timeOfDay: newTime || '08:00',
      frequency: newFreq,
      takenToday: false,
      enabled: true,
    };
    onSaveReminders([item, ...reminders]);
    setNewMedName('');
    setNewDosage('');
    setNewTime('08:00');
    setNewFreq('Once daily');
    setShowAddForm(false);
    onNotify?.('success', `Reminder saved for ${item.medicationName} at ${item.timeOfDay}.`);
  };

  const handleToggleTaken = (id: string) => {
    const today = todayIso();
    onSaveReminders(
      reminders.map((r) => {
        if (r.id !== id) return r;
        const alreadyTaken = r.lastTakenDate === today && r.takenToday;
        return {
          ...r,
          takenToday: !alreadyTaken,
          lastTakenDate: today,
        };
      }),
    );
  };

  const handleDeleteReminder = (id: string) => {
    onSaveReminders(reminders.filter((r) => r.id !== id));
    onNotify?.('info', 'Medication reminder removed.');
  };

  const handleEnableNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      onNotify?.('info', 'Browser notifications are not available on this device.');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        onNotify?.('success', 'Vitality reminders notifications enabled!');
        new Notification('Vitality · VitalSprings', {
          body: `You're all set! Reminders active for ${patientReminders.length} medication(s) and ${upcomingAppointments.length} visit(s).`,
        });
      } else {
        onNotify?.('info', 'Notification permission was declined. You can still view reminders here.');
      }
    } catch {
      onNotify?.('info', 'Could not enable browser alerts on this device.');
    }
  };

  const quickPrompts =
    language === 'en'
      ? [
          'Remind me of my medications today',
          'What are my upcoming appointments?',
          'Explain my latest lab report simply',
          'Which real hospital near me has emergency care?',
        ]
      : copy.assistant.starters;

  const takenCount = patientReminders.filter(
    (r) => r.lastTakenDate === todayIso() && r.takenToday,
  ).length;

  return (
    <div className="space-y-4">
      {/* Mobile view switcher */}
      <div className="lg:hidden flex items-center gap-1 p-1 bg-[#E9EEEC] rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setMobilePanel('chat')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
            mobilePanel === 'chat' ? 'bg-white text-[#087F5B] shadow-xs' : 'text-[#556660]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Chat with Vitality</span>
        </button>
        <button
          type="button"
          onClick={() => setMobilePanel('reminders')}
          className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
            mobilePanel === 'reminders' ? 'bg-white text-[#087F5B] shadow-xs' : 'text-[#556660]'
          }`}
        >
          <Bell className="h-3.5 w-3.5" />
          <span>Reminders ({patientReminders.length + upcomingAppointments.length})</span>
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Main Vitality Chat Panel */}
        <section
          className={`${
            mobilePanel === 'reminders' ? 'hidden lg:flex' : 'flex'
          } lg:col-span-8 flex-col h-[calc(100vh-13rem)] lg:h-[calc(100vh-8.8rem)] min-h-[500px] bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden`}
        >
          {/* Header strip */}
          <div className="px-5 py-3.5 border-b border-[#EDF2EE] flex items-center justify-between gap-3 bg-[#FAFCFB]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-9 w-9 rounded-xl bg-[#087F5B] text-[#40BFA0] flex items-center justify-center shrink-0">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold text-[#087F5B] truncate">
                  Vitality
                </h2>
                <p className="text-[11px] text-[#556660] truncate tabular-nums">
                  Connected to {patient.id} · {records.length} record(s) · {patientReminders.length}{' '}
                  drug reminder(s)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CFD9D4] bg-white text-xs font-medium text-[#556660] hover:text-[#202B27] whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.actions.clearChat}</span>
            </button>
          </div>

          {/* Safety disclaimer */}
          <div className="px-5 py-2.5 bg-[#EEF8F2] border-b border-[#E0E7E3] flex items-start gap-2 text-[11px] text-[#087F5B]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#087F5B]" />
            <span>
              Vitality explains health records, reminds you about medications and visits, and refers
              urgent cases to real hospitals. It never replaces a qualified doctor.
            </span>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#087F5B] text-white rounded-br-sm'
                      : msg.error
                        ? 'bg-[#FDF2F2] border border-[#F2C9C9] text-[#8F2424] rounded-bl-sm'
                        : 'bg-[#F4F7F5] border border-[#E2EAE5] text-[#202B27] rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                  {msg.error && lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={() => void sendMessage(lastFailedPrompt)}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#8F2424] text-white text-xs font-medium"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>{copy.assistant.retryMessage}</span>
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Instant Urgent Referral Card for serious symptoms */}
            {showUrgentReferral && (
              <div className="p-4 rounded-2xl bg-[#FDF2F2] border border-[#F2C9C9] space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 text-[#8F2424]">
                    <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold">
                        Serious symptom detected — seek immediate medical care
                      </p>
                      <p className="text-xs mt-0.5 leading-relaxed">
                        Please do not wait. Call emergency services or go straight to the nearest
                        24/7 hospital below.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowUrgentReferral(false)}
                    className="p-1 text-[#8F2424] hover:opacity-75"
                    aria-label="Dismiss referral card"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href="tel:112"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8F2424] text-white text-xs font-semibold"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Call 112 (Emergency)</span>
                  </a>
                  <a
                    href="tel:199"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#8F2424] text-[#8F2424] text-xs font-semibold bg-white"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Call 199</span>
                  </a>
                </div>

                <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                  {emergencyHospitals.map((h) => (
                    <div
                      key={h.id}
                      className="p-3 rounded-xl bg-white border border-[#F2C9C9] space-y-1.5"
                    >
                      <p className="text-xs font-bold text-[#202B27] leading-snug">{h.name}</p>
                      <p className="text-[11px] text-[#556660] leading-snug">{h.address}</p>
                      <div className="flex items-center gap-2 pt-1">
                        <a
                          href={`tel:${h.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#087F5B] hover:underline font-mono"
                        >
                          <PhoneCall className="h-3 w-3" />
                          <span>{h.phone}</span>
                        </a>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${h.name}, ${h.address}, ${h.state} State, Nigeria`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#087F5B] hover:underline ml-auto"
                        >
                          <Navigation className="h-3 w-3" />
                          <span>Map</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm px-4 py-3 bg-[#F4F7F5] border border-[#E2EAE5] text-sm text-[#556660]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#087F5B]" />
                  <span>Vitality is thinking...</span>
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-medium text-[#556660]">Try asking Vitality:</p>
                <div className="flex flex-wrap gap-2">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-3 py-2 rounded-xl border border-[#E0E7E3] bg-white hover:border-[#087F5B] hover:bg-[#EEF8F2] text-xs font-medium text-[#087F5B] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 sm:p-4 border-t border-[#E0E7E3] bg-white flex items-center gap-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Ask Vitality about your drugs, appointments, labs, or symptoms..."
              className="flex-1 h-11 px-4 rounded-xl border border-[#CFD9D4] bg-[#FAFCFB] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="h-11 px-4 sm:px-5 rounded-xl bg-[#087F5B] hover:bg-[#075941] disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">{copy.actions.send}</span>
            </button>
          </form>
        </section>

        {/* Right Panel: Medication & Appointment Reminders */}
        <aside
          className={`${
            mobilePanel === 'chat' ? 'hidden lg:block' : 'block'
          } lg:col-span-4 space-y-4`}
        >
          {/* Medication Reminders Card */}
          <section className="bg-white border border-[#E0E7E3] rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-[#202B27] flex items-center gap-1.5">
                  <Pill className="h-4 w-4 text-[#087F5B]" />
                  <span>Medication Reminders</span>
                </h3>
                <p className="text-[11px] text-[#556660] mt-0.5 tabular-nums">
                  {takenCount} of {patientReminders.length} marked taken today
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddForm((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EEF8F2] hover:bg-[#DDF4E8] text-[#087F5B] text-xs font-semibold"
              >
                {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                <span>{showAddForm ? 'Close' : 'Add'}</span>
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAddReminder}
                className="p-3.5 rounded-xl bg-[#FAFCFB] border border-[#E0E7E3] space-y-2.5"
              >
                <input
                  type="text"
                  required
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  placeholder="Medication name (e.g. Amlodipine 5mg)"
                  className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs"
                />
                <input
                  type="text"
                  value={newDosage}
                  onChange={(e) => setNewDosage(e.target.value)}
                  placeholder="Instructions (e.g. 1 tablet after meal)"
                  className="w-full h-9 px-3 rounded-lg border border-[#CFD9D4] text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="h-9 px-2.5 rounded-lg border border-[#CFD9D4] text-xs"
                  />
                  <select
                    value={newFreq}
                    onChange={(e) =>
                      setNewFreq(e.target.value as MedicationReminder['frequency'])
                    }
                    className="h-9 px-2 rounded-lg border border-[#CFD9D4] bg-white text-xs"
                  >
                    {FREQ_OPTIONS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full h-9 rounded-lg bg-[#087F5B] hover:bg-[#075941] text-white text-xs font-semibold"
                >
                  Save Reminder
                </button>
              </form>
            )}

            {patientReminders.length === 0 ? (
              <p className="text-xs text-[#556660] py-2">
                No medication reminders added yet. Add a drug above so Vitality can remind you.
              </p>
            ) : (
              <ul className="divide-y divide-[#EDF2EE]">
                {patientReminders.map((rem) => {
                  const taken = rem.lastTakenDate === todayIso() && rem.takenToday;
                  return (
                    <li
                      key={rem.id}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleTaken(rem.id)}
                        className="mt-0.5 text-[#087F5B] shrink-0"
                        aria-label={taken ? 'Mark as not taken' : 'Mark as taken today'}
                      >
                        {taken ? (
                          <CheckCircle2 className="h-4.5 w-4.5" />
                        ) : (
                          <Circle className="h-4.5 w-4.5 text-[#87978F]" />
                        )}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-xs font-semibold ${
                            taken ? 'line-through text-[#87978F]' : 'text-[#202B27]'
                          }`}
                        >
                          {rem.medicationName}
                        </p>
                        <p className="text-[11px] text-[#556660] tabular-nums">
                          {rem.timeOfDay} · {rem.frequency}
                        </p>
                        {rem.dosageNote && (
                          <p className="text-[11px] text-[#556660] mt-0.5">{rem.dosageNote}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteReminder(rem.id)}
                        className="p-1 text-[#87978F] hover:text-[#8F2424] shrink-0"
                        aria-label="Delete reminder"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <button
              type="button"
              onClick={() => void handleEnableNotifications()}
              className="w-full py-2 px-3 rounded-lg border border-[#CFD9D4] hover:border-[#087F5B] text-xs font-medium text-[#087F5B] inline-flex items-center justify-center gap-1.5"
            >
              <Bell className="h-3.5 w-3.5" />
              <span>Enable Browser Reminder Alerts</span>
            </button>
          </section>

          {/* Upcoming Appointment Reminders Card */}
          <section className="bg-white border border-[#E0E7E3] rounded-2xl p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#202B27] flex items-center gap-1.5">
              <CalendarClock className="h-4 w-4 text-[#087F5B]" />
              <span>Upcoming Visits</span>
            </h3>

            {upcomingAppointments.length === 0 ? (
              <p className="text-xs text-[#556660]">No upcoming appointments recorded.</p>
            ) : (
              <ul className="divide-y divide-[#EDF2EE]">
                {upcomingAppointments.slice(0, 4).map((apt) => (
                  <li key={apt.id} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                    <p className="text-xs font-semibold text-[#202B27]">{apt.title}</p>
                    <p className="text-[11px] text-[#087F5B] font-medium tabular-nums">
                      {formatDate(apt.date)} at {apt.time}
                    </p>
                    <p className="text-[11px] text-[#556660]">{apt.facility}</p>
                  </li>
                ))}
              </ul>
            )}

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('centres')}
                className="w-full py-2 px-3 rounded-lg bg-[#EEF8F2] hover:bg-[#DDF4E8] text-xs font-semibold text-[#087F5B]"
              >
                Browse Real Hospitals Near Me
              </button>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
