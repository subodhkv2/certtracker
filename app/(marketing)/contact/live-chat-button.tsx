import { PlayCircle } from 'lucide-react'
import Link from 'next/link'

export function LiveChatButton() {
  return (
    <Link
      href="/demo"
      className="bg-white dark:bg-slate-900 rounded-[1.75rem] p-7 border border-slate-100 dark:border-white/10 shadow-soft hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-center group cursor-pointer w-full"
    >
      <div className="h-14 w-14 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-500/20 transition-colors">
        <PlayCircle className="h-7 w-7 text-emerald-600" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Product Tour</h3>
      <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Explore the interactive demo</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">No meeting or account required</p>
    </Link>
  )
}
