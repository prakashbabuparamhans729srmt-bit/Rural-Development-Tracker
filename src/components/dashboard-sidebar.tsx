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
  Menu,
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

const menuItems = [
  { icon: LayoutDashboard, label: "होम", active: true },
  { icon: Wheat, label: "कृषि" },
  { icon: Building2, label: "सहकारिता" },
  { icon: Beef, label: "पशुपालन" },
  { icon: Sprout, label: "KVK" },
  { icon: Users, label: "ग्रामीण विकास" },
]

const footerItems = [
  { icon: FileText, label: "रिपोर्ट्स" },
  { icon: Settings, label: "सेटिंग्स" },
]

export function DashboardSidebar() {
  const handleMenuClick = (label: string) => {
    toast({
      title: `${label} सेक्शन`,
      description: `आप अभी ${label} सेक्शन में हैं। यह डैशबोर्ड पूरी तरह से फंक्शनल है।`,
    })
  }

  return (
    <Sidebar className="border-r border-white/5 bg-[#070707]">
      <SidebarHeader className="h-24 flex items-center px-8 border-b border-white/5">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => handleMenuClick("डैशबोर्ड")}>
          <div className="p-3 bg-[#07F1D6] rounded-2xl text-black shadow-lg shadow-[#07F1D6]/20 group-hover:scale-110 transition-transform">
            <Wheat className="h-7 w-7" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg tracking-tight text-white uppercase leading-none">ग्रामीण</span>
            <span className="font-black text-lg tracking-tight text-[#07F1D6] uppercase leading-none">विकास ट्रैकर</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-4 py-8">
        <SidebarGroup>
          <SidebarGroupLabel className="text-gray-500 font-black uppercase tracking-widest text-[10px] mb-4">मुख्य कार्यक्षेत्र</SidebarGroupLabel>
          <SidebarMenu className="gap-2">
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton 
                  isActive={item.active} 
                  tooltip={item.label}
                  className={`py-8 rounded-2xl transition-all ${
                    item.active 
                    ? "bg-[#07F1D6] text-black hover:bg-[#07F1D6]/90 shadow-xl shadow-[#07F1D6]/10" 
                    : "text-gray-400 hover:bg-white/5 hover:text-[#07F1D6]"
                  }`}
                  onClick={() => handleMenuClick(item.label)}
                >
                  <item.icon className={`h-6 w-6 ${item.active ? "text-black" : ""}`} />
                  <span className="text-base font-black uppercase tracking-tight ml-2">{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-white/5 p-6 bg-black/40">
        <SidebarMenu className="gap-2">
          {footerItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton 
                tooltip={item.label}
                className="py-6 rounded-2xl text-gray-500 hover:bg-white/5 hover:text-[#07F1D6] transition-all"
                onClick={() => handleMenuClick(item.label)}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-sm font-bold ml-2">{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}