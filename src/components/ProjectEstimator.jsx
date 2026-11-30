import { useRef, useState } from 'react'
import { downloadAssessmentPdf } from '../utils/pdfAssessment'

const QUIZ_STEPS = [
  {
    id: 'platforms',
    question: 'What platforms are you launching first?',
    options: [
      'iPhone only',
      'iPhone first, Android later',
      'iOS and Android simultaneously',
    ],
  },
  {
    id: 'hardware',
    question: 'Does your app require Apple-specific hardware?',
    options: [
      'Yes (ARKit, LiDAR, HealthKit, Apple Intelligence)',
      'Maybe one or two standard device features',
      'No, standard cloud features only',
    ],
  },
  {
    id: 'performance',
    question: 'What are your core performance demands?',
    options: [
      'High performance',
      'Standard consumer UX with smooth scrolling',
      'Content-driven forms or business dashboards',
    ],
  },
  {
    id: 'timeline',
    question: 'What is your target market launch timeline?',
    options: ['6+ months', '3 to 6 months', 'Under 3 months'],
  },
]

function clampScore(value) {
  return Math.max(5, Math.min(99, value))
}

function calculateArchitectureScore(answers) {
  let native = 50
  let cross = 50

  if (answers.platforms === 'iPhone only') {
    native += 25
    cross -= 20
  } else if (answers.platforms === 'iPhone first, Android later') {
    native += 12
    cross += 8
  } else {
    native -= 14
    cross += 26
  }

  if (answers.hardware?.startsWith('Yes')) {
    native += 22
    cross -= 18
  } else if (answers.hardware?.startsWith('Maybe')) {
    native += 6
    cross += 6
  } else {
    native -= 8
    cross += 16
  }

  if (answers.performance === 'High performance') {
    native += 16
    cross -= 6
  } else if (answers.performance === 'Standard consumer UX with smooth scrolling') {
    native += 4
    cross += 10
  } else {
    native -= 8
    cross += 14
  }

  if (answers.timeline === '6+ months') {
    native += 8
    cross += 4
  } else if (answers.timeline === '3 to 6 months') {
    native += 2
    cross += 8
  } else {
    native -= 10
    cross += 16
  }

  const nativeScore = clampScore(native)
  const crossScore = clampScore(cross)
  const diff = nativeScore - crossScore

  let tier = 'review'
  if (diff >= 12) tier = 'native'
  else if (diff <= -12) tier = 'cross'

  return { native: nativeScore, cross: crossScore, tier }
}

const RECOMMENDATIONS = {
  native: {
    headline: 'Native iOS (Swift & SwiftUI) Recommended',
    summary:
      'Your hardware, performance, and platform priorities strongly favor a dedicated Native iOS architecture for maximum responsiveness and Apple ecosystem integration.',
  },
  cross: {
    headline: 'Cross-Platform (Flutter / React Native) Recommended',
    summary:
      'Your simultaneous multi-platform goals and launch timeline are ideal for a unified Cross-Platform codebase with near-native speed and faster time-to-market.',
  },
  review: {
    headline: 'Hybrid Architecture Review Recommended',
    summary:
      'Your requirements balance native capabilities with multi-platform reach. Our solution architects will help finalize the optimal core + native module split.',
  },
}

