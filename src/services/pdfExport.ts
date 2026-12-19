import { jsPDF } from 'jspdf';
import {
  AppLanguage,
  Appointment,
  MEDICAL_DISCLAIMER,
  MedicalRecord,
  Patient,
} from '../types/models';
import { UI_COPY } from '../data/i18n';
import { calculateAge, formatDate, formatDateTime } from '../utils/format';

const BRAND_FOREST: [number, number, number] = [17, 60, 43];
const BRAND_SPRING: [number, number, number] = [31, 138, 91];
const INK_DARK: [number, number, number] = [17, 28, 23];
const INK_MUTED: [number, number, number] = [82, 97, 90];
const BORDER_LIGHT: [number, number, number] = [223, 230, 226];
const SURFACE_MINT: [number, number, number] = [241, 248, 244];
const ALERT_RED_BG: [number, number, number] = [253, 242, 242];
const ALERT_RED_INK: [number, number, number] = [143, 36, 36];
const WARN_AMBER_BG: [number, number, number] = [253, 246, 233];
const WARN_AMBER_INK: [number, number, number] = [146, 64, 14];

function safeFilename(raw: string): string {
  return raw
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 60);
}

/**
 * Strips diacritics/unsupported glyphs cleanly for standard PDF Helvetica fonts
 * so Yorùbá, Hausa, Nupe, Baatonum, Bokobaru, and Fulfulde remain readable without garbling.
 */
function pdfSafeText(text: string): string {
  return String(text ?? '')
    .replace(/[•·]/g, '-')
    .replace(/[—–]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/→/g, '->')
    .replace(/₦/g, 'NGN ')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\x20-\x7E\n\t]/g, '');
}

function addPageFooter(doc: jsPDF, disclaimer: string) {
  const pageCount = doc.getNumberOfPages();
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.setLineWidth(0.3);
    doc.line(14, pageH - 18, pageW - 14, pageH - 18);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...INK_MUTED);
    const wrapped = doc.splitTextToSize(pdfSafeText(disclaimer), pageW - 48);
    doc.text(wrapped.slice(0, 2), 14, pageH - 13.5);

    doc.setFont('helvetica', 'bold');
    doc.text(`Page ${i} of ${pageCount}`, pageW - 14, pageH - 11.5, { align: 'right' });
  }
}

function ensureSpace(doc: jsPDF, y: number, needed: number, headerTitle: string): number {
  const pageH = doc.internal.pageSize.getHeight();
  if (y + needed <= pageH - 22) return y;

  doc.addPage();
  doc.setFillColor(...BRAND_FOREST);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 12, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(pdfSafeText(`VitalSprings - ${headerTitle}`), 14, 7.8);
  return 20;
}

function drawSectionHeading(doc: jsPDF, title: string, y: number): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...BRAND_FOREST);
  doc.text(pdfSafeText(title), 14, y);
  doc.setDrawColor(...BRAND_SPRING);
  doc.setLineWidth(0.6);
  doc.line(14, y + 1.8, 52, y + 1.8);
  doc.setDrawColor(...BORDER_LIGHT);
  doc.setLineWidth(0.25);
  doc.line(52, y + 1.8, doc.internal.pageSize.getWidth() - 14, y + 1.8);
  return y + 7;
}

function drawKeyValueRow(
  doc: jsPDF,
  pairs: Array<{ label: string; value: string }>,
  y: number,
  contentW: number,
): number {
  const colW = contentW / pairs.length;
  let maxH = 0;

  pairs.forEach((p, idx) => {
    const x = 14 + idx * colW;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...INK_MUTED);
    doc.text(pdfSafeText(p.label.toUpperCase()), x, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK_DARK);
    const wrapped = doc.splitTextToSize(pdfSafeText(p.value || '-'), colW - 6);
    doc.text(wrapped, x, y + 4.5);
    maxH = Math.max(maxH, wrapped.length * 4.2 + 5);
  });

  return y + maxH + 3;
}

