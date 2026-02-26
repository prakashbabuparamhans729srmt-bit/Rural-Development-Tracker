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

export function DashboardHeader() {
  const [mounted, setMounted] = useState(false)
  const [currentDate, setCurrentDate] = useState("")

  useEffect(() => {
    setMounted(true)
    const d = new Date()
    setCurrentDate(d.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }))
  }, [])

  if (!mounted) return null

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-md hidden md:flex">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="जिला/ब्लॉक/गांव/योजना खोजें..."
            className="w-full bg-card pl-8"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px] h-9">
              <MapPin className="mr-2 h-4 w-4" />
              <SelectValue placeholder="सभी जिले" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">सभी जिले</SelectItem>
              <SelectItem value="saharanpur">सहारनपुर</SelectItem>
              <SelectItem value="muzaffarnagar">मुजफ्फरनगर</SelectItem>
              <SelectItem value="lucknow">लखनऊ</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <CalendarIcon className="h-4 w-4" />
          <span>{currentDate}</span>
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-destructive" />
        </Button>
        <div className="flex items-center gap-2 pl-2 border-l">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-semibold">एडमिन</p>
            <p className="text-[10px] text-muted-foreground">प्रशासक</p>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full bg-secondary">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}