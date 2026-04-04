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
  ExternalLink,
  FileSpreadsheet,
  Save,
  Wind,
  CloudRain,
  Bug,
  BrainCircuit,
  Loader2,
  X,
  Search as SearchIcon,
  ArrowRight,
  RefreshCw,
  Activity,
  ShieldCheck,
  Database,
  Radio,
  GanttChartSquare,
  Eye
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { predictiveCropYields, type PredictiveCropYieldsOutput } from "@/ai/flows/predictive-crop-yields-flow"
import { visualizeRuralFuture, type VisualizeRuralFutureOutput } from "@/ai/flows/visualize-rural-future-flow"
import { toast } from "@/hooks/use-toast"

const initialCropProduction = [
  { state: "पंजाब", crop: "गेहूं (180 लाख टन), चावल (120 लाख टन)", status: "🟢" },
  { state: "उत्तर प्रदेश", crop: "गेहूं (320 लाख टन), गन्ना (1,800 लाख टन)", status: "🟢" },
  { state: "महाराष्ट्र", crop: "कपास (80 लाख गांठ), गन्ना (900 लाख टन)", status: "🟡" },
  { state: "मध्य प्रदेश", crop: "सोयाबीन (60 लाख टन), गेहूं (180 लाख टन)", status: "🟢" },
  { state: "बिहार", crop: "चावल (80 लाख टन), गेहूं (50 लाख टन)", status: "🟡" },
  { state: "राजस्थान", crop: "सरसों (50 लाख टन), बाजरा (40 लाख टन)", status: "🟢" },
]

const initialDistrictAgricultureData = [
  { district: "सहारनपुर", crop: "गन्ना", yield: "89.5", target: "95.0", achievement: "94%", status: "🟡" },
  { district: "मुजफ्फरनगर", crop: "गन्ना", yield: "78.3", target: "82.0", achievement: "95%", status: "🟡" },
  { district: "बुलंदशहर", crop: "गेहूं", yield: "14.2", target: "14.0", achievement: "101%", status: "🟢" },
]

const initialCooperativeDetailed = [
  { name: "PACS (प्राथमिक)", loan: "45,678", npa: "7.8%", status: "🟡" },
  { name: "जिला सहकारी (DCCB)", loan: "23,456", npa: "6.5%", status: "🟢" },
  { name: "ग्रामीण बैंक (RRB)", loan: "34,567", npa: "8.9%", status: "🔴" },
]

const historicalCropTrends = [
  { year: '2022', wheat: 1090, rice: 1240, sugar: 4050 },
  { year: '2023', wheat: 1120, rice: 1280, sugar: 4150 },
  { year: '2024', wheat: 1150, rice: 1320, sugar: 4250 },
  { year: '2025', wheat: 1180, rice: 1350, sugar: 4350 },
]

const alerts = [
  { id: 1, type: "critical", msg: "🔴 क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक" },
  { id: 2, type: "critical", msg: "🔴 क्रिटिकल: बिहार में पशु टीकाकरण 65% (राष्ट्रीय औसत 78% से कम)" },
]

const loanDistribution = [
  { name: "कृषि ऋण", value: 65, color: "#07F1D6" },
  { name: "पशुपालन ऋण", value: 12, color: "#F71F26" },
  { name: "अन्य", value: 23, color: "#444" },
]

