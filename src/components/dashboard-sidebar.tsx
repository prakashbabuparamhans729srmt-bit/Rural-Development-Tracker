
"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Wheat,
  Building2,
  Beef,
  Sprout,
  Users,
  FileText,
  Settings,
  Moon,
  Sun,
  Monitor
} from "lucide-react"
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar"
import { toast } from "@/hooks/use-toast"
import { useLanguage } from "@/components/language-context"
import { useTheme } from "next-themes"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DashboardSidebar() {
  const { t } = useLanguage()
  const { setTheme } = useTheme()

  const menuItems = [
    { icon: LayoutDashboard, label: t.home, active: true },
    { icon: Wheat, label: t.agri },
    { icon: Building2, label: t.coop },
    { icon: Beef, label: t.live },
    { icon: Sprout, label: t.kvk },
    { icon: Users, label: t.rural },
  ]

  const handleMenuClick = (label: string) => {
    toast({
      title: `${label} सेक्शन सक्रिय`,
      description: `सिस्टम अब ${label} सेक्शन के लिए डेटा सिंक और विज़ुअलाइज़ेशन रेंडर कर रहा है।`,
    })
  }

  return (
    <Sidebar className="border-r border-white/5 bg-[#070707] shadow-2xl">
      <SidebarHeader className="h-28 flex items-center px-8 border-b border-white/5 bg-black/20">
        <div className="flex items-center gap-5 cursor-pointer group" onClick={() => handleMenuClick(t.title)}>
          <div className="p-3.5 bg-[#07F1D6] rounded-[1.2rem] text-black shadow-2xl shadow-[#07F1D6]/30 group-hover:scale-110 transition-all duration-500 rotate-3 group-hover:rotate-0">
            <Wheat className="h-8 w-8" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tighter text-white uppercase leading-none">{t.title.split(' ')[0]}</span>
            <span className="font-black text-xl tracking-tighter text-[#07F1D6] uppercase leading-none mt-1">{t.title.split(' ').slice(1).join(' ')}</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-5 py-10">
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-500 font-black uppercase tracking-[0.3em] text-[10px] mb-8 ml-3">MAIN WORKSPACE</SidebarGroupLabel>
          <SidebarMenu className="gap-4">
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton 
                  isActive={item.active} 
                  tooltip={item.label}
                  className={`py-10 rounded-2xl transition-all duration-500 ${
                    item.active 
                    ? "bg-[#07F1D6] text-black hover:bg-[#07F1D6]/90 shadow-2xl shadow-[#07F1D6]/30 translate-x-1" 
                    : "text-gray-400 hover:bg-white/5 hover:text-[#07F1D6] hover:translate-x-1"
                  }`}
                  onClick={() => handleMenuClick(item.label)}
                >
                  <item.icon className={`h-7 w-7 ${item.active ? "text-black" : "group-hover:text-[#07F1D6] transition-colors"}`} />
                  <span className="text-lg font-black uppercase tracking-tight ml-4">{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-white/5 p-8 bg-black/40">
        <SidebarMenu className="gap-4">
          <SidebarMenuItem>
            <SidebarMenuButton 
              tooltip={t.reports}
              className="py-8 rounded-2xl text-gray-500 hover:bg-white/5 hover:text-[#07F1D6] transition-all font-black uppercase tracking-widest"
              onClick={() => handleMenuClick(t.reports)}
            >
              <FileText className="h-6 w-6" />
              <span className="text-xs ml-4">{t.reports}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton 
                  tooltip={t.settings}
                  className="py-8 rounded-2xl text-gray-500 hover:bg-white/5 hover:text-[#07F1D6] transition-all font-black uppercase tracking-widest"
                >
                  <Settings className="h-6 w-6" />
                  <span className="text-xs ml-4">{t.settings}</span>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-[#14181B] border-white/10 text-white p-2 rounded-2xl w-48 shadow-2xl">
                <DropdownMenuItem onClick={() => setTheme("light")} className="gap-3 font-bold cursor-pointer rounded-xl hover:bg-[#07F1D6]/10">
                  <Sun className="h-4 w-4 text-orange-400" /> Light Mode
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")} className="gap-3 font-bold cursor-pointer rounded-xl hover:bg-[#07F1D6]/10">
                  <Moon className="h-4 w-4 text-[#07F1D6]" /> Dark Mode
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")} className="gap-3 font-bold cursor-pointer rounded-xl hover:bg-[#07F1D6]/10">
                  <Monitor className="h-4 w-4 text-gray-400" /> System Default
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
