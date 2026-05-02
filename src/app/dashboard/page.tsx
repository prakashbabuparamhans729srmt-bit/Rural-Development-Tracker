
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
  GanttChart,
  Eye,
  Sparkles,
  FileText,
  Sprout,
  Droplets,
  HardHat,
  Cpu,
  Globe,
  Radio
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { predictiveCropYields, type PredictiveCropYieldsOutput } from "@/ai/flows/predictive-crop-yields-flow"
import { visualizeRuralFuture, type VisualizeRuralFutureOutput } from "@/ai/flows/visualize-rural-future-flow"
import { toast } from "@/hooks/use-toast"
import { useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, useUser, useDoc } from "@/firebase"
import { collection, query, limit, orderBy, doc } from "firebase/firestore"

const historicalCropTrends = [
  { year: '2022', wheat: 1090, rice: 1240, sugar: 4050 },
  { year: '2023', wheat: 1120, rice: 1280, sugar: 4150 },
  { year: '2024', wheat: 1150, rice: 1320, sugar: 4250 },
  { year: '2025', wheat: 1180, rice: 1350, sugar: 4350 },
]

export default function TrackerDashboard() {
  const { t, language } = useLanguage()
  const db = useFirestore()
  const { user } = useUser()
  
  // Real-time Sync for A to Z Flow
  const cropDataQuery = useMemoFirebase(() => query(collection(db, "cropProductionData"), limit(15), orderBy("reportingDate", "desc")), [db])
  const { data: dbDistricts, isLoading: isAgriLoading } = useCollection(cropDataQuery)
  
  const alertsQuery = useMemoFirebase(() => query(collection(db, "alerts"), orderBy("alertTimestamp", "desc"), limit(5)), [db])
  const { data: dbAlerts } = useCollection(alertsQuery)

  const adminDocRef = useMemoFirebase(() => user ? doc(db, "admins", user.uid) : null, [db, user])
  const { data: adminProfile } = useDoc(adminDocRef)

  const [isInitializing, setIsInitializing] = React.useState(true)
  const [initProgress, setInitProgress] = React.useState(0)
  const [initText, setInitText] = React.useState("Initiating A to Z Flow...")
  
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

  // PWA/App Launch Sequence
  React.useEffect(() => {
    const messages = [
      "Establishing A to Z Tunnel...",
      "Syncing 20 Language Modules...",
      "Activating Firebase Real-time Feeds...",
      "A to Z System: ACTIVE & SECURE"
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
            title: "A to Z Flow Activated",
            description: "Installable PWA system now fully connected.",
          })
        }, 800)
      }
    }, 500)
    
    return () => clearInterval(interval)
  }, [])

  // Search Crawler logic for A to Z Hub
  React.useEffect(() => {
    if (searchQuery.trim().length < 1) {
      setSearchResults([])
      setIsSearchOpen(false)
      return
    }

    const results: {type: string, title: string, context: string}[] = []
    const q = searchQuery.toLowerCase()

    if (dbDistricts) {
      dbDistricts.forEach(d => {
        if (d.districtId?.toLowerCase().includes(q) || d.cropId?.toLowerCase().includes(q)) {
          results.push({ type: "Agriculture", title: d.districtId, context: `Crop: ${d.cropId} | Production: ${d.productionVolume}` })
        }
      })
    }
    
    setSearchResults(results)
    setIsSearchOpen(results.length > 0)
  }, [searchQuery, dbDistricts])

  const handleAnalyzeAlert = async (id: string | number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
      toast({ title: "Analysis Complete", description: "AI analysis synchronized." })
    } catch (error) {
      toast({ title: "Analysis Error", variant: "destructive" })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true)
    try {
      const cropSummaryStr = dbDistricts ? dbDistricts.map(d => `${d.districtId}: ${d.productionVolume}`).join(", ") : "Syncing..."
      const result = await performanceInsightsSummary({
        region: "All India Hub",
        mainMetricsSummary: "A to Z growth across all rural sectors.",
        cropProductionSummary: cropSummaryStr,
        alertsAndNotifications: dbAlerts?.length ? dbAlerts.map(a => a.message).join("; ") : "No active alerts.",
      })
      setSummary(result)
      toast({ title: "Summary Generated", description: "A to Z executive insights ready." })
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
        district: dbDistricts?.[0]?.districtId || "Saharanpur Hub",
        cropType: "Wheat",
        season: "Rabi 2026",
        historicalYieldData: historicalCropTrends.map(t => ({ year: Number(t.year), yield: t.wheat, unit: "L Ton" })),
        weatherForecast: "Optimal conditions via A to Z metrics.",
        resourceAllocationDetails: "Resources aligned via KVK Hub."
      })
      setYieldResult(result)
      toast({ title: "Prediction Success", description: "A to Z Yield core active." })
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
        topic: "A to Z Digital Rural Bank",
        region: dbDistricts?.[0]?.districtId || "Uttar Pradesh",
      })
      setVisualization(result)
      toast({ title: "Future Visualized", description: "A to Z neural image generated." })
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
    toast({ title: "A to Z Sync Successful", description: "Real-time record written to Firebase." })
  }

  const mapImage = PlaceHolderImages.find(img => img.id === "agriculture-map")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#070707] text-foreground font-body overflow-x-hidden">
        <DashboardSidebar />
        <SidebarInset className="bg-[#070707]">
          <DashboardHeader onSearchChange={setSearchQuery} />
          
          <main className="p-4 md:p-10 space-y-12 max-w-[1750px] mx-auto w-full relative">
            
            {/* Launch Screen Overlay */}
            {isInitializing && (
              <div className="fixed inset-0 z-[200] bg-[#070707] flex items-center justify-center p-10">
                <div className="w-full max-w-md space-y-10 text-center animate-in fade-in duration-700">
                  <div className="relative inline-block group">
                    <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse-slow" />
                    <Wheat className="h-32 w-32 text-primary relative animate-bounce" />
                  </div>
                  <div className="space-y-6">
                    <h2 className="text-5xl font-black text-white uppercase tracking-tighter leading-none">A to Z App<br/><span className="text-primary">Loading</span></h2>
                    <div className="h-6 flex items-center justify-center gap-3">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <p className="text-[12px] text-primary/80 font-black uppercase tracking-[0.4em]">{initText}</p>
                    </div>
                    <Progress value={initProgress} className="h-1 bg-white/5" />
                  </div>
                </div>
              </div>
            )}

            {/* Global Search Results Overlay */}
            {isSearchOpen && (
              <div className="absolute top-0 left-0 right-0 z-[100] px-4 animate-in slide-in-from-top-4 duration-300">
                <Card className="bg-[#161C21]/95 backdrop-blur-3xl border-primary/30 shadow-2xl rounded-[3rem] overflow-hidden border">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 py-6 px-10">
                    <CardTitle className="text-xl flex items-center gap-4 text-white"><SearchIcon className="h-6 w-6 text-primary" /> System Crawler: "{searchQuery}"</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)} className="rounded-full hover:bg-white/10"><X className="h-6 w-6" /></Button>
                  </CardHeader>
                  <CardContent className="p-0 max-h-[500px] overflow-auto">
                    {searchResults.map((res, i) => (
                      <div key={i} className="px-10 py-8 hover:bg-white/5 cursor-pointer border-b border-white/5 flex justify-between items-center group transition-all" onClick={() => setIsSearchOpen(false)}>
                        <div className="flex items-center gap-6">
                          <div className="p-4 rounded-2xl bg-black/50 text-primary shadow-inner"><Database className="h-6 w-6" /></div>
                          <div>
                            <Badge variant="outline" className="mb-2 text-[10px] border-primary/30 text-primary uppercase tracking-widest">{res.type}</Badge>
                            <h4 className="font-black text-white text-2xl tracking-tighter">{res.title}</h4>
                            <p className="text-sm text-gray-500 font-medium">{res.context}</p>
                          </div>
                        </div>
                        <ArrowRight className="h-6 w-6 text-primary opacity-0 group-hover:opacity-100 transition-all" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Metric Hub */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: t.metrics.farmers, value: "12.3 Cr", icon: Users, color: "text-primary" },
                { label: t.metrics.coopSoc, value: "1.56 L", icon: Building2, color: "text-primary" },
                { label: t.metrics.livestock, value: "15.2 Cr", icon: Beef, color: "text-accent" },
                { label: t.metrics.loan, value: "8.9 Cr", icon: TrendingUp, color: "text-primary" },
              ].map((m, i) => (
                <Card key={i} className="bg-card/80 border-white/5 hover:border-primary/30 transition-all group shadow-2xl rounded-[2.5rem] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2" />
                  <CardContent className="p-8 relative z-10">
                    <div className="flex items-center justify-between mb-10">
                      <div className={`p-4 rounded-2xl bg-black/50 ${m.color} shadow-inner`}><m.icon className="h-7 w-7" /></div>
                      <Badge className="bg-primary/10 text-primary border-none font-black px-4 py-1 tracking-widest text-[10px]">A-Z SYNC</Badge>
                    </div>
                    <div>
                      <p className="text-[11px] font-black text-gray-500 uppercase tracking-[0.3em]">{m.label}</p>
                      <h3 className="text-5xl font-black mt-3 tracking-tighter text-white">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Tabs defaultValue="agriculture" className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-20 bg-card/40 border border-white/5 rounded-[3rem] p-2 mb-12">
                <TabsTrigger value="agriculture" className="rounded-2xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-3"><Wheat className="h-4 w-4" /> {t.agri}</TabsTrigger>
                <TabsTrigger value="cooperatives" className="rounded-2xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-3"><Building2 className="h-4 w-4" /> {t.coop}</TabsTrigger>
                <TabsTrigger value="livestock" className="rounded-2xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-3"><Beef className="h-4 w-4" /> {t.live}</TabsTrigger>
                <TabsTrigger value="kvk" className="rounded-2xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-3"><Sprout className="h-4 w-4" /> {t.kvk}</TabsTrigger>
                <TabsTrigger value="soil" className="rounded-2xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-xs gap-3"><Droplets className="h-4 w-4" /> SOIL HUB</TabsTrigger>
              </TabsList>

              <TabsContent value="agriculture" className="space-y-12">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                  <Card className="xl:col-span-2 bg-card/80 border-white/5 shadow-2xl overflow-hidden rounded-[3.5rem] relative">
                    <CardHeader className="border-b border-white/5 py-10 bg-black/20 flex flex-row items-center justify-between px-12">
                      <div className="flex items-center gap-6">
                        <div className="p-4 bg-primary/20 rounded-2xl shadow-inner"><GanttChart className="h-7 w-7 text-primary" /></div>
                        <div>
                          <CardTitle className="text-3xl font-black uppercase tracking-tight text-white">Rural Matrix Hub</CardTitle>
                          {adminProfile && <Badge className="bg-primary text-black font-black ml-2 mt-1">SUPER ADMIN</Badge>}
                        </div>
                      </div>
                      <Button variant="outline" onClick={handleVisualizeFuture} disabled={visualizing} className="h-14 px-10 rounded-2xl border-primary/30 text-primary hover:bg-primary/10 font-black uppercase text-xs tracking-widest shadow-xl">
                        {visualizing ? <Loader2 className="animate-spin h-5 w-5 mr-3" /> : <Eye className="h-5 w-5 mr-3" />}
                        Visualize Future
                      </Button>
                    </CardHeader>
                    <CardContent className="p-12 space-y-14">
                      <div className="relative aspect-[2.4/1] rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl group bg-black/40">
                        {visualization ? (
                          <div className="relative w-full h-full animate-in zoom-in-95 duration-1000">
                             <Image src={visualization.imageUrl} alt="Future Vision" fill className="object-cover" />
                             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                             <div className="absolute bottom-10 left-10 bg-black/80 backdrop-blur-2xl p-8 rounded-[2rem] border border-white/10 max-w-[400px] shadow-2xl">
                                <h5 className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-3">AI A-Z Visionary</h5>
                                <p className="text-sm text-white font-medium italic">"{visualization.description}"</p>
                             </div>
                          </div>
                        ) : (
                          mapImage && <Image src={mapImage.imageUrl} alt="India Hub Map" fill className="object-cover opacity-40 group-hover:opacity-100 transition-all duration-1000" data-ai-hint={mapImage.imageHint} />
                        )}
                      </div>
                      <div className="h-[400px] p-10 bg-black/40 rounded-[3rem] border border-white/5 shadow-inner">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={historicalCropTrends}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                            <XAxis dataKey="year" stroke="#444" fontSize={12} fontWeight="black" dy={20} />
                            <YAxis stroke="#444" fontSize={12} fontWeight="black" dx={-20} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', borderColor: '#07F1D6', borderRadius: '24px', border: '2px solid #07F1D6', padding: '16px' }} />
                            <Line type="monotone" dataKey="wheat" stroke="#07F1D6" strokeWidth={6} dot={{ r: 10, fill: '#07F1D6', stroke: '#000', strokeWidth: 3 }} />
                            <Line type="monotone" dataKey="rice" stroke="#FFFFFF" strokeWidth={6} dot={{ r: 10, fill: '#FFFFFF', stroke: '#000', strokeWidth: 3 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[3.5rem] overflow-hidden flex flex-col">
                    <CardHeader className="border-b border-white/5 py-10 bg-black/20 px-12 flex flex-row items-center gap-6">
                      <div className="p-4 bg-accent/20 rounded-2xl text-accent shadow-inner"><AlertCircle className="h-7 w-7 animate-pulse" /></div>
                      <CardTitle className="text-3xl font-black uppercase tracking-tight text-white">Alert Hub</CardTitle>
                    </CardHeader>
                    <CardContent className="p-12 space-y-8 flex-1 overflow-auto">
                      {(dbAlerts || []).map((alert: any, i) => (
                        <div key={i} className="flex flex-col gap-4 animate-in slide-in-from-right-4 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                          <div className="flex items-center justify-between p-8 rounded-[2.5rem] bg-black/40 border border-white/5 group hover:border-primary/50 transition-all cursor-pointer shadow-xl" onClick={() => handleAnalyzeAlert(alert.id, alert.message)}>
                            <div className="flex flex-col">
                              <span className="text-xs font-black text-gray-500 uppercase tracking-widest mb-1">Critical Intel</span>
                              <span className="text-lg font-black text-white truncate max-w-[220px]">{alert.message}</span>
                            </div>
                            <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-black transition-all">
                               {analyzingId === alert.id ? <Loader2 className="animate-spin h-6 w-6" /> : <Microscope className="h-6 w-6" />}
                            </div>
                          </div>
                          {analysisResult[alert.id] && (
                            <div className="p-8 bg-primary/5 border border-primary/20 rounded-[2.5rem] text-sm space-y-5 shadow-inner">
                               <p className="font-bold text-gray-200 leading-relaxed italic">"{analysisResult[alert.id].analysis}"</p>
                            </div>
                          )}
                        </div>
                      ))}
                      {!dbAlerts?.length && (
                        <div className="text-center py-20 opacity-30">
                          <CheckCircle2 className="h-16 w-16 mx-auto mb-4" />
                          <p className="font-black uppercase tracking-widest text-[10px]">No Active Alerts</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>

            {/* AI Summary Activation */}
            <Card className="bg-card/90 border-primary/30 neon-glow overflow-hidden shadow-2xl rounded-[3rem]">
              <CardHeader className="flex flex-col lg:flex-row items-center justify-between border-b border-white/5 bg-black/30 px-12 py-10 gap-8">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-primary rounded-[1.5rem] text-black shadow-2xl shadow-primary/40"><Sparkles className="h-9 w-9" /></div>
                  <div>
                    <CardTitle className="text-4xl text-primary font-black uppercase tracking-tighter">{t.aiSummary}</CardTitle>
                    <CardDescription className="text-gray-400 font-medium mt-1">A to Z Neural Core • Full Activation</CardDescription>
                  </div>
                </div>
                <Button onClick={handleGenerateSummary} disabled={generatingSummary} className="bg-primary text-black font-black px-14 h-20 rounded-2xl text-xl hover:scale-105 transition-all shadow-2xl shadow-primary/20">
                  {generatingSummary ? <Loader2 className="animate-spin h-7 w-7 mr-4" /> : <Activity className="h-7 w-7 mr-4" />}
                  {generatingSummary ? "SYNTHESIZING..." : t.generateSummary}
                </Button>
              </CardHeader>
              <CardContent className="p-12">
                {summary ? (
                  <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
                    <div className="p-12 bg-black/50 rounded-[3rem] border border-white/5 text-gray-200 font-medium text-3xl leading-snug italic shadow-inner tracking-tight">
                       <p>"{summary.executiveSummary}"</p>
                    </div>
                  </div>
                ) : (
                  <div className="py-32 text-center border border-dashed border-white/10 rounded-[4rem] bg-black/20">
                    <Zap className="h-24 w-24 text-gray-800 mx-auto animate-pulse mb-8" />
                    <p className="text-gray-600 font-black uppercase tracking-[0.8em] text-[11px]">A-Z Sync Status: Ready for Inference</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* A to Z Yield HUB */}
            <Card className="bg-card/90 border-primary/20 shadow-2xl rounded-[3.5rem] overflow-hidden">
              <CardHeader className="flex flex-col lg:flex-row items-center justify-between border-b border-white/5 bg-black/30 px-12 py-10 gap-10">
                <div className="flex items-center gap-6">
                  <div className="p-5 bg-primary/20 rounded-[1.5rem] text-primary shadow-inner"><BrainCircuit className="h-9 w-9" /></div>
                  <div>
                    <CardTitle className="text-3xl text-white font-black uppercase tracking-tighter">Yield Hub Activation</CardTitle>
                    <CardDescription className="text-gray-400 font-medium mt-1">Predictive A-Z Analytics • Firebase Sync</CardDescription>
                  </div>
                </div>
                <Button onClick={handlePredictYield} disabled={predictingYield} className="bg-white text-black font-black px-14 h-20 rounded-2xl text-xl hover:scale-105 transition-all shadow-2xl">
                  {predictingYield ? <Loader2 className="animate-spin h-7 w-7 mr-4" /> : <RefreshCw className="h-7 w-7 mr-4" />} 
                  {predictingYield ? "CALCULATING..." : "PREDICT A-Z YIELD"}
                </Button>
              </CardHeader>
              <CardContent className="p-12">
                {yieldResult ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-16 animate-in zoom-in-95 duration-700">
                    <div className="p-14 bg-black/50 border border-primary/30 rounded-[4rem] flex flex-col md:flex-row items-center justify-between shadow-3xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
                      <div>
                        <p className="text-[12px] text-gray-500 uppercase font-black mb-6 tracking-[0.4em]">Predicted A-Z Volume</p>
                        <h4 className="text-9xl font-black text-primary tracking-tighter leading-none">{yieldResult.predictedYield} <span className="text-4xl text-gray-600 font-bold ml-2">{yieldResult.yieldUnit}</span></h4>
                      </div>
                      <div className="text-center bg-black/70 p-10 rounded-[3rem] border border-white/10 backdrop-blur-3xl min-w-[180px] shadow-2xl mt-10 md:mt-0">
                         <div className="text-7xl font-black text-primary tracking-tighter">{yieldResult.confidenceScore}%</div>
                         <p className="text-[11px] font-black text-gray-500 uppercase mt-4 tracking-widest">Confidence Score</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-32 text-center border border-dashed border-white/10 rounded-[4rem] bg-black/20">
                    <p className="text-gray-700 font-black uppercase tracking-[0.8em] text-[11px]">Neural A-Z Hub: Online | Metadata: Ready</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* A to Z Data Sync Hub */}
            <Card className="bg-card/80 border-white/5 shadow-2xl rounded-[4rem] overflow-hidden">
              <CardHeader className="border-b border-white/5 py-10 bg-black/20 px-12">
                <CardTitle className="text-3xl font-black uppercase tracking-tight text-primary flex items-center gap-6">
                  <Database className="h-8 w-8" /> A to Z Sync Hub
                </CardTitle>
              </CardHeader>
              <CardContent className="p-12 pt-16">
                <form className="space-y-14" onSubmit={handleFormSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-6">{t.form.district}</Label>
                      <Input placeholder="Enter Geographic ID" value={formState.district} onChange={(e) => setFormState(prev => ({ ...prev, district: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2.5rem] text-white font-black text-2xl px-10 focus:border-primary/50 shadow-inner" />
                    </div>
                    <div className="space-y-6">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-6">Primary Indicator</Label>
                      <Input placeholder="Enter Metric Key" value={formState.crop} onChange={(e) => setFormState(prev => ({ ...prev, crop: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2.5rem] text-white font-black text-2xl px-10 focus:border-primary/50 shadow-inner" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-6">Indicator Category</Label>
                      <Input placeholder="Sector Classification" value={formState.category} onChange={(e) => setFormState(prev => ({ ...prev, category: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2.5rem] text-white font-black text-2xl px-10 focus:border-primary/50 shadow-inner" />
                    </div>
                    <div className="space-y-6">
                      <Label className="text-[13px] uppercase text-gray-500 font-black tracking-[0.4em] ml-6">Measured Volume</Label>
                      <Input type="number" placeholder="Enter Numeric Value" value={formState.production} onChange={(e) => setFormState(prev => ({ ...prev, production: e.target.value }))} className="bg-black/60 h-20 border-white/10 rounded-[2.5rem] text-white font-black text-2xl px-10 focus:border-primary/50 shadow-inner" />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-primary text-black font-black h-28 rounded-[3rem] text-4xl uppercase tracking-tighter hover:scale-[1.01] transition-all shadow-3xl shadow-primary/30 active:scale-95">SYNC TO A TO Z CLOUD</Button>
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
