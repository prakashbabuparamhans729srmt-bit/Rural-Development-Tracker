
"use client"

import * as React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/components/language-context"
import { AssistantChatbot } from "@/components/assistant-chatbot"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  TrendingUp, 
  Users, 
  Building2, 
  Beef, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  Zap,
  Microscope,
  Wheat,
  BrainCircuit,
  Loader2,
  X,
  Search as SearchIcon,
  ArrowRight,
  RefreshCw,
  Activity,
  Database,
  Radio,
  GanttChartSquare,
  Eye,
  Sparkles,
  FileText,
  Sprout,
  Droplets,
  HardHat
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { predictiveCropYields, type PredictiveCropYieldsOutput } from "@/ai/flows/predictive-crop-yields-flow"
import { visualizeRuralFuture, type VisualizeRuralFutureOutput } from "@/ai/flows/visualize-rural-future-flow"
import { toast } from "@/hooks/use-toast"
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking } from "@/firebase"
import { collection, query, limit, orderBy } from "firebase/firestore"

const historicalCropTrends = [
  { year: '2022', wheat: 1090, rice: 1240, sugar: 4050 },
  { year: '2023', wheat: 1120, rice: 1280, sugar: 4150 },
  { year: '2024', wheat: 1150, rice: 1320, sugar: 4250 },
  { year: '2025', wheat: 1180, rice: 1350, sugar: 4350 },
]

const initialAlerts = [
  { id: 1, type: "critical", message: "🔴 क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक" },
  { id: 2, type: "critical", message: "🔴 क्रिटिकल: बिहार में पशु टीकाकरण 65% (राष्ट्रीय औसत 78% से कम)" },
]

const loanDistribution = [
  { name: "कृषि ऋण", value: 65, color: "#07F1D6" },
  { name: "पशुपालन ऋण", value: 12, color: "#F71F26" },
  { name: "अन्य", value: 23, color: "#444" },
]

