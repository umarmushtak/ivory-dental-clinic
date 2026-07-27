'use client'

import { useState } from 'react'
import {
  Sparkles,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Shield,
  Stethoscope,
  Smile,
  Activity,
  HeartPulse,
} from 'lucide-react'

interface TreatmentAdvisorProps {
  onOpenBooking?: (service?: string, doctor?: string) => void
}

interface DiagnosisResult {
  treatment: string
  doctor: string
  urgency: 'High (Immediate Triage)' | 'Medium (Within 48h)' | 'Low (Elective Care)'
  urgencyColor: string
  duration: string
  confidence: number
  nextStep: string
  summary: string
  features: string[]
}

const PRIMARY_PROBLEMS = [
  {
    id: 'pain',
    title: 'Tooth Pain',
    description: 'Sharp, dull, or throbbing pain in tooth or jaw',
    icon: Activity,
    followUps: [
      { id: 'sharp', label: 'Sharp pain with hot/cold sensitivity', severity: 'medium' },
      { id: 'constant', label: 'Constant throbbing pain keeping me awake', severity: 'high' },
      { id: 'chewing', label: 'Discomfort only when biting down or chewing', severity: 'medium' },
    ],
  },
  {
    id: 'gums',
    title: 'Bleeding Gums',
    description: 'Redness, swelling, or bleeding during brushing',
    icon: HeartPulse,
    followUps: [
      { id: 'brushing', label: 'Bleeding only while brushing/flossing', severity: 'medium' },
      { id: 'spontaneous', label: 'Spontaneous bleeding or sore tender gums', severity: 'high' },
      { id: 'receding', label: 'Gums shrinking/receding with loose feeling', severity: 'high' },
    ],
  },
  {
    id: 'missing',
    title: 'Missing Tooth',
    description: 'Gap from extracted or missing permanent tooth',
    icon: Stethoscope,
    followUps: [
      { id: 'recent', label: 'Recently extracted or knocked out', severity: 'high' },
      { id: 'longterm', label: 'Missing for several months or years', severity: 'medium' },
      { id: 'multiple', label: 'Multiple missing teeth in same region', severity: 'medium' },
    ],
  },
  {
    id: 'breath',
    title: 'Bad Breath',
    description: 'Persistent odor or unpleasant taste in mouth',
    icon: Smile,
    followUps: [
      { id: 'persistent', label: 'Persistent daily despite regular brushing', severity: 'medium' },
      { id: 'coated', label: 'Accompanied by coated tongue & dry mouth', severity: 'low' },
      { id: 'occasional', label: 'Occasional odor after specific foods', severity: 'low' },
    ],
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    description: 'Yellowing, dullness, or staining from coffee/tea',
    icon: Sparkles,
    followUps: [
      { id: 'event', label: 'Upcoming event / urgent maximum brightness', severity: 'low' },
      { id: 'stains', label: 'Deep stains from coffee, wine, or smoking', severity: 'low' },
      { id: 'sensitive', label: 'Desire gentle whitening for sensitive enamel', severity: 'low' },
    ],
  },
  {
    id: 'broken',
    title: 'Broken Tooth',
    description: 'Chipped, cracked, or fractured tooth structure',
    icon: Shield,
    followUps: [
      { id: 'sharp_edge', label: 'Sharp broken piece with nerve sensitivity', severity: 'high' },
      { id: 'minor_chip', label: 'Minor chip on front tooth edge, no pain', severity: 'low' },
      { id: 'old_filling', label: 'Broken old filling or fractured crown', severity: 'medium' },
    ],
  },
  {
    id: 'crooked',
    title: 'Crooked Teeth',
    description: 'Overlapping, uneven gaps, or bite misalignments',
    icon: Zap,
    followUps: [
      { id: 'invisible', label: 'Want completely invisible discreet aligners', severity: 'low' },
      { id: 'overbite', label: 'Overbite / crowding causing bite difficulty', severity: 'medium' },
      { id: 'fast', label: 'Seeking fastest possible alignment path', severity: 'low' },
    ],
  },
]

