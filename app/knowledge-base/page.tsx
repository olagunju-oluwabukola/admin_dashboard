'use client'
import { ChevronRight } from 'lucide-react'

const SECTIONS = [
  {title:'Getting Started',  icon:'🚀', articles:['Introduction to Product','Setup for Beginners','Moving to Edit System','Accessibility','Content Management','Generating Reports']},
  {title:'Personal Settings',icon:'⚙️', articles:['Setting up your profile','Changing business name','Managing details','More Tutorials']},
  {title:'Billing',          icon:'💳', articles:['Month Checkout','Adding details','Setting up billing']},
  {title:'Commerce',         icon:'🛍️', articles:['Add amount','Setting Tabs','More Tutorials']},
]

export default function KnowledgeBasePage() {
  return (
    <div>
      <h1 className="page-title mb-6">Knowledge Base</h1>

      <div className="card p-6 mb-6 text-center">
        <h2 className="text-lg font-semibold mb-1">How can we help you?</h2>
        <p className="text-sm text-gray-500 mb-4">Search our guides and documentation</p>
        <input className="input max-w-md mx-auto block" placeholder="Search knowledge base…"/>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {SECTIONS.map(s=>(
          <div key={s.title} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{s.icon}</span>
              <h3 className="font-semibold">{s.title}</h3>
            </div>
            <ul className="space-y-1.5">
              {s.articles.slice(0,3).map(a=>(
                <li key={a}>
                  <button className="text-sm text-blue-600 hover:underline flex items-center gap-1 text-left">
                    <ChevronRight className="w-3 h-3"/> {a}
                  </button>
                </li>
              ))}
              {s.articles.length>3 && <li><button className="text-xs text-gray-400 hover:text-gray-600 font-medium">More Tutorials →</button></li>}
            </ul>
          </div>
        ))}
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-3"><span className="text-2xl">💬</span><h3 className="font-semibold">Community Forum</h3></div>
          <p className="text-sm text-gray-500 mb-3">Ask questions and get answers from the community.</p>
          <button className="btn btn-primary text-sm">Contact Support</button>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3 mb-3"><span className="text-2xl">🎓</span><h3 className="font-semibold">Webinars</h3></div>
          <p className="text-sm text-gray-500 mb-3">Join our webinars to learn and ask questions.</p>
          <button className="btn btn-outline text-sm">Register Now</button>
        </div>
      </div>

      <div className="card p-6 text-center">
        <h2 className="font-semibold mb-1">Still Need Help?</h2>
        <p className="text-sm text-gray-500 mb-4">Get in touch and we'll be happy to help.</p>
        <button className="btn btn-primary">Contact Support</button>
      </div>
    </div>
  )
}
