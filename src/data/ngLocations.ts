export const KWARA_LGAS = [
  'Ilorin South',
  'Ilorin West',
  'Ilorin East',
  'Asa',
  'Baruten',
  'Edu',
  'Ekiti',
  'Ifelodun',
  'Irepodun',
  'Isin',
  'Kaiama',
  'Moro',
  'Offa',
  'Oke Ero',
  'Oyun',
  'Pategi',
];

export const NIGERIAN_STATES: Record<string, string[]> = {
  Kwara: KWARA_LGAS,
  Lagos: ['Ikeja', 'Lagos Island', 'Eti-Osa', 'Surulere', 'Alimosho', 'Yaba', 'Ikorodu'],
  'FCT Abuja': ['Abuja Municipal (AMAC)', 'Bwari', 'Gwagwalada', 'Kuje', 'Kwali', 'Abaji'],
  Oyo: ['Ibadan North', 'Ibadan South-West', 'Ibadan North-East', 'Ogbomosho North', 'Oyo East'],
  Ogun: ['Abeokuta South', 'Abeokuta North', 'Ado-Odo/Ota', 'Sagamu', 'Ijebu Ode'],
  Kano: ['Kano Municipal', 'Nassarawa', 'Fagge', 'Tarauni', 'Gwale', 'Dala'],
  Rivers: ['Port Harcourt', 'Obio/Akpor', 'Eleme', 'Okrika', 'Ikwerre'],
  Enugu: ['Enugu North', 'Enugu South', 'Enugu East', 'Nsukka'],
  Kaduna: ['Kaduna North', 'Kaduna South', 'Zaria', 'Chikun'],
  Osun: ['Osogbo', 'Ife Central', 'Ilesa East', 'Ede North'],
  Niger: ['Chanchaga (Minna)', 'Bosso', 'Bida', 'Suleja'],
  Kogi: ['Lokoja', 'Okene', 'Idah', 'Kabba/Bunu'],
};

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

export function formatNigerianPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('234') && digits.length >= 13) {
    const local = digits.slice(3, 13);
    return `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6, 10)}`;
  }
  if (digits.startsWith('0') && digits.length === 11) {
    const local = digits.slice(1);
    return `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6, 10)}`;
  }
  return input;
}
