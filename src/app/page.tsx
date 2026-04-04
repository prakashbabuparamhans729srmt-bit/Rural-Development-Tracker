
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wheat, Lock, Mail, User, ShieldCheck, ArrowRight, UserCircle, Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useAuth, useUser, initiateEmailSignIn, initiateEmailSignUp, initiateAnonymousSignIn } from "@/firebase"

export default function AuthPage() {
  const router = useRouter()
  const auth = useAuth()
  const { user, isUserLoading } = useUser()
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (user && !isUserLoading) {
      router.push('/dashboard')
    }
  }, [user, isUserLoading, router])

  const handleAuth = async (e: React.FormEvent, type: 'login' | 'signup') => {
    e.preventDefault()
    setIsLoading(true)
    
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      if (type === 'login') {
        initiateEmailSignIn(auth, email, password)
      } else {
        initiateEmailSignUp(auth, email, password)
      }
      toast({
        title: type === 'login' ? "प्रमाणन जारी..." : "पंजीकरण जारी...",
        description: "सिस्टम सुरक्षित रूप से जुड़ रहा है।",
      })
    } catch (error: any) {
      setIsLoading(false)
      toast({
        title: "Auth Error",
        description: error.message,
        variant: "destructive"
      })
    }
  }

  const handleGuestEntry = () => {
    setIsLoading(true)
    initiateAnonymousSignIn(auth)
    toast({
      title: "गेस्ट मोड सक्रिय",
      description: "आप बिना लॉगिन के डैशबोर्ड देख सकते हैं।",
    })
  }

  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-[#070707] flex items-center justify-center">
        <Loader2 className="h-12 w-12 text-[#07F1D6] animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-[#070707] flex items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-[#07F1D6]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-[#F71F26]/5 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[500px] relative z-10 animate-in fade-in zoom-in-95 duration-700">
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
              <TabsTrigger value="login" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:text-[#07F1D6] data-[state=active]:font-black uppercase tracking-widest text-[11px]">LOGIN</TabsTrigger>
              <TabsTrigger value="signup" className="rounded-none data-[state=active]:bg-transparent data-[state=active]:text-[#07F1D6] data-[state=active]:font-black uppercase tracking-widest text-[11px]">SIGN UP</TabsTrigger>
            </TabsList>

            <CardContent className="p-10 pt-12">
              <TabsContent value="login" className="mt-0 outline-none">
                <form onSubmit={(e) => handleAuth(e, 'login')} className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input name="email" required type="email" placeholder="admin@rural.gov.in" className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 text-white font-bold" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input name="password" required type="password" placeholder="••••••••" className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 text-white font-bold" />
                    </div>
                  </div>
                  <Button disabled={isLoading} type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:bg-[#07F1D6]/80 text-xl shadow-xl shadow-[#07F1D6]/20 transition-all">
                    {isLoading ? "AUTHENTICATING..." : <span className="flex items-center gap-3">SIGN IN <ShieldCheck className="h-6 w-6" /></span>}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="mt-0 outline-none">
                <form onSubmit={(e) => handleAuth(e, 'signup')} className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Work Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input name="email" required type="email" placeholder="john@gov.in" className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 text-white font-bold" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">Create Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                      <Input name="password" required type="password" placeholder="••••••••" className="bg-black/50 border-white/10 h-14 rounded-2xl pl-14 pr-6 text-white font-bold" />
                    </div>
                  </div>
                  <Button disabled={isLoading} type="submit" className="w-full bg-[#07F1D6] text-black font-black h-16 rounded-2xl hover:bg-[#07F1D6]/80 text-xl shadow-xl shadow-[#07F1D6]/20 transition-all mt-4">
                    {isLoading ? "CREATING..." : <span className="flex items-center gap-3">CREATE ACCOUNT <ArrowRight className="h-6 w-6" /></span>}
                  </Button>
                </form>
              </TabsContent>

              <div className="mt-10 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-px flex-1 bg-white/5" />
                  <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">OR</span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                <Button variant="outline" onClick={handleGuestEntry} disabled={isLoading} className="w-full h-16 rounded-2xl border-white/5 bg-white/5 hover:bg-white/10 text-gray-400 font-bold hover:text-white transition-all gap-4">
                  <UserCircle className="h-6 w-6" /> CONTINUE AS GUEST
                </Button>
              </div>
            </CardContent>
          </Tabs>
        </Card>
        <p className="mt-10 text-center text-[11px] font-bold text-gray-600 uppercase tracking-widest">Authorized Personnel Only • IP Logged</p>
      </div>
    </div>
  )
}
