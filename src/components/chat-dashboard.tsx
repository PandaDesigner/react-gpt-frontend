import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Plus, Send, Settings, Moon, Sun, MoreHorizontal, Trash2, Edit3 } from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface Chat {
  id: string
  title: string
  lastMessage: string
  timestamp: Date
  isActive?: boolean
}

export function ChatDashboard() {
  const [isDark, setIsDark] = useState(true)
  const [currentInput, setCurrentInput] = useState("")
  const [activeChat, setActiveChat] = useState("1")

  const [chats] = useState<Chat[]>([
    {
      id: "1",
      title: "Orthography Correction",
      lastMessage: "Help me correct this text...",
      timestamp: new Date(),
      isActive: true,
    },
    {
      id: "2",
      title: "Grammar Check",
      lastMessage: "Can you review my essay?",
      timestamp: new Date(Date.now() - 3600000),
    },
    {
      id: "3",
      title: "Writing Assistant",
      lastMessage: "I need help with...",
      timestamp: new Date(Date.now() - 7200000),
    },
  ])

  const [messages] = useState<Message[]>([
    {
      id: "1",
      content: "¡Hola! Soy ReactGPT, tu asistente de escritura. ¿En qué puedo ayudarte hoy?",
      isUser: false,
      timestamp: new Date(Date.now() - 1800000),
    },
    {
      id: "2",
      content: "Necesito ayuda para corregir la ortografía de un texto que estoy escribiendo.",
      isUser: true,
      timestamp: new Date(Date.now() - 1200000),
    },
    {
      id: "3",
      content:
        "Por supuesto, estaré encantado de ayudarte con la corrección ortográfica. Por favor, comparte el texto que quieres que revise.",
      isUser: false,
      timestamp: new Date(Date.now() - 600000),
    },
  ])

  const handleSendMessage = () => {
    if (currentInput.trim()) {
      // Here you would typically add the message to your state
      setCurrentInput("")
    }
  }

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  return (
    <div className={cn("flex h-screen bg-background", isDark && "dark")}>
      {/* Sidebar */}
      <div className="w-80 border-r border-border bg-sidebar flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-sidebar-foreground">ReactGPT</h1>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="text-sidebar-foreground hover:bg-sidebar-accent"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="text-sidebar-foreground hover:bg-sidebar-accent">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button className="w-full bg-sidebar-primary hover:bg-sidebar-primary/90 text-sidebar-primary-foreground">
            <Plus className="h-4 w-4 mr-2" />
            Nueva Conversación
          </Button>
        </div>

        {/* Chat History */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-2">
            <div className="text-xs font-medium text-sidebar-foreground/60 mb-3 px-2">CONVERSACIONES RECIENTES</div>
            {chats.map((chat) => (
              <Card
                key={chat.id}
                className={cn(
                  "p-3 cursor-pointer transition-colors hover:bg-sidebar-accent border-sidebar-border",
                  activeChat === chat.id && "bg-sidebar-accent border-sidebar-primary",
                )}
                onClick={() => setActiveChat(chat.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-sidebar-foreground truncate">{chat.title}</h3>
                    <p className="text-xs text-sidebar-foreground/60 truncate mt-1">{chat.lastMessage}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {chat.timestamp.toLocaleDateString()}
                      </Badge>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-sidebar-foreground/40 hover:text-sidebar-foreground"
                  >
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>

        {/* User Profile */}
        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground">U</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground">Usuario</p>
              <p className="text-xs text-sidebar-foreground/60">Plan Gratuito</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-card">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <MessageCircle className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-semibold text-card-foreground">Corrección Ortográfica</h2>
                <p className="text-sm text-muted-foreground">Asistente de escritura activo</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Edit3 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div key={message.id} className={cn("flex gap-3", message.isUser ? "justify-end" : "justify-start")}>
                {!message.isUser && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">AI</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "max-w-[70%] rounded-lg p-3 text-sm leading-relaxed",
                    message.isUser ? "bg-primary text-primary-foreground ml-12" : "bg-muted text-muted-foreground",
                  )}
                >
                  <p className="text-pretty">{message.content}</p>
                  <p
                    className={cn(
                      "text-xs mt-2 opacity-60",
                      message.isUser ? "text-primary-foreground/60" : "text-muted-foreground/60",
                    )}
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                {message.isUser && (
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs">U</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="p-4 border-t border-border bg-card">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <Input
                  placeholder="Escribe tu mensaje aquí..."
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="min-h-[44px] resize-none bg-background border-input"
                />
              </div>
              <Button onClick={handleSendMessage} disabled={!currentInput.trim()} className="h-11 px-4">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              ReactGPT puede cometer errores. Verifica la información importante.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
