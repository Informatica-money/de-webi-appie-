import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  Fuel,
  Gauge,
  GraduationCap,
  Mountain,
  RotateCcw,
  Sun,
  Trees,
  Waves,
  TrainFront,
  Trophy,
  X,
} from 'lucide-react'

const biomes = [
  { name: 'Red rock run', short: 'Desert', icon: Sun, note: 'Heat shimmer, wide-open sky, and one more mile to the horizon.' },
  { name: 'High country', short: 'Alpine', icon: Mountain, note: 'Climb through pine passes with snow dusting the road signs.' },
  { name: 'Blue coast', short: 'Coast', icon: Waves, note: 'Salt air, winding cliffs, and the long way around the bay.' },
  { name: 'Old growth', short: 'Redwood', icon: Trees, note: 'Follow the sunbeams through a forest that feels a mile tall.' },
]

const questions = [
  {
    topic: 'ROAD SCIENCE · 01',
    prompt: 'A train is coming and the crossing lights start flashing. What should you do?',
    options: ['Race across before it arrives', 'Stop behind the line and wait', 'Swerve around the barrier'],
    answer: 1,
    explanation: 'Correct. Stop before the crossing and wait until the lights stop and the tracks are clear.',
  },
  {
    topic: 'NATURE NOTES · 02',
    prompt: 'You spot a road sign warning of deer. When are deer most active?',
    options: ['Around dawn and dusk', 'Only at midday', 'Only in the middle of the night'],
    answer: 0,
    explanation: 'That’s it. Deer are especially active at dawn and dusk, so slow down and stay alert.',
  },
  {
    topic: 'QUICK MATH · 03',
    prompt: 'Your car travels 60 miles in one hour. How far in half an hour?',
    options: ['15 miles', '30 miles', '45 miles'],
    answer: 1,
    explanation: 'Nice driving. Half the time at the same speed means half the distance: 30 miles.',
  },
]

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Roadwise Rally — Big questions. Endless road.' },
      {
        name: 'description',
        content: 'Take the scenic route in Roadwise Rally, an endless driving adventure where smart answers keep your wheels turning.',
      },
    ],
  }),
  component: Home,
})