export default function ProjectEstimator() {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({})
  const [contact, setContact] = useState({
    full_name: '',
    email: '',
    company: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  const resultRef = useRef(null)

  const currentQuestion = step <= 4 ? QUIZ_STEPS[step - 1] : null

  function handleSelectOption(option) {
    if (!currentQuestion) return
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }))
    setError('')
  }

  function handleNext() {
    if (step <= 4 && !answers[currentQuestion.id]) {
      setError('Please select an answer to continue.')
      return
    }
    setError('')
    setStep((prev) => Math.min(5, prev + 1))
  }

  function handlePrevious() {
    setError('')
    setStep((prev) => Math.max(1, prev - 1))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const name = contact.full_name.trim()
    const email = contact.email.trim()

    if (!name || name.length > 120) {
      setError('Please enter your full name (max 120 characters).')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || email.length > 254 || !emailRegex.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubmitting(true)

    const scores = calculateArchitectureScore(answers)
    const recommendation = RECOMMENDATIONS[scores.tier]

    setTimeout(() => {
      if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: 'lead_submitted',
          formId: 'trevotek-architecture-quiz',
          recommendation: scores.tier,
          nativeScore: scores.native,
          crossScore: scores.cross,
        })
      }

      setResult({
        scores,
        recommendation,
        contact: {
          full_name: name,
          email,
          company: contact.company.trim(),
        },
      })
      setSubmitting(false)

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    }, 450)
  }

  function handleDownloadPDF() {
    if (!result) return
    downloadAssessmentPdf({
      contact: result.contact,
      scores: result.scores,
      recommendationTitle: result.recommendation.headline,
      recommendationSummary: result.recommendation.summary,
      answers,
      questions: QUIZ_STEPS,
    })
  }

  function handleReset() {
    setResult(null)
    setStep(1)
    setAnswers({})
    setContact({ full_name: '', email: '', company: '' })
    setError('')
  }

  return (
    <section id="estimator" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#f7f8fa] p-7 sm:p-12">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6d28d9]">
              Architecture &amp; Project Quiz
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.03em] text-[#131314] sm:text-4xl">
              Estimate Your Project
            </h2>
            {!result && (
              <p className="mt-2 text-sm text-[#5f6368]">
                Step {step} of 5 · Get an instant Native vs Cross-Platform
                architecture score
              </p>
            )}
          </div>

          {/* Progress Bar */}
          {!result && (
            <div className="mt-8 grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <div
                  key={num}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    num <= step
                      ? 'bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff]'
                      : 'bg-[#e5e7eb]'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Steps 1–4 */}
          {!result && step <= 4 && currentQuestion && (
            <div className="mt-8">
              <h3 className="text-lg font-bold text-[#131314] sm:text-xl">
                {currentQuestion.question}
              </h3>

              <div className="mt-5 space-y-3">
                {currentQuestion.options.map((option) => {
                  const selected = answers[currentQuestion.id] === option
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelectOption(option)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-5 py-4 text-left text-sm font-semibold transition-colors sm:text-[15px] ${
                        selected
                          ? 'bg-gradient-to-r from-[#2b4eff] to-[#9b2cff] text-white'
                          : 'bg-white text-[#1f1f1f] hover:bg-[#eef0f8]'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`h-4 w-4 rounded-full ${
                          selected ? 'bg-white' : 'bg-[#e5e7eb]'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              {error && (
                <p className="mt-4 text-sm font-medium text-[#dc2626]">{error}</p>
              )}

              <div className="mt-8 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrevious}
                  disabled={step === 1}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                    step === 1
                      ? 'cursor-not-allowed bg-[#eceef2] text-[#9ca3af]'
                      : 'cursor-pointer bg-white text-[#131314] hover:bg-[#e5e7eb]'
                  }`}
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="cursor-pointer rounded-full bg-[#131314] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gradient-to-r hover:from-[#2b4eff] hover:to-[#9b2cff]"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Contact Details & Submit */}
          {!result && step === 5 && (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <h3 className="text-lg font-bold text-[#131314] sm:text-xl">
                Where should we send your architecture report?
              </h3>

              <div>
                <label
                  htmlFor="quiz-full-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5f6368]"
                >
                  Full Name *
                </label>
                <input
                  id="quiz-full-name"
                  type="text"
                  required
                  maxLength={120}
                  value={contact.full_name}
                  onChange={(e) =>
                    setContact((prev) => ({ ...prev, full_name: e.target.value }))
                  }
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#6d28d9]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="quiz-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5f6368]"
                >
                  Email *
                </label>
                <input
                  id="quiz-email"
                  type="email"
                  required
                  maxLength={254}
                  value={contact.email}
                  onChange={(e) =>
                    setContact((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#6d28d9]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="quiz-company"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5f6368]"
                >
                  Company Name (Optional)
                </label>
                <input
                  id="quiz-company"
                  type="text"
                  maxLength={120}
                  value={contact.company}
                  onChange={(e) =>
                    setContact((prev) => ({ ...prev, company: e.target.value }))
                  }
                  placeholder="Your company name"
                  className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 text-sm text-[#131314] outline-none placeholder:text-[#9ca3af] focus:ring-2 focus:ring-[#6d28d9]/30"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-[#dc2626]">{error}</p>
              )}

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#131314] hover:bg-[#e5e7eb]"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer rounded-full bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] px-7 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send & View Result'}
                </button>
              </div>
            </form>
          )}

          {/* Post-Submit Inline Result & PDF Assessment */}
          {result && (
            <div ref={resultRef} className="mt-8 space-y-6">
              <div className="rounded-2xl bg-emerald-50 px-5 py-3 text-sm font-semibold text-[#047857]">
                Assessment submitted successfully
              </div>

              <div className="rounded-2xl bg-white p-6">
                <h3 className="text-xl font-bold text-[#131314] sm:text-2xl">
                  {result.recommendation.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5f6368]">
                  {result.recommendation.summary}
                </p>

                {/* Score Bars */}
                <div className="mt-6 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#131314]">
                      <span>Native iOS Fit</span>
                      <span>{result.scores.native} / 99</span>
                    </div>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#eef0f4]">
                      <div
                        style={{ width: `${result.scores.native}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#2b4eff] to-[#6d28d9] transition-all duration-700"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[#131314]">
                      <span>Cross-Platform Fit</span>
                      <span>{result.scores.cross} / 99</span>
                    </div>
                    <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-[#eef0f4]">
                      <div
                        style={{ width: `${result.scores.cross}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#6d28d9] to-[#9b2cff] transition-all duration-700"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submitted Answers Summary */}
              <div className="rounded-2xl bg-white p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#5f6368]">
                  Your Submitted Answers
                </div>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {QUIZ_STEPS.map((q) => (
                    <li key={q.id} className="text-[#444746]">
                      <span className="font-semibold text-[#131314]">
                        {q.question}
                      </span>{' '}
                      — {answers[q.id]}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadPDF}
                    className="cursor-pointer rounded-full bg-gradient-to-r from-[#2b4eff] via-[#6d28d9] to-[#9b2cff] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                  >
                    Download PDF Assessment
                  </button>
                  <a
                    href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`TREVOTEK Architecture Call — ${result.contact.full_name}`)}&add=aamirrr.khan5156%40gmail.com&location=Google+Meet&details=${encodeURIComponent(`Recommendation: ${result.recommendation.headline}\nNative iOS: ${result.scores.native}/99 | Cross-Platform: ${result.scores.cross}/99\nClient: ${result.contact.full_name} (${result.contact.email})`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#131314] px-6 py-3 text-sm font-semibold text-white hover:bg-[#2b2b2e]"
                  >
                    Book Google Meet →
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#131314] hover:bg-[#e5e7eb]"
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
