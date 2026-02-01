import { useState } from 'react'
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ArrowLeft, 
  GraduationCap, 
  Utensils, 
  Bus, 
  Music, 
  BookOpen, 
  Backpack,
  MapPin,
  ExternalLink,
  Info,
  Users,
  Euro,
  HelpCircle,
  RefreshCw
} from 'lucide-react'

const BENEFITS = [
  {
    id: 'mittagessen',
    title: 'Mittagessen in Schule & Kita',
    description: 'Vollständige Kostenübernahme für das Mittagessen',
    icon: Utensils,
    amount: 'Vollständige Übernahme',
    color: 'bg-orange-500',
    requiresSchoolOrKita: true,
    maxAge: 25
  },
  {
    id: 'schulbedarf',
    title: 'Persönlicher Schulbedarf',
    description: 'Für Schulmaterialien wie Hefte, Stifte, Ranzen',
    icon: Backpack,
    amount: '195 € pro Schuljahr',
    color: 'bg-blue-500',
    requiresSchool: true,
    maxAge: 25
  },
  {
    id: 'ausfluege',
    title: 'Ausflüge & Klassenfahrten',
    description: 'Kosten für Schul- und Kitaausflüge sowie Klassenfahrten',
    icon: MapPin,
    amount: 'Vollständige Übernahme',
    color: 'bg-green-500',
    requiresSchoolOrKita: true,
    maxAge: 25
  },
  {
    id: 'schuelerbefoerderung',
    title: 'Schülerbeförderung',
    description: 'Fahrtkosten zur Schule (Berlin-Ticket S oder Deutschlandticket)',
    icon: Bus,
    amount: 'Vollständige Übernahme',
    color: 'bg-purple-500',
    requiresSchool: true,
    maxAge: 25
  },
  {
    id: 'lernfoerderung',
    title: 'Lernförderung / Nachhilfe',
    description: 'Außerschulische Lernförderung zum Erreichen des Lernziels',
    icon: BookOpen,
    amount: 'Vollständige Übernahme',
    color: 'bg-indigo-500',
    requiresSchool: true,
    maxAge: 25
  },
  {
    id: 'teilhabe',
    title: 'Kultur, Sport & Freizeit',
    description: 'Mitgliedschaft in Vereinen, Musikunterricht, Kurse, Freizeitfahrten',
    icon: Music,
    amount: 'Bis zu 15 € monatlich',
    color: 'bg-pink-500',
    maxAge: 18
  }
]

const LEISTUNGSBEZUG_OPTIONS = [
  { id: 'buergergeld', label: 'Bürgergeld (früher Hartz IV)', eligible: true },
  { id: 'sozialhilfe', label: 'Sozialhilfe (SGB XII)', eligible: true, noAgeLimit: true },
  { id: 'asyl', label: 'Leistungen nach Asylbewerberleistungsgesetz', eligible: true, noAgeLimit: true },
  { id: 'wohngeld', label: 'Wohngeld', eligible: true },
  { id: 'kinderzuschlag', label: 'Kinderzuschlag', eligible: true },
  { id: 'sgb14', label: 'Ergänzende Hilfen nach SGB XIV', eligible: true },
  { id: 'bafoeg', label: 'BAföG / BAB / Ausbildungsgeld', eligible: 'maybe' },
  { id: 'geringes_einkommen', label: 'Geringes Einkommen (knapp über Sozialhilfesatz)', eligible: 'maybe' },
  { id: 'keine', label: 'Keine der genannten Leistungen', eligible: false }
]

