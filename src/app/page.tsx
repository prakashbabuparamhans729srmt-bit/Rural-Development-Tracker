"use client"

import * as React from "react"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
  ExternalLink
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from "recharts"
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

const loanDistribution = [
  { name: "कृषि ऋण", value: 65, color: "#07F1D6" },
  { name: "पशुपालन ऋण", value: 12, color: "#F71F26" },
  { name: "कृषि अवसंरचना", value: 8, color: "#161C21" },
  { name: "गृह निर्माण", value: 10, color: "#ffffff" },
  { name: "अन्य", value: 5, color: "#444" },
]

const alerts = [
  { id: 1, type: "critical", msg: "क्रिटिकल: ग्रामीण बैंकों (RRB) का NPA 8.9%, तत्काल सुधार आवश्यक" },
  { id: 2, type: "critical", msg: "क्रिटिकल: बिहार में पशु टीकाकरण 65% (राष्ट्रीय औसत 78% से कम)" },
  { id: 3, type: "warning", msg: "चेतावनी: PM फसल बीमा योजना में 80% लक्ष्य, 20% किसान अभी तक कवर नहीं" },
  { id: 4, type: "info", msg: "सूचना: PM किसान सम्मान निधि ने 92% लक्ष्य प्राप्त किया" },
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

            {/* Geographic & Crop Production */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <Card className="xl:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg text-[#07F1D6]">भौगोलिक दृश्य: जिलावार कृषि उत्पादन</CardTitle>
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
                    <div className="absolute bottom-6 left-6 flex items-center justify-center">
                      <div className="bg-[#14181B]/90 p-6 rounded-2xl shadow-2xl max-w-sm border border-white/10 backdrop-blur-xl">
                        <h4 className="font-bold text-[#07F1D6] text-sm mb-4 border-b border-white/10 pb-2 flex items-center gap-2">
                          <Wheat className="h-4 w-4" /> राज्यवार प्रमुख फसलें
                        </h4>
                        <div className="grid grid-cols-1 gap-y-3 text-xs">
                          <div className="flex justify-between items-center"><span>पंजाब: गेहूं</span> <span className="text-[#07F1D6] font-bold">180L 🟢</span></div>
                          <div className="flex justify-between items-center"><span>उत्तर प्रदेश: गन्ना</span> <span className="text-[#07F1D6] font-bold">1800L 🟢</span></div>
                          <div className="flex justify-between items-center"><span>महाराष्ट्र: कपास</span> <span className="text-orange-400 font-bold">80L 🟡</span></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/5 overflow-hidden bg-black/20">
                    <Table>
                      <TableHeader className="bg-white/5">
                        <TableRow className="border-white/5">
                          <TableHead className="text-gray-300">जिला</TableHead>
                          <TableHead className="text-gray-300">प्रमुख फसल</TableHead>
                          <TableHead className="text-right text-gray-300">उत्पादन</TableHead>
                          <TableHead className="text-right text-gray-300">उपलब्धि</TableHead>
                          <TableHead className="text-center text-gray-300">स्थिति</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {agricultureData.slice(0, 5).map((row, i) => (
                          <TableRow key={i} className="border-white/5 hover:bg-white/5 transition-colors cursor-pointer" onClick={() => handleActionClick(`जिला: ${row.district}`)}>
                            <TableCell className="font-semibold text-[#07F1D6]">{row.district}</TableCell>
                            <TableCell className="text-gray-400">{row.crop}</TableCell>
                            <TableCell className="text-right font-mono">{row.yield}L</TableCell>
                            <TableCell className="text-right">{row.achievement}</TableCell>
                            <TableCell className="text-center text-xl">{row.status}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Loan Distribution Chart */}
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-lg text-[#07F1D6]">सहकारी बैंक एवं ऋण वितरण</CardTitle>
                  <CardDescription className="text-gray-400">क्षेत्रवार ऋण विभाजन विश्लेषण</CardDescription>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={loanDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={100}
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
                  <div className="mt-8 space-y-4">
                    <div className="flex justify-between items-center p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#07F1D6]/30 transition-all cursor-pointer" onClick={() => handleActionClick("PACS रिपोर्ट")}>
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full bg-[#07F1D6] neon-glow" />
                        <span className="text-sm font-medium">PACS (प्राथमिक)</span>
                      </div>
                      <span className="font-bold text-[#07F1D6]">₹45,678Cr</span>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#F71F26]/30 transition-all cursor-pointer" onClick={() => handleActionClick("RRB रिपोर्ट")}>
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full bg-[#F71F26] shadow-red-500/50" />
                        <span className="text-sm font-medium">ग्रामीण बैंक (RRB)</span>
                      </div>
                      <span className="font-bold text-[#F71F26]">₹34,567Cr</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Livestock & KVK Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg flex items-center gap-3 text-[#07F1D6]">
                    <Beef className="h-6 w-6" /> पशुपालन एवं पशु चिकित्सालय
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick("पशुपालन डेटा")}>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {[
                      { label: "चिकित्सालय", val: "12,345", color: "bg-blue-500/10 border-blue-500/20 text-blue-400" },
                      { label: "उपकेंद्र", val: "25,678", color: "bg-green-500/10 border-green-500/20 text-green-400" },
                      { label: "कृत्रिम केंद्र", val: "78,901", color: "bg-purple-500/10 border-purple-500/20 text-purple-400" },
                    ].map((box, i) => (
                      <div key={i} className={`p-4 rounded-2xl border ${box.color} text-center space-y-1 cursor-pointer transition-transform hover:scale-105`} onClick={() => handleActionClick(box.label)}>
                        <p className="text-[10px] uppercase font-black tracking-widest">{box.label}</p>
                        <p className="text-2xl font-black">{box.val}</p>
                      </div>
                    ))}
                  </div>
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-gray-400">राज्य</TableHead>
                        <TableHead className="text-right text-gray-400">दुग्ध उत्पादन</TableHead>
                        <TableHead className="text-right text-gray-400">टीकाकरण</TableHead>
                        <TableHead className="text-center text-gray-400">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { s: "उत्तर प्रदेश", milk: "289 L Ton", vacc: "78%", stat: "🟡" },
                        { s: "राजस्थान", milk: "234 L Ton", vacc: "72%", stat: "🟡" },
                        { s: "गुजरात", milk: "267 L Ton", vacc: "88%", stat: "🟢" },
                      ].map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleActionClick(row.s)}>
                          <TableCell className="font-bold">{row.s}</TableCell>
                          <TableCell className="text-right text-gray-400 font-mono">{row.milk}</TableCell>
                          <TableCell className="text-right font-bold text-[#07F1D6]">{row.vacc}</TableCell>
                          <TableCell className="text-center text-xl">{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between border-b border-white/5">
                  <CardTitle className="text-lg flex items-center gap-3 text-[#07F1D6]">
                    <Sprout className="h-6 w-6" /> कृषि विज्ञान केंद्र (KVK) गतिविधियां
                  </CardTitle>
                  <Button variant="ghost" size="sm" onClick={() => handleActionClick("KVK गतिविधियां")}>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="flex justify-between items-center mb-8 p-6 bg-black/40 rounded-3xl border border-white/5 shadow-inner">
                    <div className="text-center border-r border-white/5 px-6 flex-1 cursor-pointer" onClick={() => handleActionClick("कुल KVK")}>
                      <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">कुल KVK</p>
                      <p className="text-3xl font-black text-[#07F1D6]">731</p>
                    </div>
                    <div className="text-center border-r border-white/5 px-6 flex-1 cursor-pointer" onClick={() => handleActionClick("प्रशिक्षित किसान")}>
                      <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">प्रशिक्षित किसान</p>
                      <p className="text-3xl font-black text-white">1.23L</p>
                    </div>
                    <div className="text-center px-6 flex-1 cursor-pointer" onClick={() => handleActionClick("प्रदर्शन इकाइयां")}>
                      <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest mb-1">प्रदर्शन इकाइयां</p>
                      <p className="text-3xl font-black text-[#07F1D6]">12K+</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[
                      { region: "उत्तर क्षेत्र", kvks: 156, farmers: "34,567", stat: "🟢" },
                      { region: "पूर्व क्षेत्र", kvks: 189, farmers: "28,901", stat: "🟡" },
                      { region: "दक्षिण क्षेत्र", kvks: 167, farmers: "23,456", stat: "🟢" },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-black/20 border border-white/5 rounded-2xl hover:bg-[#07F1D6]/5 hover:border-[#07F1D6]/30 transition-all cursor-pointer" onClick={() => handleActionClick(row.region)}>
                        <div className="flex items-center gap-4">
                          <span className="text-2xl">{row.stat}</span>
                          <div>
                            <p className="text-base font-black text-white">{row.region}</p>
                            <p className="text-xs text-gray-500">{row.kvks} Active KVKs</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-[#07F1D6]">{row.farmers}</p>
                          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">प्रशिक्षित किसान</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Scheme Progress Table */}
            <Card className="bg-[#161C21] border-white/5 shadow-2xl">
              <CardHeader className="border-b border-white/5">
                <CardTitle className="text-xl text-[#07F1D6]">🌱 सरकारी योजनाओं की प्रगति डैशबोर्ड</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="rounded-2xl border border-white/5 overflow-hidden bg-black/20 shadow-inner">
                  <Table>
                    <TableHeader className="bg-white/5">
                      <TableRow className="border-white/5">
                        <TableHead className="text-gray-300">योजना का नाम</TableHead>
                        <TableHead className="text-right text-gray-300">लाभार्थी (लाख)</TableHead>
                        <TableHead className="text-right text-gray-300">बजट (करोड़)</TableHead>
                        <TableHead className="text-right text-gray-300">व्यय (करोड़)</TableHead>
                        <TableHead className="text-right text-gray-300">उपलब्धि (%)</TableHead>
                        <TableHead className="text-center text-gray-300">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: "PM किसान सम्मान निधि", users: "1,234", budget: "18,000", spend: "16,542", ach: "92%", stat: "🟢" },
                        { name: "PM फसल बीमा योजना", users: "567", budget: "12,345", spend: "9,876", ach: "80%", stat: "🔴" },
                        { name: "किसान क्रेडिट कार्ड (KCC)", users: "890", budget: "34,567", spend: "32,109", ach: "93%", stat: "🟢" },
                        { name: "राष्ट्रीय कृषि विकास योजना", users: "234", budget: "5,678", spend: "4,321", ach: "76%", stat: "🔴" },
                      ].map((row, i) => (
                        <TableRow key={i} className="border-white/5 hover:bg-white/5 cursor-pointer" onClick={() => handleActionClick(row.name)}>
                          <TableCell className="font-bold text-gray-200">{row.name}</TableCell>
                          <TableCell className="text-right font-mono">{row.users}</TableCell>
                          <TableCell className="text-right font-mono">₹{row.budget}</TableCell>
                          <TableCell className="text-right font-mono">₹{row.spend}</TableCell>
                          <TableCell className="text-right font-black text-[#07F1D6]">{row.ach}</TableCell>
                          <TableCell className="text-center text-2xl">{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Alerts & AI Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl flex items-center gap-3 text-[#F71F26]">
                    <AlertCircle className="h-6 w-6" /> ⚠️ क्रिटिकल अलर्ट एवं एआई विश्लेषण
                  </CardTitle>
                  <CardDescription className="text-gray-400">तत्काल ध्यान देने की आवश्यकता वाले विषय और एआई अंतर्दृष्टि</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="space-y-4">
                      <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 rounded-3xl border-l-8 shadow-2xl transition-all ${
                        alert.type === 'critical' ? 'border-l-[#F71F26] bg-[#F71F26]/5' : 
                        alert.type === 'warning' ? 'border-l-orange-500 bg-orange-500/5' : 'border-l-[#07F1D6] bg-[#07F1D6]/5'
                      }`}>
                        <div className="flex gap-4 items-center">
                          <div className={`p-3 rounded-full bg-black/40 ${
                            alert.type === 'critical' ? 'text-[#F71F26]' : 
                            alert.type === 'warning' ? 'text-orange-500' : 'text-[#07F1D6]'
                          }`}>
                            {alert.type === 'critical' ? <AlertCircle className="h-6 w-6" /> : 
                             alert.type === 'warning' ? <Info className="h-6 w-6" /> : 
                             <CheckCircle2 className="h-6 w-6" />}
                          </div>
                          <p className="text-base font-bold text-gray-200">{alert.msg}</p>
                        </div>
                        <Button 
                          size="lg" 
                          variant="outline" 
                          className="mt-4 sm:mt-0 bg-black/40 border-white/10 text-[#07F1D6] hover:bg-[#07F1D6] hover:text-black font-bold rounded-2xl gap-2"
                          onClick={() => handleAnalyzeAlert(alert.id, alert.msg)}
                          disabled={analyzingId === alert.id}
                        >
                          {analyzingId === alert.id ? "प्रोसेसिंग..." : <><Microscope className="h-5 w-5" /> AI विश्लेषण</>}
                        </Button>
                      </div>
                      
                      {/* AI Analysis Result Display */}
                      {analysisResult[alert.id] && (
                        <div className="ml-12 p-6 bg-black/40 border border-[#07F1D6]/20 rounded-3xl shadow-2xl text-sm animate-in zoom-in-95 duration-500 neon-glow">
                          <h5 className="font-black text-xs uppercase text-[#07F1D6] mb-4 flex items-center gap-2 tracking-widest">
                            <Zap className="h-4 w-4" /> एआई इंटेलिजेंस रिपोर्ट
                          </h5>
                          <p className="mb-6 italic text-gray-300 text-base leading-relaxed">{analysisResult[alert.id].analysis}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-4 rounded-2xl bg-white/5">
                              <p className="font-black text-xs mb-3 text-orange-400 uppercase tracking-widest">संभावित कारण:</p>
                              <ul className="space-y-2">
                                {analysisResult[alert.id].probableCauses.slice(0, 3).map((c, i) => (
                                  <li key={i} className="flex gap-2 text-gray-400">
                                    <span className="text-orange-400 font-bold">•</span> {c}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5">
                              <p className="font-black text-xs mb-3 text-[#07F1D6] uppercase tracking-widest">सिफारिशें:</p>
                              <ul className="space-y-2">
                                {analysisResult[alert.id].recommendations.slice(0, 3).map((r, i) => (
                                  <li key={i} className="flex gap-2 text-gray-400">
                                    <span className="text-[#07F1D6] font-bold">•</span> {r}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-[#161C21] border-white/5 shadow-2xl">
                <CardHeader className="border-b border-white/5">
                  <CardTitle className="text-xl text-[#07F1D6]">📌 त्वरित कार्रवाई केंद्र</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-4 pt-6">
                  {[
                    { icon: Wheat, label: "नई फसल डेटा दर्ज करें", sub: "उत्पादन और उपज", color: "text-[#07F1D6]" },
                    { icon: Building2, label: "ऋण रिपोर्ट अपलोड", sub: "बैंक वार ऋण वितरण", color: "text-blue-400" },
                    { icon: Stethoscope, label: "नया टीकाकरण डेटा", sub: "पशु स्वास्थ्य मॉड्यूल", color: "text-orange-400" },
                    { icon: Microscope, label: "मृदा परीक्षण रिपोर्ट", sub: "मिट्टी स्वास्थ्य प्रबंधन", color: "text-purple-400" },
                  ].map((btn, i) => (
                    <Button key={i} className="w-full justify-start h-20 gap-4 bg-black/40 border border-white/5 hover:border-[#07F1D6]/50 transition-all rounded-3xl" variant="outline" onClick={() => handleActionClick(btn.label)}>
                      <div className={`p-3 rounded-2xl bg-black/60 ${btn.color} shadow-lg`}>
                        <btn.icon className="h-6 w-6" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-black text-white">{btn.label}</p>
                        <p className="text-xs text-gray-500 font-medium">{btn.sub}</p>
                      </div>
                    </Button>
                  ))}
                  
                  <Button className="w-full justify-center h-20 gap-4 bg-[#07F1D6] text-black hover:bg-[#07F1D6]/80 transition-all rounded-3xl mt-4 shadow-xl shadow-[#07F1D6]/20 font-black text-lg" onClick={() => handleActionClick("मास्टर डेटा एंट्री")}>
                    <Plus className="h-8 w-8" />
                    नया डेटा जोड़ें
                  </Button>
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