export function exportPatientSummaryPdf(
  patient: Patient,
  records: MedicalRecord[],
  appointments: Appointment[],
  language: AppLanguage,
): void {
  const copy = UI_COPY[language];
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const contentW = pageW - 28;
  const headerSubtitle = 'Patient Medical Summary';

  // Branded top banner
  doc.setFillColor(...BRAND_FOREST);
  doc.rect(0, 0, pageW, 34, 'F');
  doc.setFillColor(...BRAND_SPRING);
  doc.rect(0, 34, pageW, 1.5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('VitalSprings', 14, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(210, 238, 224);
  doc.text('Digital Healthcare Summary - Kwara State & Nigeria', 14, 21.5);
  doc.text(`Generated: ${pdfSafeText(formatDateTime(new Date().toISOString()))}`, 14, 27.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(pdfSafeText(patient.id), pageW - 14, 15.5, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(210, 238, 224);
  doc.text(
    pdfSafeText(`Blood Group: ${patient.bloodGroup || 'Unknown'}${patient.genotype ? ` | ${patient.genotype}` : ''}`),
    pageW - 14,
    22,
    { align: 'right' },
  );

  let y = 44;

  // Patient demographics
  y = drawSectionHeading(doc, 'Patient Profile', y);
  y = drawKeyValueRow(
    doc,
    [
      { label: 'Full Name', value: patient.fullName },
      { label: 'Age / Date of Birth', value: `${calculateAge(patient.dateOfBirth)} yrs (${formatDate(patient.dateOfBirth)})` },
      { label: 'Gender', value: patient.gender },
    ],
    y,
    contentW,
  );
  y = drawKeyValueRow(
    doc,
    [
      { label: 'Phone', value: patient.phone },
      { label: 'Email', value: patient.email },
      { label: 'Location', value: `${patient.lga}, ${patient.state} State` },
    ],
    y,
    contentW,
  );
  if (patient.address) {
    y = drawKeyValueRow(
      doc,
      [{ label: 'Address', value: patient.address }],
      y,
      contentW,
    );
  }

  y += 2;

  // Emergency Alert Box (Allergies)
  y = ensureSpace(doc, y, 28, headerSubtitle);
  const allergyText =
    patient.allergies.length > 0 ? patient.allergies.join(', ') : 'No drug allergies recorded';
  doc.setFillColor(...(patient.allergies.length > 0 ? ALERT_RED_BG : SURFACE_MINT));
  const alertBorderColor: [number, number, number] = [242, 201, 201];
  doc.setDrawColor(...(patient.allergies.length > 0 ? alertBorderColor : BORDER_LIGHT));
  const allergyLines = doc.splitTextToSize(pdfSafeText(allergyText), contentW - 10);
  const boxH = 12 + allergyLines.length * 4.5;
  doc.roundedRect(14, y, contentW, boxH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...(patient.allergies.length > 0 ? ALERT_RED_INK : BRAND_FOREST));
  doc.text('KNOWN ALLERGIES', 19, y + 6);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(allergyLines, 19, y + 11.5);
  y += boxH + 6;

  // Clinical Snapshot
  y = ensureSpace(doc, y, 36, headerSubtitle);
  y = drawSectionHeading(doc, 'Clinical Summary & Emergency Contact', y);
  y = drawKeyValueRow(
    doc,
    [
      {
        label: 'Medical Conditions',
        value: patient.medicalConditions.length
          ? patient.medicalConditions.join(', ')
          : 'None recorded',
      },
      {
        label: 'Current Medications',
        value: patient.currentMedications.length
          ? patient.currentMedications.join(', ')
          : 'None recorded',
      },
    ],
    y,
    contentW,
  );
  y = drawKeyValueRow(
    doc,
    [
      { label: 'Emergency Contact', value: `${patient.emergencyContact.name} (${patient.emergencyContact.relationship})` },
      { label: 'Emergency Phone', value: patient.emergencyContact.phone },
    ],
    y,
    contentW,
  );

  y += 2;

  // Upcoming Appointments
  const upcoming = appointments
    .filter((a) => a.status === 'upcoming')
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  y = ensureSpace(doc, y, 26, headerSubtitle);
  y = drawSectionHeading(doc, `Upcoming Appointments (${upcoming.length})`, y);

  if (upcoming.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...INK_MUTED);
    doc.text('No upcoming appointments scheduled.', 14, y);
    y += 8;
  } else {
    doc.setFillColor(...SURFACE_MINT);
    doc.rect(14, y, contentW, 7, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...BRAND_FOREST);
    doc.text('Date & Time', 16, y + 4.7);
    doc.text('Visit', 56, y + 4.7);
    doc.text('Facility / Doctor', 120, y + 4.7);
    y += 9;

    upcoming.forEach((apt) => {
      y = ensureSpace(doc, y, 14, headerSubtitle);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...INK_DARK);
      doc.text(pdfSafeText(`${formatDate(apt.date)} ${apt.time}`), 16, y + 3.5);
      const titleLines = doc.splitTextToSize(pdfSafeText(apt.title), 60);
      doc.setFont('helvetica', 'bold');
      doc.text(titleLines, 56, y + 3.5);
      doc.setFont('helvetica', 'normal');
      const facText = `${apt.facility}${apt.doctorName ? ` - ${apt.doctorName}` : ''}`;
      const facLines = doc.splitTextToSize(pdfSafeText(facText), 74);
      doc.text(facLines, 120, y + 3.5);

      const rowH = Math.max(titleLines.length, facLines.length, 1) * 4.2 + 3;
      if (apt.notes) {
        doc.setFontSize(7.5);
        doc.setTextColor(...INK_MUTED);
        const noteLines = doc.splitTextToSize(pdfSafeText(`Note: ${apt.notes}`), contentW - 44);
        doc.text(noteLines, 56, y + rowH);
        y += noteLines.length * 3.6 + 2;
      }
      y += rowH;
      doc.setDrawColor(...BORDER_LIGHT);
      doc.setLineWidth(0.2);
      doc.line(14, y - 1, pageW - 14, y - 1);
      y += 2;
    });
  }

  y += 4;

  // Stored Medical Records
  const sortedRecords = [...records].sort((a, b) => b.reportDate.localeCompare(a.reportDate));
  y = ensureSpace(doc, y, 26, headerSubtitle);
  y = drawSectionHeading(doc, `Health Vault Records (${sortedRecords.length})`, y);

  if (sortedRecords.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...INK_MUTED);
    doc.text('No medical records uploaded yet.', 14, y);
  } else {
    sortedRecords.forEach((rec) => {
      y = ensureSpace(doc, y, 28, headerSubtitle);
      const statusLabel =
        rec.approvalStatus === 'verified'
          ? 'Verified by patient'
          : rec.approvalStatus === 'awaiting_approval'
            ? 'AI summary awaiting approval'
            : 'Original document only';

      doc.setDrawColor(...BORDER_LIGHT);
      doc.setFillColor(252, 253, 252);
      const recTitle =
        language !== 'en' && rec.translations?.[language]?.title
          ? rec.translations[language]!.title
          : rec.title;
      const summaryText = rec.aiSummary?.about
        ? doc.splitTextToSize(pdfSafeText(`Vitality summary: ${rec.aiSummary.about}`), contentW - 10)
        : [];
      const cardH = 14 + summaryText.length * 4 + (summaryText.length > 0 ? 2 : 0);

      doc.roundedRect(14, y, contentW, cardH, 2, 2, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...INK_DARK);
      doc.text(pdfSafeText(recTitle), 18, y + 6);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...INK_MUTED);
      doc.text(
        pdfSafeText(
          `${rec.category} | ${formatDate(rec.reportDate)}${rec.facilityName ? ` | ${rec.facilityName}` : ''} | ${statusLabel}`,
        ),
        18,
        y + 10.8,
      );

      if (summaryText.length > 0) {
        doc.setFontSize(8.2);
        doc.setTextColor(...INK_DARK);
        doc.text(summaryText, 18, y + 16);
      }

      y += cardH + 4;
    });
  }

  addPageFooter(doc, copy.disclaimers.medical || MEDICAL_DISCLAIMER);
  doc.save(`VitalSprings_Summary_${safeFilename(patient.fullName)}_${patient.id}.pdf`);
}