export function TreatmentAdvisor({ onOpenBooking }: TreatmentAdvisorProps) {
  const [selectedProblem, setSelectedProblem] = useState<string | null>(null)
  const [selectedFollowUp, setSelectedFollowUp] = useState<string | null>(null)
  const [result, setResult] = useState<DiagnosisResult | null>(null)

  const handleProblemSelect = (id: string) => {
    setSelectedProblem(id)
    setSelectedFollowUp(null)
    setResult(null)
  }

  const handleDiagnose = (followUpId: string) => {
    setSelectedFollowUp(followUpId)
    const problemObj = PRIMARY_PROBLEMS.find((p) => p.id === selectedProblem)
    if (!problemObj) return

    let diagnosis: DiagnosisResult

    switch (selectedProblem) {
      case 'pain':
        if (followUpId === 'constant') {
          diagnosis = {
            treatment: 'Micro-Root Canal Therapy & Ceramic Crown',
            doctor: 'Dr. Elias Thorn',
            urgency: 'High (Immediate Triage)',
            urgencyColor: 'bg-red-500/20 text-red-400 border-red-500/40',
            duration: '90 min',
            confidence: 98,
            nextStep: 'Immediate priority triage consultation & 3D micro-scan',
            summary:
              'Constant throbbing pain indicates acute pulp inflammation or deep nerve damage. Micro-root canal treatment under high-magnification microscope eliminates infection while conserving 95% of natural tooth structure.',
            features: [
              'Painless localized micro-anesthesia',
              'Microscopic 3D root canal disinfection',
              'CEREC same-day protective porcelain crown placement',
            ],
          }
        } else {
          diagnosis = {
            treatment: 'Same-Day CEREC Ceramic Crown / Restoration',
            doctor: 'Dr. Elias Thorn',
            urgency: 'Medium (Within 48h)',
            urgencyColor: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
            duration: '60 min',
            confidence: 94,
            nextStep: 'Schedule intraoral evaluation & tooth vitality check',
            summary:
              'Sharp sensitivity to hot/cold or chewing discomfort often stems from micro-fractures or enamel breakdown. Precision ceramic bonding or custom crowns shield the underlying nerve.',
            features: [
              'CAD/CAM Swiss ceramic precision milling',
              'Single-visit restoration completion',
              'Thermal insulation layer for total comfort',
            ],
          }
        }
        break

      case 'gums':
        diagnosis = {
          treatment: 'Laser Periodontal Hygiene & Deep Scaling',
          doctor: 'Dr. Elias Thorn',
          urgency: followUpId === 'spontaneous' || followUpId === 'receding' ? 'High (Immediate Triage)' : 'Medium (Within 48h)',
          urgencyColor:
            followUpId === 'spontaneous' || followUpId === 'receding'
              ? 'bg-red-500/20 text-red-400 border-red-500/40'
              : 'bg-amber-500/20 text-amber-400 border-amber-500/40',
          duration: '60 min',
          confidence: 96,
          nextStep: 'Book comprehensive periodontal mapping & ultrasonic detox',
          summary:
            'Bleeding and inflamed gums are signs of periodontal bacterial biofilm accumulation. Our painless laser hygiene protocol cleans subgingival pockets and restores gum attachment.',
          features: [
            'Non-surgical laser decontamination',
            'Ultrasonic painless scaling',
            'Enamel-safe fluoride varnish seal',
          ],
        }
        break

      case 'missing':
        diagnosis = {
          treatment: 'Swiss Straumann Titanium & Zirconia Implant',
          doctor: 'Dr. Marcus Vale',
          urgency: 'Medium (Within 48h)',
          urgencyColor: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
          duration: '120 min',
          confidence: 99,
          nextStep: 'Schedule 3D CBCT Implant Scan & Surgical Blueprint',
          summary:
            'A missing tooth leads to bone resorption and shifting of adjacent teeth. Swiss Straumann implants integrate permanently with jawbone tissue, restoring 100% natural bite force and appearance.',
          features: [
            '3D CBCT guided computer surgical placement',
            'Swiss Straumann lifetime titanium guarantee',
            'Handcrafted ceramic crown matching surrounding teeth',
          ],
        }
        break

      case 'breath':
        diagnosis = {
          treatment: 'Oral Microbiome Detox & Ultrasonic Scaling',
          doctor: 'Dr. Sofia Dante',
          urgency: 'Low (Elective Care)',
          urgencyColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
          duration: '45 min',
          confidence: 92,
          nextStep: 'Reserve 45-minute hygiene detox session',
          summary:
            'Persistent bad breath is typically caused by anaerobic bacterial colonies lodged in hard-to-reach sulcus spaces. Our multi-stage oral detox flushes out debris and restores healthy oral flora.',
          features: [
            'Ultrasonic biofilm removal',
            'Antiseptic oxygenation rinse',
            'Personalized home maintenance prescription',
          ],
        }
        break

      case 'whitening':
        diagnosis = {
          treatment: 'Painless Laser Teeth Whitening',
          doctor: 'Dr. Sofia Dante',
          urgency: 'Low (Elective Care)',
          urgencyColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
          duration: '60 min',
          confidence: 99,
          nextStep: 'Reserve 60-Minute Laser Whitening Session',
          summary:
            'Achieve up to 8 shades brighter in a single session. Our proprietary cold-light laser whitening technology breaks down stubborn coffee, wine, and age stains without sensitivity.',
          features: [
            'Zero thermal sensitivity formula',
            'Up to 8 shades lighter in 60 minutes',
            'Includes custom home touch-up kit',
          ],
        }
        break

      case 'broken':
        if (followUpId === 'sharp_edge') {
          diagnosis = {
            treatment: 'CEREC Same-Day Ceramic Crown & Nerve Shield',
            doctor: 'Dr. Elias Thorn',
            urgency: 'High (Immediate Triage)',
            urgencyColor: 'bg-red-500/20 text-red-400 border-red-500/40',
            duration: '90 min',
            confidence: 97,
            nextStep: 'Book priority emergency tooth restoration',
            summary:
              'A fractured tooth with sharp edges or nerve exposure requires urgent seal and stabilization to prevent infection and restore functional chewing surface.',
            features: [
              'Immediate nerve desensitization',
              '3D intraoral digital scan without messy impressions',
              'Custom Swiss ceramic crown milled in 45 minutes',
            ],
          }
        } else {
          diagnosis = {
            treatment: 'Porcelain Veneers / Aesthetic Bonding',
            doctor: 'Dr. Sofia Dante',
            urgency: 'Low (Elective Care)',
            urgencyColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
            duration: '60 min',
            confidence: 95,
            nextStep: 'Book Aesthetic Consultation & Smile Mockup',
            summary:
              'For chipped front teeth, hand-layered Swiss porcelain veneers or micro-composite artistic bonding seamlessly restore natural translucency and contour.',
            features: [
              'Hand-crafted Swiss porcelain shade match',
              'Ultra-thin minimal enamel preparation',
              '15-year clinical craftsmanship warranty',
            ],
          }
        }
        break

      case 'crooked':
      default:
        diagnosis = {
          treatment: 'IVORY 3D Clear Aligners & Digital Smile Design',
          doctor: 'Dr. Aria Renault',
          urgency: 'Low (Elective Care)',
          urgencyColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
          duration: '45 min',
          confidence: 98,
          nextStep: 'Book 3D Smile Scan & 3D Aligner Simulation',
          summary:
            'Discreet, virtually invisible clear aligners engineered with computer-guided micro-movements to straighten teeth and refine your facial aesthetics in 6 to 18 months.',
          features: [
            '3D intraoral scanner preview before starting',
            'Removable, comfortable, zero metal wires',
            'Includes complimentary post-treatment teeth whitening',
          ],
        }
        break
    }

    setResult(diagnosis)
  }

  const resetAll = () => {
    setSelectedProblem(null)
    setSelectedFollowUp(null)
    setResult(null)
  }

  const currentProblemObj = PRIMARY_PROBLEMS.find((p) => p.id === selectedProblem)

  return (
    <section id="ai-advisor" className="relative py-20 bg-background overflow-hidden border-t border-ivory/10">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 md:px-10 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Smart Treatment Advisor</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-ivory">
            Find Your Ideal <span className="text-gold italic">Treatment Match</span>
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Answer 2 quick diagnostic questions to receive an instant clinical recommendation, estimated duration, and specialist match using our intelligent clinical logic.
          </p>
        </div>

        {/* Advisor Container */}
        <div className="mt-10 rounded-2xl border border-gold/30 bg-card/90 p-6 sm:p-8 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all">

          {!result ? (
            <div>
              {/* Question 1: Problem Selection */}
              {!selectedProblem && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
                      Step 1 of 2
                    </span>
                    <span className="text-xs text-ivory/60">What is your primary dental concern?</span>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {PRIMARY_PROBLEMS.map((prob) => {
                      const Icon = prob.icon
                      return (
                        <button
                          key={prob.id}
                          type="button"
                          onClick={() => handleProblemSelect(prob.id)}
                          className="group text-left rounded-xl border border-ivory/15 bg-background/60 p-4 transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] flex flex-col justify-between"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 bg-gold/10 text-gold group-hover:scale-110 transition-transform">
                              <Icon className="h-4 w-4" />
                            </div>
                            <ArrowRight className="h-4 w-4 text-ivory/30 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                          </div>

                          <div className="mt-4">
                            <h4 className="font-serif text-base text-ivory group-hover:text-gold transition-colors">
                              {prob.title}
                            </h4>
                            <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
                              {prob.description}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Question 2: Follow-up questions */}
              {selectedProblem && currentProblemObj && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                    <button
                      type="button"
                      onClick={resetAll}
                      className="text-xs text-gold hover:underline flex items-center gap-1"
                    >
                      ← Back to Problems
                    </button>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
                      Step 2 of 2
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl text-ivory">
                      Specific details regarding <span className="text-gold italic">{currentProblemObj.title}</span>
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Select the statement that best fits your current condition:
                    </p>
                  </div>

                  <div className="space-y-3">
                    {currentProblemObj.followUps.map((fu) => (
                      <button
                        key={fu.id}
                        type="button"
                        onClick={() => handleDiagnose(fu.id)}
                        className="group w-full text-left rounded-xl border border-ivory/15 bg-background/60 p-4 transition-all duration-300 hover:border-gold hover:bg-gold/15 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-gold group-hover:scale-150 transition-transform" />
                          <span className="text-xs font-medium text-ivory group-hover:text-gold transition-colors sm:text-sm">
                            {fu.label}
                          </span>
                        </div>
                        <ArrowRight className="h-4 w-4 text-ivory/40 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Result Screen: Glassmorphism Clinical Recommendation Card */
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-gold">
                    Clinical Recommendation
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] ${result.urgencyColor}`}>
                    Urgency: {result.urgency}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={resetAll}
                  className="flex items-center gap-1.5 text-xs text-ivory/60 hover:text-gold transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Start New Assessment</span>
                </button>
              </div>

              {/* Confidence Meter */}
              <div className="rounded-xl border border-ivory/10 bg-background/60 p-4 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Clinical Match Confidence</span>
                  </span>
                  <span className="font-mono font-bold text-gold">{result.confidence}% Match</span>
                </div>
                <div className="h-2 w-full rounded-full bg-ivory/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 via-gold to-amber-300 transition-all duration-1000"
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>
              </div>

              {/* Main Recommendation Details */}
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">Recommended Treatment</p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-light text-ivory mt-1">
                    {result.treatment}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ivory/80 leading-relaxed">
                    {result.summary}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                  <div className="rounded-xl border border-ivory/10 bg-background/40 p-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1">
                      Assigned Clinical Specialist
                    </span>
                    <p className="font-serif text-lg text-gold">{result.doctor}</p>
                  </div>

                  <div className="rounded-xl border border-ivory/10 bg-background/40 p-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground block mb-1 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-gold" />
                      Estimated Duration
                    </span>
                    <p className="font-serif text-lg text-ivory">{result.duration}</p>
                  </div>
                </div>

                {/* Key Clinical Features */}
                <div className="space-y-2 pt-2">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">Treatment Highlights</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {result.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-ivory/80 rounded-lg border border-ivory/5 bg-background/30 p-2.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-gold shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Step Box */}
                <div className="rounded-xl border border-gold/30 bg-gold/10 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gold font-semibold block">Suggested Next Step</span>
                    <p className="text-xs font-medium text-ivory mt-0.5">{result.nextStep}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBooking?.(result.treatment, result.doctor)}
                    className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-primary-foreground transition-all hover:brightness-110 shadow-lg"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Book This Treatment</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
