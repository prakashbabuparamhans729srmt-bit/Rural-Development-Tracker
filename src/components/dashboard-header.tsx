
"use client"

import { Search, Bell, User, MapPin, Calendar as CalendarIcon, Languages, Mic, MicOff, LogOut } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState, useEffect } from "react"
import { toast } from "@/hooks/use-toast"
import { useLanguage } from "@/components/language-context"
import { languages, Language } from "@/lib/translations"
import { useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { useRouter } from "next/navigation"

interface DashboardHeaderProps {
  onSearchChange?: (val: string) => void
}

export function DashboardHeader({ onSearchChange }: DashboardHeaderProps) {
  const { t, language, setLanguage } = useLanguage()
  const [mounted, setMounted] = useState(false)
  const [currentDate, setCurrentDate] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [searchVal, setSearchVal] = useState("")
  const auth = useAuth()
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      const d = new Date()
      setCurrentDate(d.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }))
    }
    updateTime()
    const interval = setInterval(updateTime, 60000)
    return () => clearInterval(interval)
  }, [language])

  const handleIconClick = (name: string) => {
    toast({
      title: `${name} एक्सेस किया गया`,
      description: `सिस्टम ${name} मॉड्यूल को रीयल-टाइम डेटा के साथ सक्रिय कर रहा है।`,
    })
  }

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      toast({ title: "सफलतापूर्वक लॉग आउट", description: "आपका सत्र सुरक्षित रूप से समाप्त हो गया है।" })
      router.push('/')
    } catch (error) {
      toast({ title: "लॉग आउट त्रुटि", variant: "destructive" })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearchVal(val)
    if (onSearchChange) onSearchChange(val)
  }

  const startVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      toast({ title: "Unsupported Browser", description: "Voice recognition is not supported in this browser.", variant: "destructive" })
      return
    }
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN'
    
    recognition.onstart = () => {
      setIsListening(true)
      toast({ title: "System Listening", description: "A to Z search crawler ready." })
    }
    recognition.onend = () => setIsListening(false)
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setSearchVal(transcript)
      if (onSearchChange) onSearchChange(transcript)
      toast({ title: "Voice Search Success", description: `Searching for: ${transcript}` })
    }
    recognition.onerror = () => {
      setIsListening(false)
      toast({ title: "Voice Search Error", description: "System failed to capture audio input.", variant: "destructive" })
    }
    recognition.start()
  }

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-40 flex h-24 w-full items-center justify-between border-b border-white/5 bg-[#070707]/90 px-10 backdrop-blur-3xl shadow-2xl">
      <div className="flex flex-1 items-center gap-10">
        <div className="relative w-full max-w-lg hidden md:flex group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-[#07F1D6] transition-colors" />
          <Input
            type="search"
            value={searchVal}
            onChange={handleInputChange}
            placeholder={t.search}
            className="w-full bg-[#161C21] border-white/10 pl-16 pr-16 h-14 rounded-2xl focus-visible:ring-[#07F1D6] font-black text-white shadow-xl text-lg transition-all"
          />
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={startVoiceSearch}
            className={`absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl transition-all ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse' : 'text-gray-500 hover:text-[#07F1D6] hover:bg-[#07F1D6]/10'}`}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
        </div>
        <div className="flex items-center gap-6">
          <Select defaultValue="all">
            <SelectTrigger className="w-[240px] h-14 bg-[#161C21] border-white/10 rounded-2xl text-[#07F1D6] font-black uppercase shadow-lg hover:border-[#07F1D6]/40 transition-all">
              <MapPin className="mr-3 h-5 w-5" />
              <SelectValue placeholder={t.allDistricts} />
            </SelectTrigger>
            <SelectContent className="bg-[#14181B] border-white/10 text-white rounded-2xl p-2 shadow-2xl">
              <SelectItem value="all" className="rounded-xl font-bold">{t.allDistricts}</SelectItem>
              <SelectItem value="saharanpur" className="rounded-xl font-bold">सहारनपुर</SelectItem>
              <SelectItem value="muzaffarnagar" className="rounded-xl font-bold">मुजफ्फरनगर</SelectItem>
            </SelectContent>
          </Select>

          <Select value={language} onValueChange={(val) => setLanguage(val as Language)}>
            <SelectTrigger className="w-[180px] h-14 bg-[#161C21] border-white/10 rounded-2xl text-white font-black uppercase shadow-lg hover:border-[#07F1D6]/40 transition-all">
              <Languages className="mr-3 h-5 w-5 text-[#07F1D6]" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#14181B] border-white/10 text-white rounded-2xl p-2 shadow-2xl">
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code} className="rounded-xl font-bold">{lang.nativeName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <div className="hidden lg:flex items-center gap-4 text-base font-black text-[#07F1D6] bg-[#07F1D6]/10 px-8 py-3.5 rounded-2xl border border-[#07F1D6]/20 shadow-xl neon-glow">
          <CalendarIcon className="h-5 w-5" />
          <span>{currentDate}</span>
        </div>
        <Button variant="ghost" size="icon" className="relative h-14 w-14 rounded-2xl bg-[#161C21] border border-white/5 hover:bg-[#07F1D6]/10 text-white shadow-lg group transition-all" onClick={() => handleIconClick("नोटिफिकेशन")}>
          <Bell className="h-7 w-7 group-hover:scale-110 transition-transform" />
          <span className="absolute top-4 right-4 flex h-3 w-3 rounded-full bg-[#F71F26] animate-pulse shadow-[0_0_10px_#F71F26]" />
        </Button>
        <div className="flex items-center gap-8 pl-8 border-l border-white/10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-all">
                <div className="text-right hidden sm:block">
                  <p className="text-lg font-black text-white tracking-tight">मुख्य प्रशासक</p>
                  <p className="text-[10px] text-[#07F1D6] uppercase tracking-[0.4em] font-black opacity-80 leading-none mt-1">A TO Z ADMIN</p>
                </div>
                <Button variant="ghost" size="icon" className="h-14 w-14 rounded-2xl bg-[#07F1D6] text-black hover:scale-110 shadow-2xl transition-all">
                  <User className="h-7 w-7" />
                </Button>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[#14181B] border-white/10 text-white p-2 rounded-2xl w-56 shadow-2xl" align="end">
              <DropdownMenuLabel className="font-black uppercase tracking-widest text-[10px] text-gray-500 px-4 py-3">ADMIN HUB</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem className="p-4 rounded-xl font-bold gap-3 hover:bg-white/5 cursor-pointer">
                <User className="h-5 w-5 text-[#07F1D6]" /> Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleSignOut} className="p-4 rounded-xl font-bold gap-3 hover:bg-red-500/10 text-red-500 cursor-pointer mt-1">
                <LogOut className="h-5 w-5" /> Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
