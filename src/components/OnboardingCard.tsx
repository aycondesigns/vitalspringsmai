import { FormEvent, useState } from 'react';
import { ArrowRight, LogOut, Stethoscope, User, AlertCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BLOOD_GROUPS, NIGERIAN_STATES, formatNigerianPhone } from '../data/ngLocations';
import { Patient } from '../types/models';
import { DoctorProfileDraft, PatientProfileDraft } from '../services/firebaseAuth';
import { generateQrIdentifier, generateVitalSpringsId } from '../services/storage';
import { splitCommaItems } from '../utils/format';

const DOCTOR_SPECIALTIES = [
  'Medical Officer',
  'Emergency Physician',
  'Family Physician',
  'Internal Medicine',
  'Paediatrician',
  'Obstetrics & Gynaecology',
  'Surgeon',
  'Registered Nurse',
  'Pharmacist',
  'Medical Laboratory Scientist',
];

interface OnboardingCardProps {
  defaultName: string;
  email: string;
  onCompleteDoctor: (draft: DoctorProfileDraft) => Promise<{ ok: boolean; error?: string }>;
  onCompletePatient: (draft: PatientProfileDraft) => Promise<{ ok: boolean; error?: string }>;
  onSignOut: () => Promise<void> | void;
}

export function OnboardingCard({
  defaultName,
  email,
  onCompleteDoctor,
  onCompletePatient,
  onSignOut,
}: OnboardingCardProps) {
  const [role, setRole] = useState<'patient' | 'doctor'>('doctor');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // Doctor state
  const [docFullName, setDocFullName] = useState(defaultName);
  const [docSpecialty, setDocSpecialty] = useState(DOCTOR_SPECIALTIES[0]);
  const [docOrganisation, setDocOrganisation] = useState('');
  const [docLicense, setDocLicense] = useState('');
  const [docPhone, setDocPhone] = useState('');
  const [docState, setDocState] = useState('Kwara');
  const [docLga, setDocLga] = useState('Ilorin South');

  // Patient state
  const [fullName, setFullName] = useState(defaultName);
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<Patient['gender']>('Female');
  const [phone, setPhone] = useState('');
  const [stateName, setStateName] = useState('Kwara');
  const [lga, setLga] = useState('Ilorin South');
  const [address, setAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactRelationship, setEmergencyContactRelationship] = useState('Family member');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  const [allergies, setAllergies] = useState('');
  const [medicalConditions, setMedicalConditions] = useState('');
  const [currentMedications, setCurrentMedications] = useState('');

  const docLgas = NIGERIAN_STATES[docState] ?? ['Other LGA'];
  const patLgas = NIGERIAN_STATES[stateName] ?? ['Other LGA'];

  const handleDoctorSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!docFullName.trim()) return setError('Please enter your full name.');
    if (!docOrganisation.trim()) return setError('Please enter your hospital or clinic name.');
    if (!docLicense.trim()) return setError('Please enter your MDCN or professional license ID.');
    if (!docPhone.trim() || docPhone.replace(/\D/g, '').length < 10) {
      return setError('Please enter a valid Nigerian phone number (e.g. 0803 123 4567).');
    }

    setBusy(true);
    const result = await onCompleteDoctor({
      fullName: docFullName.trim(),
      email,
      specialty: docSpecialty,
      organisation: docOrganisation.trim(),
      licenseLabel: docLicense.trim(),
      phone: formatNigerianPhone(docPhone.trim()),
      state: docState,
      lga: docLga,
    });
    setBusy(false);
    if (!result.ok) setError(result.error ?? 'Could not save your doctor profile.');
  };

  const handlePatientSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim()) return setError('Please enter your full name.');
    if (!dateOfBirth) return setError('Please select your date of birth.');
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      return setError('Please enter a valid Nigerian phone number (e.g. 0803 123 4567).');
    }
    if (!emergencyContactName.trim() || !emergencyContactPhone.trim()) {
      return setError('Please provide an emergency contact name and phone number.');
    }

    const vitalSpringsId = generateVitalSpringsId(stateName);
    setBusy(true);
    const result = await onCompletePatient({
      vitalSpringsId,
      qrIdentifier: generateQrIdentifier(vitalSpringsId),
      fullName: fullName.trim(),
      email,
      dateOfBirth,
      gender,
      phone: formatNigerianPhone(phone.trim()),
      address: address.trim() || `${lga}, ${stateName} State`,
      state: stateName,
      lga,
      bloodGroup: bloodGroup || 'Unknown',
      allergies: splitCommaItems(allergies),
      medicalConditions: splitCommaItems(medicalConditions),
      currentMedications: splitCommaItems(currentMedications),
      emergencyContactName: emergencyContactName.trim(),
      emergencyContactRelationship: emergencyContactRelationship.trim() || 'Family member',
      emergencyContactPhone: formatNigerianPhone(emergencyContactPhone.trim()),
    });
    setBusy(false);
    if (!result.ok) setError(result.error ?? 'Could not save your patient profile.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF7] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-white border border-[#E0E7E3] rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-[#087F5B] text-white px-6 py-5 flex items-center justify-between gap-3">
          <BrandMark inverted size="sm" />
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign out</span>
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#202B27]">
              Complete your VitalSprings profile
            </h1>
            <p className="text-sm text-[#556660] mt-1">
              Signed in as <strong className="text-[#202B27]">{email}</strong>. Choose your account
              type to finish setting up your stored profile.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setRole('doctor');
                setError('');
              }}
              className={`p-3.5 rounded-xl border text-left transition-colors flex items-center gap-2.5 ${
                role === 'doctor'
                  ? 'bg-[#EEF8F2] border-[#087F5B] ring-1 ring-[#087F5B] text-[#087F5B]'
                  : 'bg-white border-[#E0E7E3] text-[#556660] hover:text-[#202B27]'
              }`}
            >
              <Stethoscope className="h-4 w-4 shrink-0" />
              <div>
                <p className="text-sm font-semibold leading-tight">Doctor / Clinician</p>
                <p className="text-[11px] opacity-80">Hospital &amp; QR scanner</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setRole('patient');
                setError('');
              }}
              className={`p-3.5 rounded-xl border text-left transition-colors flex items-center gap-2.5 ${
                role === 'patient'
                  ? 'bg-[#EEF8F2] border-[#087F5B] ring-1 ring-[#087F5B] text-[#087F5B]'
                  : 'bg-white border-[#E0E7E3] text-[#556660] hover:text-[#202B27]'
              }`}
            >
              <User className="h-4 w-4 shrink-0" />
              <div>
                <p className="text-sm font-semibold leading-tight">Patient</p>
                <p className="text-[11px] opacity-80">Health Vault &amp; QR card</p>
              </div>
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FDF2F2] border border-[#F2C9C9] text-sm text-[#8F2424]"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {role === 'doctor' ? (
            <form onSubmit={handleDoctorSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Full name &amp; title *
                  </label>
                  <input
                    type="text"
                    required
                    value={docFullName}
                    onChange={(e) => setDocFullName(e.target.value)}
                    placeholder="Dr. Aisha Mohammed"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Specialty / Role *
                  </label>
                  <select
                    value={docSpecialty}
                    onChange={(e) => setDocSpecialty(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    {DOCTOR_SPECIALTIES.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    MDCN / License ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={docLicense}
                    onChange={(e) => setDocLicense(e.target.value)}
                    placeholder="MDCN/R/48219"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Hospital / Clinic / Organisation *
                  </label>
                  <input
                    type="text"
                    required
                    value={docOrganisation}
                    onChange={(e) => setDocOrganisation(e.target.value)}
                    placeholder="University of Ilorin Teaching Hospital"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={docPhone}
                    onChange={(e) => setDocPhone(e.target.value)}
                    placeholder="0803 123 4567"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">State *</label>
                  <select
                    value={docState}
                    onChange={(e) => {
                      const next = e.target.value;
                      setDocState(next);
                      setDocLga((NIGERIAN_STATES[next] ?? ['Other LGA'])[0]);
                    }}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    {Object.keys(NIGERIAN_STATES).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#202B27] mb-1">LGA *</label>
                  <select
                    value={docLga}
                    onChange={(e) => setDocLga(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    {docLgas.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full h-11 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{busy ? 'Saving profile...' : 'Save Doctor Profile & Continue'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <form onSubmit={handlePatientSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Date of birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as Patient['gender'])}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0803 123 4567"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Blood group
                  </label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    <option value="">Unknown / Select later</option>
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">State *</label>
                  <select
                    value={stateName}
                    onChange={(e) => {
                      const next = e.target.value;
                      setStateName(next);
                      setLga((NIGERIAN_STATES[next] ?? ['Other LGA'])[0]);
                    }}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    {Object.keys(NIGERIAN_STATES).map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">LGA *</label>
                  <select
                    value={lga}
                    onChange={(e) => setLga(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  >
                    {patLgas.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#202B27] mb-1">Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Optional residential address"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Emergency contact name *
                  </label>
                  <input
                    type="text"
                    required
                    value={emergencyContactName}
                    onChange={(e) => setEmergencyContactName(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Emergency contact phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={emergencyContactPhone}
                    onChange={(e) => setEmergencyContactPhone(e.target.value)}
                    placeholder="0803 123 4567"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={emergencyContactRelationship}
                    onChange={(e) => setEmergencyContactRelationship(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Allergies (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    placeholder="e.g. Penicillin"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Medical conditions
                  </label>
                  <input
                    type="text"
                    value={medicalConditions}
                    onChange={(e) => setMedicalConditions(e.target.value)}
                    placeholder="e.g. Hypertension"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202B27] mb-1">
                    Current medications
                  </label>
                  <input
                    type="text"
                    value={currentMedications}
                    onChange={(e) => setCurrentMedications(e.target.value)}
                    placeholder="e.g. Lisinopril 10mg"
                    className="w-full h-10 px-3 rounded-lg border border-[#CFD9D4] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F5B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full h-11 rounded-lg bg-[#087F5B] hover:bg-[#075941] disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{busy ? 'Saving profile...' : 'Save Patient Profile & Continue'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
