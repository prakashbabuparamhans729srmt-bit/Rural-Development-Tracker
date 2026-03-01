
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
  TrendingDown,
  Users, 
  Building2, 
  Beef, 
  AlertCircle, 
  Info, 
  CheckCircle2, 
  HelpCircle,
  BarChart3,
  Zap,
  Microscope,
  Wheat,
  Sprout,
  ExternalLink,
  Award,
  Droplets,
  Bug,
  CloudRain,
  History,
  FileSpreadsheet,
  Save,
  Wind,
  Milk,
  Stethoscope,
  PieChart as PieChartIcon
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { toast } from "@/hooks/use-toast"

// --- DATA ---
const metrics = [
  { label: "किसान परिवार लाभान्वित", value: "12.3 करोड़", sub: "▲ 2.3% YoY", icon: Users, color: "text-[#07F1D6]" },
  { label: "सहकारी समितियां", value: "1.56 lakh", sub: "▲ 1,234 नई", icon: Building2, color: "text-[#07F1D6]" },
  { label: "पशुधन (गाय-भैंस)", value: "15.2 करोड़", sub: "▼ 0.5% पिछले", icon: Beef, color: "text-[#F71F26]" },
  { label: "किसानों को ऋण वितरण", value: "8.9 करोड़", sub: "▲ 8% पिछले", icon: TrendingUp, color: "text-[#07F1D6]" },
]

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

const kccApplicationStats = [
  { year: '2022', app: 345, approved: 312, amount: 28901 },
  { year: '2023', app: 378, approved: 345, amount: 31234 },
  { year: '2024', app: 412, approved: 378, amount: 34567 },
  { year: '2025', app: 445, approved: 412, amount: 37890 },
  { year: '2026', app: 478, approved: 445, amount: 41234 },
]

const soilHealthCoverage = [
  { state: "उत्तर प्रदेश", samples: "45.6", cards: "38.9", coverage: "85%" },
  { state: "महाराष्ट्र", samples: "34.5", cards: "31.2", coverage: "90%" },
  { state: "मध्य प्रदेश", samples: "28.9", cards: "26.7", coverage: "92%" },
  { state: "राजस्थान", samples: "23.4", cards: "19.8", coverage: "84%" },
  { state: "बिहार", samples: "18.9", cards: "12.3", coverage: "65%" },
]

