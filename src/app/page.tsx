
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
  Plus,
  BarChart3,
  Zap,
  Microscope,
  Stethoscope,
  Wheat,
  Sprout,
  ArrowRight,
  ExternalLink,
  Award,
  Droplets,
  Bug,
  CloudRain,
  History,
  FileSpreadsheet,
  Save
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { toast } from "@/hooks/use-toast"

const metrics = [
  { label: "किसान परिवार लाभान्वित", value: "12.3 करोड़", sub: "▲ 2.3% YoY", icon: Users, color: "text-[#07F1D6]" },
  { label: "सहकारी समितियां", value: "1.56 लाख", sub: "▲ 1,234 नई", icon: Building2, color: "text-[#07F1D6]" },
  { label: "पशुधन (गाय-भैंस)", value: "15.2 करोड़", sub: "▼ 0.5% पिछले", icon: Beef, color: "text-[#F71F26]" },
  { label: "किसानों को ऋण वितरण", value: "8.9 करोड़", sub: "▲ 8% पिछले", icon: TrendingUp, color: "text-[#07F1D6]" },
]

const agricultureData = [
  { district: "सहारनपुर", crop: "गन्ना", yield: "89.5", target: "95.0", achievement: "94%", msp: "₹340", status: "🟡" },
  { district: "मुजफ्फरनगर", crop: "गन्ना", yield: "78.3", target: "82.0", achievement: "95%", msp: "₹340", status: "🟡" },
  { district: "लखीमपुर", crop: "गेहूं", yield: "12.4", target: "13.0", achievement: "95%", msp: "₹2,275", status: "🟡" },
  { district: "बाराबंकी", crop: "चावल", yield: "15.6", target: "16.5", achievement: "94%", msp: "₹2,300", status: "🟡" },
  { district: "झाँसी", crop: "चना", yield: "5.8", target: "6.2", achievement: "93%", msp: "₹5,500", status: "🟡" },
  { district: "बुलंदशहर", crop: "गेहूं", yield: "14.2", target: "14.0", achievement: "101%", msp: "₹2,275", status: "🟢" },
]

const stateCropData = [
  { state: "पंजाब", crops: "गेहूं, चावल", yield: "180L, 120L", status: "🟢" },
  { state: "उत्तर प्रदेश", crops: "गेहूं, गन्ना", yield: "320L, 1800L", status: "🟢" },
  { state: "महाराष्ट्र", crops: "कपास, गन्ना", yield: "80L, 900L", status: "🟡" },
  { state: "मध्य प्रदेश", crops: "सोयाबीन, गेहूं", yield: "60L, 180L", status: "🟢" },
  { state: "बिहार", crops: "चावल, गेहूं", yield: "80L, 50L", status: "🟡" },
  { state: "राजस्थान", crops: "सरसों, बाजरा", yield: "50L, 40L", status: "🟢" },
]

const cooperativeBanks = [
  { name: "PACS (प्राथमिक)", count: "95,000", members: "1,234", loan: "45,678", dues: "12,345", npa: "7.8%", status: "🟡" },
  { name: "जिला सहकारी बैंक", count: "352", members: "567", loan: "23,456", dues: "5,678", npa: "6.5%", status: "🟢" },
  { name: "राज्य सहकारी बैंक", count: "31", members: "234", loan: "67,890", dues: "15,678", npa: "5.2%", status: "🟢" },
  { name: "ग्रामीण बैंक (RRB)", count: "43", members: "890", loan: "34,567", dues: "8,901", npa: "8.9%", status: "🔴" },
]

const loanDistribution = [
  { name: "कृषि ऋण", value: 65, color: "#07F1D6" },
  { name: "पशुपालन ऋण", value: 12, color: "#F71F26" },
  { name: "कृषि अवसंरचना", value: 8, color: "#161C21" },
  { name: "गृह निर्माण", value: 10, color: "#ffffff" },
  { name: "अन्य", value: 5, color: "#444" },
]

