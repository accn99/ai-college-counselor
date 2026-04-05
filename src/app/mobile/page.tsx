'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FileEdit, BarChart3, Map, TrendingUp, Award, Briefcase, Send, Trophy, Users, DollarSign, Home, MessageSquare, User, ChevronRight } from 'lucide-react'

export default function MobilePage() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'Hi! I\'m your AI College Counselor. How can I help you today?' }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'agents' | 'profile'>('home')

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: messages
        })
      })

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.'
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const agents = [
    { name: 'Match', icon: BarChart3, color: 'cyan', href: '/dashboard', desc: 'Find your perfect school' },
    { name: 'Career', icon: Map, color: 'orange', href: '/pathway', desc: 'Explore career paths' },
    { name: 'Progress', icon: TrendingUp, color: 'purple', href: '/progress', desc: 'Track your journey' },
    { name: 'Scholarship', icon: Award, color: 'yellow', href: '/scholarship', desc: 'Find funding' },
    { name: 'Essay', icon: FileEdit, color: 'pink', href: '/essay', desc: 'Perfect your essays' },
    { name: 'Internship', icon: Briefcase, color: 'blue', href: '/internship', desc: 'Get experience' },
    { name: 'Competition', icon: Trophy, color: 'red', href: '/competition', desc: 'Win awards' },
    { name: 'Club', icon: Users, color: 'indigo', href: '/club', desc: 'Lead activities' },
    { name: 'Financial Aid', icon: DollarSign, color: 'green', href: '/financial-aid', desc: 'Plan finances' },
  ]

  const colorClasses: Record<string, { bg: string, border: string, text: string, glow: string }> = {
    cyan: { bg: 'bg-cyan-500/20', border: 'border-cyan-500', text: 'text-cyan-400', glow: 'shadow-cyan-500/30' },
    orange: { bg: 'bg-orange-500/20', border: 'border-orange-500', text: 'text-orange-400', glow: 'shadow-orange-500/30' },
    purple: { bg: 'bg-purple-500/20', border: 'border-purple-500', text: 'text-purple-400', glow: 'shadow-purple-500/30' },
    yellow: { bg: 'bg-yellow-500/20', border: 'border-yellow-500', text: 'text-yellow-400', glow: 'shadow-yellow-500/30' },
    pink: { bg: 'bg-pink-500/20', border: 'border-pink-500', text: 'text-pink-400', glow: 'shadow-pink-500/30' },
    blue: { bg: 'bg-blue-500/20', border: 'border-blue-500', text: 'text-blue-400', glow: 'shadow-blue-500/30' },
    red: { bg: 'bg-red-500/20', border: 'border-red-500', text: 'text-red-400', glow: 'shadow-red-500/30' },
    indigo: { bg: 'bg-indigo-500/20', border: 'border-indigo-500', text: 'text-indigo-400', glow: 'shadow-indigo-500/30' },
    green: { bg: 'bg-green-500/20', border: 'border-green-500', text: 'text-green-400', glow: 'shadow-green-500/30' },
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white" style={{ maxWidth: '390px', margin: '0 auto' }}>
      {/* Status Bar Placeholder */}
      <div className="h-12 bg-slate-950" />

      {/* Home Tab */}
      {activeTab === 'home' && (
        <div className="px-5 pb-24">
          {/* Header */}
          <div className="mb-6">
            <p className="text-slate-400 text-sm">Welcome back</p>
            <h1 className="text-2xl font-bold">AI College Counselor</h1>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-slate-900 rounded-2xl p-4 text-center border border-slate-800">
              <div className="text-2xl font-bold text-cyan-400">12</div>
              <div className="text-xs text-slate-400">Schools</div>
            </div>
            <div className="bg-slate-900 rounded-2xl p-4 text-center border border-slate-800">
              <div className="text-2xl font-bold text-orange-400">85%</div>
              <div className="text-xs text-slate-400">Progress</div>
            </div>
            <div className="bg-slate-900 rounded-2xl p-4 text-center border border-slate-800">
              <div className="text-2xl font-bold text-green-400">$5K</div>
              <div className="text-xs text-slate-400">Aid Found</div>
            </div>
          </div>

          {/* Quick Chat */}
          <div className="bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-2xl p-5 mb-6 border border-orange-500/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Ask Anything</h3>
                <p className="text-xs text-slate-300">Get instant college advice</p>
              </div>
            </div>
            <button 
              onClick={() => setActiveTab('chat')}
              className="w-full bg-slate-900/80 rounded-xl px-4 py-3 text-left text-slate-400 text-sm"
            >
              Ask about colleges, essays, scholarships...
            </button>
          </div>

          {/* Featured Agents */}
          <h2 className="text-lg font-semibold mb-4">Your AI Agents</h2>
          <div className="space-y-3">
            {agents.slice(0, 5).map((agent) => {
              const colors = colorClasses[agent.color]
              return (
                <Link key={agent.name} href={agent.href}>
                  <div className={`flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border ${colors.border} ${colors.glow} shadow-lg`}>
                    <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}>
                      <agent.icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{agent.name} Agent</h3>
                      <p className="text-xs text-slate-400">{agent.desc}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-500" />
                  </div>
                </Link>
              )
            })}
          </div>

          <button 
            onClick={() => setActiveTab('agents')}
            className="w-full mt-4 py-3 text-center text-orange-400 text-sm font-medium"
          >
            View All Agents →
          </button>
        </div>
      )}

      {/* Chat Tab */}
      {activeTab === 'chat' && (
        <div className="flex flex-col h-[calc(100vh-140px)]">
          {/* Chat Header */}
          <div className="px-5 py-4 border-b border-slate-800">
            <h1 className="text-xl font-bold">AI Chat</h1>
            <p className="text-xs text-slate-400">Ask me anything about college</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-orange-500 text-white'
                    : 'bg-slate-800 text-slate-200'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-800 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-5 py-4 border-t border-slate-800 bg-slate-950">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                disabled={isLoading}
                className="flex-1 bg-slate-800 rounded-xl px-4 py-3 text-sm border border-slate-700 focus:outline-none focus:border-orange-500 disabled:opacity-50"
              />
              <button
                onClick={handleSend}
                disabled={isLoading}
                className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Agents Tab */}
      {activeTab === 'agents' && (
        <div className="px-5 pb-24">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">AI Agents</h1>
            <p className="text-sm text-slate-400">Your specialized counseling team</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {agents.map((agent) => {
              const colors = colorClasses[agent.color]
              return (
                <Link key={agent.name} href={agent.href}>
                  <div className={`aspect-square rounded-2xl ${colors.bg} border ${colors.border} flex flex-col items-center justify-center gap-2 p-3`}>
                    <agent.icon className={`w-8 h-8 ${colors.text}`} />
                    <span className="text-xs font-medium text-center">{agent.name}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="px-5 pb-24">
          <div className="text-center py-8">
            <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <User className="w-12 h-12" />
            </div>
            <h1 className="text-xl font-bold">Student Profile</h1>
            <p className="text-sm text-slate-400">Complete your profile for better recommendations</p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
              <h3 className="font-semibold mb-2">Academic Info</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-slate-400">GPA</span>
                  <p className="font-semibold">3.85</p>
                </div>
                <div>
                  <span className="text-slate-400">SAT</span>
                  <p className="font-semibold">1450</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
              <h3 className="font-semibold mb-2">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {['Computer Science', 'Engineering', 'Research'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-slate-800 rounded-full text-xs">{tag}</span>
                ))}
              </div>
            </div>

            <Link href="/profile">
              <button className="w-full bg-orange-500 rounded-xl py-4 font-semibold">
                Edit Profile
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-3 pb-8" style={{ maxWidth: '390px', margin: '0 auto' }}>
        <div className="flex justify-around">
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-orange-400' : 'text-slate-500'}`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'chat' ? 'text-orange-400' : 'text-slate-500'}`}
          >
            <MessageSquare className="w-6 h-6" />
            <span className="text-xs">Chat</span>
          </button>
          <button 
            onClick={() => setActiveTab('agents')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'agents' ? 'text-orange-400' : 'text-slate-500'}`}
          >
            <BarChart3 className="w-6 h-6" />
            <span className="text-xs">Agents</span>
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-orange-400' : 'text-slate-500'}`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  )
}