const alerts = [
  { id: 1, type: "critical", msg: "🔴 क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक" },
  { id: 2, type: "critical", msg: "🔴 क्रिटिकल: बिहार में पशु टीकाकरण 65% (राष्ट्रीय औसत 78% से कम)" },
  { id: 3, type: "warning", msg: "🟡 चेतावनी: PM फसल बीमा योजना में 80% लक्ष्य, 20% किसान अभी तक कवर नहीं" },
  { id: 4, type: "warning", msg: "🟡 चेतावनी: पंजाब में भूजल स्तर में 2.5 मीटर/वर्ष की गिरावट" },
  { id: 5, type: "info", msg: "🟢 सूचना: PM किसान सम्मान निधि ने 92% लक्ष्य प्राप्त किया" },
  { id: 6, type: "info", msg: "🟢 सूचना: मध्य प्रदेश में सोयाबीन उत्पादन 15% बढ़ा" },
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
  const [analyzingId, setAnalyzingId] = React.useState<number | null>(null)
  const [analysisResult, setAnalysisResult] = React.useState<Record<number, IntelligentAlertAnalysisOutput>>({})
  const [generatingSummary, setGeneratingSummary] = React.useState(false)
  const [summary, setSummary] = React.useState<PerformanceInsightsSummaryOutput | null>(null)

  const handleActionClick = (title: string) => {
    toast({
      title: `${title} मॉड्यूल सक्रिय`,
      description: "डेटा प्रोसेसिंग चालू है। कृपया प्रतीक्षा करें।",
    })
  }

  const handleAnalyzeAlert = async (id: number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
      toast({ title: "एआई विश्लेषण पूर्ण", description: "परिणाम नीचे देखें।" })
    } catch (error) {
      toast({ title: "Analysis error", variant: "destructive" })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true)
    try {
      const result = await performanceInsightsSummary({
        region: "उत्तर प्रदेश",
        mainMetricsSummary: "किसानों को ऋण वितरण में 8% की वृद्धि।",
        alertsAndNotifications: alerts.map(a => a.msg).join("; "),
      })
      setSummary(result)
    } catch (error) {
      toast({ title: "Summary error", variant: "destructive" })
    } finally {
      setGeneratingSummary(false)
    }
  }

  const mapImage = PlaceHolderImages.find(img => img.id === "agriculture-map")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#070707] text-white">
        <DashboardSidebar />
        <SidebarInset className="bg-[#070707]">
          <DashboardHeader />
          <main className="p-4 md:p-8 space-y-10 max-w-[1700px] mx-auto w-full">
            
            {/* 1. TOP CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((m, i) => (
                <Card key={i} className="bg-[#161C21] border-white/5 shadow-2xl transition-all hover:translate-y-[-4px] hover:border-[#07F1D6]/30 group cursor-pointer" onClick={() => handleActionClick(m.label)}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className={`p-4 rounded-2xl bg-black/40 ${m.color} neon-glow`}>
                        <m.icon className="h-7 w-7" />
                      </div>
                      <Badge variant="outline" className={`border-white/10 ${m.color.includes('D6') ? 'bg-[#07F1D6]/5 text-[#07F1D6]' : 'bg-[#F71F26]/5 text-[#F71F26]'}`}>
                        {m.sub}
                      </Badge>
                    </div>
                    <div className="mt-8">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{m.label}</p>
                      <h3 className="text-4xl font-black tracking-tight mt-2 neon-text">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* 2. AI EXECUTIVE SUMMARY */}
            <Card className="bg-[#161C21]/80 backdrop-blur-3xl border-[#07F1D6]/20 neon-glow">
              <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-4">
                <div>
                  <CardTitle className="text-xl flex items-center gap-3 text-[#07F1D6] font-black uppercase">
                    <Zap className="h-6 w-6" /> एआई कार्यकारी सारांश
                  </CardTitle>
                  <CardDescription className="text-gray-400">रीयल-टाइम डेटा अंतर्दृष्टि</CardDescription>
                </div>
                <Button onClick={handleGenerateSummary} disabled={generatingSummary} className="bg-[#07F1D6] text-black hover:bg-[#07F1D6]/90 font-black h-12 px-6 rounded-xl">
                  {generatingSummary ? "विश्लेषण जारी..." : "सारांश तैयार करें"}
                </Button>
              </CardHeader>
              <CardContent className="pt-6">
                {summary ? (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <div className="p-6 bg-black/40 rounded-3xl border border-white/10 text-lg leading-relaxed text-gray-200">
                      {summary.executiveSummary}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="p-6 rounded-3xl bg-[#07F1D6]/5 border border-[#07F1D6]/20">
                        <h4 className="text-xs font-black uppercase tracking-widest text-[#07F1D6] mb-4 flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4" /> उपलब्धियां
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-300">
                          {summary.keyAchievements.map((item, idx) => <li key={idx} className="flex gap-2"><span className="text-[#07F1D6]">•</span> {item}</li>)}
                        </ul>
                      </div>
                      <div className="p-6 rounded-3xl bg-[#F71F26]/5 border border-[#F71F26]/20">
                        <h4 className="text-xs font-black uppercase tracking-widest text-[#F71F26] mb-4 flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" /> चुनौतियां
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-300">
                          {summary.significantChallenges.map((item, idx) => <li key={idx} className="flex gap-2"><span className="text-[#F71F26]">•</span> {item}</li>)}
                        </ul>
                      </div>
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                        <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                          <HelpCircle className="h-4 w-4" /> कारण
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-300">
                          {summary.potentialCauses.map((item, idx) => <li key={idx} className="flex gap-2"><span className="text-white">•</span> {item}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center text-gray-500 font-bold uppercase tracking-widest border-2 border-dashed border-white/5 rounded-3xl">
                    डेटा विश्लेषण के लिए सारांश बटन पर क्लिक करें
                  </div>
                )}
              </CardContent>
            </Card>

            {/* 3. GEOGRAPHIC & PRODUCTION TRENDS */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
              <Card className="xl:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase">भौगोलिक दृश्य एवं राज्यवार फसलें</CardTitle>
                  <Button variant="ghost" size="icon" onClick={() => handleActionClick("मैप विवरण")}>
                    <ExternalLink className="h-5 w-5" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-8 space-y-10">
                  <div className="relative aspect-[2.5/1] rounded-3xl overflow-hidden border border-white/10 group">
                    {mapImage && (
                      <Image 
                        src={mapImage.imageUrl} 
                        alt="Map" 
                        fill 
                        className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                        data-ai-hint={mapImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 md:grid-cols-3 gap-4 bg-black/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10">
                      {stateCropProduction.map((s, idx) => (
                        <div key={idx} className="text-[10px] md:text-xs">
                          <span className="font-black text-[#07F1D6] block mb-1">{s.state} {s.status}</span>
                          <span className="text-gray-400">{s.crop}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="bg-black/20 p-6 rounded-3xl border border-white/5">
                      <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-3">
                        <History className="h-5 w-5 text-[#07F1D6]" /> ऐतिहासिक फसल उत्पादन रुझान (चार्ट)
                      </h4>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={historicalCropTrends}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                            <XAxis dataKey="year" stroke="#555" fontSize={11} fontWeight="bold" />
                            <YAxis stroke="#555" fontSize={11} fontWeight="bold" />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', border: '1px solid #333', borderRadius: '12px' }} />
                            <Legend verticalAlign="top" height={36}/>
                            <Line type="monotone" dataKey="wheat" stroke="#07F1D6" strokeWidth={4} name="गेहूं" dot={{ r: 4 }} activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="rice" stroke="#FFFFFF" strokeWidth={4} name="चावल" />
                            <Line type="monotone" dataKey="sugar" stroke="#fbbf24" strokeWidth={4} name="गन्ना" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="bg-black/20 p-6 rounded-3xl border border-white/5 overflow-hidden">
                      <h4 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-6">ऐतिहासिक रुझान (लाख टन)</h4>
                      <Table>
                        <TableHeader className="bg-white/5">
                          <TableRow className="border-white/5">
                            <TableHead className="text-[10px] font-black">फसल</TableHead>
                            <TableHead className="text-right text-[10px] font-black">2022</TableHead>
                            <TableHead className="text-right text-[10px] font-black">2023</TableHead>
                            <TableHead className="text-right text-[10px] font-black">2024</TableHead>
                            <TableHead className="text-right text-[10px] font-black">2025</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {['wheat', 'rice', 'sugar', 'cotton', 'pulses'].map((cropKey, i) => (
                            <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors">
                              <TableCell className="text-[10px] font-black uppercase text-[#07F1D6]">
                                {cropKey === 'wheat' ? 'गेहूं' : cropKey === 'rice' ? 'चावल' : cropKey === 'sugar' ? 'गन्ना' : cropKey === 'cotton' ? 'कपास' : 'दलहन'}
                              </TableCell>
                              {historicalCropTrends.map((yearData, idx) => (
                                <TableCell key={idx} className="text-right text-[10px] font-mono">{(yearData as any)[cropKey]}</TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* COOPERATIVE BANKS & LOAN */}
              <Card className="bg-[#161C21] border-white/5 shadow-2xl flex flex-col">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase">सहकारी बैंक एवं ऋण प्रबंधन</CardTitle>
                </CardHeader>
                <CardContent className="pt-8 space-y-10 flex-grow">
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={loanDistribution} cx="50%" cy="50%" innerRadius={70} outerRadius={90} paddingAngle={10} dataKey="value" stroke="none">
                          {loanDistribution.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Pie>
                        <RechartsTooltip contentStyle={{ backgroundColor: '#161C21', border: 'none', borderRadius: '12px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest border-b border-white/5 pb-2">संस्थावार विवरण</p>
                    <div className="grid grid-cols-1 gap-3">
                      {cooperativeDetailed.map((bank, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#07F1D6]/20 transition-all cursor-pointer" onClick={() => handleActionClick(bank.name)}>
                          <div className="flex items-center gap-3">
                            <Building2 className="h-5 w-5 text-[#07F1D6]" />
                            <span className="text-xs font-bold">{bank.name}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-black block">₹{bank.loan} Cr</span>
                            <span className={`text-[9px] font-bold ${bank.npa.startsWith('8') ? 'text-[#F71F26]' : 'text-gray-500'}`}>NPA: {bank.npa}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 4. SCHEME PROGRESS TABLE */}
            <Card className="bg-[#161C21] border-white/5 shadow-2xl">
              <CardHeader className="border-b border-white/5">
                <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                  <Sprout className="h-6 w-6" /> सरकारी योजनाओं की प्रगति
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader className="bg-white/5">
                    <TableRow className="border-white/5">
                      <TableHead className="text-[11px] font-black uppercase tracking-widest">योजना का नाम</TableHead>
                      <TableHead className="text-right text-[11px] font-black uppercase tracking-widest">लाभार्थी (लाख)</TableHead>
                      <TableHead className="text-right text-[11px] font-black uppercase tracking-widest">बजट (करोड़)</TableHead>
                      <TableHead className="text-right text-[11px] font-black uppercase tracking-widest">व्यय (करोड़)</TableHead>
                      <TableHead className="text-right text-[11px] font-black uppercase tracking-widest">उपलब्धि (%)</TableHead>
                      <TableHead className="text-center text-[11px] font-black uppercase tracking-widest">स्थिति</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schemeProgress.map((scheme, i) => (
                      <TableRow key={i} className="border-white/5 hover:bg-white/10 transition-colors cursor-pointer" onClick={() => handleActionClick(scheme.name)}>
                        <TableCell className="text-sm font-black text-white">{scheme.name}</TableCell>
                        <TableCell className="text-right text-sm font-mono">{scheme.beneficiaries}</TableCell>
                        <TableCell className="text-right text-sm font-mono">₹{scheme.budget}</TableCell>
                        <TableCell className="text-right text-sm font-mono text-gray-400">₹{scheme.expenditure}</TableCell>
                        <TableCell className={`text-right text-sm font-black ${parseInt(scheme.achievement) < 85 ? 'text-[#F71F26]' : 'text-[#07F1D6]'}`}>{scheme.achievement}</TableCell>
                        <TableCell className="text-center text-xl">{scheme.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* 5. DISTRICT TABLE & LIVESTOCK */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                    <Wheat className="h-6 w-6" /> जिलावार कृषि उत्पादन
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px] font-black uppercase tracking-tighter">जिला</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-tighter">फसल</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase tracking-tighter">उपलब्धि</TableHead>
                        <TableHead className="text-right text-[10px] font-black uppercase tracking-tighter">MSP</TableHead>
                        <TableHead className="text-center text-[10px] font-black uppercase tracking-tighter">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {districtAgricultureData.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleActionClick(`जिला: ${row.district}`)}>
                          <TableCell className="text-xs font-black text-[#07F1D6]">{row.district}</TableCell>
                          <TableCell className="text-xs text-gray-400">{row.crop}</TableCell>
                          <TableCell className="text-right text-xs font-bold">{row.achievement}</TableCell>
                          <TableCell className="text-right text-xs font-mono">{row.msp}</TableCell>
                          <TableCell className="text-center text-lg">{row.status}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                    <Beef className="h-6 w-6" /> पशुपालन एवं पशु चिकित्सा
                  </CardTitle>
                  <Button variant="outline" size="sm" className="border-[#07F1D6]/20 bg-[#07F1D6]/5 text-[#07F1D6] rounded-full" onClick={() => handleActionClick("नेटवर्क सूची")}>
                    सूची देखें
                  </Button>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="grid grid-cols-3 gap-4 mb-10 text-center">
                    <div className="p-5 rounded-3xl bg-black/40 border border-white/5 cursor-pointer hover:border-[#07F1D6]/40 transition-all" onClick={() => handleActionClick("पशु चिकित्सालय")}>
                      <p className="text-[10px] text-gray-500 font-black uppercase mb-1">चिकित्सालय</p>
                      <p className="text-xl font-black text-[#07F1D6] neon-text">12,345</p>
                    </div>
                    <div className="p-5 rounded-3xl bg-black/40 border border-white/5 cursor-pointer hover:border-[#07F1D6]/40 transition-all" onClick={() => handleActionClick("उप केंद्र")}>
                      <p className="text-[10px] text-gray-500 font-black uppercase mb-1">उपकेंद्र</p>
                      <p className="text-xl font-black text-white">25,678</p>
                    </div>
                    <div className="p-5 rounded-3xl bg-black/40 border border-white/5 cursor-pointer hover:border-[#07F1D6]/40 transition-all" onClick={() => handleActionClick("AI केंद्र")}>
                      <p className="text-[10px] text-gray-500 font-black uppercase mb-1">AI केंद्र</p>
                      <p className="text-xl font-black text-[#07F1D6] neon-text">78,901</p>
                    </div>
                  </div>
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px] font-black">राज्य</TableHead>
                        <TableHead className="text-right text-[10px] font-black">दुग्ध उत्पादन</TableHead>
                        <TableHead className="text-right text-[10px] font-black">टीकाकरण</TableHead>
                        <TableHead className="text-center text-[10px] font-black">रैंक</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {animalHusbandryData.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleActionClick(row.state)}>
                          <TableCell className="text-xs font-black">{row.state}</TableCell>
                          <TableCell className="text-right text-xs text-gray-400">{row.milk}L Ton</TableCell>
                          <TableCell className={`text-right text-xs font-black ${row.vacc.startsWith('6') ? 'text-[#F71F26]' : 'text-[#07F1D6]'}`}>{row.vacc}</TableCell>
                          <TableCell className="text-center font-bold text-xs">{row.rank}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* 6. SOIL HEALTH & KVK */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                    <Microscope className="h-6 w-6" /> मृदा स्वास्थ्य स्थिति
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-8 flex flex-col items-center">
                  <div className="h-[200px] w-full mb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={soilHealthData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} dataKey="value" stroke="none">
                          {soilHealthData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-full space-y-3">
                    <p className="text-[10px] font-black text-gray-500 uppercase mb-4 tracking-widest border-b border-white/5 pb-2">उर्वरक उपयोग (लाख टन)</p>
                    {[
                      { name: "यूरिया", val: 345, color: "bg-yellow-400" },
                      { name: "डीएपी", val: 128, color: "bg-orange-500" },
                      { name: "पोटाश", val: 67, color: "bg-[#07F1D6]" },
                      { name: "सल्फर", val: 45, color: "bg-green-500" },
                    ].map((u, i) => (
                      <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-black/40 border border-white/5">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${u.color}`} />
                          <span className="text-xs font-bold">{u.name}</span>
                        </div>
                        <span className="text-xs font-black">{u.val} 🟢</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5 flex flex-row items-center justify-between">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                    <Sprout className="h-6 w-6" /> KVK क्षेत्रीय गतिविधियां
                  </CardTitle>
                  <div className="text-[10px] font-black uppercase text-gray-500">प्रशिक्षित किसान (मासिक): 1,23,456</div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px] font-black">क्षेत्र</TableHead>
                        <TableHead className="text-right text-[10px] font-black">प्रशिक्षित किसान</TableHead>
                        <TableHead className="text-right text-[10px] font-black">बीज वितरण (कुंतल)</TableHead>
                        <TableHead className="text-right text-[10px] font-black">मृदा परीक्षण (नमूने)</TableHead>
                        <TableHead className="text-center text-[10px] font-black">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { region: "उत्तर क्षेत्र", farmers: "34,567", seeds: "12,345", soil: "45,678", stat: "🟢" },
                        { region: "पूर्व क्षेत्र", farmers: "28,901", seeds: "10,234", soil: "34,567", stat: "🟡" },
                        { region: "पश्चिम क्षेत्र", farmers: "19,456", seeds: "8,901", soil: "28,901", stat: "🟡" },
                        { region: "दक्षिण क्षेत्र", farmers: "23,456", seeds: "9,876", soil: "32,456", stat: "🟢" },
                        { region: "मध्य क्षेत्र", farmers: "17,076", seeds: "6,789", soil: "23,456", stat: "🟡" },
                      ].map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleActionClick(row.region)}>
                          <TableCell className="text-xs font-black">{row.region}</TableCell>
                          <TableCell className="text-right text-xs font-mono">{row.farmers}</TableCell>
                          <TableCell className="text-right text-xs font-mono">{row.seeds}</TableCell>
                          <TableCell className="text-right text-xs font-mono">{row.soil}</TableCell>
                          <TableCell className="text-center text-lg">{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* 7. KCC & SOIL HISTORICAL TABLES */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                    <TrendingUp className="h-6 w-6" /> KCC आवेदन एवं राशि रुझान (2022-2026)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px] font-black">वर्ष</TableHead>
                        <TableHead className="text-right text-[10px] font-black">आवेदन (लाख)</TableHead>
                        <TableHead className="text-right text-[10px] font-black">स्वीकृत (लाख)</TableHead>
                        <TableHead className="text-right text-[10px] font-black">राशि (करोड़)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {kccApplicationStats.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer">
                          <TableCell className="text-xs font-black text-[#07F1D6]">{row.year}</TableCell>
                          <TableCell className="text-right text-xs font-mono">{row.app}</TableCell>
                          <TableCell className="text-right text-xs font-mono">{row.approved}</TableCell>
                          <TableCell className="text-right text-xs font-black">₹{row.amount.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-[#07F1D6] font-black uppercase flex items-center gap-3">
                    <PieChartIcon className="h-6 w-6" /> मृदा स्वास्थ्य कार्ड कवरेज
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px] font-black">राज्य</TableHead>
                        <TableHead className="text-right text-[10px] font-black">नमूने (लाख)</TableHead>
                        <TableHead className="text-right text-[10px] font-black">कार्ड (लाख)</TableHead>
                        <TableHead className="text-right text-[10px] font-black">कवरेज (%)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {soilHealthCoverage.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer">
                          <TableCell className="text-xs font-black">{row.state}</TableCell>
                          <TableCell className="text-right text-xs text-gray-400">{row.samples}</TableCell>
                          <TableCell className="text-right text-xs text-gray-400">{row.cards}</TableCell>
                          <TableCell className={`text-right text-xs font-black ${parseInt(row.coverage) < 70 ? 'text-[#F71F26]' : 'text-[#07F1D6]'}`}>{row.coverage}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* 8. ALERTS & DATA ENTRY FORM */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <Card className="lg:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl flex items-center gap-3 text-[#F71F26] font-black uppercase">
                    <AlertCircle className="h-6 w-6" /> अलर्ट एवं रीयल-टाइम सूचनाएं
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-8 space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="space-y-4">
                      <div className="flex items-center justify-between p-5 rounded-3xl bg-black/40 border border-white/5 hover:border-[#07F1D6]/30 transition-all group">
                        <p className="text-sm font-bold text-gray-200">{alert.msg}</p>
                        <Button size="icon" variant="ghost" className="text-[#07F1D6] hover:bg-[#07F1D6]/10 h-10 w-10 rounded-xl" onClick={() => handleAnalyzeAlert(alert.id, alert.msg)} disabled={analyzingId === alert.id}>
                          {analyzingId === alert.id ? "..." : <Microscope className="h-5 w-5" />}
                        </Button>
                      </div>
                      {analysisResult[alert.id] && (
                        <div className="ml-10 p-6 bg-black/60 border border-[#07F1D6]/20 rounded-3xl text-xs space-y-4 animate-in zoom-in-95 duration-500">
                          <p className="italic text-[#07F1D6] text-sm">{analysisResult[alert.id].analysis}</p>
                          <div className="grid grid-cols-2 gap-6">
                            <div>
                              <p className="font-black text-[#F71F26] uppercase mb-2">संभावित कारण:</p>
                              <ul className="space-y-1 text-gray-400">
                                {analysisResult[alert.id].probableCauses.map((c, i) => <li key={i}>• {c}</li>)}
                              </ul>
                            </div>
                            <div>
                              <p className="font-black text-[#07F1D6] uppercase mb-2">सुझाव:</p>
                              <ul className="space-y-1 text-gray-400">
                                {analysisResult[alert.id].recommendations.map((r, i) => <li key={i}>• {r}</li>)}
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
              <Card className="bg-[#161C21] border-white/5 shadow-2xl border-t-4 border-[#07F1D6]">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl flex items-center gap-3 text-[#07F1D6] font-black uppercase">
                    <FileSpreadsheet className="h-6 w-6" /> ग्रामीण विकास डेटा फॉर्म
                  </CardTitle>
                  <CardDescription className="text-gray-400">नया जिला/ब्लॉक विवरण दर्ज करें</CardDescription>
                </CardHeader>
                <CardContent className="pt-8">
                  <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleActionClick("डेटा सेव"); }}>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">जिला/ब्लॉक का नाम</Label>
                      <Input placeholder="उदा. सहारनपुर" className="bg-black/40 border-white/10 h-12 rounded-xl focus:border-[#07F1D6]" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">प्रमुख फसलें</Label>
                        <Input placeholder="गन्ना, गेहूं" className="bg-black/40 border-white/10 h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">उत्पादन (L Ton)</Label>
                        <Input type="number" placeholder="0.0" className="bg-black/40 border-white/10 h-12 rounded-xl" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">ऋण वितरण (Cr)</Label>
                        <Input type="number" placeholder="0" className="bg-black/40 border-white/10 h-12 rounded-xl" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">टीकाकरण %</Label>
                        <Input type="number" placeholder="0" className="bg-black/40 border-white/10 h-12 rounded-xl" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase text-gray-500 tracking-widest">पशुधन संख्या (लाख)</Label>
                      <Input type="number" placeholder="0" className="bg-black/40 border-white/10 h-12 rounded-xl" />
                    </div>
                    <Button className="w-full bg-[#07F1D6] text-black font-black h-14 rounded-2xl hover:bg-[#07F1D6]/80 text-lg shadow-xl shadow-[#07F1D6]/20">
                      <Save className="h-6 w-6 mr-3" /> सबमिट करें
                    </Button>
                  </form>

                  <div className="mt-10 grid grid-cols-1 gap-4">
                    <Button variant="outline" className="justify-start h-14 bg-black/20 border-white/5 rounded-2xl gap-4 hover:border-blue-500/50" onClick={() => handleActionClick("सूखा अलर्ट")}>
                      <CloudRain className="h-6 w-6 text-blue-400" /> सूखा/बाढ़ अलर्ट सेट करें
                    </Button>
                    <Button variant="outline" className="justify-start h-14 bg-black/20 border-white/5 rounded-2xl gap-4 hover:border-[#F71F26]/50" onClick={() => handleActionClick("कीट निगरानी")}>
                      <Bug className="h-6 w-6 text-[#F71F26]" /> कीट रोग निगरानी चालू
                    </Button>
                    <Button variant="outline" className="justify-start h-14 bg-black/20 border-white/5 rounded-2xl gap-4 hover:border-[#07F1D6]/50" onClick={() => handleActionClick("बाजार मूल्य")}>
                      <TrendingUp className="h-6 w-6 text-[#07F1D6]" /> बाजार मूल्य निगरानी
                    </Button>
                    <Button variant="outline" className="justify-start h-14 bg-black/20 border-white/5 rounded-2xl gap-4 hover:border-orange-500/50" onClick={() => handleActionClick("मौसम सलाह")}>
                      <Wind className="h-6 w-6 text-orange-400" /> मौसम आधारित सलाह
                    </Button>
                    <Button variant="outline" className="justify-start h-14 bg-black/20 border-white/5 rounded-2xl gap-4 hover:border-white/50" onClick={() => handleActionClick("डेयरी सहकारिता")}>
                      <Milk className="h-6 w-6 text-white" /> डेयरी सहकारिता प्रबंधन
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 9. QUICK ACTION BUTTONS (FLOATING LOOK) */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: "नई फसल डेटा", icon: Wheat },
                { label: "ऋण स्वीकृति", icon: Building2 },
                { label: "पशु टीकाकरण", icon: Stethoscope },
                { label: "मृदा परीक्षण", icon: Droplets },
                { label: "किसान प्रशिक्षण", icon: Users },
              ].map((btn, i) => (
                <Button key={i} variant="outline" className="h-24 bg-[#161C21] border-white/5 hover:border-[#07F1D6]/50 hover:bg-[#07F1D6]/5 flex flex-col gap-2 rounded-3xl group transition-all" onClick={() => handleActionClick(btn.label)}>
                  <btn.icon className="h-6 w-6 text-[#07F1D6] group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white group-hover:text-[#07F1D6]">{btn.label}</span>
                </Button>
              ))}
            </div>

          </main>
          
          <footer className="mt-20 border-t border-white/5 py-12 px-8 bg-[#14181B]/50 backdrop-blur-3xl">
            <div className="max-w-[1700px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="flex items-center gap-6">
                <div className="h-14 w-14 bg-[#07F1D6] rounded-2xl flex items-center justify-center text-black font-black text-2xl shadow-lg shadow-[#07F1D6]/30">G</div>
                <div>
                  <p className="font-black text-xl text-white tracking-tight">© 2026 ग्रामीण विकास मंत्रालय</p>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">भारत सरकार द्वारा संचालित</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-10 text-gray-400 font-black uppercase text-[10px] tracking-widest">
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("गोपनीयता"); }} className="hover:text-[#07F1D6] transition-colors">गोपनीयता नीति</a>
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("नियम"); }} className="hover:text-[#07F1D6] transition-colors">नियम एवं शर्तें</a>
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("सहायता"); }} className="hover:text-[#07F1D6] transition-colors">सहायता डेस्क</a>
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("Sitemap"); }} className="hover:text-[#07F1D6] transition-colors">साइटमैप</a>
              </div>
            </div>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