const animalHusbandryData = [
  { state: "उत्तर प्रदेश", count: "678", milk: "289", vacc: "78%", treated: "45", status: "🟡", rank: "1 🥇" },
  { state: "राजस्थान", count: "567", milk: "234", vacc: "72%", treated: "38", status: "🟡", rank: "2 🥈" },
  { state: "गुजरात", count: "345", milk: "267", vacc: "88%", treated: "29", status: "🟢", rank: "3 🥉" },
  { state: "मध्य प्रदेश", count: "456", milk: "189", vacc: "81%", treated: "34", status: "🟢", rank: "4" },
  { state: "बिहार", count: "234", milk: "89", vacc: "65%", treated: "15", status: "🔴", rank: "5" },
]

const kvkRegionalData = [
  { region: "उत्तर क्षेत्र", kvks: 156, farmers: "34,567", seeds: "12,345", soil: "45,678", status: "🟢" },
  { region: "पूर्व क्षेत्र", kvks: 189, farmers: "28,901", seeds: "10,234", soil: "34,567", status: "🟡" },
  { region: "पश्चिम क्षेत्र", kvks: 134, farmers: "19,456", seeds: "8,901", soil: "28,901", status: "🟡" },
  { region: "दक्षिण क्षेत्र", kvks: 167, farmers: "23,456", seeds: "9,876", soil: "32,456", status: "🟢" },
  { region: "मध्य क्षेत्र", kvks: 85, farmers: "17,076", seeds: "6,789", soil: "23,456", status: "🟡" },
]

const schemesProgress = [
  { name: "PM किसान सम्मान निधि", users: "1,234", budget: "18,000", spend: "16,542", ach: "92%", stat: "🟢" },
  { name: "PM फसल बीमा योजना", users: "567", budget: "12,345", spend: "9,876", ach: "80%", stat: "🔴" },
  { name: "किसान क्रेडिट कार्ड (KCC)", users: "890", budget: "34,567", spend: "32,109", ach: "93%", stat: "🟢" },
  { name: "राष्ट्रीय कृषि विकास योजना", users: "234", budget: "5,678", spend: "4,321", ach: "76%", stat: "🔴" },
  { name: "PM मत्स्य संपदा योजना", users: "89", budget: "2,345", spend: "2,109", ach: "90%", stat: "🟢" },
]

const cropTrendsData = [
  { year: '2022', wheat: 1090, rice: 1240, sugar: 4050 },
  { year: '2023', wheat: 1120, rice: 1280, sugar: 4150 },
  { year: '2024', wheat: 1150, rice: 1320, sugar: 4250 },
  { year: '2025', wheat: 1180, rice: 1350, sugar: 4350 },
]

const soilHealthData = [
  { name: "उत्तम", value: 35, color: "#07F1D6" },
  { name: "मध्यम", value: 45, color: "#fbbf24" },
  { name: "खराब", value: 20, color: "#F71F26" },
]

const alerts = [
  { id: 1, type: "critical", msg: "🔴 क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक" },
  { id: 2, type: "critical", msg: "🔴 क्रिटिकल: बिहार में पशु टीकाकरण 65% (राष्ट्रीय औसत 78% से कम)" },
  { id: 3, type: "warning", msg: "🟡 चेतावनी: PM फसल बीमा योजना में 80% लक्ष्य, 20% किसान अभी तक कवर नहीं" },
  { id: 4, type: "warning", msg: "🟡 चेतावनी: पंजाब में भूजल स्तर में 2.5 मीटर/वर्ष की गिरावट" },
  { id: 5, type: "info", msg: "🟢 सूचना: PM किसान सम्मान निधि ने 92% लक्ष्य प्राप्त किया" },
  { id: 6, type: "info", msg: "🟢 सूचना: मध्य प्रदेश में सोयाबीन उत्पादन 15% बढ़ा" },
]

