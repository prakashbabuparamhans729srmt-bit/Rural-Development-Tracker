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

const menuItems = [
  { icon: LayoutDashboard, label: "होम", active: true },
  { icon: Wheat, label: "कृषि" },
  { icon: Building2, label: "सहकारिता" },
  { icon: Beef, label: "पशुपालन" },
  { icon: Sprout, label: "KVK" },
  { icon: Users, label: "ग्रामीण विकास" },
]

const footerItems = [
  { icon: FileText, label: "रिपोर्ट" },
  { icon: Settings, label: "सेटिंग" },
]

export function DashboardSidebar() {
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="h-16 flex items-center px-6 border-b">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
            <Wheat className="h-6 w-6" />
          </div>
          <span className="font-bold text-lg tracking-tight">ग्रामीण विकास ट्रैकर</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>मुख्य कार्यक्षेत्र</SidebarGroupLabel>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton 
                  isActive={item.active} 
                  tooltip={item.label}
                  className="py-6"
                >
                  <item.icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <SidebarMenu>
          {footerItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton tooltip={item.label}>
                <item.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}