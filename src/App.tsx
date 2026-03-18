import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

// Import Lucide icons
import { 
  MessageSquare, 
  FileText, 
  Receipt, 
  CheckCircle, 
  Clock, 
  TrendingUp, 
  Shield, 
  BarChart3,
  ArrowRight,
  Play,
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  Database,
  Workflow,
  Quote
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [invoicesPerMonth, setInvoicesPerMonth] = useState(500)
  const [processingTime, setProcessingTime] = useState(15)
  const [hourlyCost, setHourlyCost] = useState(35)
  
  const heroRef = useRef<HTMLDivElement>(null)
  const bentoRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<HTMLDivElement>(null)
  const productsRef = useRef<HTMLDivElement>(null)
  const proofRef = useRef<HTMLDivElement>(null)
  const testimonialsRef = useRef<HTMLDivElement>(null)
  const calculatorRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  // Calculate ROI
  const monthlyTimeSaved = Math.round((invoicesPerMonth * processingTime) / 60 * 0.9)
  const monthlyCostSaved = Math.round(monthlyTimeSaved * hourlyCost)
  const annualProjection = monthlyCostSaved * 12

  useEffect(() => {
    // Hero entrance animation
    const heroTl = gsap.timeline({ delay: 0.3 })
    
    heroTl.fromTo('.hero-eyebrow', 
      { opacity: 0, y: 10 }, 
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    )
    .fromTo('.hero-headline span', 
      { opacity: 0, y: 24 }, 
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' }, 
      '-=0.2'
    )
    .fromTo('.hero-subheadline', 
      { opacity: 0, y: 16 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 
      '-=0.4'
    )
    .fromTo('.hero-cta', 
      { opacity: 0, y: 16 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 
      '-=0.3'
    )
    .fromTo('.dashboard-preview', 
      { opacity: 0, x: 60, scale: 0.96 }, 
      { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'power3.out' }, 
      '-=0.8'
    )

    // Scroll animations for sections
    const sections = [
      { ref: bentoRef, class: '.bento-item' },
      { ref: productsRef, class: '.product-card' },
      { ref: testimonialsRef, class: '.testimonial-card' },
    ]

    sections.forEach(({ ref, class: className }) => {
      if (ref.current) {
        gsap.fromTo(className,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        )
      }
    })

    // Calculator animation
    if (calculatorRef.current) {
      gsap.fromTo('.calculator-panel',
        { opacity: 0, x: (i) => i === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: calculatorRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="section-padding">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">Q</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-lg text-dark dark:text-white">Q Agent Studio</span>
                <span className="block text-xs text-muted-foreground">AI Powered</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              <button onClick={() => scrollToSection('products')} className="text-sm font-medium text-dark/70 dark:text-white/70 hover:text-teal transition-colors">Products</button>
              <button onClick={() => scrollToSection('solutions')} className="text-sm font-medium text-dark/70 dark:text-white/70 hover:text-teal transition-colors">Solutions</button>
              <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium text-dark/70 dark:text-white/70 hover:text-teal transition-colors">Pricing</button>
              <button onClick={() => scrollToSection('resources')} className="text-sm font-medium text-dark/70 dark:text-white/70 hover:text-teal transition-colors">Resources</button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button 
                onClick={toggleDarkMode}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-dark/70 dark:text-white/70 hover:bg-dark/5 dark:hover:bg-white/5 transition-colors"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button className="hidden sm:block text-sm font-medium text-dark/70 dark:text-white/70 hover:text-teal transition-colors">
                Login
              </button>
              <button className="btn-primary hidden md:block">
                Get Started
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-10 h-10 rounded-xl flex items-center justify-center text-dark dark:text-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-light/95 dark:bg-dark/95 backdrop-blur-md border-t border-dark/5 dark:border-white/5">
            <div className="section-padding py-4 flex flex-col gap-4">
              <button onClick={() => scrollToSection('products')} className="text-left py-2 text-dark dark:text-white">Products</button>
              <button onClick={() => scrollToSection('solutions')} className="text-left py-2 text-dark dark:text-white">Solutions</button>
              <button onClick={() => scrollToSection('pricing')} className="text-left py-2 text-dark dark:text-white">Pricing</button>
              <button onClick={() => scrollToSection('resources')} className="text-left py-2 text-dark dark:text-white">Resources</button>
              <button className="btn-primary w-full mt-2">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      {/* Section 1: Hero */}
      <section ref={heroRef} className="relative min-h-screen pt-[72px] overflow-hidden">
        {/* Dot Grid Background */}
        <div className="absolute inset-0 dot-grid opacity-10" />
        
        <div className="section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-72px)] py-12">
            {/* Left Content */}
            <div className="max-w-xl">
              <span className="hero-eyebrow inline-block text-xs font-semibold tracking-[0.15em] text-teal uppercase mb-4">
                Enterprise AI Workflows
              </span>
              <h1 className="hero-headline text-4xl sm:text-5xl lg:text-6xl font-bold text-dark dark:text-white leading-[1.1] mb-6">
                {'AI agents that run your finance workflows—on autopilot.'.split(' ').map((word, i) => (
                  <span key={i} className="inline-block mr-[0.3em]">{word}</span>
                ))}
              </h1>
              <p className="hero-subheadline text-lg text-muted-foreground mb-8 leading-relaxed">
                Deploy secure agents for AP, AR, reconciliation, and compliance. No code. Full audit trail.
              </p>
              <div className="hero-cta flex flex-wrap items-center gap-4">
                <button className="btn-primary flex items-center gap-2">
                  Request a demo
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="btn-secondary flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  Watch overview
                </button>
              </div>
            </div>

            {/* Right: Dashboard Preview */}
            <div className="dashboard-preview card-white p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading font-bold text-lg text-dark">Dashboard</h3>
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-success" />
                  <span className="w-3 h-3 rounded-full bg-warning" />
                  <span className="w-3 h-3 rounded-full bg-error" />
                </div>
              </div>

              {/* Metric Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-light dark:bg-dark/50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <FileText className="w-4 h-4" />
                    Total Invoices
                  </div>
                  <div className="text-2xl font-bold text-dark dark:text-white">5</div>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-success/10 text-success">1 Posted</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-warning/10 text-warning">4 Unposted</span>
                  </div>
                </div>
                <div className="bg-light dark:bg-dark/50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <Clock className="w-4 h-4" />
                    Time Saved
                  </div>
                  <div className="text-2xl font-bold text-teal">1h 15m</div>
                  <div className="text-xs text-muted-foreground mt-2">75 mins total</div>
                </div>
                <div className="bg-light dark:bg-dark/50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <Database className="w-4 h-4" />
                    Posted Value
                  </div>
                  <div className="text-2xl font-bold text-dark dark:text-white">€16,946</div>
                  <div className="text-xs text-muted-foreground mt-2">EUR Value</div>
                </div>
                <div className="bg-light dark:bg-dark/50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-2">
                    <TrendingUp className="w-4 h-4" />
                    Volume Growth
                  </div>
                  <div className="text-2xl font-bold text-success">+100.0%</div>
                  <div className="text-xs text-success mt-2">↗ Increasing</div>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-light dark:bg-dark/50 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-dark dark:text-white">Invoice Activity</span>
                    <BarChart3 className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="h-16 flex items-end gap-1">
                    {[20, 35, 25, 45, 30, 55, 40, 50, 35, 60, 45, 70].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-teal/30 rounded-t"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-light dark:bg-dark/50 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-dark dark:text-white">Invoice Status</span>
                    <CheckCircle className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16">
                      <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="4"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#22C55E"
                          strokeWidth="4"
                          strokeDasharray="25, 100"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="4"
                          strokeDasharray="50, 100"
                          strokeDashoffset="-25"
                        />
                        <path
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="#EF4444"
                          strokeWidth="4"
                          strokeDasharray="25, 100"
                          strokeDashoffset="-75"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> Success</span>
                        <span className="text-dark dark:text-white">25%</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> Pending</span>
                        <span className="text-dark dark:text-white">50%</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-error" /> Rejected</span>
                        <span className="text-dark dark:text-white">25%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Bento Capabilities */}
      <section ref={bentoRef} id="solutions" className="py-20 lg:py-32 relative">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
              One platform. Every finance workflow.
            </h2>
            <p className="text-lg text-muted-foreground">
              From intake to posting to reconciliation—modular agents that snap together.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card A - Metrics */}
            <div className="bento-item card-white-hover p-6 lg:col-span-2 lg:row-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-teal" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark dark:text-white">Real-time visibility</h3>
              </div>
              <p className="text-muted-foreground mb-6">Track every automation, invoice, and decision in real-time with enterprise-grade dashboards.</p>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal">2.4M</div>
                  <div className="text-xs text-muted-foreground">Automations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">99.9%</div>
                  <div className="text-xs text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-info">95%+</div>
                  <div className="text-xs text-muted-foreground">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-warning">&lt;2s</div>
                  <div className="text-xs text-muted-foreground">Response</div>
                </div>
              </div>
            </div>

            {/* Card B - Workflow */}
            <div className="bento-item card-white-hover p-6 lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                  <Workflow className="w-5 h-5 text-teal" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark dark:text-white">How it works</h3>
              </div>
              <div className="flex items-center justify-between">
                {['Ingest', 'Validate', 'Match', 'Post'].map((step, i) => (
                  <div key={step} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${i === 0 ? 'bg-teal text-white' : 'bg-light dark:bg-dark/50 text-muted-foreground'}`}>
                        {i + 1}
                      </div>
                      <span className={`text-xs mt-2 ${i === 0 ? 'text-teal font-medium' : 'text-muted-foreground'}`}>{step}</span>
                    </div>
                    {i < 3 && (
                      <div className="w-8 lg:w-12 h-0.5 bg-border mx-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Card C - Security */}
            <div className="bento-item card-white-hover p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-teal" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark dark:text-white">Enterprise-grade</h3>
              </div>
              <ul className="space-y-3">
                {['SSO & SAML', 'Audit logs', 'Data residency', 'SOC 2 Type II'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card D - Integrations */}
            <div className="bento-item card-white-hover p-6 lg:col-span-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                  <Database className="w-5 h-5 text-teal" />
                </div>
                <h3 className="font-heading font-bold text-lg text-dark dark:text-white">Connects to your stack</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {['SAP', 'Oracle', 'NetSuite', 'QuickBooks', 'Salesforce', 'Workday', 'Stripe', 'Xero'].map((erp) => (
                  <span key={erp} className="px-4 py-2 rounded-xl bg-light dark:bg-dark/50 text-sm font-medium text-dark/70 dark:text-white/70">
                    {erp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: AI Engine (Dark) */}
      <section ref={engineRef} className="py-20 lg:py-32 bg-dark relative overflow-hidden">
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
        
        {/* Orbiting Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[70vh] h-[70vh]">
            <div className="absolute inset-0 border border-white/10 rounded-full animate-spin-slow" />
            <div className="absolute inset-[15%] border border-white/10 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
            {/* Ring dots */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <div 
                key={i}
                className="absolute w-2 h-2 rounded-full bg-white/30"
                style={{ 
                  top: `${50 - 35 * Math.cos(deg * Math.PI / 180)}%`, 
                  left: `${50 + 35 * Math.sin(deg * Math.PI / 180)}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              />
            ))}
          </div>
        </div>

        <div className="section-padding relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Built on an agentic engine.
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Planning, memory, tools, and guardrails—out of the box.
            </p>
            <button className="text-teal hover:text-teal-300 font-medium inline-flex items-center gap-2 transition-colors">
              Read the architecture brief
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Products */}
      <section ref={productsRef} id="products" className="py-20 lg:py-32">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
              Three agents. Endless leverage.
            </h2>
            <p className="text-lg text-muted-foreground">
              Start with one. Add more as you grow.
            </p>
          </div>

          {/* Product Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {/* QGPT */}
            <div className="product-card card-white-hover overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/images/product-qgpt.jpg" 
                  alt="QGPT Enterprise AI Chatbot"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-dark dark:text-white">QGPT</h3>
                    <p className="text-xs text-muted-foreground">Enterprise AI Chatbot</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-6">
                  Secure, customizable AI assistant for internal teams and customer support.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success">100+ deployments</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-info/10 text-info">GDPR compliant</span>
                </div>
                <button className="text-teal font-medium text-sm inline-flex items-center gap-2 hover:gap-3 transition-all">
                  Explore QGPT
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* AP Agent */}
            <div className="product-card card-white-hover overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/images/product-ap.jpg" 
                  alt="AP Invoice Automation"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-dark dark:text-white">AP Agent</h3>
                    <p className="text-xs text-muted-foreground">PO-Based Invoice Posting</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-6">
                  Extract, validate, match POs, and auto-post invoices to ERP with 95%+ accuracy.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success">-90% manual work</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-warning/10 text-warning">15min saved/invoice</span>
                </div>
                <button className="text-teal font-medium text-sm inline-flex items-center gap-2 hover:gap-3 transition-all">
                  See AP Automation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* AR Agent */}
            <div className="product-card card-white-hover overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/images/product-ar.jpg" 
                  alt="AR Automation"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                    <Receipt className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-dark dark:text-white">AR Agent</h3>
                    <p className="text-xs text-muted-foreground">AR Automation</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm mb-6">
                  Auto-invoice generation, payment chasing, reconciliation, and dispute resolution.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="text-xs px-2 py-1 rounded-full bg-success/10 text-success">-20-30 DSO days</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-info/10 text-info">AI disputes</span>
                </div>
                <button className="text-teal font-medium text-sm inline-flex items-center gap-2 hover:gap-3 transition-all">
                  Discover AR Automation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Proof (Parallax) */}
      <section ref={proofRef} className="relative min-h-[80vh] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/proof-background.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-dark/60 via-dark/40 to-transparent" />
        </div>

        <div className="section-padding relative z-10 w-full">
          <div className="flex justify-end">
            <div className="card-white p-8 max-w-md w-full">
              <h3 className="font-heading font-bold text-xl text-dark mb-6">Real results, real time.</h3>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="text-3xl font-bold text-teal">2.4M</div>
                  <div className="text-xs text-muted-foreground">Automations Processed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-success">18,400h</div>
                  <div className="text-xs text-muted-foreground">Time Saved</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-info">€840M</div>
                  <div className="text-xs text-muted-foreground">Value Processed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-dark">99.2%</div>
                  <div className="text-xs text-muted-foreground">Success Rate</div>
                </div>
              </div>
              <button className="text-teal font-medium text-sm inline-flex items-center gap-2 hover:gap-3 transition-all">
                View customer stories
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Testimonials */}
      <section ref={testimonialsRef} className="py-20 lg:py-32">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
              Trusted by finance teams.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "We cut invoice processing time by 80% in the first month.",
                author: "Sarah L.",
                role: "VP Finance, ScaleUp Co"
              },
              {
                quote: "The audit trail is crystal clear—compliance loves it.",
                author: "Marcus T.",
                role: "Controller, Enterprise Logistics"
              },
              {
                quote: "It just works. Setup took a day, not a quarter.",
                author: "Aisha R.",
                role: "Head of AP, HealthTech"
              }
            ].map((testimonial, i) => (
              <div key={i} className="testimonial-card card-white-hover p-8 relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-teal/20" />
                <p className="text-lg text-dark dark:text-white mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-semibold text-dark dark:text-white">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: ROI Calculator */}
      <section ref={calculatorRef} id="pricing" className="py-20 lg:py-32 bg-light dark:bg-dark">
        <div className="section-padding">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-dark dark:text-white mb-4">
              Calculate your savings.
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Controls */}
            <div className="calculator-panel card-white p-8">
              <div className="space-y-8">
                <div>
                  <label className="flex items-center justify-between text-sm font-medium text-dark dark:text-white mb-3">
                    Invoices per month
                    <span className="text-teal font-bold">{invoicesPerMonth}</span>
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="100"
                    value={invoicesPerMonth}
                    onChange={(e) => setInvoicesPerMonth(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal"
                  />
                </div>
                <div>
                  <label className="flex items-center justify-between text-sm font-medium text-dark dark:text-white mb-3">
                    Average processing time (minutes)
                    <span className="text-teal font-bold">{processingTime} min</span>
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    step="5"
                    value={processingTime}
                    onChange={(e) => setProcessingTime(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal"
                  />
                </div>
                <div>
                  <label className="flex items-center justify-between text-sm font-medium text-dark dark:text-white mb-3">
                    Hourly cost of AP staff
                    <span className="text-teal font-bold">${hourlyCost}</span>
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    step="5"
                    value={hourlyCost}
                    onChange={(e) => setHourlyCost(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal"
                  />
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="calculator-panel card-white p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Monthly time saved</span>
                  <span className="text-2xl font-bold text-teal">{monthlyTimeSaved} hours</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Monthly cost saved</span>
                  <span className="text-2xl font-bold text-success">${monthlyCostSaved.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Annual projection</span>
                  <span className="text-2xl font-bold text-dark dark:text-white">${annualProjection.toLocaleString()}</span>
                </div>
                
                {/* Mini Chart */}
                <div className="pt-4">
                  <div className="text-sm text-muted-foreground mb-3">Current vs Automated</div>
                  <div className="flex items-end gap-4 h-24">
                    <div className="flex-1 flex flex-col items-center">
                      <div className="w-full bg-gray-200 rounded-t-lg" style={{ height: '80%' }} />
                      <span className="text-xs text-muted-foreground mt-2">Current</span>
                    </div>
                    <div className="flex-1 flex flex-col items-center">
                      <div className="w-full bg-teal rounded-t-lg" style={{ height: '20%' }} />
                      <span className="text-xs text-muted-foreground mt-2">Automated</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA (Dark) */}
      <section ref={ctaRef} className="py-20 lg:py-32 bg-dark relative overflow-hidden">
        {/* Glowing Ring */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative w-[56vh] h-[56vh]">
            <div className="absolute inset-0 rounded-full border-2 border-teal/30 animate-pulse-glow" />
            <div className="absolute inset-[10%] rounded-full border border-teal/20" />
          </div>
        </div>

        <div className="section-padding relative z-10">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Ready to put finance on autopilot?
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Join teams saving thousands of hours.
            </p>
            
            {/* Form */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-4">
              <input
                type="email"
                placeholder="Work email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-teal transition-colors"
              />
              <button className="btn-primary whitespace-nowrap">
                Get Started
              </button>
            </div>
            <p className="text-sm text-white/40">
              Free 14-day trial • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Section 9: Footer */}
      <footer ref={footerRef} id="resources" className="py-16 bg-light dark:bg-dark border-t border-border">
        <div className="section-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">Q</span>
                </div>
                <span className="font-heading font-bold text-lg text-dark dark:text-white">Q Agent Studio</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-sm">
                AI-powered platform suite for enterprise finance automation. Deploy agents that work 24/7.
              </p>
              {/* Newsletter */}
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2 rounded-xl bg-white dark:bg-dark border border-border text-dark dark:text-white placeholder:text-muted-foreground focus:outline-none focus:border-teal transition-colors text-sm"
                />
                <button className="btn-primary py-2 px-4 text-sm">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: 'Product',
                links: ['QGPT', 'AP Agent', 'AR Agent', 'Integrations', 'Pricing']
              },
              {
                title: 'Company',
                links: ['About', 'Blog', 'Careers', 'Contact', 'Partners']
              },
              {
                title: 'Resources',
                links: ['Documentation', 'API Reference', 'Security', 'Status', 'Support']
              }
            ].map((column) => (
              <div key={column.title}>
                <h4 className="font-semibold text-dark dark:text-white mb-4">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <button className="text-sm text-muted-foreground hover:text-teal transition-colors">
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 Q Agent Studio. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button className="text-sm text-muted-foreground hover:text-teal transition-colors">Privacy</button>
              <button className="text-sm text-muted-foreground hover:text-teal transition-colors">Terms</button>
              <button className="text-sm text-muted-foreground hover:text-teal transition-colors">Security</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