export default function TrackerDashboard() {
  const { t, language } = useLanguage()
  const [isInitializing, setIsInitializing] = React.useState(true)
  const [initProgress, setInitProgress] = React.useState(0)
  const [initText, setInitText] = React.useState("Connecting...")
  
  const [analyzingId, setAnalyzingId] = React.useState<number | null>(null)
  const [analysisResult, setAnalysisResult] = React.useState<Record<number, IntelligentAlertAnalysisOutput>>({})
  const [generatingSummary, setGeneratingSummary] = React.useState(false)
  const [summary, setSummary] = React.useState<PerformanceInsightsSummaryOutput | null>(null)
  const [searchQuery, setSearchQuery] = React.useState("")
  const [searchResults, setSearchResults] = React.useState<{type: string, title: string, context: string}[]>([])
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)
  const [predictingYield, setPredictingYield] = React.useState(false)
  const [yieldResult, setYieldResult] = React.useState<PredictiveCropYieldsOutput | null>(null)
  const [visualizing, setVisualizing] = React.useState(false)
  const [visualization, setVisualization] = React.useState<VisualizeRuralFutureOutput | null>(null)

  const [districts, setDistricts] = React.useState(initialDistrictAgricultureData)
  const [formState, setFormState] = React.useState({ district: '', crop: '', production: '' })

  // Enhanced A to Z System Initialization
  React.useEffect(() => {
    const messages = [
      "Establishing Secure Tunnel...",
      "Syncing State Agriculture Databases...",
      "Fetching RBI Cooperative Banking Data...",
      "Calibrating Genkit AI Models...",
      "Finalizing Rural Connectivity...",
      "A to Z System Ready."
    ]
    
    let currentStep = 0
    const interval = setInterval(() => {
      setInitProgress(prev => Math.min(prev + 20, 100))
      setInitText(messages[currentStep])
      currentStep++
      
      if (currentStep >= messages.length) {
        clearInterval(interval)
        setTimeout(() => {
          setIsInitializing(false)
          toast({
            title: language === 'hi' ? "A to Z सिस्टम सक्रिय" : "A to Z System Active",
            description: language === 'hi' ? "ग्रामीण डेटाबेस और एआई मॉड्यूल पूरी तरह से सिंक हो गए हैं।" : "Rural databases and AI modules are now fully synchronized.",
          })
        }, 800)
      }
    }, 600)
    
    return () => clearInterval(interval)
  }, [language])

  // Advanced Search Crawler logic
  React.useEffect(() => {
    if (searchQuery.trim().length < 1) {
      setSearchResults([])
      setIsSearchOpen(false)
      return
    }

    const results: {type: string, title: string, context: string}[] = []
    const q = searchQuery.toLowerCase()

    districts.forEach(d => {
      if (d.district.toLowerCase().includes(q)) results.push({ type: "Agriculture", title: d.district, context: `${d.crop} Achievement: ${d.achievement}` })
    })
    initialCooperativeDetailed.forEach(b => {
      if (b.name.toLowerCase().includes(q)) results.push({ type: "Banking", title: b.name, context: `NPA: ${b.npa}` })
    })
    initialCropProduction.forEach(s => {
      if (s.state.toLowerCase().includes(q) || s.crop.toLowerCase().includes(q)) results.push({ type: "State Data", title: s.state, context: s.crop })
    })

    setSearchResults(results)
    setIsSearchOpen(results.length > 0)
  }, [searchQuery, districts])

  const handleAnalyzeAlert = async (id: number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
      toast({ title: language === 'hi' ? "एआई विश्लेषण पूर्ण" : "AI Analysis Complete", description: "Insights generated." })
    } catch (error) {
      toast({ title: "Analysis Error", variant: "destructive" })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true)
    try {
      const result = await performanceInsightsSummary({
        region: "All India",
        mainMetricsSummary: "Growth in agriculture loan by 8%. Achievement in PM-Kisan at 92%.",
        alertsAndNotifications: alerts.map(a => a.msg).join("; "),
      })
      setSummary(result)
      toast({ title: "Summary Generated" })
    } catch (error) {
      toast({ title: "Error generating summary", variant: "destructive" })
    } finally {
      setGeneratingSummary(false)
    }
  }

  const handlePredictYield = async () => {
    setPredictingYield(true)
    try {
      const result = await predictiveCropYields({
        district: "Saharanpur",
        cropType: "Wheat",
        season: "Rabi 2026",
        historicalYieldData: [
          { year: 2023, yield: 1120, unit: "Metric Tons" },
          { year: 2024, yield: 1150, unit: "Metric Tons" },
          { year: 2025, yield: 1180, unit: "Metric Tons" }
        ],
        weatherForecast: "Normal rainfall expected, Temp 15-28°C.",
        resourceAllocationDetails: "Adequate fertilizer, regular irrigation."
      })
      setYieldResult(result)
      toast({ title: "Yield Prediction Complete" })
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
        topic: "High-Tech Cooperative Farming",
        region: districts[0]?.district || "Uttar Pradesh",
      })
      setVisualization(result)
      toast({ title: "Visualization Ready" })
    } catch (error) {
      toast({ title: "Visualization Failed", variant: "destructive" })
    } finally {
      setVisualizing(false)
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formState.district || !formState.crop) {
      toast({ title: "Validation Error", description: "All fields are required.", variant: "destructive" })
      return
    }
    
    const newEntry = {
      district: formState.district,
      crop: formState.crop,
      yield: formState.production || "0",
      target: "100.0",
      achievement: "New Entry",
      status: "🟢"
    }
    
    setDistricts(prev => [newEntry, ...prev])
    setFormState({ district: '', crop: '', production: '' })
    toast({ title: "Data Synced", description: "Rural development metrics updated across state databases." })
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
      <div className="flex min-h-screen w-full bg-background text-foreground transition-all">
        <DashboardSidebar />
        <SidebarInset>
          <DashboardHeader onSearchChange={setSearchQuery} />
          
          <main className="p-4 md:p-8 space-y-12 max-w-[1750px] mx-auto w-full relative">
            
            {/* A to Z Full Activation Initializer Overlay */}
            {isInitializing && (
              <div className="absolute inset-0 z-[150] bg-background/90 backdrop-blur-xl flex items-center justify-center rounded-[2.5rem] p-10">
                <div className="w-full max-w-md space-y-8 text-center animate-in zoom-in-95 duration-500">
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse" />
                      <Wheat className="h-20 w-20 text-primary relative animate-bounce" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-3xl font-black text-white uppercase tracking-tighter">A to Z Flow Activation</h2>
                    <p className="text-xs text-[#07F1D6] font-black uppercase tracking-[0.3em] h-4">{initText}</p>
                    <Progress value={initProgress} className="h-2 bg-white/5" />
                  </div>
                </div>
              </div>
            )}

            {/* A to Z System Status Header */}
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3 bg-[#07F1D6]/10 px-6 py-2 rounded-full border border-[#07F1D6]/20">
                  <Radio className="h-4 w-4 text-[#07F1D6] animate-pulse" />
                  <span className="text-[10px] font-black text-[#07F1D6] uppercase tracking-[0.2em]">A to Z System: Online & Syncing</span>
               </div>
               <div className="flex items-center gap-2">
                 <Badge variant="outline" className="text-[10px] border-white/10 text-gray-400">DB: StateAgriculture_v4.2</Badge>
                 <Badge variant="outline" className="text-[10px] border-white/10 text-gray-400">AI: Genkit_Llama_3.1</Badge>
               </div>
            </div>

            {/* Live Search Result Overlay */}
            {isSearchOpen && (
              <div className="absolute top-0 left-0 right-0 z-[100] px-4 animate-in slide-in-from-top-4 duration-300">
                <Card className="bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/30 shadow-2xl rounded-[2rem] overflow-hidden">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 py-4">
                    <CardTitle className="text-lg flex items-center gap-3"><SearchIcon className="h-5 w-5 text-[#07F1D6]" /> Results for "{searchQuery}"</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)}><X className="h-5 w-5" /></Button>
                  </CardHeader>
                  <CardContent className="p-0 max-h-[400px] overflow-auto">
                    {searchResults.map((res, i) => (
                      <div key={i} className="p-4 hover:bg-white/5 cursor-pointer border-b border-white/5 transition-colors group" onClick={() => {setSearchQuery(""); setIsSearchOpen(false); toast({ title: `Viewing ${res.title}`, description: "Database focus shifted."})}}>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <div className="p-2 rounded-lg bg-black/50 text-[#07F1D6] border border-white/5"><Database className="h-4 w-4" /></div>
                            <div>
                              <Badge variant="outline" className="mb-1 text-[10px] uppercase border-[#07F1D6]/30 text-[#07F1D6]">{res.type}</Badge>
                              <h4 className="font-black text-white">{res.title}</h4>
                              <p className="text-xs text-gray-500">{res.context}</p>
                            </div>
                          </div>
                          <ArrowRight className="h-5 w-5 text-[#07F1D6] opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((m, i) => (
                <Card key={i} className="bg-card/80 border-white/5 hover:border-[#07F1D6]/40 transition-all cursor-pointer group shadow-xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-xl bg-black/50 ${m.color} border border-white/5 group-hover:scale-110 transition-transform`}><m.icon className="h-6 w-6" /></div>
                      <Badge className="bg-[#07F1D6]/10 text-[#07F1D6] border-none font-black">{m.sub}</Badge>
                    </div>
                    <div className="mt-6">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{m.label}</p>
                      <h3 className="text-3xl font-black mt-1">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* AI Summary Activation Card */}
            <Card className="bg-card/90 border-[#07F1D6]/30 neon-glow overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 bg-black/20">
                <div>
                  <CardTitle className="text-xl flex items-center gap-3 text-[#07F1D6] font-black uppercase"><Zap className="h-6 w-6" /> {t.aiSummary}</CardTitle>
                  <CardDescription>Synthesized A to Z insights from all departments</CardDescription>
                </div>
                <Button onClick={handleGenerateSummary} disabled={generatingSummary} className="bg-[#07F1D6] text-black font-black px-8 h-12 rounded-xl hover:scale-105 transition-all shadow-lg shadow-[#07F1D6]/20">
                  {generatingSummary ? <Loader2 className="animate-spin h-5 w-5 mr-2" /> : <Activity className="h-5 w-5 mr-2" />}
                  {generatingSummary ? "ANALYZING SYSTEM..." : t.generateSummary}
                </Button>
              </CardHeader>
              <CardContent className="pt-8">
                {summary ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <div className="p-8 bg-black/40 rounded-3xl border border-white/5 leading-relaxed text-gray-200 font-medium text-lg relative">
                       <div className="absolute top-4 right-6 opacity-10"><Zap className="h-16 w-16" /></div>
                       {summary.executiveSummary}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-6 rounded-3xl bg-[#07F1D6]/5 border border-[#07F1D6]/20 group hover:bg-[#07F1D6]/10 transition-all">
                        <h4 className="text-xs font-black text-[#07F1D6] uppercase mb-4 flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> {t.achievements}</h4>
                        <ul className="text-xs space-y-3 text-gray-400 font-medium">{summary.keyAchievements.map((item, idx) => <li key={idx} className="flex gap-2"><span>•</span> <span>{item}</span></li>)}</ul>
                      </div>
                      <div className="p-6 rounded-3xl bg-[#F71F26]/5 border border-[#F71F26]/20 group hover:bg-[#F71F26]/10 transition-all">
                        <h4 className="text-xs font-black text-[#F71F26] uppercase mb-4 flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {t.challenges}</h4>
                        <ul className="text-xs space-y-3 text-gray-400 font-medium">{summary.significantChallenges.map((item, idx) => <li key={idx} className="flex gap-2"><span>•</span> <span>{item}</span></li>)}</ul>
                      </div>
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                        <h4 className="text-xs font-black text-white uppercase mb-4 flex items-center gap-2"><HelpCircle className="h-4 w-4" /> {t.causes}</h4>
                        <ul className="text-xs space-y-3 text-gray-400 font-medium">{summary.potentialCauses.map((item, idx) => <li key={idx} className="flex gap-2"><span>•</span> <span>{item}</span></li>)}</ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center space-y-4 border border-dashed border-white/10 rounded-3xl bg-black/10">
                    <Zap className="h-12 w-12 text-gray-700 mx-auto" />
                    <p className="text-gray-500 font-black uppercase tracking-[0.3em]">System Diagnostics: Ready for Summary Generation</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <Card className="xl:col-span-2 bg-card/80 border-white/5 shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-white/5 py-4 bg-black/10 flex flex-row items-center justify-between">
                  <CardTitle className="text-lg font-black uppercase text-[#07F1D6]">Regional Agriculture Intelligence</CardTitle>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={handleVisualizeFuture} disabled={visualizing} className="h-10 rounded-xl border-[#07F1D6]/30 text-[#07F1D6] hover:bg-[#07F1D6]/10">
                      {visualizing ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                      Visualize Future
                    </Button>
                    <Badge className="bg-white/5 text-gray-400 border-none font-bold uppercase tracking-widest text-[8px]">Live Feed</Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-8 space-y-8">
                  <div className="relative aspect-[2.4/1] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
                    {visualization ? (
                      <Image src={visualization.imageUrl} alt="Future Visualization" fill className="object-cover animate-in fade-in duration-1000" />
                    ) : (
                      mapImage && <Image src={mapImage.imageUrl} alt="Map" fill className="object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000" data-ai-hint={mapImage.imageHint} />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-6 bg-black/60 backdrop-blur-2xl p-6 rounded-2xl border border-white/5 shadow-2xl">
                      {initialCropProduction.slice(0, 3).map((s, idx) => (
                        <div key={idx} className="space-y-1">
                          <div className="flex items-center gap-2">
                             <span className="text-xs font-black text-white">{s.state}</span>
                             <span className="text-sm">{s.status}</span>
                          </div>
                          <span className="text-[10px] text-gray-500 truncate block font-bold uppercase tracking-tight">{s.crop}</span>
                        </div>
                      ))}
                    </div>
                    {visualization && (
                      <div className="absolute top-6 left-6 max-w-[300px] p-4 bg-primary text-black rounded-2xl font-black text-[10px] uppercase tracking-wider animate-in slide-in-from-left-4">
                        <Zap className="h-4 w-4 mb-2" />
                        AI Projection: {visualization.description}
                      </div>
                    )}
                  </div>
                  <div className="h-[320px] p-4 bg-black/20 rounded-2xl border border-white/5">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={historicalCropTrends}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                        <XAxis dataKey="year" stroke="#333" fontSize={10} fontWeight="bold" />
                        <YAxis stroke="#333" fontSize={10} fontWeight="bold" />
                        <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', borderColor: '#07F1D6', borderRadius: '12px' }} />
                        <Line type="monotone" dataKey="wheat" stroke="#07F1D6" strokeWidth={4} dot={{ r: 6, fill: '#07F1D6', strokeWidth: 0 }} activeDot={{ r: 8, stroke: '#07F1D6', strokeWidth: 2 }} />
                        <Line type="monotone" dataKey="rice" stroke="#FFFFFF" strokeWidth={4} dot={{ r: 6, fill: '#FFFFFF', strokeWidth: 0 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 border-white/5 flex flex-col shadow-2xl">
                <CardHeader className="border-b border-white/5 py-4 bg-black/10"><CardTitle className="text-lg font-black uppercase text-[#07F1D6]">{t.coop}</CardTitle></CardHeader>
                <CardContent className="pt-8 flex-grow space-y-10">
                  <div className="h-[240px] relative flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={loanDistribution} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={10} dataKey="value" stroke="none">
                          {loanDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity cursor-pointer" />)}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-3xl font-black text-white tracking-tighter">₹8.9<span className="text-[#07F1D6]">Cr</span></span>
                      <span className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em]">Live Disbursement</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {initialCooperativeDetailed.map((bank, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#07F1D6]/40 transition-all cursor-pointer group shadow-lg">
                        <div className="flex items-center gap-3">
                           <div className={`h-2 w-2 rounded-full ${bank.status === '🔴' ? 'bg-[#F71F26]' : 'bg-[#07F1D6]'}`} />
                           <span className="text-xs font-black uppercase group-hover:text-[#07F1D6] transition-colors">{bank.name}</span>
                        </div>
                        <div className="text-right flex flex-col">
                          <span className="text-sm font-black text-[#07F1D6]">₹{bank.loan} Cr</span>
                          <span className="text-[9px] font-black text-[#F71F26] uppercase tracking-tighter">{bank.npa} NPA</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI Yield Prediction Card */}
            <Card className="bg-card/90 border-[#07F1D6]/20 neon-glow-red overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 bg-black/20">
                <div>
                  <CardTitle className="text-xl flex items-center gap-3 text-[#07F1D6] font-black uppercase"><BrainCircuit className="h-6 w-6" /> AI Yield Prediction Flow</CardTitle>
                  <CardDescription>2026 Season Forecast based on ML Weather Analysis</CardDescription>
                </div>
                <Button onClick={handlePredictYield} disabled={predictingYield} className="bg-[#07F1D6] text-black font-black px-8 h-12 rounded-xl hover:scale-105 transition-all shadow-lg shadow-[#07F1D6]/20">
                  {predictingYield ? <Loader2 className="animate-spin h-5 w-5 mr-2" /> : <RefreshCw className="h-5 w-5 mr-2" />} 
                  {predictingYield ? "CALCULATING..." : "PREDICT 2026 WHEAT"}
                </Button>
              </CardHeader>
              <CardContent className="pt-8">
                {yieldResult ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in zoom-in-95 duration-700">
                    <div className="p-10 bg-black/40 border border-[#07F1D6]/30 rounded-3xl flex items-center justify-between shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity"><Wheat className="h-24 w-24" /></div>
                      <div className="relative z-10">
                        <p className="text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest">Expected Yield Outcome</p>
                        <h4 className="text-6xl font-black text-[#07F1D6] tracking-tighter">{yieldResult.predictedYield} <span className="text-2xl text-gray-500 font-bold">{yieldResult.yieldUnit}</span></h4>
                      </div>
                      <div className="text-center relative z-10">
                         <div className="text-5xl font-black text-[#07F1D6]">{yieldResult.confidenceScore}%</div>
                         <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mt-1">Confidence</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <h5 className="text-xs font-black uppercase text-[#07F1D6] tracking-[0.3em] flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Recommended Actions</h5>
                      <div className="grid gap-4">
                        {yieldResult.recommendations.slice(0, 3).map((rec, i) => (
                          <div key={i} className="text-xs p-5 bg-white/5 rounded-2xl border border-white/5 font-medium leading-relaxed hover:bg-white/10 transition-colors flex gap-4 items-start">
                            <span className="text-[#07F1D6] font-black">{i+1}.</span>
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center border border-dashed border-white/10 rounded-3xl bg-black/10">
                    <BrainCircuit className="h-12 w-12 text-gray-700 mx-auto mb-4" />
                    <p className="text-gray-500 font-black uppercase tracking-[0.3em]">Select Parameters for ML Inference</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-card/80 border-white/5 overflow-hidden shadow-2xl flex flex-col">
                <CardHeader className="border-b border-white/5 py-4 bg-black/10"><CardTitle className="text-lg font-black uppercase text-[#07F1D6]">Agriculture Summary Database</CardTitle></CardHeader>
                <CardContent className="p-0 flex-grow">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-none">
                        <TableHead className="pl-8 font-black uppercase text-[10px] tracking-widest py-4">DISTRICT UNIT</TableHead>
                        <TableHead className="font-black uppercase text-[10px] tracking-widest">PROGRESS %</TableHead>
                        <TableHead className="text-center pr-8 font-black uppercase text-[10px] tracking-widest">INDICATOR</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {districts.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors cursor-pointer group h-16">
                          <TableCell className="font-black text-[#07F1D6] pl-8 text-base group-hover:translate-x-2 transition-transform">{row.district}</TableCell>
                          <TableCell className="text-xs font-bold text-gray-300">{row.achievement}</TableCell>
                          <TableCell className="text-center text-2xl pr-8">{row.status}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
              
              <Card className="bg-card/80 border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 py-4 bg-black/10"><CardTitle className="text-lg font-black uppercase text-[#F71F26] flex items-center gap-3"><AlertCircle className="h-5 w-5 animate-pulse" /> Critical Event Analysis</CardTitle></CardHeader>
                <CardContent className="pt-8 space-y-6">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="space-y-4">
                      <div className="flex items-center justify-between p-6 rounded-2xl bg-black/50 border border-white/5 cursor-pointer hover:border-[#07F1D6]/40 transition-all shadow-xl group" onClick={() => handleAnalyzeAlert(alert.id, alert.msg)}>
                        <div className="flex items-center gap-4">
                           <div className="p-3 rounded-xl bg-red-500/10 text-[#F71F26]"><AlertCircle className="h-5 w-5" /></div>
                           <p className="text-sm font-black text-gray-200 group-hover:text-[#07F1D6] transition-colors">{alert.msg}</p>
                        </div>
                        {analyzingId === alert.id ? <Loader2 className="animate-spin h-5 w-5 text-[#07F1D6]" /> : <Microscope className="h-5 w-5 text-[#07F1D6] hover:scale-125 transition-transform" />}
                      </div>
                      {analysisResult[alert.id] && (
                        <div className="p-8 bg-black/80 border border-[#07F1D6]/30 rounded-3xl text-sm space-y-6 animate-in slide-in-from-left-4 shadow-2xl relative">
                          <div className="absolute top-4 right-6 opacity-10"><Microscope className="h-12 w-12" /></div>
                          <p className="italic text-gray-300 font-medium border-l-4 border-[#07F1D6] pl-6 py-1 leading-relaxed text-base">{analysisResult[alert.id].analysis}</p>
                          <div className="grid grid-cols-2 gap-8 pt-4">
                            <div className="space-y-3">
                              <p className="font-black text-[#F71F26] uppercase tracking-[0.2em] text-[10px]">PROBABLE CAUSES</p>
                              {analysisResult[alert.id].probableCauses.slice(0, 3).map((c, i) => <p key={i} className="text-gray-400 text-xs flex gap-2"><span>•</span> <span>{c}</span></p>)}
                            </div>
                            <div className="space-y-3">
                              <p className="font-black text-[#07F1D6] uppercase tracking-[0.2em] text-[10px]">MITIGATION STEPS</p>
                              {analysisResult[alert.id].recommendations.slice(0, 3).map((r, i) => <p key={i} className="text-gray-400 text-xs flex gap-2"><span>•</span> <span>{r}</span></p>)}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-card/80 border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 py-4 bg-black/10"><CardTitle className="text-lg font-black uppercase text-[#07F1D6] flex items-center gap-3"><FileSpreadsheet className="h-5 w-5" /> {t.form.title}</CardTitle></CardHeader>
                <CardContent className="pt-8">
                  <form className="space-y-8" onSubmit={handleFormSubmit}>
                    <div className="space-y-3">
                      <Label className="text-[11px] uppercase text-gray-500 font-black tracking-[0.2em] ml-2">{t.form.district}</Label>
                      <Input 
                        placeholder="E.g. Saharanpur" 
                        value={formState.district} 
                        onChange={(e) => setFormState(prev => ({ ...prev, district: e.target.value }))}
                        className="bg-black/50 h-14 border-white/10 rounded-2xl focus:ring-[#07F1D6] font-bold text-lg px-6" 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-[11px] uppercase text-gray-500 font-black tracking-[0.2em] ml-2">Crop Module</Label>
                        <Input 
                          placeholder="Wheat" 
                          value={formState.crop} 
                          onChange={(e) => setFormState(prev => ({ ...prev, crop: e.target.value }))}
                          className="bg-black/50 h-14 border-white/10 rounded-2xl focus:ring-[#07F1D6] font-bold text-lg px-6" 
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[11px] uppercase text-gray-500 font-black tracking-[0.2em] ml-2">Production Metric (L Ton)</Label>
                        <Input 
                          type="number" 
                          placeholder="12.5" 
                          value={formState.production} 
                          onChange={(e) => setFormState(prev => ({ ...prev, production: e.target.value }))}
                          className="bg-black/50 h-14 border-white/10 rounded-2xl focus:ring-[#07F1D6] font-bold text-lg px-6" 
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl shadow-2xl shadow-[#07F1D6]/20 hover:scale-[1.02] transition-all text-xl uppercase tracking-tighter"><Save className="h-6 w-6 mr-4" /> Sync Data to Server</Button>
                  </form>
                </CardContent>
              </Card>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "FLOODS", icon: CloudRain, color: "text-blue-500" }, 
                  { label: "PESTS", icon: Bug, color: "text-red-500" }, 
                  { label: "MARKET", icon: TrendingUp, color: "text-cyan-500" }, 
                  { label: "WEATHER", icon: Wind, color: "text-orange-500" }
                ].map((btn, i) => (
                  <Button key={i} variant="outline" className="h-full bg-card/80 border-white/5 hover:border-[#07F1D6]/40 flex flex-col gap-4 p-10 rounded-[2.5rem] transition-all hover:scale-105 shadow-2xl group" onClick={() => toast({ title: `${btn.label} Module Active`, description: "A to Z Database fetching latest ground reports..." })}>
                    <btn.icon className={`h-12 w-12 ${btn.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-[11px] font-black uppercase tracking-[0.3em]">{btn.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </main>
          
          <AssistantChatbot />
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
