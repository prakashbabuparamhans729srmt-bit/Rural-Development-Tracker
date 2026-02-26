"use client"

import { Search, Bell, User, MapPin, Calendar as CalendarIcon } from "lucide-react"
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

export function DashboardHeader() {
  const [mounted, setMounted] = useState(false)
  const [currentDate, setCurrentDate] = useState("")

  useEffect(() => {
    setMounted(true)
    const d = new Date()
    setCurrentDate(d.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [])

  const handleIconClick = (name: string) => {
    toast({
      title: `${name} एक्सेस किया गया`,
      description: "यह फीचर वर्तमान में सक्रिय है और डेटा लोड कर रहा है।",
    })
  }

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between border-b border-white/5 bg-[#070707]/80 px-8 backdrop-blur-2xl">
      <div className="flex flex-1 items-center gap-8">
        <div className="relative w-full max-w-md hidden md:flex">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="जिला/ब्लॉक/योजना खोजें..."
            className="w-full bg-[#161C21] border-white/5 pl-10 h-12 rounded-2xl focus-visible:ring-[#07F1D6]"
            onKeyDown={(e) => e.key === 'Enter' && handleIconClick("खोज")}
          />
        </div>
        <div className="flex items-center gap-4">
          <Select defaultValue="all" onValueChange={(val) => handleIconClick(`जिला: ${val}`)}>
            <SelectTrigger className="w-[200px] h-12 bg-[#161C21] border-white/5 rounded-2xl text-[#07F1D6] font-bold">
              <MapPin className="mr-2 h-4 w-4" />
              <SelectValue placeholder="सभी जिले" />
            </SelectTrigger>
            <SelectContent className="bg-[#14181B] border-white/10 text-white">
              <SelectItem value="all">सभी जिले</SelectItem>
              <SelectItem value="saharanpur">सहारनपुर</SelectItem>
              <SelectItem value="muzaffarnagar">मुजफ्फरनगर</SelectItem>
              <SelectItem value="lucknow">लखनऊ</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2 text-sm font-bold text-[#07F1D6] bg-[#07F1D6]/10 px-4 py-2 rounded-full border border-[#07F1D6]/20">
          <CalendarIcon className="h-4 w-4" />
          <span>{currentDate}</span>
        </div>
        <Button variant="ghost" size="icon" className="relative h-12 w-12 rounded-2xl bg-[#161C21] border border-white/5 hover:bg-[#07F1D6]/10 text-white group" onClick={() => handleIconClick("नोटिफिकेशन")}>
          <Bell className="h-6 w-6 group-hover:text-[#07F1D6] transition-colors" />
          <span className="absolute top-3 right-3 flex h-2.5 w-2.5 rounded-full bg-[#F71F26] neon-glow animate-pulse" />
        </Button>
        <div className="flex items-center gap-4 pl-4 border-l border-white/5">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-white">मुख्य प्रशासक</p>
            <p className="text-[10px] text-[#07F1D6] uppercase tracking-widest font-bold">ADMIN PANEL</p>
          </div>
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-[#07F1D6] text-black hover:bg-[#07F1D6]/80" onClick={() => handleIconClick("प्रोफाइल")}>
            <User className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  )
}