
"use client"

import { Search, Bell, User, MapPin, Calendar as CalendarIcon, Languages, Mic, MicOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState, useEffect } from "react"
import { toast } from "@/hooks/use-toast"
import { useLanguage } from "@/components/language-context"
import { languages, Language } from "@/lib/translations"
import { useTheme } from "next-themes"

interface DashboardHeaderProps {
  onSearchChange?: (val: string) => void
}

export function DashboardHeader({ onSearchChange }: DashboardHeaderProps) {
  const { t, language, setLanguage } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [currentDate, setCurrentDate] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [searchVal, setSearchVal] = useState("")

  useEffect(() => {
    setMounted(true)
    const d = new Date()
    setCurrentDate(d.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [language])

  const handleIconClick = (name: string) => {
    toast({
      title: `${name} एक्सेस किया गया`,
      description: `सिस्टम ${name} मॉड्यूल को रीयल-टाइम डेटा के साथ सक्रिय कर रहा है।`,
    })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearchVal(val)
    if (onSearchChange) onSearchChange(val)
  }

  const startVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      toast({ title: "Unsupported", description: "Voice recognition not supported." })
      return
    }
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN'
    
    recognition.onstart = () => setIsListening(true)
    recognition.onend = () => setIsListening(false)
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setSearchVal(transcript)
      if (onSearchChange) onSearchChange(transcript)
      handleIconClick(`खोज: ${transcript}`)
    }
    recognition.start()
  }

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-40 flex h-24 w-full items-center justify-between border-b border-white/5 bg-[#070707]/90 px-10 backdrop-blur-3xl">
      <div className="flex flex-1 items-center gap-10">
        <div className="relative w-full max-w-lg hidden md:flex">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          <Input
            type="search"
            value={searchVal}
            onChange={handleInputChange}
            placeholder={t.search}
            className="w-full bg-[#161C21] border-white/10 pl-14 pr-14 h-14 rounded-2xl focus-visible:ring-[#07F1D6] font-bold text-white transition-all focus:border-[#07F1D6]/40"
          />
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={startVoiceSearch}
            className={`absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl transition-all ${isListening ? 'bg-[#F71F26]/20 text-[#F71F26] animate-pulse' : 'text-gray-500 hover:text-[#07F1D6]'}`}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
        </div>
        <div className="flex items-center gap-6">
          <Select defaultValue="all" onValueChange={(val) => handleIconClick(`जिला फ़िल्टर: ${val}`)}>
            <SelectTrigger className="w-[220px] h-14 bg-[#161C21] border-white/10 rounded-2xl text-[#07F1D6] font-black uppercase tracking-tight shadow-lg">
              <MapPin className="mr-3 h-5 w-5" />
              <SelectValue placeholder={t.allDistricts} />
            </SelectTrigger>
            <SelectContent className="bg-[#14181B] border-white/10 text-white rounded-2xl shadow-2xl">
              <SelectItem value="all" className="font-bold">{t.allDistricts}</SelectItem>
              <SelectItem value="saharanpur" className="font-bold">सहारनपुर (Saharanpur)</SelectItem>
              <SelectItem value="muzaffarnagar" className="font-bold">मुजफ्फरनगर (Muzaffarnagar)</SelectItem>
              <SelectItem value="lucknow" className="font-bold">लखनऊ (Lucknow)</SelectItem>
            </SelectContent>
          </Select>

          <Select value={language} onValueChange={(val) => setLanguage(val as Language)}>
            <SelectTrigger className="w-[180px] h-14 bg-[#161C21] border-white/10 rounded-2xl text-white font-black uppercase tracking-tight shadow-lg hover:border-[#07F1D6]/50 transition-all">
              <Languages className="mr-3 h-5 w-5 text-[#07F1D6]" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#14181B] border-white/10 text-white rounded-2xl shadow-2xl max-h-[400px]">
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code} className="font-bold">
                  {lang.nativeName} ({lang.name})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <div className="hidden lg:flex items-center gap-4 text-sm font-black text-[#07F1D6] bg-[#07F1D6]/10 px-6 py-3 rounded-2xl border border-[#07F1D6]/20 shadow-lg neon-glow cursor-pointer" onClick={() => handleIconClick("कैलेंडर")}>
          <CalendarIcon className="h-5 w-5" />
          <span>{currentDate}</span>
        </div>
        <Button variant="ghost" size="icon" className="relative h-14 w-14 rounded-2xl bg-[#161C21] border border-white/5 hover:bg-[#07F1D6]/10 text-white group shadow-lg transition-all" onClick={() => handleIconClick("नोटिफिकेशन")}>
          <Bell className="h-7 w-7 group-hover:text-[#07F1D6] transition-colors" />
          <span className="absolute top-4 right-4 flex h-3 w-3 rounded-full bg-[#F71F26] neon-glow animate-pulse" />
        </Button>
        <div className="flex items-center gap-6 pl-6 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-base font-black text-white tracking-tight">मुख्य प्रशासक</p>
            <p className="text-[10px] text-[#07F1D6] uppercase tracking-[0.3em] font-black opacity-80">ADMIN PANEL</p>
          </div>
          <Button variant="ghost" size="icon" className="h-14 w-14 rounded-2xl bg-[#07F1D6] text-black hover:bg-[#07F1D6]/80 shadow-2xl shadow-[#07F1D6]/20 transition-all hover:scale-105 active:scale-95" onClick={() => handleIconClick("प्रोफाइल")}>
            <User className="h-7 w-7" />
          </Button>
        </div>
      </div>
    </header>
  )
}
