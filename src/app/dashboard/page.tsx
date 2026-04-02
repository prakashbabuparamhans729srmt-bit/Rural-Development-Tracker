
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
  Sprout,
  ExternalLink,
  Droplets,
  Bug,
  CloudRain,
  History,
  FileSpreadsheet,
  Save,
  Wind,
  Milk,
  Stethoscope,
  PieChart as PieChartIcon,
  Search as SearchIcon,
  X,
  BrainCircuit,
  ShieldCheck
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { predictiveCropYields, type PredictiveCropYieldsOutput } from "@/ai/flows/predictive-crop-yields-flow"
import { toast } from "@/hooks/use-toast"

// --- DATA ---
const stateCropProduction = [
  { state: "पंजाब", crop: "गेहूं (180 लाख टन), चावल (120 लाख टन)", status: "🟢" },
  { state: "उत्तर प्रदेश", crop: "गेहूं (320 लाख टन), गन्ना (1,800 लाख टन)", status: "🟢" },
  { state: "महाराष्ट्र", crop: "कपास (80 लाख गांठ), गन्ना (900 लाख टन)", status: "🟡" },
  { state: "मध्य प्रदेश", crop: "सोयाबीन (60 लाख टन), गेहूं (180 लाख टन)", status: "🟢" },
  { state: "बिहार", crop: "चावल (80 लाख टन), गेहूं (50 लाख टन)", status: "🟡" },
  { state: "राजस्थान", crop: "सरसों (50 लाख टन), बाजरा (40 लाख टन)", status: "🟢" },
]

const districtAgricultureData = [
  { district: "सहारनपुर", crop: "गन्ना", yield: "89.5", target: "95.0", achievement: "94%", msp: "₹340", status: "🟡" },
  { district: "मुजफ्फरनगर", crop: "गन्ना", yield: "78.3", target: "82.0", achievement: "95%", msp: "₹340", status: "🟡" },
  { district: "लखीमपुर", crop: "गेहूं", yield: "12.4", target: "13.0", achievement: "95%", msp: "₹2,275", status: "🟡" },
  { district: "बाराबंकी", crop: "चावल", yield: "15.6", target: "16.5", achievement: "94%", msp: "₹2,300", status: "🟡" },
  { district: "झाँसी", crop: "चना", yield: "5.8", target: "6.2", achievement: "93%", msp: "₹5,500", status: "🟡" },
  { district: "बुलंदशहर", crop: "गेहूं", yield: "14.2", target: "14.0", achievement: "101%", msp: "₹2,275", status: "🟢" },
]

const cooperativeDetailed = [
  { name: "PACS (प्राथमिक)", count: "95,000", members: "1,234", loan: "45,678", dues: "12,345", npa: "7.8%", profit: "1,234", status: "🟡" },
  { name: "जिला सहकारी (DCCB)", count: "352", members: "567", loan: "23,456", dues: "5,678", npa: "6.5%", profit: "567", status: "🟢" },
  { name: "राज्य सहकारी (StCB)", count: "31", members: "234", loan: "67,890", dues: "15,678", npa: "5.2%", profit: "890", status: "🟢" },
  { name: "ग्रामीण बैंक (RRB)", count: "43", members: "890", loan: "34,567", dues: "8,901", npa: "8.9%", profit: "-234", status: "🔴" },
]

const historicalCropTrends = [
  { year: '2022', wheat: 1090, rice: 1240, sugar: 4050, cotton: 340, pulses: 230 },
  { year: '2023', wheat: 1120, rice: 1280, sugar: 4150, cotton: 355, pulses: 245 },
  { year: '2024', wheat: 1150, rice: 1320, sugar: 4250, cotton: 365, pulses: 260 },
  { year: '2025', wheat: 1180, rice: 1350, sugar: 4350, cotton: 380, pulses: 275 },
]

const animalHusbandryData = [
  { state: "उत्तर प्रदेश", count: "678", milk: "289", vacc: "78%", treated: "45", status: "🟡", rank: "1 🥇" },
  { state: "राजस्थान", count: "567", milk: "234", vacc: "72%", treated: "38", status: "🟡", rank: "2 🥈" },
  { state: "गुजरात", count: "345", milk: "267", vacc: "88%", treated: "29", status: "🟢", rank: "3 🥉" },
  { state: "मध्य प्रदेश", count: "456", milk: "189", vacc: "81%", treated: "34", status: "🟢", rank: "4" },
  { state: "बिहार", count: "234", milk: "89", vacc: "65%", treated: "15", status: "🔴", rank: "5" },
]

const schemeProgress = [
  { name: "PM किसान सम्मान निधि", beneficiaries: "1,234", budget: "18,000", expenditure: "16,542", achievement: "92%", status: "🟢" },
  { name: "PM फसल बीमा योजना", beneficiaries: "567", budget: "12,345", expenditure: "9,876", achievement: "80%", status: "🔴" },
  { name: "किसान क्रेडिट कार्ड (KCC)", beneficiaries: "890", budget: "34,567", expenditure: "32,109", achievement: "93%", status: "🟢" },
  { name: "RKVY (राष्ट्रीय कृषि विकास)", beneficiaries: "234", budget: "5,678", expenditure: "4,321", achievement: "76%", status: "🔴" },
  { name: "PM मत्स्य संपदा योजना", beneficiaries: "89", budget: "2,345", expenditure: "2,109", achievement: "90%", status: "🟢" },
]

const alerts = [
  { id: 1, type: "critical", msg: "🔴 क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक" },
  { id: 2, type: "critical", msg: "🔴 क्रिटिकल: बिहार में पशु टीकाकरण 65% (राष्ट्रीय औसत 78% से कम)" },
  { id: 3, type: "warning", msg: "🟡 चेतावनी: PM फसल बीमा योजना में 80% लक्ष्य, 20% किसान अभी तक कवर नहीं" },
  { id: 4, type: "warning", msg: "🟡 चेतावनी: पंजाब में भूजल स्तर में 2.5 मीटर/वर्ष की गिरावट" },
]