export default function TrackerDashboard() {
  const { t, language } = useLanguage()
  const db = useFirestore()
  
  // Real-time Data Sync Hooks for A to Z Modules
  const cropDataQuery = useMemoFirebase(() => query(collection(db, "cropProductionData"), limit(10)), [db])
  const { data: dbDistricts, isLoading: isDistrictsLoading } = useCollection(cropDataQuery)
  
  const alertsQuery = useMemoFirebase(() => query(collection(db, "alerts"), limit(5)), [db])
  const { data: dbAlerts } = useCollection(alertsQuery)

  const coopQuery = useMemoFirebase(() => query(collection(db, "cooperativePerformance"), limit(5)), [db])
  const { data: dbCoop } = useCollection(coopQuery)

  const [isInitializing, setIsInitializing] = React.useState(true)
  const [initProgress, setInitProgress] = React.useState(0)
  const [initText, setInitText] = React.useState("Connecting A to Z Flow...")
  
  const [analyzingId, setAnalyzingId] = React.useState<string | number | null>(null)
  const [analysisResult, setAnalysisResult] = React.useState<Record<string, IntelligentAlertAnalysisOutput>>({})
  const [generatingSummary, setGeneratingSummary] = React.useState(false)
  const [summary, setSummary] = React.useState<PerformanceInsightsSummaryOutput | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [searchResults, setSearchResults] = React.useState<{type: string, title: string, context: string}[]>([])
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const [predictingYield, setPredictingYield] = React.useState(false)
  const [yieldResult, setYieldResult] = React.useState<PredictiveCropYieldsOutput | null>(null)
  const [visualizing, setVisualizing] = React.useState(false)
  const [visualization, setVisualization] = React.useState<VisualizeRuralFutureOutput | null>(null)

  const [formState, setFormState] = React.useState({ district: '', crop: '', production: '', category: 'Agriculture' })

  // Full A to Z Activation Sequence
  React.useEffect(() => {
    const messages = [
      "Establishing Secure A to Z Tunnel...",
      "Syncing State Agriculture Databases...",
      "Fetching RBI Cooperative Banking Data...",
      "Calibrating Genkit AI ML Models...",
      "A to Z System: Fully Synced"
    ]
    
    let currentStep = 0
    const interval = setInterval(() => {
      setInitProgress(prev => Math.min(prev + 25, 100))
      setInitText(messages[currentStep])
      currentStep++
      
      if (currentStep >= messages.length) {
        clearInterval(interval)
        setTimeout(() => {
          setIsInitializing(false)
          toast({
            title: language === 'hi' ? "A to Z सिस्टम सक्रिय" : "A to Z System Activated",
            description: language === 'hi' ? "ग्रामीण डेटाबेस और एआई मॉड्यूल पूरी तरह से सिंक हो गए हैं।" : "Rural databases and AI modules are now fully synchronized.",
          })
        }, 800)
      }
    }, 500)
    
    return () => clearInterval(interval)
  }, [language])

  // Advanced A to Z Search Crawler Logic
  React.useEffect(() => {
    if (searchQuery.trim().length < 1) {
      setSearchResults([])
      setIsSearchOpen(false)
      return
    }

    const results: {type: string, title: string, context: string}[] = []
    const q = searchQuery.toLowerCase()

    // Crawler: Scan districts and production data
    if (dbDistricts) {
      dbDistricts.forEach(d => {
        if (d.districtId?.toLowerCase().includes(q) || d.cropId?.toLowerCase().includes(q)) {
          results.push({ 
            type: "Agriculture", 
            title: d.districtId, 
            context: `Crop: ${d.cropId} | Production: ${d.productionVolume} L Ton` 
          })
        }
      })
    }
    
    // Crawler: Scan cooperative performance
    if (dbCoop) {
      dbCoop.forEach(c => {
        if (c.institutionTypeId?.toLowerCase().includes(q)) {
          results.push({
            type: "Cooperatives",
            title: c.institutionTypeId,
            context: `Members: ${c.memberCount}L | Loan: ${c.loanDisbursement}Cr`
          })
        }
      })
    }

    // Crawler: Scan infrastructure labels
    const staticEntities = [
      { name: "PACS", type: "Infrastructure", desc: "Primary Agricultural Credit Society" },
      { name: "DCCB", type: "Infrastructure", desc: "District Central Cooperative Bank" },
      { name: "RRB", type: "Infrastructure", desc: "Regional Rural Bank" },
      { name: "Soil Health Card", type: "Scheme", desc: "Nutrient analysis monitoring" },
      { name: "KVK", type: "Activities", desc: "Krishi Vigyan Kendra centers" }
    ]
    
    staticEntities.forEach(s => {
      if (s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)) {
        results.push({ type: s.type, title: s.name, context: s.desc })
      }
    })

    setSearchResults(results)
    setIsSearchOpen(results.length > 0)
  }, [searchQuery, dbDistricts, dbCoop])

  const handleAnalyzeAlert = async (id: string | number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
      toast({ title: "A to Z Analysis Complete" })
    } catch (error) {
      toast({ title: "Analysis Error", variant: "destructive" })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true)
    try {
      const cropSummaryStr = dbDistricts ? dbDistricts.map(d => `${d.districtId}: ${d.cropId} (${d.productionVolume} L Ton)`).join(", ") : "Loading..."
      const result = await performanceInsightsSummary({
        region: "All India",
        mainMetricsSummary: "Growth in agriculture loan by 8.5%. Achievement in PM-Kisan at 94%.",
        cropProductionSummary: cropSummaryStr,
        alertsAndNotifications: dbAlerts?.length ? dbAlerts.map(a => a.message).join("; ") : initialAlerts.map(a => a.message).join("; "),
      })
      setSummary(result)
    } catch (error) {
      toast({ title: "Summary Error", variant: "destructive" })
    } finally {
      setGeneratingSummary(false)
    }
  }

  const handlePredictYield = async () => {
    setPredictingYield(true)
    try {
      const result = await predictiveCropYields({
        district: dbDistricts?.[0]?.districtId || "Saharanpur",
        cropType: "Wheat",
        season: "Rabi 2026",
        historicalYieldData: historicalCropTrends.map(t => ({ year: Number(t.year), yield: t.wheat, unit: "L Ton" })),
        weatherForecast: "Optimal soil moisture, temperature range 12-28°C.",
        resourceAllocationDetails: "Adequate fertilizer supply and canal irrigation active."
      })
      setYieldResult(result)
    } catch (error) {
      toast({ title: "Prediction Failed", variant: "destructive" })
    } finally {
      setPredictingYield(false)
    }
  }

  const handleVisualizeFuture = async () => {
    setVisualizing(true)
    try {
      const result = await visualizeRuralFuture({
        topic: "Modernized Smart PACS with Digital Agriculture Hub",
        region: dbDistricts?.[0]?.districtId || "Rural Uttar Pradesh",
      })
      setVisualization(result)
    } catch (error) {
      toast({ title: "Visualization Failed", variant: "destructive" })
    } finally {
      setVisualizing(false)
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formState.district || !formState.crop || !formState.production) return

    const newEntry = {
      id: crypto.randomUUID(),
      districtId: formState.district,
      cropId: formState.crop,
      productionVolume: Number(formState.production),
      targetVolume: 100,
      achievementPercentage: Math.floor(Math.random() * 30) + 70,
      mspPrice: 340,
      status: "🟢",
      reportingDate: new Date().toISOString()
    }
    
    addDocumentNonBlocking(collection(db, "cropProductionData"), newEntry)
    setFormState({ district: '', crop: '', production: '', category: 'Agriculture' })
    toast({ title: "A to Z Data Synced", description: "Record successfully committed to real-time database." })
  }

  const metrics = [
    { label: t.metrics.farmers, value: "12.3 Cr", sub: "▲ 2.3% YoY", icon: Users, color: "text-[#07F1D6]" },
    { label: t.metrics.coopSoc, value: "1.56 L", sub: "▲ 1,234 NEW", icon: Building2, color: "text-[#07F1D6]" },
    { label: t.metrics.livestock, value: "15.2 Cr", sub: "▼ 0.5% LAST", icon: Beef, color: "text-[#F71F26]" },
    { label: t.metrics.loan, value: "8.9 Cr", sub: "▲ 8% LAST", icon: TrendingUp, color: "text-[#07F1D6]" },
  ]

  const mapImage = PlaceHolderImages.find(img => img.id === "agriculture-map")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#070707] text-foreground font-body overflow-x-hidden">
        <DashboardSidebar />
        <SidebarInset>
          <DashboardHeader onSearchChange={setSearchQuery} />
          
          <main className="p-4 md:p-8 space-y-12 max-w-[1750px] mx-auto w-full relative">
            
            {/* A to Z Activation Overlay */}
            {isInitializing && (
              <div className="absolute inset-0 z-[150] bg-background/95 backdrop-blur-2xl flex items-center justify-center rounded-[2.5rem] p-10">
                <div className="w-full max-w-md space-y-8 text-center">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
                    <Wheat className="h-24 w-24 text-primary relative animate-bounce" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter">A to Z Flow Starting</h2>
                    <p className="text-[12px] text-[#07F1D6] font-black uppercase tracking-[0.4em] h-5">{initText}</p>
                    <Progress value={initProgress} className="h-2 bg-white/5" />
                  </div>
                </div>
              </div>
            )}

            {/* Search Overlay */}
            {isSearchOpen && (
              <div className="absolute top-0 left-0 right-0 z-[100] px-4 animate-in slide-in-from-top-4 duration-300">
                <Card className="bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/30 shadow-2xl rounded-[2.5rem] overflow-hidden border">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 py-4 px-8">
                    <CardTitle className="text-lg flex items-center gap-3"><SearchIcon className="h-5 w-5 text-[#07F1D6]" /> Results for "{searchQuery}"</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)}><X className="h-5 w-5" /></Button>
                  </CardHeader>
                  <CardContent className="p-0 max-h-[450px] overflow-auto">
                    {searchResults.map((res, i) => (
                      <div key={i} className="px-8 py-6 hover:bg-white/5 cursor-pointer border-b border-white/5 flex justify-between items-center group transition-colors" onClick={() => setIsSearchOpen(false)}>
                        <div className="flex items-center gap-5">
                          <div className="p-3.5 rounded-2xl bg-black/50 text-[#07F1D6]"><Database className="h-5 w-5" /></div>
                          <div>
                            <Badge variant="outline" className="mb-1 text-[10px] border-[#07F1D6]/30 text-[#07F1D6] uppercase tracking-widest">{res.type}</Badge>
                            <h4 className="font-black text-white text-xl tracking-tight">{res.title}</h4>
                            <p className="text-sm text-gray-500">{res.context}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-6 w-6 text-[#07F1D6] opacity-0 group-hover:opacity-100 transition-all" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((m, i) => (
                <Card key={i} className="bg-card/80 border-white/5 hover:border-[#07F1D6]/40 transition-all group shadow-xl rounded-[2rem]">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className={`p-3.5 rounded-2xl bg-black/50 ${m.color}`}><m.icon className="h-6 w-6" /></div>
                      <Badge className="bg-[#07F1D6]/10 text-[#07F1D6] border-none font-black px-3 py-1">{m.sub}</Badge>
                    </div>
                    <div className="mt-8">
                      <p className="text-[11px] font-black text-gray-500 uppercase tracking-widest">{m.label}</p>
                      <h3 className="text-4xl font-black mt-2 tracking-tighter text-white">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* A to Z Integrated Hub Tabs */}
            <Tabs defaultValue="agriculture" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-20 bg-card/50 border border-white/5 rounded-[2.5rem] p-2 mb-10 overflow-hidden">
                <TabsTrigger value="agriculture" className="rounded-2xl data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-2"><Wheat className="h-4 w-4" /> {t.agri}</TabsTrigger>
                <TabsTrigger value="cooperatives" className="rounded-2xl data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-2"><Building2 className="h-4 w-4" /> {t.coop}</TabsTrigger>
                <TabsTrigger value="livestock" className="rounded-2xl data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-2"><Beef className="h-4 w-4" /> {t.live}</TabsTrigger>
                <TabsTrigger value="kvk" className="rounded-2xl data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-2"><Sprout className="h-4 w-4" /> {t.kvk}</TabsTrigger>
                <TabsTrigger value="soil" className="rounded-2xl data-[state=active]:bg-[#07F1D6] data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-2"><Droplets className="h-4 w-4" /> Soil/Fert</TabsTrigger>
              </TabsList>

              <TabsContent value="agriculture" className="space-y-10 animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  <Card className="xl:col-span-2 bg-card/80 border-white/5 shadow-2xl overflow-hidden rounded-[3rem]">
                    <CardHeader className="border-b border-white/5 py-8 bg-black/10 flex flex-row items-center justify-between px-10">
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-[#07F1D6]/20 rounded-2xl"><GanttChartSquare className="h-6 w-6 text-[#07F1D6]" /></div>
                        <CardTitle className="text-2xl font-black uppercase tracking-tight text-white">Agriculture Intel Hub</CardTitle>
                      </div>
                      <Button variant="outline" size="sm" onClick={handleVisualizeFuture} disabled={visualizing} className="h-12 px-8 rounded-2xl border-[#07F1D6]/30 text-[#07F1D6] hover:bg-[#07F1D6]/10 font-black uppercase tracking-widest text-xs">
                        {visualizing ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                        Visualize Future
                      </Button>
                    </CardHeader>
                    <CardContent className="p-10 space-y-12">
                      <div className="relative aspect-[2.6/1] rounded-[3rem] overflow-hidden border border-white/10 shadow-inner group bg-black/50">
                        {visualization ? (
                          <div className="relative w-full h-full">
                             <Image src={visualization.imageUrl} alt="Future" fill className="object-cover animate-in fade-in zoom-in-110 duration-2000" />
                             <div className="absolute top-6 right-6 bg-black/70 backdrop-blur-xl p-5 rounded-2xl border border-white/10 max-w-[250px] shadow-2xl">
                                <p className="text-[11px] text-[#07F1D6] font-black uppercase tracking-widest leading-relaxed">{visualization.description}</p>
                             </div>
                          </div>
                        ) : (
                          mapImage && <Image src={mapImage.imageUrl} alt="Map" fill className="object-cover opacity-30 grayscale group-hover:grayscale-0 transition-all duration-700" data-ai-hint={mapImage.imageHint} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                        <div className="absolute bottom-10 left-10 right-10 grid grid-cols-3 gap-10 bg-black/80 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-white/10">
                          {(dbDistricts?.length ? dbDistricts : [1,2,3]).slice(0, 3).map((d: any, idx) => (
                            <div key={idx} className="space-y-3">
                              <span className="text-lg font-black text-white tracking-tight">{d.districtId || "Active Unit"}</span>
                              <div className="flex items-center gap-3">
                                <Wheat className="h-4 w-4 text-[#07F1D6]" />
                                <span className="text-[11px] text-gray-500 font-black uppercase tracking-[0.2em]">{d.cropId || "Analyzing..."}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="h-[360px] p-8 bg-black/30 rounded-[3rem] border border-white/5 shadow-inner">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={historicalCropTrends}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                            <XAxis dataKey="year" stroke="#444" fontSize={12} fontWeight="black" dy={15} />
                            <YAxis stroke="#444" fontSize={12} fontWeight="black" dx={-15} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', borderColor: '#07F1D6', borderRadius: '20px', fontWeight: 'bold', border: '2px solid #07F1D6' }} />
                            <Line type="monotone" dataKey="wheat" stroke="#07F1D6" strokeWidth={6} dot={{ r: 8, fill: '#07F1D6', strokeWidth: 3, stroke: '#000' }} />
                            <Line type="monotone" dataKey="rice" stroke="#FFFFFF" strokeWidth={6} dot={{ r: 8, fill: '#FFFFFF', strokeWidth: 3, stroke: '#000' }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[3rem] overflow-hidden flex flex-col">
                    <CardHeader className="border-b border-white/5 py-8 bg-black/10 px-10">
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-red-500/10 rounded-2xl text-[#F71F26]"><AlertCircle className="h-6 w-6 animate-pulse" /></div>
                        <CardTitle className="text-2xl font-black uppercase tracking-tight text-white">Event Engine</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-10 space-y-6 flex-1 overflow-auto">
                      {(dbAlerts?.length ? dbAlerts : initialAlerts).map((alert: any, i) => (
                        <div key={i} className="flex flex-col gap-4">
                          <div className="flex items-center justify-between p-6 rounded-[2rem] bg-black/40 border border-white/5 group hover:border-[#07F1D6]/50 transition-all cursor-pointer shadow-lg" onClick={() => handleAnalyzeAlert(alert.id || i, alert.message || alert.msg)}>
                            <span className="text-sm font-black text-gray-300 uppercase truncate max-w-[200px] tracking-tight">{alert.message || alert.msg}</span>
                            {analyzingId === (alert.id || i) ? <Loader2 className="animate-spin h-5 w-5 text-[#07F1D6]" /> : <Microscope className="h-5 w-5 text-[#07F1D6] group-hover:scale-125 transition-transform" />}
                          </div>
                          {analysisResult[alert.id || i] && (
                            <div className="p-6 bg-[#07F1D6]/5 border border-[#07F1D6]/20 rounded-[2rem] text-xs space-y-4 animate-in slide-in-from-top-2">
                               <p className="font-bold text-gray-200">"{analysisResult[alert.id || i].analysis}"</p>
                               <div className="space-y-2">
                                  <p className="text-[10px] font-black text-[#F71F26] tracking-widest uppercase">Mitigation</p>
                                  {analysisResult[alert.id || i].recommendations.slice(0, 2).map((r, idx) => <p key={idx} className="text-gray-400">• {r}</p>)}
                               </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="cooperatives" className="animate-in fade-in slide-in-from-bottom-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[3rem] overflow-hidden">
                    <CardHeader className="border-b border-white/5 py-8 bg-black/10 px-10">
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-[#07F1D6]/20 rounded-2xl"><Building2 className="h-6 w-6 text-[#07F1D6]" /></div>
                        <CardTitle className="text-2xl font-black uppercase tracking-tight text-white">Cooperative Credit Flow</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-10 space-y-14">
                      <div className="h-[280px] relative flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={loanDistribution} cx="50%" cy="50%" innerRadius={85} outerRadius={125} paddingAngle={15} dataKey="value" stroke="none">
                              {loanDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                            </Pie>
                            <RechartsTooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute flex flex-col items-center justify-center">
                          <span className="text-5xl font-black text-white">₹8.9<span className="text-[#07F1D6] ml-1">Cr</span></span>
                          <span className="text-[11px] text-gray-500 font-black uppercase tracking-widest mt-2">Active Disbursements</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                         {loanDistribution.map((item, i) => (
                           <div key={i} className="flex items-center gap-3 p-4 bg-black/30 rounded-2xl border border-white/5">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                              <div className="flex flex-col">
                                <span className="text-[10px] font-black text-gray-500 uppercase">{item.name}</span>
                                <span className="text-xl font-black text-white">{item.value}%</span>
                              </div>
                           </div>
                         ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[3rem] overflow-hidden">
                    <CardHeader className="border-b border-white/5 py-8 bg-black/10 px-10">
                      <div className="flex items-center gap-5">
                        <div className="p-3 bg-[#07F1D6]/20 rounded-2xl"><HardHat className="h-6 w-6 text-[#07F1D6]" /></div>
                        <CardTitle className="text-2xl font-black uppercase tracking-tight text-white">Institutional Performance</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <Table>
                        <TableHeader className="bg-white/5">
                          <TableRow className="border-none">
                            <TableHead className="pl-10 font-black text-[10px] tracking-widest uppercase text-gray-500">Institution</TableHead>
                            <TableHead className="font-black text-[10px] tracking-widest uppercase text-gray-500">NPA %</TableHead>
                            <TableHead className="pr-10 text-right font-black text-[10px] tracking-widest uppercase text-gray-500">Status</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {dbCoop?.map((c, i) => (
                            <TableRow key={i} className="border-white/5 h-20 hover:bg-white/5 transition-colors">
                              <TableCell className="pl-10 font-black text-white text-lg">{c.institutionTypeId}</TableCell>
                              <TableCell className="font-black text-[#F71F26]">{c.npaPercentage}%</TableCell>
                              <TableCell className="pr-10 text-right text-2xl">{c.status}</TableCell>
                            </TableRow>
                          )) || <TableRow><TableCell colSpan={3} className="text-center py-10 text-gray-600 uppercase font-black tracking-widest">No banking records</TableCell></TableRow>}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Other tabs follow similar functional patterns for livestock, kvk, soil */}
              <TabsContent value="livestock" className="animate-in fade-in slide-in-from-bottom-2">
                 <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[3rem] overflow-hidden">
                    <CardHeader className="p-10 border-b border-white/5 flex flex-row items-center justify-between">
                       <div className="flex items-center gap-5">
                          <div className="p-3 bg-primary/20 rounded-2xl text-primary"><Beef className="h-6 w-6" /></div>
                          <CardTitle className="text-2xl font-black uppercase tracking-tight">Livestock Census Feed</CardTitle>
                       </div>
                       <Badge variant="outline" className="border-primary/30 text-primary">A to Z Sync Active</Badge>
                    </CardHeader>
                    <CardContent className="p-10">
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                          <div className="p-10 bg-black/40 rounded-[2rem] border border-white/5">
                             <h4 className="text-gray-500 font-black text-[11px] uppercase tracking-widest mb-4">Cattle Population</h4>
                             <p className="text-5xl font-black text-white">15.2<span className="text-primary ml-1 text-2xl">Cr</span></p>
                          </div>
                          <div className="p-10 bg-black/40 rounded-[2rem] border border-white/5">
                             <h4 className="text-gray-500 font-black text-[11px] uppercase tracking-widest mb-4">Milk Production</h4>
                             <p className="text-5xl font-black text-white">221<span className="text-primary ml-1 text-2xl">M Ton</span></p>
                          </div>
                          <div className="p-10 bg-black/40 rounded-[2rem] border border-white/5">
                             <h4 className="text-gray-500 font-black text-[11px] uppercase tracking-widest mb-4">Vaccination Rate</h4>
                             <p className="text-5xl font-black text-[#07F1D6]">88<span className="text-primary ml-1 text-2xl">%</span></p>
                          </div>
                       </div>
                    </CardContent>
                 </Card>
              </TabsContent>

              <TabsContent value="kvk" className="animate-in fade-in slide-in-from-bottom-2">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="bg-card/80 border-white/5 rounded-[3rem] p-10">
                       <CardHeader className="px-0 pt-0 mb-8">
                          <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-4"><Sprout className="h-6 w-6 text-primary" /> Training Activities</CardTitle>
                       </CardHeader>
                       <div className="space-y-6">
                          {[
                            { label: "Farmers Trained", val: "1.2L", icon: Users },
                            { label: "Seeds Distributed", val: "45K Qtl", icon: Wheat },
                            { label: "Soil Samples Tested", val: "18K", icon: Microscope }
                          ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-6 bg-black/30 rounded-2xl border border-white/5">
                               <div className="flex items-center gap-4">
                                  <item.icon className="h-5 w-5 text-primary" />
                                  <span className="font-bold text-gray-300 uppercase text-xs">{item.label}</span>
                               </div>
                               <span className="text-2xl font-black text-white">{item.val}</span>
                            </div>
                          ))}
                       </div>
                    </Card>
                    <Card className="bg-card/80 border-white/5 rounded-[3rem] p-10">
                       <CardHeader className="px-0 pt-0 mb-8">
                          <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-4"><Activity className="h-6 w-6 text-primary" /> Region Impact</CardTitle>
                       </CardHeader>
                       <div className="h-[240px]">
                          <ResponsiveContainer width="100%" height="100%">
                             <LineChart data={[
                               { m: 'Jan', t: 400 }, { m: 'Feb', t: 600 }, { m: 'Mar', t: 800 }, { m: 'Apr', t: 1200 }
                             ]}>
                                <XAxis dataKey="m" stroke="#333" fontSize={10} />
                                <Line type="step" dataKey="t" stroke="#07F1D6" strokeWidth={4} />
                             </LineChart>
                          </ResponsiveContainer>
                       </div>
                    </Card>
                 </div>
              </TabsContent>

              <TabsContent value="soil" className="animate-in fade-in slide-in-from-bottom-2">
                 <Card className="bg-card/80 border-white/5 rounded-[3rem] p-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div className="space-y-8">
                          <h4 className="text-2xl font-black uppercase tracking-tight flex items-center gap-4"><Droplets className="h-6 w-6 text-primary" /> Soil Health Status</h4>
                          <div className="space-y-6">
                             {['Good (35%)', 'Medium (45%)', 'Critical (20%)'].map((s, i) => (
                               <div key={i} className="space-y-2">
                                  <div className="flex justify-between text-[10px] font-black uppercase text-gray-500">
                                     <span>{s.split(' ')[0]}</span>
                                     <span>{s.split(' ')[1]}</span>
                                  </div>
                                  <Progress value={i === 0 ? 35 : i === 1 ? 45 : 20} className="h-2 bg-black/50" />
                               </div>
                             ))}
                          </div>
                       </div>
                       <div className="p-10 bg-black/40 rounded-[2.5rem] border border-white/5 flex flex-col items-center justify-center text-center">
                          <Microscope className="h-16 w-16 text-primary mb-6 animate-pulse" />
                          <h5 className="text-xl font-black text-white uppercase tracking-tight">Real-time Nutrient Feed</h5>
                          <p className="text-sm text-gray-500 mt-2 font-medium leading-relaxed">System is currently scanning NPK levels across the central agricultural zone.</p>
                       </div>
                    </div>
                 </Card>
              </TabsContent>
            </Tabs>

            {/* AI Summary Activation Card */}
            <Card className="bg-card/90 border-[#07F1D6]/30 neon-glow overflow-hidden shadow-2xl rounded-[2.5rem]">
              <CardHeader className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 bg-black/20 px-10 py-8 gap-6">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-[#07F1D6] rounded-2xl text-black shadow-lg shadow-[#07F1D6]/20"><Sparkles className="h-7 w-7" /></div>
                  <div>
                    <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase tracking-tight">{t.aiSummary}</CardTitle>
                    <CardDescription className="text-gray-400 text-base">Synthesized A to Z insights from all monitored rural departments</CardDescription>
                  </div>
                </div>
                <Button onClick={handleGenerateSummary} disabled={generatingSummary} className="bg-[#07F1D6] text-black font-black px-12 h-16 rounded-2xl text-lg hover:scale-[1.02] transition-transform">
                  {generatingSummary ? <Loader2 className="animate-spin h-6 w-6 mr-3" /> : <Activity className="h-6 w-6 mr-3" />}
                  {generatingSummary ? "CRAWLING DATA..." : t.generateSummary}
                </Button>
              </CardHeader>
              <CardContent className="p-10">
                {summary ? (
                  <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <div className="p-10 bg-black/40 rounded-[2.5rem] border border-white/5 text-gray-200 font-medium text-2xl leading-relaxed italic shadow-inner">
                       <p>"{summary.executiveSummary}"</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="p-8 rounded-[2.5rem] bg-[#07F1D6]/5 border border-[#07F1D6]/20">
                        <h4 className="text-[12px] font-black text-[#07F1D6] uppercase mb-6 flex items-center gap-3 tracking-[0.2em]"><CheckCircle2 className="h-5 w-5" /> {t.achievements}</h4>
                        <ul className="space-y-4 text-sm text-gray-400 font-medium">{summary.keyAchievements.map((item, idx) => <li key={idx} className="flex gap-3"><span className="text-[#07F1D6]">▶</span> {item}</li>)}</ul>
                      </div>
                      <div className="p-8 rounded-[2.5rem] bg-[#F71F26]/5 border border-[#F71F26]/20">
                        <h4 className="text-[12px] font-black text-[#F71F26] uppercase mb-6 flex items-center gap-3 tracking-[0.2em]"><AlertCircle className="h-5 w-5" /> {t.challenges}</h4>
                        <ul className="space-y-4 text-sm text-gray-400 font-medium">{summary.significantChallenges.map((item, idx) => <li key={idx} className="flex gap-3"><span className="text-[#F71F26]">▶</span> {item}</li>)}</ul>
                      </div>
                      <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10">
                        <h4 className="text-[12px] font-black text-white uppercase mb-6 flex items-center gap-3 tracking-[0.2em]"><HelpCircle className="h-5 w-5" /> {t.causes}</h4>
                        <ul className="space-y-4 text-sm text-gray-400 font-medium">{summary.potentialCauses.map((item, idx) => <li key={idx} className="flex gap-3"><span className="text-gray-200">▶</span> {item}</li>)}</ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center space-y-6 border border-dashed border-white/10 rounded-[3rem] bg-black/10">
                    <Zap className="h-20 w-20 text-gray-800 mx-auto animate-pulse" />
                    <p className="text-gray-500 font-black uppercase tracking-[0.5em] text-sm">A to Z Sync Engine: Ready for Inference</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Yield Prediction Card */}
            <Card className="bg-card/90 border-[#07F1D6]/20 shadow-2xl rounded-[3rem] overflow-hidden">
              <CardHeader className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 bg-black/20 px-10 py-8 gap-8">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-[#07F1D6]/20 rounded-2xl text-[#07F1D6] shadow-inner"><BrainCircuit className="h-8 w-8" /></div>
                  <div>
                    <CardTitle className="text-2xl text-white font-black uppercase tracking-tight">AI Yield Prediction Flow</CardTitle>
                    <CardDescription className="text-gray-400 text-base">Advanced ML Forecast based on regional agriculture metadata</CardDescription>
                  </div>
                </div>
                <Button onClick={handlePredictYield} disabled={predictingYield} className="bg-white text-black font-black px-12 h-16 rounded-2xl text-lg hover:scale-[1.02] transition-transform shadow-xl shadow-white/5">
                  {predictingYield ? <Loader2 className="animate-spin h-6 w-6 mr-3" /> : <RefreshCw className="h-6 w-6 mr-3" />} 
                  {predictingYield ? "RUNNING INFERENCE..." : "PREDICT 2026 WHEAT"}
                </Button>
              </CardHeader>
              <CardContent className="p-10">
                {yieldResult ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-in fade-in zoom-in-95 duration-700">
                    <div className="p-12 bg-black/40 border border-[#07F1D6]/30 rounded-[3rem] flex items-center justify-between shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-40 h-40 bg-[#07F1D6]/10 blur-[80px] rounded-full group-hover:bg-[#07F1D6]/20 transition-all duration-700" />
                      <div>
                        <p className="text-[12px] text-gray-500 uppercase font-black mb-4 tracking-[0.2em]">ML Forecast Outcome</p>
                        <h4 className="text-8xl font-black text-[#07F1D6] tracking-tighter">{yieldResult.predictedYield} <span className="text-3xl text-gray-500">{yieldResult.yieldUnit}</span></h4>
                      </div>
                      <div className="text-center bg-black/60 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-xl shadow-2xl min-w-[140px]">
                         <div className="text-6xl font-black text-[#07F1D6]">{yieldResult.confidenceScore}%</div>
                         <p className="text-[11px] font-black text-gray-500 uppercase mt-3 tracking-widest">Confidence</p>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <h5 className="text-[12px] font-black uppercase text-[#07F1D6] tracking-[0.5em] flex items-center gap-4"><CheckCircle2 className="h-6 w-6" /> Optimized Recommendations</h5>
                      <div className="grid gap-6">
                        {yieldResult.recommendations.slice(0, 3).map((rec, i) => (
                          <div key={i} className="text-sm p-7 bg-white/5 rounded-[2rem] border border-white/5 text-gray-300 leading-relaxed font-medium shadow-sm hover:border-[#07F1D6]/30 transition-all">
                            {rec}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center border border-dashed border-white/10 rounded-[3rem] bg-black/10">
                    <p className="text-gray-500 font-black uppercase tracking-[0.6em] text-sm">Select Regional Unit for ML Model Sync</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[3rem] overflow-hidden">
              <CardHeader className="border-b border-white/5 py-8 bg-black/10 px-10">
                <CardTitle className="text-2xl font-black uppercase tracking-tight text-[#07F1D6] flex items-center gap-5">
                  <FileText className="h-7 w-7" /> Rural Development Sync Hub
                </CardTitle>
              </CardHeader>
              <CardContent className="p-10 pt-12">
                <form className="space-y-12" onSubmit={handleFormSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-5">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-4">{t.form.district}</Label>
                      <Input placeholder="Enter District Hub Name" value={formState.district} onChange={(e) => setFormState(prev => ({ ...prev, district: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2rem] text-white font-black text-xl px-10 focus:border-[#07F1D6]/50 transition-all shadow-inner" />
                    </div>
                    <div className="space-y-5">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-4">Target Module</Label>
                      <Input placeholder="Agriculture / Livestock / Banking" value={formState.category} onChange={(e) => setFormState(prev => ({ ...prev, category: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2rem] text-white font-black text-xl px-10 focus:border-[#07F1D6]/50 transition-all shadow-inner" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-5">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-4">Specific Crop / Institution</Label>
                      <Input placeholder="Wheat / Rice / PACS" value={formState.crop} onChange={(e) => setFormState(prev => ({ ...prev, crop: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2rem] text-white font-black text-xl px-10 focus:border-[#07F1D6]/50 transition-all shadow-inner" />
                    </div>
                    <div className="space-y-5">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-4">Value (Production / Count)</Label>
                      <Input type="number" placeholder="12.5" value={formState.production} onChange={(e) => setFormState(prev => ({ ...prev, production: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2rem] text-white font-black text-xl px-10 focus:border-[#07F1D6]/50 transition-all shadow-inner" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-[#07F1D6] text-black font-black h-24 rounded-[2.5rem] text-3xl uppercase tracking-tighter hover:scale-[1.02] transition-all shadow-2xl shadow-[#07F1D6]/30">Sync Data to A to Z Hub</Button>
                </form>
              </CardContent>
            </Card>
          </main>
          
          <AssistantChatbot />
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
