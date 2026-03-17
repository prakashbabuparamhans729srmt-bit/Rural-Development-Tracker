
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wheat, Lock, Mail, User, ShieldCheck, ArrowRight, UserCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function AuthPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = React.useState(false)

  const handleAuth = (e: React.FormEvent, type: 'login' | 'signup') => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false)
      toast({
        title: type === 'login' ? "लॉगिन सफल" : "पंजीकरण सफल",
        description: "डैशबोर्ड पर आपका स्वागत है!",
      })
      router.push('/dashboard')
    }, 1500)
  }

  const handleGuestEntry = () => {
    toast({
      title: "गेस्ट मोड सक्रिय",
      description: "आप बिना लॉगिन के डैशबोर्ड देख सकते हैं, लेकिन कुछ कार्य प्रतिबंधित रहेंगे।",
    })
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen w-full bg-[#070707] flex items-center justify-center p-4 overflow-hidden relative">
      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-[#07F1D6]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-[#F71F26]/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      <div className="w-full max-w-[500px] relative z-10 animate-in fade-in zoom-in-95 duration-700">
        {/* LOGO AREA */}
        <div className="flex flex-col items-center mb-10 group cursor-pointer">
          <div className="p-5 bg-[#07F1D6] rounded-[1.5rem] text-black shadow-2xl shadow-[#07F1D6]/30 group-hover:scale-110 transition-all duration-500 rotate-3 group-hover:rotate-0">
            <Wheat className="h-12 w-12" />
          </div>
          <h1 className="mt-6 text-4xl font-black text-white tracking-tighter uppercase text-center">
            ग्रामीण विकास <span className="text-[#07F1D6]">ट्रैकर</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em] mt-2">Government of India Initiative</p>
        </div>

        <Card className="bg-[#161C21]/80 backdrop-blur-2xl border-white/5 shadow-2xl rounded-[2.5rem] overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#07F1D6] to-transparent" />
          
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-black/40 h-16 p-1 rounded-none border-b border-white/5">
              <TabsTrigger 
                value="login" 
                className="rounded-none data-[state=active]:bg-transparent data-[state=active]:text-[#07F1D6] data-[state=active]:font-black uppercase tracking-widest text-[11px] transition-all"
              >
                LOGIN
              </TabsTrigger>
              <TabsTrigger 
                value="signup" 
                className="rounded-none data-[state=active]:bg-transparent data-[state=active]:text-[#07F1D6] data-[state=active]:font-black uppercase tracking-widest text-[11px] transition-all"
              >
                SIGN UP
              </TabsTrigger>
            </TabsList>

            <CardContent className="p-10 pt-12">
              <TabsContent value="login" className="mt-0 outline-none">
                <form onSubmit={(e) => handleAuth(e, 'login')} className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input 
                        required
                        type="email"
                        placeholder="admin@rural.gov.in" 
                        className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 focus:ring-[#07F1D6] text-white font-bold" 
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center px-2">
                      <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em]">Password</Label>
                      <button type="button" className="text-[10px] font-black text-[#07F1D6] hover:underline">FORGOT?</button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input 
                        required
                        type="password"
                        placeholder="••••••••" 
                        className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 focus:ring-[#07F1D6] text-white font-bold" 
                      />
                    </div>
                  </div>
                  <Button disabled={isLoading} type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:bg-[#07F1D6]/80 text-xl shadow-xl shadow-[#07F1D6]/20 transition-all group">
                    {isLoading ? "AUTHENTICATING..." : (
                      <span className="flex items-center gap-3">
                        SIGN IN <ShieldCheck className="h-6 w-6 group-hover:scale-110 transition-transform" />
                      </span>
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="mt-0 outline-none">
                <form onSubmit={(e) => handleAuth(e, 'signup')} className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input 
                        required
                        placeholder="John Doe" 
                        className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 focus:ring-[#07F1D6] text-white font-bold" 
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Work Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input 
                        required
                        type="email"
                        placeholder="john@gov.in" 
                        className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 focus:ring-[#07F1D6] text-white font-bold" 
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Create Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input 
                        required
                        type="password"
                        placeholder="••••••••" 
                        className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 focus:ring-[#07F1D6] text-white font-bold" 
                      />
                    </div>
                  </div>
                  <Button disabled={isLoading} type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:bg-[#07F1D6]/80 text-xl shadow-xl shadow-[#07F1D6]/20 transition-all mt-4 group">
                    {isLoading ? "CREATING..." : (
                      <span className="flex items-center gap-3">
                        CREATE ACCOUNT <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </Button>
                </form>
              </TabsContent>

              {/* GUEST MODE & DIVIDER */}
              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/5" />
                  <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">OR</span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={handleGuestEntry}
                  className="w-full h-16 rounded-2xl border-white/5 bg-white/5 hover:bg-white/10 text-gray-400 font-bold hover:text-white transition-all gap-4"
                >
                  <UserCircle className="h-6 w-6" /> CONTINUE AS GUEST
                </Button>
              </div>
            </CardContent>
          </Tabs>
        </Card>

        <p className="mt-10 text-center text-[11px] font-bold text-gray-600 uppercase tracking-widest">
          Authorized Personnel Only • IP Logged
        </p>
      </div>
    </div>
  )
}