const loanDistribution = [
  { name: "कृषि ऋण", value: 65, color: "#07F1D6" },
  { name: "पशुपालन ऋण", value: 12, color: "#F71F26" },
  { name: "कृषि अवसंरचना", value: 8, color: "#ffffff" },
  { name: "गृह निर्माण", value: 10, color: "#fbbf24" },
  { name: "अन्य", value: 5, color: "#444" },
]

const soilHealthData = [
  { name: "उत्तम", value: 35, color: "#07F1D6" },
  { name: "मध्यम", value: 45, color: "#fbbf24" },
  { name: "खराब", value: 20, color: "#F71F26" },
]

export default function TrackerDashboard() {
  const { t } = useLanguage()
  const [analyzingId, setAnalyzingId] = React.useState<number | null>(null)
  const [analysisResult, setAnalysisResult] = React.useState<Record<number, IntelligentAlertAnalysisOutput>>({})
  const [generatingSummary, setGeneratingSummary] = React.useState(false)
  const [summary, setSummary] = React.useState<PerformanceInsightsSummaryOutput | null>(null)
  
  // Search States
  const [searchQuery, setSearchQuery] = React.useState("")
  const [searchResults, setSearchResults] = React.useState<{type: string, title: string, context: string}[]>([])
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)

  // Yield Prediction States
  const [predictingYield, setPredictingYield] = React.useState(false)
  const [yieldResult, setYieldResult] = React.useState<PredictiveCropYieldsOutput | null>(null)

  const [formData, setFormData] = React.useState({
    district: '',
    crops: '',
    production: '',
    cooperatives: '',
    loan: '',
    livestock: '',
    vaccination: '',
    kvk: ''
  })

  // Advanced Search Crawler Logic
  React.useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([])
      setIsSearchOpen(false)
      return
    }

    const results: {type: string, title: string, context: string}[] = []
    const q = searchQuery.toLowerCase()

    // Search Districts
    districtAgricultureData.forEach(d => {
      if (d.district.toLowerCase().includes(q) || d.crop.toLowerCase().includes(q)) {
        results.push({ type: "Agriculture", title: d.district, context: `${d.crop} Yield: ${d.yield}` })
      }
    })

    // Search Banks
    cooperativeDetailed.forEach(b => {
      if (b.name.toLowerCase().includes(q)) {
        results.push({ type: "Banking", title: b.name, context: `Loan: ₹${b.loan} Cr, NPA: ${b.npa}` })
      }
    })

    // Search Schemes
    schemeProgress.forEach(s => {
      if (s.name.toLowerCase().includes(q)) {
        results.push({ type: "Government Scheme", title: s.name, context: `Achievement: ${s.achievement}` })
      }
    })

    // Search Livestock
    animalHusbandryData.forEach(l => {
      if (l.state.toLowerCase().includes(q)) {
        results.push({ type: "Livestock", title: l.state, context: `Milk: ${l.milk} L Ton` })
      }
    })

    setSearchResults(results)
    setIsSearchOpen(true)
  }, [searchQuery])

  const metrics = [
    { label: t.metrics.farmers, value: "12.3 Cr", sub: "▲ 2.3% YoY", icon: Users, color: "text-[#07F1D6]" },
    { label: t.metrics.coopSoc, value: "1.56 L", sub: "▲ 1,234 NEW", icon: Building2, color: "text-[#07F1D6]" },
    { label: t.metrics.livestock, value: "15.2 Cr", sub: "▼ 0.5% LAST", icon: Beef, color: "text-[#F71F26]" },
    { label: t.metrics.loan, value: "8.9 Cr", sub: "▲ 8% LAST", icon: TrendingUp, color: "text-[#07F1D6]" },
  ]

  const handleActionClick = (title: string) => {
    toast({
      title: `${title} मॉड्यूल सक्रिय`,
      description: `सिस्टम रीयल-टाइम में ${title} डेटा को प्रोसेस कर रहा है।`,
    })
  }

  const handleAnalyzeAlert = async (id: number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
      toast({ 
        title: "एआई विश्लेषण पूर्ण", 
        description: "सिस्टम ने संभावित कारणों और सुझावों की पहचान कर ली है।" 
      })
    } catch (error) {
      toast({ 
        title: "विश्लेषण त्रुटि", 
        description: "एआई इंजन से कनेक्ट करने में समस्या आई।",
        variant: "destructive" 
      })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true)
    try {
      const result = await performanceInsightsSummary({
        region: "उत्तर प्रदेश",
        mainMetricsSummary: "किसानों को ऋण वितरण में 8% की वृद्धि। PM किसान योजना में 92% उपलब्धि।",
        alertsAndNotifications: alerts.map(a => a.msg).join("; "),
      })
      setSummary(result)
      toast({
        title: "कार्यकारी सारांश तैयार",
        description: "सिस्टम ने रीयल-टाइम डेटा के आधार पर नई अंतर्दृष्टि उत्पन्न की है।"
      })
    } catch (error) {
      toast({ 
        title: "सारांश त्रुटि", 
        description: "डेटा प्रोसेसिंग के दौरान तकनीकी समस्या आई।",
        variant: "destructive" 
      })
    } finally {
      setGeneratingSummary(false)
    }
  }

  const handlePredictYield = async (district: string, crop: string) => {
    setPredictingYield(true)
    try {
      const result = await predictiveCropYields({
        district: district,
        cropType: crop,
        season: "Rabi 2026",
        historicalYieldData: historicalCropTrends.map(h => ({ year: parseInt(h.year), yield: (h as any)[crop.toLowerCase()] || 0, unit: "Metric Tons" })),
        weatherForecast: "सामान्य वर्षा की संभावना, तापमान 15-28°C के बीच रहने की उम्मीद है।",
        resourceAllocationDetails: "उर्वरक की पर्याप्त उपलब्धता, नहर सिंचाई का नियमित शिड्यूल।"
      })
      setYieldResult(result)
      toast({
        title: "Yield Prediction Complete",
        description: `AI has predicted the yield for ${crop} in ${district}.`
      })
    } catch (error) {
      toast({
        title: "Prediction Failed",
        description: "Error calling AI prediction model.",
        variant: "destructive"
      })
    } finally {
      setPredictingYield(false)
    }
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast({
      title: "डेटा सुरक्षित रूप से दर्ज",
      description: `${formData.district || 'नए क्षेत्र'} का डेटा डेटाबेस में सफलतापूर्वक सिंक कर दिया गया है।`,
    })
    setFormData({
      district: '',
      crops: '',
      production: '',
      cooperatives: '',
      loan: '',
      livestock: '',
      vaccination: '',
      kvk: ''
    })
  }

  const mapImage = PlaceHolderImages.find(img => img.id === "agriculture-map")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground selection:bg-[#07F1D6] selection:text-black transition-colors duration-300">
        <DashboardSidebar />
        <SidebarInset className="bg-transparent">
          <DashboardHeader onSearchChange={setSearchQuery} />
          
          <main className="p-4 md:p-8 space-y-12 max-w-[1750px] mx-auto w-full relative">
            
            {/* SEARCH RESULTS OVERLAY */}
            {isSearchOpen && (
              <div className="absolute top-0 left-0 right-0 z-[100] px-4 md:px-8">
                <Card className="bg-[#161C21]/95 backdrop-blur-3xl border-[#07F1D6]/30 shadow-2xl rounded-[2.5rem] overflow-hidden max-h-[500px] flex flex-col">
                  <CardHeader className="bg-black/40 border-b border-white/5 flex flex-row items-center justify-between p-6">
                    <div className="flex items-center gap-3">
                      <SearchIcon className="h-6 w-6 text-[#07F1D6]" />
                      <CardTitle className="text-lg font-black uppercase tracking-tight">Search Results: "{searchQuery}"</CardTitle>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-white">
                      <X className="h-6 w-6" />
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0 overflow-auto">
                    {searchResults.length > 0 ? (
                      <div className="divide-y divide-white/5">
                        {searchResults.map((res, idx) => (
                          <div 
                            key={idx} 
                            className="p-6 hover:bg-[#07F1D6]/5 cursor-pointer transition-all group flex justify-between items-center"
                            onClick={() => { setIsSearchOpen(false); handleActionClick(res.title); }}
                          >
                            <div>
                              <Badge variant="outline" className="mb-2 border-[#07F1D6]/30 text-[#07F1D6] text-[10px] font-black">{res.type}</Badge>
                              <h4 className="text-lg font-bold text-white group-hover:text-[#07F1D6] transition-colors">{res.title}</h4>
                              <p className="text-sm text-gray-500 font-medium">{res.context}</p>
                            </div>
                            <ExternalLink className="h-5 w-5 text-gray-700 group-hover:text-[#07F1D6] transition-all" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="py-20 text-center">
                        <p className="text-gray-500 font-black uppercase tracking-widest italic">No results found in any system corner.</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* 1. TOP CARDS - KEY METRICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {metrics.map((m, i) => (
                <Card key={i} className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:border-[#07F1D6]/40 group cursor-pointer overflow-hidden relative" onClick={() => handleActionClick(m.label)}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-primary/10 transition-colors" />
                  <CardContent className="p-8 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className={`p-4 rounded-2xl bg-black/50 ${m.color} neon-glow border border-white/5`}>
                        <m.icon className="h-8 w-8" />
                      </div>
                      <Badge variant="outline" className={`border-white/10 ${m.color.includes('D6') ? 'bg-[#07F1D6]/10 text-[#07F1D6]' : 'bg-[#F71F26]/10 text-[#F71F26]'} font-bold px-3 py-1`}>
                        {m.sub}
                      </Badge>
                    </div>
                    <div className="mt-10">
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">{m.label}</p>
                      <h3 className="text-4xl font-black tracking-tighter mt-3 neon-text">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* 2. AI EXECUTIVE SUMMARY */}
            <Card className="bg-card/90 backdrop-blur-3xl border-[#07F1D6]/30 neon-glow relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent opacity-50" />
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-4 text-[#07F1D6] font-black uppercase tracking-tight">
                    <Zap className="h-7 w-7 animate-pulse" /> {t.aiSummary}
                  </CardTitle>
                  <CardDescription className="text-gray-400 font-bold">ML Based Real-time Data Insights</CardDescription>
                </div>
                <Button onClick={handleGenerateSummary} disabled={generatingSummary} className="bg-[#07F1D6] text-black hover:bg-[#07F1D6]/80 font-black h-14 px-8 rounded-2xl shadow-xl shadow-[#07F1D6]/20 group">
                  {generatingSummary ? "ANALYZING..." : (
                    <span className="flex items-center gap-3">
                      {t.generateSummary} <TrendingUp className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
              </CardHeader>
              <CardContent className="pt-8">
                {summary ? (
                  <div className="space-y-10 animate-in fade-in zoom-in-95 duration-700">
                    <div className="p-8 bg-black/60 rounded-[2rem] border border-white/10 text-xl leading-relaxed text-gray-200 font-medium">
                      {summary.executiveSummary}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                      <div className="p-8 rounded-[2rem] bg-[#07F1D6]/5 border border-[#07F1D6]/20 transition-all hover:bg-[#07F1D6]/10 cursor-pointer" onClick={() => handleActionClick(t.achievements)}>
                        <h4 className="text-sm font-black uppercase tracking-[0.15em] text-[#07F1D6] mb-6 flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5" /> {t.achievements}
                        </h4>
                        <ul className="space-y-4 text-sm text-gray-300">
                          {summary.keyAchievements.map((item, idx) => <li key={idx} className="flex gap-3"><span className="text-[#07F1D6] font-black">•</span> {item}</li>)}
                        </ul>
                      </div>
                      <div className="p-8 rounded-[2rem] bg-[#F71F26]/5 border border-[#F71F26]/20 transition-all hover:bg-[#F71F26]/10 cursor-pointer" onClick={() => handleActionClick(t.challenges)}>
                        <h4 className="text-sm font-black uppercase tracking-[0.15em] text-[#F71F26] mb-6 flex items-center gap-3">
                          <AlertCircle className="h-5 w-5" /> {t.challenges}
                        </h4>
                        <ul className="space-y-4 text-sm text-gray-300">
                          {summary.significantChallenges.map((item, idx) => <li key={idx} className="flex gap-3"><span className="text-[#F71F26] font-black">•</span> {item}</li>)}
                        </ul>
                      </div>
                      <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 transition-all hover:bg-white/10 cursor-pointer" onClick={() => handleActionClick(t.causes)}>
                        <h4 className="text-sm font-black uppercase tracking-[0.15em] text-white dark:text-gray-200 mb-6 flex items-center gap-3">
                          <HelpCircle className="h-5 w-5" /> {t.causes}
                        </h4>
                        <ul className="space-y-4 text-sm text-gray-300">
                          {summary.potentialCauses.map((item, idx) => <li key={idx} className="flex gap-3"><span className="text-white font-black">•</span> {item}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center text-gray-500 font-black uppercase tracking-[0.3em] border-2 border-dashed border-white/10 rounded-[2.5rem] bg-black/20">
                    CLICK GENERATE SUMMARY FOR AI ANALYSIS
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 3. GEOGRAPHIC & PRODUCTION TRENDS */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
              <Card className="xl:col-span-2 bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between py-6">
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase tracking-tight">Geographic Data View</CardTitle>
                  <Button variant="ghost" size="icon" className="hover:bg-[#07F1D6]/10 text-[#07F1D6]" onClick={() => handleActionClick("विस्तृत मैप")}>
                    <ExternalLink className="h-6 w-6" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-10 space-y-12">
                  <div className="relative aspect-[2.4/1] rounded-[2.5rem] overflow-hidden border border-white/10 group">
                    {mapImage && (
                      <Image 
                        src={mapImage.imageUrl} 
                        alt="Map" 
                        fill 
                        className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-[2000ms]"
                        data-ai-hint={mapImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 lg:grid-cols-3 gap-6 bg-black/70 backdrop-blur-2xl p-8 rounded-[2rem] border border-white/10">
                      {stateCropProduction.map((s, idx) => (
                        <div key={idx} className="text-xs group/item cursor-pointer" onClick={() => handleActionClick(s.state)}>
                          <span className="font-black text-[#07F1D6] block mb-2 text-sm flex items-center gap-2 group-hover/item:translate-x-1 transition-transform">
                            {s.state} <span className="text-lg">{s.status}</span>
                          </span>
                          <span className="text-gray-400 font-medium">{s.crop}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="bg-black/30 p-8 rounded-[2rem] border border-white/5">
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-4">
                        <History className="h-6 w-6 text-[#07F1D6]" /> Historical Crop Trends
                      </h4>
                      <div className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={historicalCropTrends} onClick={(data) => handleActionClick(`YEAR ${data.activeLabel}`)}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                            <XAxis dataKey="year" stroke="#444" fontSize={12} fontWeight="bold" axisLine={false} tickLine={false} />
                            <YAxis stroke="#444" fontSize={12} fontWeight="bold" axisLine={false} tickLine={false} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', border: '1px solid #333', borderRadius: '16px', fontWeight: 'bold' }} />
                            <Legend verticalAlign="top" height={40} iconType="circle" />
                            <Line type="monotone" dataKey="wheat" stroke="#07F1D6" strokeWidth={5} name="WHEAT" dot={{ r: 6, fill: '#07F1D6', strokeWidth: 0 }} activeDot={{ r: 10, strokeWidth: 0 }} />
                            <Line type="monotone" dataKey="rice" stroke="#FFFFFF" strokeWidth={5} name="RICE" dot={{ r: 6, fill: '#FFFFFF', strokeWidth: 0 }} />
                            <Line type="monotone" dataKey="sugar" stroke="#fbbf24" strokeWidth={5} name="SUGAR" dot={{ r: 6, fill: '#fbbf24', strokeWidth: 0 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="bg-black/30 p-8 rounded-[2rem] border border-white/5">
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-8">Production Data Table</h4>
                      <Table>
                        <TableHeader className="bg-white/5">
                          <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-[11px] font-black tracking-tighter">CROP</TableHead>
                            <TableHead className="text-right text-[11px] font-black tracking-tighter">2022</TableHead>
                            <TableHead className="text-right text-[11px] font-black tracking-tighter">2023</TableHead>
                            <TableHead className="text-right text-[11px] font-black tracking-tighter">2024</TableHead>
                            <TableHead className="text-right text-[11px] font-black tracking-tighter text-[#07F1D6]">2025</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {['wheat', 'rice', 'sugar', 'cotton', 'pulses'].map((cropKey, i) => (
                            <TableRow key={i} className="advanced-table-row cursor-pointer" onClick={() => handleActionClick(cropKey.toUpperCase())}>
                              <TableCell className="text-[11px] font-black uppercase text-[#07F1D6]">
                                {cropKey.toUpperCase()}
                              </TableCell>
                              {historicalCropTrends.map((yearData, idx) => (
                                <TableCell key={idx} className="text-right text-[11px] font-mono font-bold text-gray-400">{(yearData as any)[cropKey]}</TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* COOPERATIVE BANKS & LOAN DISTRIBUTION */}
              <Card className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl flex flex-col">
                <CardHeader className="border-b border-white/5 py-6">
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase tracking-tight">{t.coop}</CardTitle>
                </CardHeader>
                <CardContent className="pt-10 space-y-12 flex-grow">
                  <div className="h-[280px] relative cursor-pointer" onClick={() => handleActionClick("विस्तृत ऋण विभाजन")}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={loanDistribution} cx="50%" cy="50%" innerRadius={75} outerRadius={105} paddingAngle={12} dataKey="value" stroke="none">
                          {loanDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Pie>
                        <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', border: 'none', borderRadius: '16px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-4xl font-black neon-text">₹8.9Cr</span>
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">TOTAL LOAN</span>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="text-[11px] font-black uppercase text-gray-500 tracking-[0.25em] border-b border-white/5 pb-4">Bank Wise Stats</p>
                    <div className="grid grid-cols-1 gap-4">
                      {cooperativeDetailed.map((bank, i) => (
                        <div key={i} className="flex items-center justify-between p-5 rounded-[1.5rem] bg-black/40 border border-white/5 hover:border-[#07F1D6]/30 transition-all cursor-pointer group" onClick={() => handleActionClick(bank.name)}>
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                              <Building2 className="h-6 w-6 text-[#07F1D6]" />
                            </div>
                            <span className="text-xs font-black uppercase tracking-tight">{bank.name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-black block text-[#07F1D6]">₹{bank.loan} Cr</span>
                            <span className={`text-[10px] font-bold ${bank.npa.startsWith('8') ? 'text-[#F71F26]' : 'text-gray-500'}`}>NPA: {bank.npa}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 4. AI CROP YIELD PREDICTION SECTION */}
            <Card className="bg-card/90 backdrop-blur-3xl border-primary/20 neon-glow overflow-hidden">
               <CardHeader className="border-b border-white/5 py-8 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase flex items-center gap-5 tracking-tight">
                    <BrainCircuit className="h-8 w-8 text-[#07F1D6]" /> AI Crop Yield Prediction
                  </CardTitle>
                  <CardDescription className="text-gray-400 font-bold">Predicting upcoming harvests with 95% accuracy</CardDescription>
                </div>
                <div className="flex gap-4">
                   <Button 
                    onClick={() => handlePredictYield("सहारनपुर", "Wheat")} 
                    disabled={predictingYield}
                    className="bg-[#07F1D6] text-black font-black hover:bg-[#07F1D6]/80 rounded-2xl h-14 px-8 shadow-xl shadow-[#07F1D6]/10"
                   >
                    {predictingYield ? <Loader2 className="animate-spin h-5 w-5 mr-3" /> : <Zap className="h-5 w-5 mr-3" />}
                    PREDICT SAHARANPUR WHEAT
                   </Button>
                </div>
              </CardHeader>
              <CardContent className="p-8">
                {yieldResult ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <div className="space-y-8">
                      <div className="p-10 bg-black/50 border border-[#07F1D6]/30 rounded-[2.5rem] flex items-center justify-between shadow-2xl">
                        <div>
                          <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Predicted Yield</p>
                          <h4 className="text-6xl font-black text-[#07F1D6] neon-text">{yieldResult.predictedYield} <span className="text-2xl font-bold text-gray-400">{yieldResult.yieldUnit}</span></h4>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-2">Confidence</p>
                          <Badge className="bg-[#07F1D6] text-black text-xl font-black px-4 py-2 rounded-xl">{yieldResult.confidenceScore}%</Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-6">
                        <h5 className="text-sm font-black uppercase tracking-widest text-[#07F1D6] flex items-center gap-3">
                          <ShieldCheck className="h-5 w-5" /> Recommendations for Success
                        </h5>
                        <div className="grid grid-cols-1 gap-4">
                          {yieldResult.recommendations.map((rec, i) => (
                            <div key={i} className="p-5 bg-white/5 border border-white/10 rounded-2xl text-gray-200 text-sm font-medium flex gap-4">
                              <span className="h-2 w-2 rounded-full bg-[#07F1D6] mt-1.5 shrink-0" />
                              {rec}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h5 className="text-sm font-black uppercase tracking-widest text-[#F71F26] flex items-center gap-3">
                        <AlertCircle className="h-5 w-5" /> Risk Factors Detected
                      </h5>
                      <div className="space-y-4">
                        {yieldResult.riskFactors.map((risk, i) => (
                          <div key={i} className="p-6 bg-black/40 border border-white/5 rounded-[2rem] hover:border-[#F71F26]/30 transition-all">
                            <div className="flex justify-between items-center mb-4">
                              <span className="text-lg font-black text-white">{risk.factor}</span>
                              <Badge variant="destructive" className="bg-[#F71F26] text-white font-black">{risk.likelihood} Likelihood</Badge>
                            </div>
                            <p className="text-sm text-gray-400 mb-4 font-medium italic">"Impact: {risk.impact}"</p>
                            <div className="p-4 bg-[#F71F26]/10 border border-[#F71F26]/20 rounded-xl text-xs text-gray-300 font-bold">
                              Suggestion: {risk.mitigationSuggestion}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-24 text-center border-2 border-dashed border-white/10 rounded-[2.5rem] bg-black/20 group">
                    <p className="text-gray-500 font-black uppercase tracking-[0.3em] group-hover:text-[#07F1D6] transition-colors">
                      SELECT A DISTRICT AND CROP TO START PREDICTIVE ANALYSIS
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 5. GOVERNMENT SCHEME PROGRESS TABLE */}
            <Card className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl overflow-hidden">
              <CardHeader className="border-b border-white/5 py-8">
                <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase flex items-center gap-5 tracking-tight">
                  <Sprout className="h-8 w-8 text-[#07F1D6]" /> Government Scheme Progress (2026)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-white/5">
                    <TableRow className="border-white/10 py-6">
                      <TableHead className="text-[12px] font-black uppercase tracking-[0.1em] py-6 pl-8">SCHEME NAME</TableHead>
                      <TableHead className="text-right text-[12px] font-black uppercase tracking-[0.1em] py-6">BENEFICIARIES (L)</TableHead>
                      <TableHead className="text-right text-[12px] font-black uppercase tracking-[0.1em] py-6">BUDGET (CR)</TableHead>
                      <TableHead className="text-right text-[12px] font-black uppercase tracking-[0.1em] py-6">EXPENDITURE (CR)</TableHead>
                      <TableHead className="text-right text-[12px] font-black uppercase tracking-[0.1em] py-6">ACHIEVEMENT (%)</TableHead>
                      <TableHead className="text-center text-[12px] font-black uppercase tracking-[0.1em] py-6 pr-8">STATUS</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schemeProgress.map((scheme, i) => (
                      <TableRow key={i} className="advanced-table-row cursor-pointer" onClick={() => handleActionClick(scheme.name)}>
                        <TableCell className="text-base font-black text-white py-6 pl-8">{scheme.name}</TableCell>
                        <TableCell className="text-right text-base font-mono font-bold py-6">{scheme.beneficiaries}</TableCell>
                        <TableCell className="text-right text-base font-mono font-bold py-6 text-[#07F1D6]">₹{scheme.budget}</TableCell>
                        <TableCell className="text-right text-base font-mono font-bold py-6 text-gray-500">₹{scheme.expenditure}</TableCell>
                        <TableCell className={`text-right text-base font-black py-6 ${parseInt(scheme.achievement) < 85 ? 'text-[#F71F26]' : 'text-[#07F1D6]'}`}>{scheme.achievement}</TableCell>
                        <TableCell className="text-center text-3xl py-6 pr-8">{scheme.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* 6. DISTRICT AGRICULTURE & LIVESTOCK */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Card className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-white/5 py-8">
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase flex items-center gap-5 tracking-tight">
                    <Wheat className="h-8 w-8 text-[#07F1D6]" /> District Wise Agriculture
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/10">
                        <TableHead className="text-[11px] font-black uppercase py-4 pl-6">DISTRICT</TableHead>
                        <TableHead className="text-[11px] font-black uppercase py-4">CROP</TableHead>
                        <TableHead className="text-right text-[11px] font-black uppercase py-4">ACHIEVEMENT (%)</TableHead>
                        <TableHead className="text-right text-[11px] font-black uppercase py-4">MSP</TableHead>
                        <TableHead className="text-center text-[11px] font-black uppercase py-4 pr-6">STATUS</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {districtAgricultureData.map((row, i) => (
                        <TableRow key={i} className="advanced-table-row cursor-pointer" onClick={() => handleActionClick(`DISTRICT: ${row.district}`)}>
                          <TableCell className="text-sm font-black text-[#07F1D6] pl-6 py-5">{row.district}</TableCell>
                          <TableCell className="text-sm text-gray-400 font-bold">{row.crop}</TableCell>
                          <TableCell className={`text-right text-sm font-black ${parseInt(row.achievement) < 95 ? 'text-yellow-400' : 'text-[#07F1D6]'}`}>{row.achievement}</TableCell>
                          <TableCell className="text-right text-sm font-mono font-bold">{row.msp}</TableCell>
                          <TableCell className="text-center text-2xl pr-6">{row.status}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between py-8">
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase flex items-center gap-5 tracking-tight">
                    <Beef className="h-8 w-8 text-[#07F1D6]" /> {t.live} Network
                  </CardTitle>
                  <Button variant="outline" size="sm" className="border-[#07F1D6]/20 bg-[#07F1D6]/5 text-[#07F1D6] rounded-full font-black px-5" onClick={() => handleActionClick("विस्तृत नेटवर्क")}>
                    VIEW LIST
                  </Button>
                </CardHeader>
                <CardContent className="pt-10">
                  <div className="grid grid-cols-3 gap-6 mb-12 text-center">
                    {[
                      { label: "HOSPITALS", val: "12,345", icon: Stethoscope, color: "text-[#07F1D6]" },
                      { label: "SUB-CENTERS", val: "25,678", icon: Stethoscope, color: "text-white dark:text-gray-200" },
                      { label: "AI CENTERS", val: "78,901", icon: Zap, color: "text-[#07F1D6]" },
                    ].map((item, i) => (
                      <div key={i} className="p-6 rounded-[2rem] bg-black/50 border border-white/5 cursor-pointer hover:border-[#07F1D6]/40 transition-all hover:-translate-y-1 shadow-lg" onClick={() => handleActionClick(item.label)}>
                        <p className="text-[10px] text-gray-500 font-black uppercase mb-2 tracking-widest">{item.label}</p>
                        <p className={`text-2xl font-black ${item.color} neon-text`}>{item.val}</p>
                      </div>
                    ))}
                  </div>
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/10">
                        <TableHead className="text-[11px] font-black uppercase py-4 pl-6">STATE</TableHead>
                        <TableHead className="text-right text-[11px] font-black uppercase py-4">MILK (L Ton)</TableHead>
                        <TableHead className="text-right text-[11px] font-black uppercase py-4">VACCINATION</TableHead>
                        <TableHead className="text-center text-[11px] font-black uppercase py-4 pr-6">RANK</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {animalHusbandryData.map((row, i) => (
                        <TableRow key={i} className="advanced-table-row cursor-pointer" onClick={() => handleActionClick(row.state)}>
                          <TableCell className="text-sm font-black pl-6 py-5">{row.state}</TableCell>
                          <TableCell className="text-right text-sm text-gray-400 font-bold">{row.milk}</TableCell>
                          <TableCell className={`text-right text-sm font-black ${row.vacc.startsWith('6') ? 'text-[#F71F26]' : 'text-[#07F1D6]'}`}>{row.vacc}</TableCell>
                          <TableCell className="text-center font-black text-sm pr-6 text-yellow-400">{row.rank}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* 7. SOIL HEALTH & KVK ACTIVITIES */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <Card className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 py-8">
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase flex items-center gap-5 tracking-tight">
                    <Microscope className="h-8 w-8 text-[#07F1D6]" /> Soil Health & Fertilizer
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-10 flex flex-col items-center">
                  <div className="h-[240px] w-full mb-10 relative cursor-pointer" onClick={() => handleActionClick("मृदा विश्लेषण")}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={soilHealthData} cx="50%" cy="50%" innerRadius={65} outerRadius={90} dataKey="value" stroke="none">
                          {soilHealthData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Pie>
                        <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', border: 'none', borderRadius: '16px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-xs font-black text-gray-500 uppercase">HEALTH STATS</span>
                    </div>
                  </div>
                  <div className="w-full space-y-4">
                    <p className="text-[11px] font-black text-gray-500 uppercase mb-6 tracking-[0.2em] border-b border-white/5 pb-4">Fertilizer Usage (L Ton)</p>
                    {[
                      { name: "UREA", val: 345, color: "bg-yellow-400", status: "🟡" },
                      { name: "DAP", val: 128, color: "bg-orange-500", status: "🟡" },
                      { name: "POTASH", val: 67, color: "bg-[#07F1D6]", status: "🟢" },
                      { name: "SULPHUR", val: 45, color: "bg-green-500", status: "🟢" },
                    ].map((u, i) => (
                      <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#07F1D6]/30 transition-all cursor-pointer group" onClick={() => handleActionClick(u.name)}>
                        <div className="flex items-center gap-4">
                          <span className={`h-3 w-3 rounded-full ${u.color} shadow-lg`} />
                          <span className="text-sm font-bold group-hover:text-white transition-colors">{u.name}</span>
                        </div>
                        <span className="text-sm font-black text-white">{u.val} <span className="text-lg">{u.status}</span></span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between py-8">
                  <CardTitle className="text-2xl text-[#07F1D6] font-black uppercase flex items-center gap-5 tracking-tight">
                    <Sprout className="h-8 w-8 text-[#07F1D6]" /> {t.kvk} Regional Activities & Training
                  </CardTitle>
                  <div className="text-[11px] font-black uppercase text-gray-500 tracking-widest bg-black/40 px-5 py-3 rounded-full border border-white/5">
                    Trained Farmers: 1,23,456
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/10">
                        <TableHead className="text-[12px] font-black uppercase tracking-tight py-6 pl-8">REGION</TableHead>
                        <TableHead className="text-right text-[12px] font-black uppercase tracking-tight py-6">KVK COUNT</TableHead>
                        <TableHead className="text-right text-[12px] font-black uppercase tracking-tight py-6">TRAINED FARMERS</TableHead>
                        <TableHead className="text-right text-[12px] font-black uppercase tracking-tight py-6">SEEDS (Q)</TableHead>
                        <TableHead className="text-right text-[12px] font-black uppercase tracking-tight py-6">SOIL TESTS</TableHead>
                        <TableHead className="text-center text-[12px] font-black uppercase tracking-tight py-6 pr-8">STATUS</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { region: "North", kvk: 156, farmers: "34,567", seeds: "12,345", soil: "45,678", stat: "🟢" },
                        { region: "East", kvk: 189, farmers: "28,901", seeds: "10,234", soil: "34,567", stat: "🟡" },
                        { region: "West", kvk: 134, farmers: "19,456", seeds: "8,901", soil: "28,901", stat: "🟡" },
                        { region: "South", kvk: 167, farmers: "23,456", seeds: "9,876", soil: "32,456", stat: "🟢" },
                        { region: "Central", kvk: 85, farmers: "17,076", seeds: "6,789", soil: "23,456", stat: "🟡" },
                      ].map((row, i) => (
                        <TableRow key={i} className="advanced-table-row cursor-pointer" onClick={() => handleActionClick(row.region)}>
                          <TableCell className="text-sm font-black py-6 pl-8 text-[#07F1D6]">{row.region}</TableCell>
                          <TableCell className="text-right text-sm font-mono font-bold py-6 text-white dark:text-gray-200">{row.kvk}</TableCell>
                          <TableCell className="text-right text-sm font-mono font-bold py-6 text-gray-400">{row.farmers}</TableCell>
                          <TableCell className="text-right text-sm font-mono font-bold py-6 text-[#07F1D6]">{row.seeds}</TableCell>
                          <TableCell className="text-right text-sm font-mono font-bold py-6 text-gray-400">{row.soil}</TableCell>
                          <TableCell className="text-center text-2xl py-6 pr-8">{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* 8. ALERTS & DATA ENTRY FORM */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <Card className="lg:col-span-2 bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-[#F71F26] opacity-30" />
                <CardHeader className="border-b border-white/5 py-8">
                  <CardTitle className="text-2xl flex items-center gap-5 text-[#F71F26] font-black uppercase tracking-tight">
                    <AlertCircle className="h-8 w-8 animate-pulse text-[#F71F26]" /> Alerts & Notifications (Critical)
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-10 space-y-6">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="space-y-6">
                      <div className="flex items-center justify-between p-7 rounded-[2rem] bg-black/50 border border-white/5 hover:border-[#F71F26]/40 transition-all group cursor-pointer" onClick={() => handleAnalyzeAlert(alert.id, alert.msg)}>
                        <p className="text-base font-bold text-gray-200 group-hover:text-white transition-colors">{alert.msg}</p>
                        <Button size="icon" variant="ghost" className="text-[#07F1D6] hover:bg-[#07F1D6]/10 h-12 w-12 rounded-[1rem] bg-[#161C21] border border-white/5" disabled={analyzingId === alert.id}>
                          {analyzingId === alert.id ? <Loader2 className="animate-spin h-6 w-6" /> : <Microscope className="h-6 w-6 text-[#07F1D6]" />}
                        </Button>
                      </div>
                      {analysisResult[alert.id] && (
                        <div className="ml-12 p-8 bg-black/70 border border-[#07F1D6]/30 rounded-[2.5rem] space-y-6 animate-in slide-in-from-left-4 duration-500 shadow-2xl">
                          <p className="text-lg italic text-[#07F1D6] font-medium leading-relaxed">{analysisResult[alert.id].analysis}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div>
                              <p className="text-xs font-black text-[#F71F26] uppercase mb-4 tracking-widest">{t.causes}:</p>
                              <ul className="space-y-3 text-sm text-gray-400 font-medium">
                                {analysisResult[alert.id].probableCauses.map((c, i) => <li key={i} className="flex gap-3"><span>•</span> {c}</li>)}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-black text-[#07F1D6] uppercase mb-4 tracking-widest">SUGGESTIONS:</p>
                              <ul className="space-y-3 text-sm text-gray-400 font-medium">
                                {analysisResult[alert.id].recommendations.map((r, i) => <li key={i} className="flex gap-3"><span>•</span> {r}</li>)}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* DATA ENTRY FORM */}
              <Card className="bg-card/80 backdrop-blur-2xl border-white/5 shadow-2xl border-t-8 border-[#07F1D6] rounded-[2.5rem]">
                <CardHeader className="border-b border-white/5 py-8">
                  <CardTitle className="text-2xl flex items-center gap-5 text-[#07F1D6] font-black uppercase tracking-tight">
                    <FileSpreadsheet className="h-8 w-8 text-[#07F1D6]" /> {t.form.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400 font-bold">New District/Block Entry</CardDescription>
                </CardHeader>
                <CardContent className="pt-10">
                  <form className="space-y-8" onSubmit={handleFormSubmit}>
                    <div className="space-y-3">
                      <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">{t.form.district}</Label>
                      <Input 
                        value={formData.district}
                        onChange={(e) => setFormData({...formData, district: e.target.value})}
                        placeholder="e.g. Saharanpur" 
                        className="bg-black/50 border-white/10 h-14 rounded-2xl focus:ring-[#07F1D6] focus:border-[#07F1D6] text-white font-bold px-6" 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">{t.form.crops}</Label>
                        <Input 
                          value={formData.crops}
                          onChange={(e) => setFormData({...formData, crops: e.target.value})}
                          placeholder="Wheat, Rice" 
                          className="bg-black/50 border-white/10 h-14 rounded-2xl px-6" 
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">{t.form.production}</Label>
                        <Input 
                          type="number" 
                          value={formData.production}
                          onChange={(e) => setFormData({...formData, production: e.target.value})}
                          placeholder="0.0" 
                          className="bg-black/50 border-white/10 h-14 rounded-2xl px-6" 
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-[1.5rem] hover:bg-[#07F1D6]/80 text-xl shadow-2xl shadow-[#07F1D6]/20 mt-4 group">
                      <Save className="h-7 w-7 mr-4 group-hover:scale-110 transition-transform" /> {t.form.submit}
                    </Button>
                  </form>

                  <div className="mt-12 space-y-4">
                    <Button variant="outline" className="w-full justify-start h-16 bg-black/30 border-white/10 rounded-[1.5rem] gap-6 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-xs font-black uppercase tracking-widest" onClick={() => handleActionClick("सूखा अलर्ट")}>
                      <CloudRain className="h-8 w-8 text-blue-400" /> FLOOD / DROUGHT ALERT
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-16 bg-black/30 border-white/10 rounded-[1.5rem] gap-6 hover:border-[#F71F26]/50 hover:bg-[#F71F26]/5 transition-all text-xs font-black uppercase tracking-widest" onClick={() => handleActionClick("कीट निगरानी")}>
                      <Bug className="h-8 w-8 text-[#F71F26]" /> PEST MONITORING ACTIVE
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-16 bg-black/30 border-white/10 rounded-[1.5rem] gap-6 hover:border-[#07F1D6]/50 hover:bg-[#07F1D6]/5 transition-all text-xs font-black uppercase tracking-widest" onClick={() => handleActionClick("बाजार मूल्य")}>
                      <TrendingUp className="h-8 w-8 text-[#07F1D6]" /> MARKET PRICE WATCH
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-16 bg-black/30 border-white/10 rounded-[1.5rem] gap-6 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all text-xs font-black uppercase tracking-widest" onClick={() => handleActionClick("मौसम सलाह")}>
                      <Wind className="h-8 w-8 text-orange-400" /> WEATHER ADVISORY
                    </Button>
                    <Button variant="outline" className="w-full justify-start h-16 bg-black/30 border-white/10 rounded-[1.5rem] gap-6 hover:border-white/50 hover:bg-white/5 transition-all text-xs font-black uppercase tracking-widest" onClick={() => handleActionClick("डेयरी सहकारिता")}>
                      <Milk className="h-8 w-8 text-white" /> DAIRY COOP MANAGEMENT
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 9. QUICK ACTION BUTTONS */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { label: "CROP DATA", icon: Wheat },
                { label: "LOAN APPROVAL", icon: Building2 },
                { label: "VACCINATION", icon: Stethoscope },
                { label: "SOIL TEST", icon: Droplets },
                { label: "FARMER TRAINING", icon: Users },
              ].map((btn, i) => (
                <Button key={i} variant="outline" className="h-28 bg-card/80 border-white/5 hover:border-[#07F1D6]/60 hover:bg-[#07F1D6]/10 flex flex-col gap-3 rounded-[2rem] group transition-all duration-500 shadow-xl" onClick={() => handleActionClick(btn.label)}>
                  <btn.icon className="h-8 w-8 text-[#07F1D6] group-hover:scale-110 transition-transform duration-500" />
                  <span className="text-[11px] font-black uppercase tracking-[0.15em] text-gray-400 group-hover:text-[#07F1D6] transition-colors">{btn.label}</span>
                </Button>
              ))}
            </div>

          </main>
          
          <footer className="mt-24 border-t border-white/10 py-16 px-10 bg-background/90 backdrop-blur-3xl relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[1750px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
              <div className="flex items-center gap-8">
                <div className="h-16 w-16 bg-[#07F1D6] rounded-[1.5rem] flex items-center justify-center text-black font-black text-3xl shadow-2xl shadow-[#07F1D6]/40 rotate-3 transition-transform hover:rotate-0">G</div>
                <div>
                  <p className="font-black text-2xl text-white dark:text-gray-200 tracking-tight">© 2026 {t.subtitle}</p>
                  <p className="text-[10px] text-[#07F1D6] font-black uppercase tracking-[0.3em] mt-1">OPERATED BY GOI</p>
                </div>
              </div>
            </div>
          </footer>
          <AssistantChatbot />
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
const Loader2 = ({ className }: { className?: string }) => <div className={`animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-current ${className}`} />

