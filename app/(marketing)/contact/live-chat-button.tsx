'use client'

import { MessageSquare } from 'lucide-react'

export function LiveChatButton() {
  return (
    <button
      type="button"
      className="bg-white dark:bg-slate-900 rounded-2xl p-7 border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group cursor-pointer w-full"
      onClick={() => {
        const w = window as unknown as { Tawk_API?: { toggle: () => void } }
        w.Tawk_API?.toggle()
      }}
    >
      <div className="h-14 w-14 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-500/20 transition-colors">
        <MessageSquare className="h-7 w-7 text-emerald-600" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Live Chat</h3>
      <p className="text-sm text-emerald-600 font-medium">Chat with us now</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Click the chat widget in the corner</p>
    </button>
  )
}