export function exportLabReportPdf(
  record: MedicalRecord,
  patient: Patient | undefined,
  language: AppLanguage,
): void {
  const copy = UI_COPY[language];
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const contentW = pageW - 28;
  const headerSubtitle = record.title;

  const translated = language !== 'en' ? record.translations?.[language] : undefined;
  const title = translated?.title || record.title;
  const reportText = translated?.text || record.originalFile.inlineText || '';

  // Header Banner
  doc.setFillColor(...BRAND_FOREST);
  doc.rect(0, 0, pageW, 32, 'F');
  doc.setFillColor(...BRAND_SPRING);
  doc.rect(0, 32, pageW, 1.5, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('VitalSprings', 14, 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(210, 238, 224);
  doc.text('Medical Report & Vitality Explanation', 14, 20.5);
  doc.text(`Exported: ${pdfSafeText(formatDateTime(new Date().toISOString()))}`, 14, 26.5);

  if (patient) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(255, 255, 255);
    doc.text(pdfSafeText(patient.fullName), pageW - 14, 14, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(210, 238, 224);
    doc.text(pdfSafeText(`${patient.id} | Blood: ${patient.bloodGroup || 'Unknown'}`), pageW - 14, 20.5, {
      align: 'right',
    });
  }

  let y = 42;

  // Report Metadata
  y = drawSectionHeading(doc, 'Document Details', y);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...INK_DARK);
  const titleLines = doc.splitTextToSize(pdfSafeText(title), contentW);
  doc.text(titleLines, 14, y);
  y += titleLines.length * 5.2 + 2;

  y = drawKeyValueRow(
    doc,
    [
      { label: 'Category', value: record.category },
      { label: 'Report Date', value: formatDate(record.reportDate) },
      { label: 'Facility', value: record.facilityName || 'Not specified' },
    ],
    y,
    contentW,
  );
  y = drawKeyValueRow(
    doc,
    [
      { label: 'Original File', value: record.originalFile.fileName },
      {
        label: 'Status',
        value:
          record.approvalStatus === 'verified'
            ? `Verified${record.verifiedAt ? ` (${formatDate(record.verifiedAt)})` : ''}`
            : record.approvalStatus === 'awaiting_approval'
              ? 'Awaiting patient review'
              : 'Unanalysed original',
      },
    ],
    y,
    contentW,
  );

  // Vitality AI Explanation
  if (record.aiSummary) {
    const summary = record.aiSummary;
    y += 2;
    y = ensureSpace(doc, y, 28, headerSubtitle);
    y = drawSectionHeading(doc, 'Vitality AI Explanation', y);

    // About box
    const aboutLines = doc.splitTextToSize(pdfSafeText(summary.about), contentW - 8);
    doc.setFillColor(...SURFACE_MINT);
    doc.setDrawColor(...BORDER_LIGHT);
    doc.roundedRect(14, y, contentW, aboutLines.length * 4.5 + 8, 2, 2, 'FD');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(...INK_DARK);
    doc.text(aboutLines, 18, y + 6);
    y += aboutLines.length * 4.5 + 13;

    // Key findings
    if (summary.keyFindings.length > 0) {
      y = ensureSpace(doc, y, 20, headerSubtitle);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...BRAND_FOREST);
      doc.text('Key Findings', 14, y);
      y += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...INK_DARK);
      summary.keyFindings.forEach((item) => {
        const lines = doc.splitTextToSize(pdfSafeText(`- ${item}`), contentW - 4);
        y = ensureSpace(doc, y, lines.length * 4.2 + 2, headerSubtitle);
        doc.text(lines, 16, y);
        y += lines.length * 4.2 + 1.5;
      });
      y += 3;
    }

    // Abnormal values table
    if (summary.abnormalValues && summary.abnormalValues.length > 0) {
      y = ensureSpace(doc, y, 26, headerSubtitle);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...BRAND_FOREST);
      doc.text('Flagged Laboratory Values', 14, y);
      y += 4.5;

      doc.setFillColor(...WARN_AMBER_BG);
      doc.rect(14, y, contentW, 7, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...WARN_AMBER_INK);
      doc.text('Test', 16, y + 4.7);
      doc.text('Result', 82, y + 4.7);
      doc.text('Reference Range', 114, y + 4.7);
      doc.text('Flag', 166, y + 4.7);
      y += 9;

      summary.abnormalValues.forEach((val) => {
        const nameLines = doc.splitTextToSize(pdfSafeText(val.name), 62);
        const noteLines = val.note
          ? doc.splitTextToSize(pdfSafeText(val.note), contentW - 6)
          : [];
        const needed = nameLines.length * 4 + noteLines.length * 3.6 + 6;
        y = ensureSpace(doc, y, needed, headerSubtitle);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(...INK_DARK);
        doc.text(nameLines, 16, y + 3);

        doc.setFont('helvetica', 'normal');
        doc.text(pdfSafeText(val.reportedValue), 82, y + 3);
        doc.setTextColor(...INK_MUTED);
        doc.text(pdfSafeText(val.referenceRange), 114, y + 3);

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...WARN_AMBER_INK);
        doc.text(pdfSafeText(val.flag), 166, y + 3);

        y += Math.max(nameLines.length, 1) * 4.2 + 1;
        if (noteLines.length > 0) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.8);
          doc.setTextColor(...INK_MUTED);
          doc.text(noteLines, 16, y + 2);
          y += noteLines.length * 3.6 + 2;
        }
        doc.setDrawColor(...BORDER_LIGHT);
        doc.setLineWidth(0.2);
        doc.line(14, y, pageW - 14, y);
        y += 3;
      });
      y += 2;
    }

    // Terms explained
    if (summary.termsExplained && summary.termsExplained.length > 0) {
      y = ensureSpace(doc, y, 22, headerSubtitle);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...BRAND_FOREST);
      doc.text('Medical Terms Explained', 14, y);
      y += 5;

      summary.termsExplained.forEach((t) => {
        const lines = doc.splitTextToSize(
          pdfSafeText(`${t.term}: ${t.explanation}`),
          contentW - 4,
        );
        y = ensureSpace(doc, y, lines.length * 4.2 + 2, headerSubtitle);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(...INK_DARK);
        doc.text(lines, 16, y);
        y += lines.length * 4.2 + 1.5;
      });
      y += 3;
    }

    // General meaning
    if (summary.generalMeaning) {
      y = ensureSpace(doc, y, 22, headerSubtitle);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...BRAND_FOREST);
      doc.text('What This Generally Means', 14, y);
      y += 5;
      const lines = doc.splitTextToSize(pdfSafeText(summary.generalMeaning), contentW);
      y = ensureSpace(doc, y, lines.length * 4.2 + 4, headerSubtitle);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...INK_DARK);
      doc.text(lines, 14, y);
      y += lines.length * 4.2 + 5;
    }

    // Questions for doctor
    if (summary.questionsForDoctor && summary.questionsForDoctor.length > 0) {
      y = ensureSpace(doc, y, 20, headerSubtitle);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...BRAND_FOREST);
      doc.text('Questions to Ask Your Doctor', 14, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(...INK_DARK);
      summary.questionsForDoctor.forEach((q) => {
        const lines = doc.splitTextToSize(pdfSafeText(`- ${q}`), contentW - 4);
        y = ensureSpace(doc, y, lines.length * 4.2 + 2, headerSubtitle);
        doc.text(lines, 16, y);
        y += lines.length * 4.2 + 1.5;
      });
      y += 3;
    }

    // Requiring professional review
    if (summary.requiringProfessionalReview && summary.requiringProfessionalReview.length > 0) {
      y = ensureSpace(doc, y, 20, headerSubtitle);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...BRAND_FOREST);
      doc.text('Items Requiring Professional Review', 14, y);
      y += 5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.6);
      doc.setTextColor(...INK_DARK);
      summary.requiringProfessionalReview.forEach((item) => {
        const lines = doc.splitTextToSize(pdfSafeText(`- ${item}`), contentW - 4);
        y = ensureSpace(doc, y, lines.length * 4.2 + 2, headerSubtitle);
        doc.text(lines, 16, y);
        y += lines.length * 4.2 + 1.5;
      });
      y += 3;
    }
  }

  // Original report text (preserved)
  if (reportText.trim()) {
    y = ensureSpace(doc, y, 26, headerSubtitle);
    y = drawSectionHeading(
      doc,
      translated ? 'Translated Report Text (Preserved Record)' : 'Original Report Text',
      y,
    );
    const lines = doc.splitTextToSize(pdfSafeText(reportText), contentW - 6);
    doc.setFont('courier', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...INK_DARK);

    lines.forEach((line: string) => {
      y = ensureSpace(doc, y, 6, headerSubtitle);
      doc.text(line, 16, y);
      y += 3.8;
    });
  }

  addPageFooter(doc, copy.disclaimers.medical || MEDICAL_DISCLAIMER);
  doc.save(`VitalSprings_Report_${safeFilename(record.title)}.pdf`);
}