function Home() {
  const [activeBiome, setActiveBiome] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [fuel, setFuel] = useState(64)
  const [miles, setMiles] = useState(0)
  const [hasRefueled, setHasRefueled] = useState(false)
  const biomeChapterRef = useRef<HTMLElement>(null)
  const currentQuestion = questions[Math.min(questionIndex, questions.length - 1)]
  const runComplete = questionIndex >= questions.length
  const isCorrect = selectedAnswer === currentQuestion?.answer
  const activeWorld = biomes[activeBiome]
  const ActiveBiomeIcon = activeWorld.icon
  const fuelWidth = fuel >= 80 ? 'w-full' : fuel >= 60 ? 'w-3/4' : fuel >= 40 ? 'w-1/2' : fuel >= 20 ? 'w-1/4' : 'w-[8%]'

  useEffect(() => {
    const section = biomeChapterRef.current
    if (!section) return

    let animationFrame = 0
    const updateBiomeFromScroll = () => {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect()
        const progress = (window.innerHeight - bounds.top) / (bounds.height + window.innerHeight)
        if (progress < 0 || progress > 1) return
        const nextBiome = Math.min(biomes.length - 1, Math.floor(progress * biomes.length))
        setActiveBiome((current) => current === nextBiome ? current : nextBiome)
      })
    }

    window.addEventListener('scroll', updateBiomeFromScroll, { passive: true })
    updateBiomeFromScroll()
    return () => {
      window.removeEventListener('scroll', updateBiomeFromScroll)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  function chooseAnswer(index: number) {
    if (selectedAnswer !== null || !currentQuestion) return
    setSelectedAnswer(index)
    if (index === currentQuestion.answer) {
      setFuel((value) => Math.min(100, value + 9))
      setMiles((value) => value + 12)
    } else {
      setFuel((value) => Math.max(8, value - 16))
    }
  }

  function advanceQuestion() {
    setQuestionIndex((value) => value + 1)
    setSelectedAnswer(null)
  }

  function refuel() {
    if (hasRefueled) return
    setFuel((value) => Math.min(100, value + 25))
    setHasRefueled(true)
  }

  function resetRun() {
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setFuel(64)
    setMiles(0)
    setHasRefueled(false)
  }

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section className="hero-scene relative isolate flex min-h-[780px] min-h-[100svh] flex-col text-background" data-biome={activeWorld.short.toLowerCase()}>
        <img
          src="/images/roadwise-world.webp"
          alt="A little rally car heads toward a train crossing on a road between desert and alpine scenery"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/85 via-foreground/35 to-foreground/5" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-foreground/70 via-transparent to-foreground/25" />
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          <a href="#top" className="group flex items-center gap-3" aria-label="Roadwise Rally home">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg transition-transform group-hover:-rotate-6">
              <Compass size={22} strokeWidth={2.5} />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-xl font-bold tracking-tight">Roadwise</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-background/75">Rally club</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-background/85 md:flex" aria-label="Main navigation">
            <a className="transition-colors hover:text-accent" href="#drive">Take a drive</a>
            <a className="transition-colors hover:text-accent" href="#world">Explore the road</a>
            <a className="transition-colors hover:text-accent" href="#about">The game</a>
          </nav>
          <a href="#drive" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-accent-foreground shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98]">
            Play a quick round <ArrowRight size={16} />
          </a>
        </header>

        <div id="top" className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-center px-5 pb-24 pt-12 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(320px,0.7fr)] lg:px-12 lg:pb-28">
          <div className="max-w-3xl animate-fade-in">
            <p className="mb-6 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.23em] text-accent">
              <span className="h-px w-10 bg-accent" /> Learning takes the scenic route
            </p>
            <h1 className="max-w-3xl font-serif text-6xl font-bold leading-[0.93] tracking-[-0.055em] sm:text-7xl lg:text-[6.75rem]">
              Big questions.<br />
              <span className="text-accent">Endless road.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-background/85 sm:text-xl">
              Weave past cars and motorcycles, watch for trains, and keep your tank topped up. Every smart answer takes you a little farther.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#drive" className="inline-flex min-h-14 items-center gap-3 rounded-full bg-primary px-7 text-base font-bold text-primary-foreground shadow-xl transition hover:-translate-y-1 hover:shadow-2xl active:scale-[0.98]">
                Take a test drive <ArrowRight size={18} />
              </a>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-background/70">One road. A lot to learn.</span>
            </div>
          </div>

          <div className="mt-12 flex items-end justify-start lg:mt-0 lg:justify-end">
            <div className="w-full max-w-[340px] rounded-[1.75rem] border border-background/25 bg-foreground/35 p-5 shadow-2xl backdrop-blur-md sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-background/65">Your next stretch</p>
                <span className="flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Route open
                </span>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><ActiveBiomeIcon size={22} /></span>
                <div>
                  <p className="font-serif text-2xl font-bold">{activeWorld.name}</p>
                  <p className="mt-1 text-sm leading-5 text-background/75">{activeWorld.note}</p>
                </div>
              </div>
              <div className="mt-6 border-t border-background/20 pt-4">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-background/65">Pick your scenery</p>
                <div className="flex flex-wrap gap-2">
                  {biomes.map((biome, index) => (
                    <button
                      key={biome.short}
                      type="button"
                      onClick={() => setActiveBiome(index)}
                      aria-pressed={activeBiome === index}
                      className={`rounded-full border px-3 py-2 text-xs font-semibold transition hover:-translate-y-0.5 ${activeBiome === index ? 'border-accent bg-accent text-accent-foreground' : 'border-background/30 bg-foreground/20 text-background hover:border-background/70'}`}
                    >
                      {biome.short}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <a href="#drive" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-background/70 transition hover:text-accent" aria-label="Scroll to take a drive">
          Keep rolling <ArrowDown size={15} className="animate-bounce" />
        </a>
      </section>

      <section className="relative bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12" aria-labelledby="promise-title">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">A little learning, a lot of road</p>
            <h2 id="promise-title" className="max-w-xl font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Your curiosity is in the driver’s seat.</h2>
          </div>
          <div className="grid gap-8 border-t border-border pt-7 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary"><GraduationCap size={22} /></span>
              <h3 className="font-bold">Answer to accelerate</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Quick-fire questions turn new facts into forward motion.</p>
            </div>
            <div>
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/35 text-accent-foreground"><TrainFront size={22} /></span>
              <h3 className="font-bold">Stay roadwise</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Cars, motorcycles, trains, and surprises keep every stretch lively.</p>
            </div>
            <div>
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground"><Fuel size={22} /></span>
              <h3 className="font-bold">Make every stop count</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Find a gas station, refuel, and plan the next leg.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="drive" className="relative bg-foreground px-5 py-20 text-background sm:px-8 sm:py-28 lg:px-12" aria-labelledby="drive-title">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-20">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary"><span className="h-px w-8 bg-primary" /> Behind the wheel</p>
            <h2 id="drive-title" className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Get one right.<br /><span className="text-primary">Go one mile farther.</span></h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-background/70">A good answer builds your fuel and your distance. Miss one? Learn the why, pull into a station, and get back on the road.</p>
            <div className="mt-8 flex items-center gap-4 border-t border-background/15 pt-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-background/25 text-primary"><Gauge size={20} /></span>
              <p className="text-sm leading-6 text-background/70">Try this short sample run. Your choices change the trip.</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-background/15 bg-background p-4 text-foreground shadow-2xl sm:p-6 lg:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Compass size={20} /></span>
                <div>
                  <p className="font-serif text-lg font-bold">Roadwise mini-run</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Practice miles · no wrong turns</p>
                </div>
              </div>
              <span className="rounded-full bg-secondary px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground">
                {runComplete ? 'Run complete' : `Question ${questionIndex + 1} / ${questions.length}`}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-[0.7fr_1.3fr]">
              <div className="relative flex min-h-48 flex-col justify-between overflow-hidden rounded-2xl bg-secondary p-4 sm:min-h-full">
                <div className="absolute inset-0 road-doodle" aria-hidden="true" />
                <div className="relative flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-secondary-foreground">
                  <span>Trip meter</span><span>{miles.toString().padStart(3, '0')} mi</span>
                </div>
                <div className="relative mx-auto my-3 flex h-16 w-16 rotate-[-6deg] items-center justify-center rounded-[1.35rem] bg-primary text-primary-foreground shadow-lg">
                  <Gauge size={29} />
                </div>
                <div className="relative rounded-xl bg-card/90 p-3">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground"><span>Fuel</span><span>{fuel}%</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-border"><div className={`fuel-fill h-full rounded-full bg-primary transition-all duration-500 ${fuelWidth}`} /></div>
                  <button type="button" onClick={refuel} disabled={hasRefueled || runComplete} className="mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-xs font-bold text-foreground transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50">
                    <Fuel size={15} /> {hasRefueled ? 'Station used' : 'Pit stop +25%'}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                {runComplete ? (
                  <div className="flex min-h-[290px] flex-col justify-center">
                    <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground"><Trophy size={23} /></span>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">Good miles, good mind</p>
                    <h3 className="mt-2 font-serif text-3xl font-bold">You made it to the next stop.</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">You covered {miles} sample miles. The real road keeps going with new questions and places to explore.</p>
                    <button type="button" onClick={resetRun} className="mt-6 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 active:scale-[0.98]"><RotateCcw size={16} /> Drive again</button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">{currentQuestion.topic}</p>
                      <span className="text-xs text-muted-foreground">Pick the safest answer</span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-bold leading-snug">{currentQuestion.prompt}</h3>
                    <div className="mt-5 space-y-2.5">
                      {currentQuestion.options.map((option, index) => {
                        const selected = selectedAnswer === index
                        const correctChoice = selectedAnswer !== null && index === currentQuestion.answer
                        const wrongChoice = selected && index !== currentQuestion.answer
                        const answerState = correctChoice ? 'border-primary bg-primary/10 text-foreground' : wrongChoice ? 'border-destructive bg-destructive/10 text-foreground' : 'border-border bg-background text-foreground hover:border-primary/60 hover:bg-primary/5'
                        return (
                          <button key={option} type="button" onClick={() => chooseAnswer(index)} disabled={selectedAnswer !== null} className={`flex min-h-12 w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition disabled:cursor-default ${answerState}`}>
                            <span>{option}</span>
                            {correctChoice && <Check size={17} className="shrink-0 text-primary" />}
                            {wrongChoice && <X size={17} className="shrink-0 text-destructive" />}
                          </button>
                        )
                      })}
                    </div>
                    {selectedAnswer !== null && (
                      <div className="mt-4 rounded-xl bg-secondary px-4 py-3">
                        <p className="text-sm font-bold">{isCorrect ? 'Nice call — keep rolling.' : 'A good thing to know for the road.'}</p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">{currentQuestion.explanation}</p>
                      </div>
                    )}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground">{selectedAnswer === null ? 'Answer to see what happens.' : isCorrect ? '+12 miles · +9 fuel' : 'Fuel used · lesson learned'}</p>
                      {selectedAnswer !== null && <button type="button" onClick={advanceQuestion} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-bold text-background transition hover:-translate-y-0.5 active:scale-[0.98]">Next stretch <ChevronRight size={16} /></button>}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="world" ref={biomeChapterRef} className="biome-chapter bg-background px-5 py-20 sm:px-8 sm:py-28 lg:px-12" aria-labelledby="world-title">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">The further you go, the more you see</p>
              <h2 id="world-title" className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">One road, a whole world of somewhere.</h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-muted-foreground">The scenery changes with the miles. Pick a stretch below or scroll through the journey to shift the view up top.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {biomes.map((biome, index) => {
              const BiomeIcon = biome.icon
              return (
                <button
                  key={biome.short}
                  type="button"
                  onClick={() => setActiveBiome(index)}
                  aria-pressed={activeBiome === index}
                  data-biome-index={index}
                  className={`biome-card group relative min-h-[310px] overflow-hidden rounded-[1.5rem] border text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg ${activeBiome === index ? 'border-primary ring-2 ring-primary/30' : 'border-border'}`}
                >
                  <span className={`biome-art biome-art-${index} absolute inset-0`} aria-hidden="true"><span className="biome-sun" /><span className="biome-ridge biome-ridge-back" /><span className="biome-ridge biome-ridge-front" /><span className="biome-road" /></span>
                  <span className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/10 to-transparent" />
                  <span className="relative flex h-full min-h-[310px] flex-col justify-between p-5 text-background">
                    <span className="flex items-start justify-between">
                      <span className="rounded-full border border-background/30 bg-foreground/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] backdrop-blur-sm">Route 0{index + 1}</span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-background/35 bg-foreground/25 transition group-hover:bg-accent group-hover:text-accent-foreground"><BiomeIcon size={19} /></span>
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{biome.short}</span>
                      <span className="mt-1 block font-serif text-2xl font-bold">{biome.name}</span>
                      <span className="mt-2 block max-w-[18rem] text-sm leading-5 text-background/80">{biome.note}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <div className="mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-px w-10 bg-primary" /> Scroll the chapter to watch your route change
          </div>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-primary px-5 py-20 text-primary-foreground sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em]"><span className="h-px w-8 bg-primary-foreground/55" /> Your seat is waiting</p>
            <h2 className="font-serif text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">Ready for the<br />next right turn?</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-primary-foreground/80">A little knowledge. A full tank. Nowhere in particular to be.</p>
          </div>
          <a href="#drive" className="inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-foreground px-7 text-base font-bold text-background shadow-xl transition hover:-translate-y-1 hover:shadow-2xl active:scale-[0.98]">
            Start your mini-run <ArrowRight size={18} />
          </a>
        </div>
        <div className="mx-auto mt-16 flex max-w-7xl flex-col gap-5 border-t border-primary-foreground/25 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <a href="#top" className="flex items-center gap-2 font-serif text-lg font-bold"><Compass size={19} /> Roadwise Rally</a>
          <p className="font-mono uppercase tracking-[0.15em] text-primary-foreground/75">Take the long way. Learn along the way.</p>
          <a href="#top" className="inline-flex items-center gap-2 font-semibold transition hover:underline">Back to the top <ArrowDown size={14} className="rotate-180" /></a>
        </div>
      </section>
    </main>
  )
}
