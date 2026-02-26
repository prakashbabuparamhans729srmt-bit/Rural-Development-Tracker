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
  Sprout
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from "recharts"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { analyzeAlert, type IntelligentAlertAnalysisOutput } from "@/ai/flows/intelligent-alert-analysis-flow"
import { performanceInsightsSummary, type PerformanceInsightsSummaryOutput } from "@/ai/flows/performance-insights-summary-flow"
import { toast } from "@/hooks/use-toast"

const metrics = [
  { label: "किसान परिवार लाभान्वित", value: "12.3 करोड़", sub: "▲ 2.3% YoY", icon: Users, color: "text-blue-600" },
  { label: "सहकारी समितियां", value: "1.56 लाख", sub: "▲ 1,234 नई", icon: Building2, color: "text-primary" },
  { label: "पशुधन (गाय-भैंस)", value: "15.2 करोड़", sub: "▼ 0.5% पिछले", icon: Beef, color: "text-orange-600" },
  { label: "किसानों को ऋण वितरण", value: "8.9 करोड़", sub: "▲ 8% पिछले", icon: TrendingUp, color: "text-primary" },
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
  { name: "कृषि ऋण", value: 65, color: "#709C2D" },
  { name: "पशुपालन ऋण", value: 12, color: "#ef4444" },
  { name: "कृषि अवसंरचना", value: 8, color: "#10b981" },
  { name: "गृह निर्माण", value: 10, color: "#f59e0b" },
  { name: "अन्य", value: 5, color: "#a855f7" },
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

  const handleAnalyzeAlert = async (id: number, msg: string) => {
    setAnalyzingId(id)
    try {
      const result = await analyzeAlert({ alertMessage: msg })
      setAnalysisResult(prev => ({ ...prev, [id]: result }))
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
    } catch (error) {
      toast({ title: "Summary generation failed", description: "Failed to generate AI insights.", variant: "destructive" })
    } finally {
      setGeneratingSummary(false)
    }
  }

  const mapImage = PlaceHolderImages.find(img => img.id === "agriculture-map")

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <DashboardSidebar />
        <SidebarInset>
          <DashboardHeader />
          <main className="p-4 md:p-6 space-y-8 max-w-[1600px] mx-auto w-full">
            
            {/* Top Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((m, i) => (
                <Card key={i} className="shadow-sm border-primary/10 overflow-hidden group">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className={`p-2 rounded-xl bg-secondary/50 ${m.color}`}>
                        <m.icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                        {m.sub}
                      </Badge>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-medium text-muted-foreground">{m.label}</p>
                      <h3 className="text-2xl font-bold tracking-tight mt-1">{m.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* AI Summary Section */}
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      एआई कार्यकारी सारांश (Executive Summary)
                    </CardTitle>
                    <CardDescription>प्रमुख प्रदर्शन संकेतकों और रुझानों का एआई विश्लेषण</CardDescription>
                  </div>
                  <Button onClick={handleGenerateSummary} disabled={generatingSummary} variant="outline" className="gap-2 bg-background">
                    {generatingSummary ? "तैयार हो रहा है..." : <><BarChart3 className="h-4 w-4" /> सारांश तैयार करें</>}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {summary ? (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-500">
                    <div className="p-4 bg-background rounded-lg border">
                      <p className="text-sm leading-relaxed">{summary.executiveSummary}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-green-600 flex items-center gap-1">
                          <CheckCircle2 className="h-3 w-3" /> प्रमुख उपलब्धियां
                        </h4>
                        <ul className="text-sm space-y-1 list-disc pl-4">
                          {summary.keyAchievements.map((item, idx) => <li key={idx}>{item}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-red-600 flex items-center gap-1">
                          <AlertCircle className="h-3 w-3" /> मुख्य चुनौतियां
                        </h4>
                        <ul className="text-sm space-y-1 list-disc pl-4">
                          {summary.significantChallenges.map((item, idx) => <li key={idx}>{item}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600 flex items-center gap-1">
                          <HelpCircle className="h-3 w-3" /> संभावित कारण
                        </h4>
                        <ul className="text-sm space-y-1 list-disc pl-4">
                          {summary.potentialCauses.map((item, idx) => <li key={idx}>{item}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                    <BarChart3 className="h-12 w-12 opacity-20 mb-2" />
                    <p className="text-sm">डेटा का विश्लेषण करने और अंतर्दृष्टि प्राप्त करने के लिए बटन पर क्लिक करें</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Geographic & Crop Production */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <Card className="xl:col-span-2 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">भौगोलिक दृश्य: जिलावार कृषि उत्पादन</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative aspect-[2/1] w-full rounded-xl overflow-hidden border bg-muted">
                    {mapImage && (
                      <Image 
                        src={mapImage.imageUrl} 
                        alt={mapImage.description} 
                        fill 
                        className="object-cover opacity-80"
                        data-ai-hint={mapImage.imageHint}
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/5">
                      <div className="bg-background/90 p-4 rounded-lg shadow-lg max-w-sm border backdrop-blur">
                        <h4 className="font-bold text-sm mb-2 border-b pb-1">राज्यवार प्रमुख फसलें</h4>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                          <div>• पंजाब: गेहूं (180 लाख टन) 🟢</div>
                          <div>• उत्तर प्रदेश: गन्ना (1,800 लाख टन) 🟢</div>
                          <div>• महाराष्ट्र: कपास (80 लाख गांठ) 🟡</div>
                          <div>• राजस्थान: सरसों (50 लाख टन) 🟢</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border overflow-hidden">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead>जिला</TableHead>
                          <TableHead>प्रमुख फसल</TableHead>
                          <TableHead className="text-right">उत्पादन</TableHead>
                          <TableHead className="text-right">उपलब्धि</TableHead>
                          <TableHead>स्थिति</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {agricultureData.slice(0, 5).map((row, i) => (
                          <TableRow key={i}>
                            <TableCell className="font-medium">{row.district}</TableCell>
                            <TableCell>{row.crop}</TableCell>
                            <TableCell className="text-right">{row.yield} L Ton</TableCell>
                            <TableCell className="text-right">{row.achievement}</TableCell>
                            <TableCell>{row.status}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Loan Distribution Chart */}
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">सहकारी बैंक एवं ऋण वितरण</CardTitle>
                  <CardDescription>क्षेत्रवार ऋण विभाजन</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={loanDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {loanDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="flex justify-between items-center text-sm p-2 rounded-lg bg-muted/50">
                      <span className="font-medium">PACS (प्राथमिक)</span>
                      <span className="font-bold">45,678 करोड़</span>
                    </div>
                    <div className="flex justify-between items-center text-sm p-2 rounded-lg bg-muted/50">
                      <span className="font-medium">ग्रामीण बैंक (RRB)</span>
                      <span className="font-bold text-destructive">34,567 करोड़ (8.9% NPA)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Livestock & KVK Activities */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-md">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Beef className="h-5 w-5" /> पशुपालन एवं पशु चिकित्सालय
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                      <p className="text-[10px] uppercase font-bold text-blue-600">चिकित्सालय</p>
                      <p className="text-lg font-bold">12,345</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                      <p className="text-[10px] uppercase font-bold text-green-600">उपकेंद्र</p>
                      <p className="text-lg font-bold">25,678</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                      <p className="text-[10px] uppercase font-bold text-purple-600">कृत्रिम केंद्र</p>
                      <p className="text-lg font-bold">78,901</p>
                    </div>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>राज्य</TableHead>
                        <TableHead className="text-right">दुग्ध उत्पादन</TableHead>
                        <TableHead className="text-right">टीकाकरण</TableHead>
                        <TableHead>स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { s: "उत्तर प्रदेश", milk: "289 L Ton", vacc: "78%", stat: "🟡" },
                        { s: "राजस्थान", milk: "234 L Ton", vacc: "72%", stat: "🟡" },
                        { s: "गुजरात", milk: "267 L Ton", vacc: "88%", stat: "🟢" },
                      ].map((row, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium text-sm">{row.s}</TableCell>
                          <TableCell className="text-right text-sm">{row.milk}</TableCell>
                          <TableCell className="text-right text-sm">{row.vacc}</TableCell>
                          <TableCell>{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Sprout className="h-5 w-5" /> कृषि विज्ञान केंद्र (KVK) गतिविधियां
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <div className="text-center border-r px-4 flex-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground">कुल KVK</p>
                      <p className="text-xl font-bold">731</p>
                    </div>
                    <div className="text-center border-r px-4 flex-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground">प्रशिक्षित किसान</p>
                      <p className="text-xl font-bold">1.23L</p>
                    </div>
                    <div className="text-center px-4 flex-1">
                      <p className="text-[10px] uppercase font-bold text-muted-foreground">प्रदर्शन इकाइयां</p>
                      <p className="text-xl font-bold">12,345</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { region: "उत्तर क्षेत्र", kvks: 156, farmers: "34,567", stat: "🟢" },
                      { region: "पूर्व क्षेत्र", kvks: 189, farmers: "28,901", stat: "🟡" },
                      { region: "दक्षिण क्षेत्र", kvks: 167, farmers: "23,456", stat: "🟢" },
                    ].map((row, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="h-8 w-8 rounded-full flex items-center justify-center p-0">{row.stat}</Badge>
                          <div>
                            <p className="text-sm font-bold">{row.region}</p>
                            <p className="text-xs text-muted-foreground">{row.kvks} KVKs</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold">{row.farmers}</p>
                          <p className="text-[10px] text-muted-foreground">प्रशिक्षित</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Scheme Progress Table */}
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">🌱 सरकारी योजनाओं की प्रगति</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow>
                        <TableHead>योजना का नाम</TableHead>
                        <TableHead className="text-right">लाभार्थी (लाख)</TableHead>
                        <TableHead className="text-right">बजट (करोड़)</TableHead>
                        <TableHead className="text-right">व्यय (करोड़)</TableHead>
                        <TableHead className="text-right">उपलब्धि (%)</TableHead>
                        <TableHead className="text-center">स्थिति</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: "PM किसान सम्मान निधि", users: "1,234", budget: "18,000", spend: "16,542", ach: "92%", stat: "🟢" },
                        { name: "PM फसल बीमा योजना", users: "567", budget: "12,345", spend: "9,876", ach: "80%", stat: "🔴" },
                        { name: "किसान क्रेडिट कार्ड (KCC)", users: "890", budget: "34,567", spend: "32,109", ach: "93%", stat: "🟢" },
                        { name: "राष्ट्रीय कृषि विकास योजना", users: "234", budget: "5,678", spend: "4,321", ach: "76%", stat: "🔴" },
                      ].map((row, i) => (
                        <TableRow key={i}>
                          <TableCell className="font-medium">{row.name}</TableCell>
                          <TableCell className="text-right">{row.users}</TableCell>
                          <TableCell className="text-right">₹{row.budget}</TableCell>
                          <TableCell className="text-right">₹{row.spend}</TableCell>
                          <TableCell className="text-right font-bold">{row.ach}</TableCell>
                          <TableCell className="text-center text-lg">{row.stat}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Alerts & AI Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-destructive" /> ⚠️ अलर्ट एवं सूचनाएं
                  </CardTitle>
                  <CardDescription>तत्काल ध्यान देने की आवश्यकता वाले विषय</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="space-y-2">
                      <div className={`flex items-start justify-between p-4 rounded-xl border-l-4 shadow-sm ${
                        alert.type === 'critical' ? 'border-l-destructive bg-destructive/5' : 
                        alert.type === 'warning' ? 'border-l-amber-500 bg-amber-50' : 'border-l-blue-500 bg-blue-50'
                      }`}>
                        <div className="flex gap-3">
                          {alert.type === 'critical' ? <AlertCircle className="h-5 w-5 text-destructive mt-0.5" /> : 
                           alert.type === 'warning' ? <Info className="h-5 w-5 text-amber-600 mt-0.5" /> : 
                           <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5" />}
                          <p className="text-sm font-medium">{alert.msg}</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="h-8 gap-2 hover:bg-white/50"
                          onClick={() => handleAnalyzeAlert(alert.id, alert.msg)}
                          disabled={analyzingId === alert.id}
                        >
                          {analyzingId === alert.id ? "विश्लेषण..." : <><Microscope className="h-4 w-4" /> AI विश्लेषण</>}
                        </Button>
                      </div>
                      
                      {/* AI Analysis Result Display */}
                      {analysisResult[alert.id] && (
                        <div className="ml-8 p-4 bg-white border rounded-lg shadow-inner text-sm animate-in zoom-in-95 duration-300">
                          <h5 className="font-bold text-xs uppercase text-primary mb-2 flex items-center gap-2">
                            <Zap className="h-3 w-3" /> एआई अंतर्दृष्टि
                          </h5>
                          <p className="mb-3 italic text-muted-foreground">{analysisResult[alert.id].analysis}</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <p className="font-bold text-[10px] mb-1">संभावित कारण:</p>
                              <ul className="list-disc pl-4 space-y-1 text-xs">
                                {analysisResult[alert.id].probableCauses.slice(0, 3).map((c, i) => <li key={i}>{c}</li>)}
                              </ul>
                            </div>
                            <div>
                              <p className="font-bold text-[10px] mb-1">सिफारिशें:</p>
                              <ul className="list-disc pl-4 space-y-1 text-xs">
                                {analysisResult[alert.id].recommendations.slice(0, 3).map((r, i) => <li key={i}>{r}</li>)}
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
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">📌 त्वरित कार्रवाई</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-3">
                  <Button className="w-full justify-start h-12 gap-3" variant="outline">
                    <Wheat className="h-5 w-5 text-primary" />
                    <div className="text-left">
                      <p className="text-xs font-bold">🌾 नई फसल डेटा</p>
                      <p className="text-[10px] text-muted-foreground">उत्पादन डेटा दर्ज करें</p>
                    </div>
                  </Button>
                  <Button className="w-full justify-start h-12 gap-3" variant="outline">
                    <Building2 className="h-5 w-5 text-blue-600" />
                    <div className="text-left">
                      <p className="text-xs font-bold">🏦 ऋण स्वीकृति</p>
                      <p className="text-[10px] text-muted-foreground">ऋण रिपोर्ट अपलोड करें</p>
                    </div>
                  </Button>
                  <Button className="w-full justify-start h-12 gap-3" variant="outline">
                    <Stethoscope className="h-5 w-5 text-orange-600" />
                    <div className="text-left">
                      <p className="text-xs font-bold">🐄 पशु टीकाकरण</p>
                      <p className="text-[10px] text-muted-foreground">नया टीकाकरण डेटा दर्ज करें</p>
                    </div>
                  </Button>
                  <Button className="w-full justify-start h-12 gap-3" variant="outline">
                    <Microscope className="h-5 w-5 text-purple-600" />
                    <div className="text-left">
                      <p className="text-xs font-bold">📊 मृदा परीक्षण</p>
                      <p className="text-[10px] text-muted-foreground">नमूना रिपोर्ट अपलोड करें</p>
                    </div>
                  </Button>
                  <Button className="w-full justify-start h-12 gap-3 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg">
                    <Plus className="h-5 w-5" />
                    <div className="text-left">
                      <p className="text-xs font-bold">नया डेटा जोड़ें</p>
                      <p className="text-[10px] opacity-80">सभी श्रेणियों के लिए</p>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>

          </main>
          
          <footer className="mt-auto border-t py-6 px-4 bg-muted/20">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
              <p>© 2026 ग्रामीण विकास मंत्रालय, भारत सरकार</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-primary underline-offset-4 hover:underline">गोपनीयता नीति</a>
                <a href="#" className="hover:text-primary underline-offset-4 hover:underline">नियम एवं शर्तें</a>
                <a href="#" className="hover:text-primary underline-offset-4 hover:underline">सहायता डेस्क</a>
              </div>
            </div>
          </footer>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