export default function TrackerDashboard() {
  const [analyzingId, setAnalyzingId] = React.useState<number | null>(null)
  const [analysisResult, setAnalysisResult] = React.useState<Record<number, IntelligentAlertAnalysisOutput>>({})
  const [generatingSummary, setGeneratingSummary] = React.useState(false)
  const [summary, setSummary] = React.useState<PerformanceInsightsSummaryOutput | null>(null)

  const handleActionClick = (title: string) => {
    toast({
      title: `${title} सक्रिय`,
      description: "यह मॉड्यूल अभी चालू है और डेटा अपडेट कर रहा है।",
    })
  }

  const handleAnalyzeAlert = async (id: number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
      toast({ title: "विश्लेषण पूर्ण", description: "AI ने अलर्ट का सफलतापूर्वक विश्लेषण कर लिया है।" })
    } catch (error) {
      toast({ title: "Analysis failed", description: "Could not analyze alert at this time.", variant: "destructive" })
    } finally {
      setAnalyzingId(null)
    }
  }

  const handleGenerateSummary = async () => {
    setGeneratingSummary(true)
    try {
      const result = await performanceInsightsSummary({
        region: "उत्तर प्रदेश",
        mainMetricsSummary: "किसान परिवार लाभान्वित: 12.3 करोड़ (▲ 2.3% YoY); सहकारी समितियां: 1.56 लाख (▲ 1,234 नई)",
        alertsAndNotifications: alerts.map(a => a.msg).join("; "),
      })
      setSummary(result)
      toast({ title: "सारांश तैयार", description: "AI कार्यकारी सारांश सफलतापूर्वक तैयार किया गया है।" })
    } catch (error) {
      toast({ title: "Summary generation failed", description: "Failed to generate AI insights.", variant: "destructive" })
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
          <main className="p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto w-full">
            
            {/* Top Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((m, i) => (
                <Card key={i} className="bg-[#161C21] border-white/5 shadow-2xl transition-all hover:translate-y-[-4px] hover:border-[#07F1D6]/30 group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className={`p-3 rounded-2xl bg-black/40 ${m.color} neon-glow`}>
                        <m.icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline" className="border-[#07F1D6]/20 bg-[#07F1D6]/5 text-[#07F1D6]">
                        {m.sub}
                      </Badge>
                    </div>
                    <div className="mt-6">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{m.label}</p>
                      <h3 className="text-3xl font-bold tracking-tight mt-1 neon-text">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* AI Summary Section */}
            <Card className="bg-[#161C21]/80 backdrop-blur-xl border-[#07F1D6]/20 neon-glow">
              <CardHeader className="pb-4 border-b border-white/5">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-[#07F1D6] text-xl">
                      <Zap className="h-6 w-6" />
                      एआई कार्यकारी सारांश (Executive Summary)
                    </CardTitle>
                    <CardDescription className="text-gray-400">प्रमुख प्रदर्शन संकेतकों और रुझानों का एआई संचालित गहन विश्लेषण</CardDescription>
                  </div>
                  <Button onClick={handleGenerateSummary} disabled={generatingSummary} className="bg-[#07F1D6] text-black hover:bg-[#07F1D6]/90 gap-2 font-bold px-6 py-6 h-auto">
                    {generatingSummary ? "एआई विश्लेषण जारी है..." : <><BarChart3 className="h-5 w-5" /> सारांश तैयार करें</>}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {summary ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="p-6 bg-black/40 rounded-2xl border border-white/10 shadow-inner">
                      <p className="text-lg leading-relaxed text-gray-200">{summary.executiveSummary}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-5 rounded-2xl bg-green-500/5 border border-green-500/20 space-y-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#07F1D6] flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4" /> प्रमुख उपलब्धियां
                        </h4>
                        <ul className="text-sm space-y-3">
                          {summary.keyAchievements.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-start text-gray-300">
                              <span className="text-[#07F1D6] mt-1.5 h-1.5 w-1.5 rounded-full bg-[#07F1D6] shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/20 space-y-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-[#F71F26] flex items-center gap-2">
                          <AlertCircle className="h-4 w-4" /> मुख्य चुनौतियां
                        </h4>
                        <ul className="text-sm space-y-3">
                          {summary.significantChallenges.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-start text-gray-300">
                              <span className="text-[#F71F26] mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F71F26] shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-5 rounded-2xl bg-orange-500/5 border border-orange-500/20 space-y-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-orange-400 flex items-center gap-2">
                          <HelpCircle className="h-4 w-4" /> संभावित कारण
                        </h4>
                        <ul className="text-sm space-y-3">
                          {summary.potentialCauses.map((item, idx) => (
                            <li key={idx} className="flex gap-2 items-start text-gray-300">
                              <span className="text-orange-400 mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16 text-muted-foreground bg-black/20 rounded-2xl border border-dashed">
                    <BarChart3 className="h-16 w-16 opacity-10 mb-4" />
                    <p className="text-gray-400 font-medium">रीयल-टाइम डेटा विश्लेषण के लिए ऊपर दिए गए बटन का उपयोग करें</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Geographic & Crop Production Trends */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <Card className="xl:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg text-[#07F1D6]">भौगोलिक दृश्य: राज्यवार कृषि उत्पादन</CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick("भौगोलिक मैप")}>
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-8 pt-6">
                  <div className="relative aspect-[2/1] w-full rounded-3xl overflow-hidden border border-white/10 bg-black/40 group">
                    {mapImage && (
                      <Image 
                        src={mapImage.imageUrl} 
                        alt={mapImage.description} 
                        fill 
                        className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                        data-ai-hint={mapImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-6 left-6 flex items-center justify-center w-full px-6">
                      <div className="bg-[#14181B]/90 p-4 rounded-2xl shadow-2xl w-full border border-white/10 backdrop-blur-xl grid grid-cols-2 md:grid-cols-3 gap-4">
                        {stateCropData.map((s, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[10px] md:text-xs">
                            <span className="text-gray-300">{s.state}: {s.crops}</span>
                            <span className="text-[#07F1D6] font-bold ml-2">{s.yield} {s.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="rounded-2xl border border-white/5 overflow-hidden bg-black/20">
                      <p className="p-4 text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-white/5">जिलावार उत्पादन</p>
                      <Table>
                        <TableHeader className="bg-white/5">
                          <TableRow className="border-white/5">
                            <TableHead className="text-[10px] text-gray-300">जिला</TableHead>
                            <TableHead className="text-[10px] text-gray-300">फसल</TableHead>
                            <TableHead className="text-right text-[10px] text-gray-300">उपलब्धि</TableHead>
                            <TableHead className="text-center text-[10px] text-gray-300">स्थिति</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {agricultureData.map((row, i) => (
                            <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => handleActionClick(`जिला: ${row.district}`)}>
                              <TableCell className="text-xs font-semibold text-[#07F1D6]">{row.district}</TableCell>
                              <TableCell className="text-xs text-gray-400">{row.crop}</TableCell>
                              <TableCell className="text-right text-xs">{row.achievement}</TableCell>
                              <TableCell className="text-center text-sm">{row.status}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="bg-black/20 rounded-2xl border border-white/5 p-4">
                      <p className="mb-4 text-xs font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                        <History className="h-4 w-4" /> फसल उत्पादन रुझान (लाख टन)
                      </p>
                      <div className="h-[200px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={cropTrendsData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                            <XAxis dataKey="year" stroke="#555" fontSize={10} />
                            <YAxis stroke="#555" fontSize={10} />
                            <RechartsTooltip contentStyle={{ backgroundColor: '#14181B', border: 'none', borderRadius: '8px', fontSize: '10px' }} />
                            <Line type="monotone" dataKey="wheat" stroke="#07F1D6" strokeWidth={2} dot={{ fill: '#07F1D6' }} name="गेहूं" />
                            <Line type="monotone" dataKey="rice" stroke="#ffffff" strokeWidth={2} dot={{ fill: '#ffffff' }} name="चावल" />
                            <Line type="monotone" dataKey="sugar" stroke="#fbbf24" strokeWidth={2} dot={{ fill: '#fbbf24' }} name="गन्ना" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Cooperative & Loan Distribution */}
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-lg text-[#07F1D6]">सहकारी बैंक एवं ऋण वितरण</CardTitle>
                  <CardDescription className="text-gray-400">संस्था वार ऋण एवं NPA विश्लेषण</CardDescription>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={loanDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={8}
                          dataKey="value"
                          stroke="none"
                        >
                          {loanDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip 
                          contentStyle={{ backgroundColor: '#14181B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          itemStyle={{ color: '#07F1D6' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="rounded-xl border border-white/5 overflow-hidden bg-black/40">
                    <Table>
                      <TableHeader className="bg-white/5">
                        <TableRow className="border-white/5">
                          <TableHead className="text-[10px] p-2">संस्था</TableHead>
                          <TableHead className="text-[10px] p-2 text-right">ऋण (Cr)</TableHead>
                          <TableHead className="text-[10px] p-2 text-right">NPA</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cooperativeBanks.map((bank, i) => (
                          <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer text-[10px]" onClick={() => handleActionClick(bank.name)}>
                            <TableCell className="p-2 flex items-center gap-2">
                              <span className={`h-1.5 w-1.5 rounded-full ${bank.status === '🟢' ? 'bg-[#07F1D6]' : bank.status === '🔴' ? 'bg-[#F71F26]' : 'bg-yellow-400'}`} />
                              {bank.name}
                            </TableCell>
                            <TableCell className="p-2 text-right font-mono">₹{bank.loan}</TableCell>
                            <TableCell className={`p-2 text-right font-bold ${bank.npa.startsWith('8') ? 'text-[#F71F26]' : 'text-gray-300'}`}>{bank.npa}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Animal Husbandry & Soil Health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg flex items-center gap-3 text-[#07F1D6]">
                    <Beef className="h-6 w-6" /> पशुपालन एवं पशु चिकित्सालय
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick("पशुपालन डेटा")}>
                    <Award className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-3 gap-3 mb-6 text-center">
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5" onClick={() => handleActionClick("चिकित्सालय")}>
                      <p className="text-[9px] text-gray-500 uppercase font-black">चिकित्सालय</p>
                      <p className="text-lg font-black text-[#07F1D6]">12,345</p>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5" onClick={() => handleActionClick("उपकेंद्र")}>
                      <p className="text-[9px] text-gray-500 uppercase font-black">उपकेंद्र</p>
                      <p className="text-lg font-black text-white">25,678</p>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-white/5" onClick={() => handleActionClick("कृत्रिम केंद्र")}>
                      <p className="text-[9px] text-gray-500 uppercase font-black">कृत्रिम केंद्र</p>
                      <p className="text-lg font-black text-[#07F1D6]">78,901</p>
                    </div>
                  </div>
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px]">राज्य</TableHead>
                        <TableHead className="text-right text-[10px]">दुग्ध उत्पादन</TableHead>
                        <TableHead className="text-right text-[10px]">टीकाकरण</TableHead>
                        <TableHead className="text-center text-[10px]">रैंक</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {animalHusbandryData.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer text-xs" onClick={() => handleActionClick(row.state)}>
                          <TableCell className="font-bold">{row.state}</TableCell>
                          <TableCell className="text-right text-gray-400 font-mono">{row.milk}L Ton</TableCell>
                          <TableCell className={`text-right font-bold ${row.vacc.startsWith('6') ? 'text-[#F71F26]' : 'text-[#07F1D6]'}`}>{row.vacc}</TableCell>
                          <TableCell className="text-center">{row.rank}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg flex items-center gap-3 text-[#07F1D6]">
                    <Microscope className="h-6 w-6" /> मृदा स्वास्थ्य एवं उर्वरक उपयोग
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick("मृदा रिपोर्ट")}>
                    <Droplets className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">मृदा स्वास्थ्य स्थिति</p>
                    <div className="h-[150px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={soilHealthData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={60}
                            dataKey="value"
                            stroke="none"
                          >
                            {soilHealthData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {soilHealthData.map((s, idx) => (
                        <div key={idx} className="text-center">
                          <p className="text-[9px] text-gray-400">{s.name}</p>
                          <p className="text-xs font-bold" style={{ color: s.color }}>{s.value}%</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">उर्वरक उपयोग (लाख टन)</p>
                    <div className="space-y-3">
                      {[
                        { name: "यूरिया", val: 345, color: "bg-yellow-400" },
                        { name: "डीएपी", val: 128, color: "bg-orange-400" },
                        { name: "पोटाश", val: 67, color: "bg-[#07F1D6]" },
                        { name: "सल्फर", val: 45, color: "bg-green-500" },
                      ].map((u, i) => (
                        <div key={i} className="flex justify-between items-center p-2 rounded-lg bg-black/40 border border-white/5">
                          <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${u.color}`} />
                            <span className="text-xs font-medium">{u.name}</span>
                          </div>
                          <span className="text-xs font-bold">{u.val} 🟢</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* KVK & Schemes */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg flex items-center gap-3 text-[#07F1D6]">
                    <Sprout className="h-6 w-6" /> KVK क्षेत्रीय गतिविधियां
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px]">क्षेत्र</TableHead>
                        <TableHead className="text-right text-[10px]">बीज (कु.)</TableHead>
                        <TableHead className="text-right text-[10px]">मृदा परीक्षण</TableHead>
                        <TableHead className="text-center text-[10px]">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {kvkRegionalData.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer text-xs" onClick={() => handleActionClick(row.region)}>
                          <TableCell className="font-bold">{row.region}</TableCell>
                          <TableCell className="text-right font-mono">{row.seeds}</TableCell>
                          <TableCell className="text-right font-mono">{row.soil}</TableCell>
                          <TableCell className="text-center">{row.status}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-lg text-[#07F1D6]">🌱 सरकारी योजनाओं की प्रगति</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-[10px]">योजना</TableHead>
                        <TableHead className="text-right text-[10px]">व्यय (Cr)</TableHead>
                        <TableHead className="text-right text-[10px]">उपलब्धि</TableHead>
                        <TableHead className="text-center text-[10px]">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {schemesProgress.map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer text-xs" onClick={() => handleActionClick(row.name)}>
                          <TableCell className="font-bold">{row.name}</TableCell>
                          <TableCell className="text-right font-mono">₹{row.spend}</TableCell>
                          <TableCell className="text-right font-black text-[#07F1D6]">{row.ach}</TableCell>
                          <TableCell className="text-center">{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            {/* Alerts & AI Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl flex items-center gap-3 text-[#F71F26]">
                    <AlertCircle className="h-6 w-6" /> ⚠️ अलर्ट एवं रीयल-टाइम सूचनाएं
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#07F1D6]/30 transition-all">
                        <p className="text-sm font-medium text-gray-200">{alert.msg}</p>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="text-[#07F1D6] hover:bg-[#07F1D6]/10"
                          onClick={() => handleAnalyzeAlert(alert.id, alert.msg)}
                          disabled={analyzingId === alert.id}
                        >
                          {analyzingId === alert.id ? "..." : <Microscope className="h-4 w-4" />}
                        </Button>
                      </div>
                      
                      {analysisResult[alert.id] && (
                        <div className="ml-8 p-4 bg-black/60 border border-[#07F1D6]/20 rounded-2xl text-xs animate-in zoom-in-95 duration-500">
                          <p className="mb-2 italic text-[#07F1D6]">{analysisResult[alert.id].analysis}</p>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="font-bold text-orange-400 uppercase tracking-tighter">कारण:</p>
                              <ul className="list-disc list-inside text-gray-400">
                                {analysisResult[alert.id].probableCauses.slice(0, 2).map((c, i) => <li key={i}>{c}</li>)}
                              </ul>
                            </div>
                            <div>
                              <p className="font-bold text-[#07F1D6] uppercase tracking-tighter">सिफारिश:</p>
                              <ul className="list-disc list-inside text-gray-400">
                                {analysisResult[alert.id].recommendations.slice(0, 2).map((r, i) => <li key={i}>{r}</li>)}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Data Entry Form */}
              <Card className="bg-[#161C21] border-white/5 shadow-2xl border-t-4 border-t-[#07F1D6]">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl flex items-center gap-2 text-[#07F1D6]">
                    <FileSpreadsheet className="h-6 w-6" /> डेटा एंट्री फॉर्म
                  </CardTitle>
                  <CardDescription className="text-gray-400">नया जिला/ब्लॉक डेटा दर्ज करें</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleActionClick("डेटा सेव"); }}>
                    <div className="space-y-1.5">
                      <Label className="text-[10px] uppercase font-bold text-gray-500">जिला/ब्लॉक का नाम</Label>
                      <Input placeholder="उदा. सहारनपुर" className="bg-black/40 border-white/10 h-10 rounded-xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase font-bold text-gray-500">प्रमुख फसल</Label>
                        <Input placeholder="गन्ना" className="bg-black/40 border-white/10 h-10 rounded-xl" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase font-bold text-gray-500">उत्पादन (L Ton)</Label>
                        <Input type="number" placeholder="0.0" className="bg-black/40 border-white/10 h-10 rounded-xl" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase font-bold text-gray-500">ऋण वितरण (Cr)</Label>
                        <Input type="number" placeholder="0" className="bg-black/40 border-white/10 h-10 rounded-xl" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase font-bold text-gray-500">टीकाकरण %</Label>
                        <Input type="number" placeholder="0" className="bg-black/40 border-white/10 h-10 rounded-xl" />
                      </div>
                    </div>
                    <Button className="w-full bg-[#07F1D6] text-black font-black h-12 rounded-xl mt-4 hover:bg-[#07F1D6]/80 shadow-lg shadow-[#07F1D6]/10">
                      <Save className="h-5 w-5 mr-2" /> सबमिट करें
                    </Button>
                  </form>
                  
                  <div className="mt-8 grid grid-cols-1 gap-3">
                    <Button variant="outline" className="justify-start h-12 bg-black/20 border-white/5 rounded-xl text-xs gap-3" onClick={() => handleActionClick("सूखा अलर्ट")}>
                      <CloudRain className="h-4 w-4 text-blue-400" /> सूखा/बाढ़ अलर्ट सेट करें
                    </Button>
                    <Button variant="outline" className="justify-start h-12 bg-black/20 border-white/5 rounded-xl text-xs gap-3" onClick={() => handleActionClick("कीट निगरानी")}>
                      <Bug className="h-4 w-4 text-[#F71F26]" /> कीट रोग निगरानी chalu
                    </Button>
                    <Button variant="outline" className="justify-start h-12 bg-black/20 border-white/5 rounded-xl text-xs gap-3" onClick={() => handleActionClick("बाजार मूल्य")}>
                      <TrendingUp className="h-4 w-4 text-[#07F1D6]" /> बाजार मूल्य निगरानी
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

          </main>
          
          <footer className="mt-auto border-t border-white/5 py-10 px-8 bg-[#14181B]/50 backdrop-blur-xl">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-[#07F1D6] rounded-xl flex items-center justify-center text-black font-bold">G</div>
                <div>
                  <p className="font-bold text-gray-200">© 2026 ग्रामीण विकास मंत्रालय</p>
                  <p className="text-xs text-gray-500">भारत सरकार द्वारा संचालित</p>
                </div>
              </div>
              <div className="flex gap-8 text-gray-400 font-medium">
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("गोपनीयता नीति"); }} className="hover:text-[#07F1D6] transition-colors">गोपनीयता नीति</a>
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("नियम एवं शर्तें"); }} className="hover:text-[#07F1D6] transition-colors">नियम एवं शर्तें</a>
                <a href="#" onClick={(e) => { e.preventDefault(); handleActionClick("सहायता डेस्क"); }} className="hover:text-[#07F1D6] transition-colors">सहायता डेस्क</a>
              </div>
            </div>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
