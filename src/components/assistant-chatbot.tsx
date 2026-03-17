
"use client"

import * as React from "react"
import { MessageSquare, X, Send, Mic, MicOff, Bot, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useLanguage } from "@/components/language-context"
import { assistantChat } from "@/ai/flows/assistant-chat-flow"
import { toast } from "@/hooks/use-toast"

export function AssistantChatbot() {
  const { language } = useLanguage()
  const [isOpen, setIsOpen] = React.useState(false)
  const [messages, setMessages] = React.useState<{ role: 'user' | 'model', content: string }[]>([
    { role: 'model', content: 'नमस्ते! मैं ग्रामीण विकास ट्रैकर का एआई सहायक हूँ। मैं आपकी क्या मदद कर सकता हूँ?' }
  ])
  const [input, setInput] = React.useState('')
  const [isTyping, setIsTyping] = React.useState(false)
  const [isListening, setIsIsListening] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = async () => {
    if (!input.trim()) return
    const userMsg = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setIsTyping(true)

    try {
      const result = await assistantChat({ message: userMsg, language })
      setMessages(prev => [...prev, { role: 'model', content: result.response }])
    } catch (error) {
      toast({
        title: "Chat Error",
        description: "Could not connect to AI assistant.",
        variant: "destructive"
      })
    } finally {
      setIsTyping(false)
    }
  }

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      toast({ title: "Unsupported Browser", description: "Speech recognition is not supported in this browser." })
      return
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition
    const recognition = new SpeechRecognition()
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN'
    recognition.interimResults = false

    recognition.onstart = () => setIsIsListening(true)
    recognition.onend = () => setIsIsListening(false)
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setInput(transcript)
    }
    recognition.onerror = () => setIsIsListening(false)
    recognition.start()
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100] group">
      {!isOpen && (
        <Button 
          onClick={() => setIsOpen(true)}
          className="h-16 w-16 rounded-full bg-[#07F1D6] text-black shadow-2xl shadow-[#07F1D6]/40 hover:scale-110 transition-all duration-300 neon-glow border-none"
        >
          <MessageSquare className="h-8 w-8" />
        </Button>
      )}

      {isOpen && (
        <Card className="w-[400px] h-[600px] bg-[#161C21]/95 backdrop-blur-2xl border-[#07F1D6]/30 shadow-2xl flex flex-col rounded-[2.5rem] overflow-hidden animate-in slide-in-from-bottom-10 duration-500">
          <CardHeader className="bg-[#07F1D6] text-black flex flex-row items-center justify-between p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-black/10 rounded-xl">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-lg font-black uppercase tracking-tight">AI SAHAYAK</CardTitle>
                <p className="text-[10px] font-bold opacity-70">Always Active • Multi-lingual</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="hover:bg-black/10 rounded-full text-black">
              <X className="h-6 w-6" />
            </Button>
          </CardHeader>
          
          <CardContent className="flex-1 p-0 overflow-hidden">
            <ScrollArea ref={scrollRef} className="h-full p-6 space-y-6">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} mb-6`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-medium ${
                    msg.role === 'user' 
                    ? 'bg-[#07F1D6] text-black rounded-tr-none' 
                    : 'bg-black/40 text-gray-200 border border-white/5 rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start mb-6">
                  <div className="bg-black/40 p-4 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-[#07F1D6]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Assistant is typing...</span>
                  </div>
                </div>
              )}
            </ScrollArea>
          </CardContent>

          <CardFooter className="p-6 bg-black/20 border-t border-white/5 flex gap-3">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={startListening}
              className={`rounded-xl border-white/10 h-12 w-12 ${isListening ? 'bg-[#F71F26]/20 text-[#F71F26] border-[#F71F26]/40 animate-pulse' : 'bg-white/5 text-gray-400 hover:text-[#07F1D6]'}`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask anything about the app..."
              className="bg-black/50 border-white/10 h-12 rounded-xl focus:ring-[#07F1D6] text-white"
            />
            <Button 
              onClick={handleSend}
              className="bg-[#07F1D6] text-black h-12 w-12 rounded-xl hover:bg-[#07F1D6]/80"
            >
              <Send className="h-5 w-5" />
            </Button>
          </CardFooter>
        </Card>
      )}
    </div>
  )
}