function ProgressBar({ currentStep, totalSteps }) {
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">Schritt {currentStep} von {totalSteps}</span>
        <span className="text-sm font-medium text-gray-600">{Math.round((currentStep / totalSteps) * 100)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className="bg-berlin-red h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  )
}

function QuestionCard({ children, title, subtitle }) {
  return (
    <div className="animate-fade-in bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
      {title && (
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
      )}
      {subtitle && (
        <p className="text-gray-600 mb-6">{subtitle}</p>
      )}
      {children}
    </div>
  )
}

function OptionButton({ selected, onClick, children, variant = 'default' }) {
  const baseClasses = "w-full p-4 rounded-xl border-2 transition-all duration-200 text-left flex items-center gap-3"
  
  const variants = {
    default: selected 
      ? "border-berlin-red bg-red-50 text-gray-800" 
      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700",
    success: "border-green-500 bg-green-50 text-green-800",
    warning: "border-yellow-500 bg-yellow-50 text-yellow-800",
    danger: "border-red-300 bg-red-50 text-red-800"
  }

  return (
    <button 
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]}`}
    >
      {children}
    </button>
  )
}

function BenefitCard({ benefit, eligible, reason }) {
  const Icon = benefit.icon
  
  return (
    <div className={`rounded-xl p-4 border-2 transition-all duration-300 ${
      eligible 
        ? 'border-green-200 bg-green-50' 
        : 'border-gray-200 bg-gray-50 opacity-60'
    }`}>
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${benefit.color} text-white`}>
          <Icon size={24} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-800">{benefit.title}</h3>
            {eligible ? (
              <CheckCircle2 className="text-green-500" size={20} />
            ) : (
              <XCircle className="text-gray-400" size={20} />
            )}
          </div>
          <p className="text-sm text-gray-600 mt-1">{benefit.description}</p>
          <div className="mt-2 flex items-center gap-2">
            <Euro size={16} className={eligible ? "text-green-600" : "text-gray-400"} />
            <span className={`text-sm font-medium ${eligible ? "text-green-600" : "text-gray-400"}`}>
              {benefit.amount}
            </span>
          </div>
          {!eligible && reason && (
            <p className="text-xs text-gray-500 mt-2 italic">{reason}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({
    wohnortBerlin: null,
    alter: null,
    leistungsbezug: null,
    ausbildung: null,
    betreuung: null
  })

  const totalSteps = 5

  const handleAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }))
  }

  const nextStep = () => setStep(prev => prev + 1)
  const prevStep = () => setStep(prev => prev - 1)
  const restart = () => {
    setStep(0)
    setAnswers({
      wohnortBerlin: null,
      alter: null,
      leistungsbezug: null,
      ausbildung: null,
      betreuung: null
    })
  }

  const calculateEligibility = () => {
    const { wohnortBerlin, alter, leistungsbezug, ausbildung, betreuung } = answers
    
    if (!wohnortBerlin) return { eligible: false, reason: 'Wohnort nicht in Berlin' }
    
    const selectedLeistung = LEISTUNGSBEZUG_OPTIONS.find(l => l.id === leistungsbezug)
    if (!selectedLeistung || selectedLeistung.eligible === false) {
      return { eligible: false, reason: 'Kein anspruchsbegründender Leistungsbezug' }
    }

    if (ausbildung === 'ja_verguetung') {
      return { eligible: false, reason: 'Auszubildende mit Ausbildungsvergütung sind nicht berechtigt' }
    }

    const noAgeLimit = selectedLeistung.noAgeLimit
    const ageNum = parseInt(alter)

    return {
      eligible: true,
      maybe: selectedLeistung.eligible === 'maybe',
      noAgeLimit,
      age: ageNum,
      betreuung,
      leistungsbezug
    }
  }

  const getEligibleBenefits = () => {
    const result = calculateEligibility()
    if (!result.eligible) return []

    return BENEFITS.map(benefit => {
      let eligible = true
      let reason = null

      const age = result.age
      const maxAge = result.noAgeLimit ? 999 : benefit.maxAge

      if (age >= maxAge) {
        eligible = false
        reason = `Nur bis ${benefit.maxAge}. Geburtstag`
      }

      if (benefit.requiresSchool && result.betreuung !== 'schule' && result.betreuung !== 'beides') {
        eligible = false
        reason = 'Nur für Schüler/innen'
      }

      if (benefit.requiresSchoolOrKita && result.betreuung === 'keine') {
        eligible = false
        reason = 'Nur bei Besuch von Schule oder Kita'
      }

      return { ...benefit, eligible, reason }
    })
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="text-center animate-fade-in">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-berlin-red text-white mb-6">
                <GraduationCap size={40} />
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">BuT-Check Berlin</h1>
              <p className="text-xl text-gray-600 max-w-lg mx-auto">
                Prüfen Sie in wenigen Schritten, ob Sie Anspruch auf Leistungen aus dem 
                <strong> Bildungs- und Teilhabepaket</strong> haben.
              </p>
            </div>
            
            <div className="bg-blue-50 rounded-xl p-6 mb-8 text-left max-w-lg mx-auto">
              <div className="flex items-start gap-3">
                <Info className="text-blue-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-blue-800 mb-2">Was ist das BuT?</h3>
                  <p className="text-sm text-blue-700">
                    Das Bildungs- und Teilhabepaket unterstützt Kinder und Jugendliche aus 
                    Familien mit geringem Einkommen bei Bildung, Kultur, Sport und Freizeit.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={nextStep}
              className="inline-flex items-center gap-2 bg-berlin-red text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Jetzt prüfen
              <ArrowRight size={20} />
            </button>
          </div>
        )

      case 1:
        return (
          <QuestionCard 
            title="Wohnen Sie in Berlin?"
            subtitle="Das Bildungs- und Teilhabepaket wird von den Berliner Bezirken verwaltet."
          >
            <div className="space-y-3">
              <OptionButton 
                selected={answers.wohnortBerlin === true}
                onClick={() => handleAnswer('wohnortBerlin', true)}
              >
                <CheckCircle2 className={answers.wohnortBerlin === true ? "text-berlin-red" : "text-gray-400"} />
                <span>Ja, ich wohne in Berlin</span>
              </OptionButton>
              <OptionButton 
                selected={answers.wohnortBerlin === false}
                onClick={() => handleAnswer('wohnortBerlin', false)}
              >
                <XCircle className={answers.wohnortBerlin === false ? "text-berlin-red" : "text-gray-400"} />
                <span>Nein, ich wohne nicht in Berlin</span>
              </OptionButton>
            </div>
            
            <div className="flex justify-between mt-8">
              <button onClick={prevStep} className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft size={20} /> Zurück
              </button>
              <button 
                onClick={nextStep}
                disabled={answers.wohnortBerlin === null}
                className="flex items-center gap-2 bg-berlin-red text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
              >
                Weiter <ArrowRight size={20} />
              </button>
            </div>
          </QuestionCard>
        )

      case 2:
        return (
          <QuestionCard 
            title="Wie alt ist das Kind / die Person?"
            subtitle="Das Alter bestimmt, welche Leistungen in Frage kommen."
          >
            <div className="space-y-3">
              {[
                { id: '0-5', label: '0 - 5 Jahre (Kita-Alter)' },
                { id: '6-14', label: '6 - 14 Jahre (Grundschule / Sek I)' },
                { id: '15-17', label: '15 - 17 Jahre' },
                { id: '18-24', label: '18 - 24 Jahre' },
                { id: '25+', label: '25 Jahre oder älter' }
              ].map(option => (
                <OptionButton 
                  key={option.id}
                  selected={answers.alter === option.id}
                  onClick={() => handleAnswer('alter', option.id)}
                >
                  <Users className={answers.alter === option.id ? "text-berlin-red" : "text-gray-400"} />
                  <span>{option.label}</span>
                </OptionButton>
              ))}
            </div>
            
            <div className="flex justify-between mt-8">
              <button onClick={prevStep} className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft size={20} /> Zurück
              </button>
              <button 
                onClick={nextStep}
                disabled={!answers.alter}
                className="flex items-center gap-2 bg-berlin-red text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
              >
                Weiter <ArrowRight size={20} />
              </button>
            </div>
          </QuestionCard>
        )

      case 3:
        return (
          <QuestionCard 
            title="Welche Leistungen beziehen Sie?"
            subtitle="Der Anspruch auf BuT hängt vom Bezug bestimmter Sozialleistungen ab."
          >
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
              {LEISTUNGSBEZUG_OPTIONS.map(option => (
                <OptionButton 
                  key={option.id}
                  selected={answers.leistungsbezug === option.id}
                  onClick={() => handleAnswer('leistungsbezug', option.id)}
                >
                  {option.eligible === true && <CheckCircle2 className={answers.leistungsbezug === option.id ? "text-berlin-red" : "text-green-500"} />}
                  {option.eligible === 'maybe' && <HelpCircle className={answers.leistungsbezug === option.id ? "text-berlin-red" : "text-yellow-500"} />}
                  {option.eligible === false && <XCircle className={answers.leistungsbezug === option.id ? "text-berlin-red" : "text-gray-400"} />}
                  <span>{option.label}</span>
                </OptionButton>
              ))}
            </div>
            
            <div className="flex justify-between mt-8">
              <button onClick={prevStep} className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft size={20} /> Zurück
              </button>
              <button 
                onClick={nextStep}
                disabled={!answers.leistungsbezug}
                className="flex items-center gap-2 bg-berlin-red text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
              >
                Weiter <ArrowRight size={20} />
              </button>
            </div>
          </QuestionCard>
        )

      case 4:
        return (
          <QuestionCard 
            title="Befindet sich die Person in Ausbildung?"
            subtitle="Auszubildende mit Vergütung sind von bestimmten Leistungen ausgeschlossen."
          >
            <div className="space-y-3">
              {[
                { id: 'nein', label: 'Nein, keine Ausbildung' },
                { id: 'ja_ohne', label: 'Ja, Ausbildung ohne Vergütung (z.B. schulische Ausbildung)' },
                { id: 'ja_verguetung', label: 'Ja, Ausbildung mit Ausbildungsvergütung' }
              ].map(option => (
                <OptionButton 
                  key={option.id}
                  selected={answers.ausbildung === option.id}
                  onClick={() => handleAnswer('ausbildung', option.id)}
                >
                  <GraduationCap className={answers.ausbildung === option.id ? "text-berlin-red" : "text-gray-400"} />
                  <span>{option.label}</span>
                </OptionButton>
              ))}
            </div>
            
            <div className="flex justify-between mt-8">
              <button onClick={prevStep} className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft size={20} /> Zurück
              </button>
              <button 
                onClick={nextStep}
                disabled={!answers.ausbildung}
                className="flex items-center gap-2 bg-berlin-red text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
              >
                Weiter <ArrowRight size={20} />
              </button>
            </div>
          </QuestionCard>
        )

      case 5:
        return (
          <QuestionCard 
            title="Besucht die Person eine Schule oder Kita?"
            subtitle="Einige Leistungen sind an den Besuch einer Bildungseinrichtung geknüpft."
          >
            <div className="space-y-3">
              {[
                { id: 'kita', label: 'Kita / Kindertagespflege' },
                { id: 'schule', label: 'Schule (Grundschule, weiterführende Schule, Berufsschule)' },
                { id: 'beides', label: 'Schule und ergänzende Betreuung (Hort)' },
                { id: 'keine', label: 'Keine Bildungseinrichtung' }
              ].map(option => (
                <OptionButton 
                  key={option.id}
                  selected={answers.betreuung === option.id}
                  onClick={() => handleAnswer('betreuung', option.id)}
                >
                  <GraduationCap className={answers.betreuung === option.id ? "text-berlin-red" : "text-gray-400"} />
                  <span>{option.label}</span>
                </OptionButton>
              ))}
            </div>
            
            <div className="flex justify-between mt-8">
              <button onClick={prevStep} className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft size={20} /> Zurück
              </button>
              <button 
                onClick={nextStep}
                disabled={!answers.betreuung}
                className="flex items-center gap-2 bg-berlin-red text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-red-700 transition-colors"
              >
                Ergebnis anzeigen <ArrowRight size={20} />
              </button>
            </div>
          </QuestionCard>
        )

      case 6:
        const eligibility = calculateEligibility()
        const benefits = getEligibleBenefits()
        const eligibleCount = benefits.filter(b => b.eligible).length

        return (
          <div className="animate-fade-in max-w-3xl mx-auto">
            <div className={`rounded-2xl p-8 mb-8 text-center ${
              eligibility.eligible 
                ? eligibility.maybe 
                  ? 'bg-yellow-50 border-2 border-yellow-200' 
                  : 'bg-green-50 border-2 border-green-200'
                : 'bg-red-50 border-2 border-red-200'
            }`}>
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                eligibility.eligible 
                  ? eligibility.maybe ? 'bg-yellow-100' : 'bg-green-100'
                  : 'bg-red-100'
              }`}>
                {eligibility.eligible ? (
                  eligibility.maybe ? (
                    <HelpCircle className="text-yellow-600" size={32} />
                  ) : (
                    <CheckCircle2 className="text-green-600" size={32} />
                  )
                ) : (
                  <XCircle className="text-red-600" size={32} />
                )}
              </div>
              
              <h2 className={`text-2xl font-bold mb-2 ${
                eligibility.eligible 
                  ? eligibility.maybe ? 'text-yellow-800' : 'text-green-800'
                  : 'text-red-800'
              }`}>
                {eligibility.eligible 
                  ? eligibility.maybe 
                    ? 'Möglicherweise anspruchsberechtigt'
                    : 'Wahrscheinlich anspruchsberechtigt!'
                  : 'Leider kein Anspruch'
                }
              </h2>
              
              <p className={`${
                eligibility.eligible 
                  ? eligibility.maybe ? 'text-yellow-700' : 'text-green-700'
                  : 'text-red-700'
              }`}>
                {eligibility.eligible 
                  ? eligibility.maybe
                    ? 'Ihr Anspruch hängt von weiteren Voraussetzungen ab. Bitte wenden Sie sich an Ihre Leistungsstelle.'
                    : `Sie haben voraussichtlich Anspruch auf ${eligibleCount} Leistung${eligibleCount !== 1 ? 'en' : ''} aus dem Bildungspaket.`
                  : eligibility.reason
                }
              </p>
            </div>

            {eligibility.eligible && (
              <>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Ihre möglichen Leistungen:</h3>
                <div className="grid gap-4 mb-8">
                  {benefits.map(benefit => (
                    <BenefitCard 
                      key={benefit.id} 
                      benefit={benefit} 
                      eligible={benefit.eligible}
                      reason={benefit.reason}
                    />
                  ))}
                </div>
              </>
            )}

            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Info className="text-blue-500" size={20} />
                Nächste Schritte
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-berlin-red text-white text-sm flex items-center justify-center">1</span>
                  <span>Beantragen Sie den <strong>berlinpass-BuT</strong> bei Ihrer Leistungsstelle</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-berlin-red text-white text-sm flex items-center justify-center">2</span>
                  <span>Sammeln Sie die erforderlichen Unterlagen (Bescheinigungen, Nachweise)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-berlin-red text-white text-sm flex items-center justify-center">3</span>
                  <span>Stellen Sie den Antrag online oder schriftlich</span>
                </li>
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://liste-antraege.bda.service.berlin.de/intelliform/forms/default/bda/SenStadtWohn/eBuT/index"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-berlin-red text-white px-6 py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors"
              >
                <ExternalLink size={20} />
                Jetzt online beantragen
              </a>
              <a
                href="https://service.berlin.de/dienstleistung/324466/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                <Info size={20} />
                Mehr Informationen
              </a>
            </div>

            <button
              onClick={restart}
              className="w-full mt-4 flex items-center justify-center gap-2 text-gray-600 hover:text-gray-800 py-3"
            >
              <RefreshCw size={18} />
              Neue Prüfung starten
            </button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-berlin-red text-white py-4 px-6 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <GraduationCap size={28} />
          <span className="font-bold text-lg">BuT-Check</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {step > 0 && step < 6 && (
          <ProgressBar currentStep={step} totalSteps={totalSteps} />
        )}
        {renderStep()}
      </main>

      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>
          Dies ist ein inoffizielles Informationstool. Für verbindliche Auskünfte wenden Sie sich an Ihre Leistungsstelle.
        </p>
      </footer>
    </div>
  )
}
