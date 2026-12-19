export function formatDate(dateStr: string): string {
  if (!dateStr) return 'Not provided';
  const parsed = new Date(dateStr.length === 10 ? `${dateStr}T00:00:00` : dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(isoStr: string): string {
  if (!isoStr) return 'Not provided';
  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) return isoStr;
  return parsed.toLocaleString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function calculateAge(dob: string): string {
  if (!dob) return '—';
  const birth = new Date(`${dob}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return '—';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 ? `${age} yrs` : '—';
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'VS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function encodeQrPayload(qrIdentifier: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/?patient=${encodeURIComponent(qrIdentifier)}`;
  }
  return `/?patient=${encodeURIComponent(qrIdentifier)}`;
}

export function decodeQrPayload(raw: string): string | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;

  // Support full URLs or relative query links (e.g. https://.../?patient=vs-token-...)
  if (/^https?:\/\//i.test(cleaned) || cleaned.startsWith('/?')) {
    try {
      const parsed = new URL(
        cleaned,
        typeof window !== 'undefined' ? window.location.origin : 'https://vitalsprings.local',
      );
      const param = parsed.searchParams.get('patient')?.trim();
      if (param) return param;
      const pathMatch = parsed.pathname.match(/\/patient\/([^/]+)/i);
      if (pathMatch?.[1]) return decodeURIComponent(pathMatch[1]);
    } catch {
      // Fall through to legacy parsing
    }
  }

  if (cleaned.startsWith('vs:emergency:')) {
    return cleaned.slice('vs:emergency:'.length).trim() || null;
  }
  return cleaned;
}

export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function splitCommaItems(raw: string): string[] {
  return raw
    .split(/[,;\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function mergeUniqueItems(existing: string[], additions: string[]): string[] {
  const seen = new Set(existing.map((i) => i.trim().toLowerCase()));
  const next = [...existing];
  for (const item of additions) {
    const clean = item.trim();
    if (!clean) continue;
    if (!seen.has(clean.toLowerCase())) {
      seen.add(clean.toLowerCase());
      next.push(clean);
    }
  }
  return next;
}
