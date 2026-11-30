function escapePdfText(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ')
}

export function downloadAssessmentPdf({
  contact,
  scores,
  recommendationTitle,
  recommendationSummary,
  answers,
  questions,
}) {
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  const lines = [
    'TREVOTEK - Architecture & Project Assessment Report',
    `Date: ${dateStr}`,
    '----------------------------------------------------------------',
    `Prepared For: ${contact.full_name}`,
    `Email: ${contact.email}`,
    contact.company ? `Company: ${contact.company}` : 'Company: N/A',
    '----------------------------------------------------------------',
    `Recommendation: ${recommendationTitle}`,
    recommendationSummary,
    `Native iOS Fit Score: ${scores.native} / 99`,
    `Cross-Platform Fit Score: ${scores.cross} / 99`,
    '----------------------------------------------------------------',
    'Submitted Answers:',
    ...questions.map((q, idx) => `${idx + 1}. ${q.question} -> ${answers[q.id] ?? 'N/A'}`),
    '----------------------------------------------------------------',
    'Contact: info@trevotek.com | trevotek.com | Worldwide',
  ]

  const contentStream = [
    'BT',
    '/F1 11 Tf',
    '50 760 Td',
    '16 TL',
    ...lines.map((line, index) =>
      index === 0
        ? `(${escapePdfText(line)}) Tj`
        : `T* (${escapePdfText(line)}) Tj`
    ),
    'ET',
  ].join('\n')

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ]

  let pdf = '%PDF-1.4\n'
  const offsets = [0]

  for (const obj of objects) {
    offsets.push(pdf.length)
    pdf += obj
  }

  const xrefOffset = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  const blob = new Blob([pdf], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'trevotek-architecture-assessment.pdf'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
