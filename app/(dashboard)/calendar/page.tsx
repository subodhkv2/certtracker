'use client'

import { useEffect, useState, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { DashCard, PageHeader, CardTitle, DashGhostButton, labelClass } from '@/components/dashboard/ui'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { getCertStatus, type Certification, type CertType, type Employee } from '@/types'
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, isSameMonth, isSameDay, format,
  addMonths, subMonths, isToday
} from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'

type CertWithRelations = Certification & { employee: Employee | null; cert_type: CertType | null }

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [certs, setCerts] = useState<CertWithRelations[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [employeeFilter, setEmployeeFilter] = useState('all')
  const [certTypeFilter, setCertTypeFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const { data: profile } = await supabase.from('profiles').select('company_id').eq('id', user?.id ?? '').single()
      if (!profile) { setLoading(false); return }

      const [certsRes, empsRes] = await Promise.all([
        supabase
          .from('certifications')
          .select('*, employee:employees(*), cert_type:cert_types(*)')
          .eq('company_id', profile.company_id),
        supabase
          .from('employees')
          .select('*')
          .eq('company_id', profile.company_id)
          .eq('status', 'active'),
      ])

      setCerts(certsRes.data || [])
      setEmployees(empsRes.data || [])
      setLoading(false)
    }
    fetchData().catch(console.error)
  }, [])

  const filteredCerts = useMemo(() => {
    return certs.filter((cert) => {
      if (employeeFilter !== 'all' && cert.employee_id !== employeeFilter) return false
      if (certTypeFilter !== 'all') {
        const name = cert.cert_type?.name || cert.custom_name || ''
        if (name !== certTypeFilter) return false
      }
      return true
    })
  }, [certs, employeeFilter, certTypeFilter])

  const certsByDate = useMemo(() => {
    const map = new Map<string, CertWithRelations[]>()
    for (const cert of filteredCerts) {
      const key = cert.expiry_date
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(cert)
    }
    return map
  }, [filteredCerts])

  const certTypeNames = useMemo(() => {
    const names = new Set<string>()
    certs.forEach((c) => {
      const name = c.cert_type?.name || c.custom_name
      if (name) names.add(name)
    })
    return [...names].sort()
  }, [certs])

  const selectedEmployee = employees.find((emp) => emp.id === employeeFilter)
  const selectedEmployeeLabel = selectedEmployee
    ? `${selectedEmployee.first_name} ${selectedEmployee.last_name}`
    : 'All Employees'

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const selectedDateCerts = selectedDate
    ? certsByDate.get(format(selectedDate, 'yyyy-MM-dd')) || []
    : []

  if (loading) return (
    <div className="space-y-6">
      <div>
        <div className="h-7 w-52 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" />
        <div className="mt-2 h-4 w-64 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" />
      </div>
      <div className="flex gap-4">
        <div className="h-11 w-56 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" />
        <div className="h-11 w-56 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" />
      </div>
      <DashCard className="p-6">
        <div className="mb-4 h-6 w-40 animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5" />
        <div className="grid grid-cols-7 gap-1">
          {[...Array(35)].map((_, i) => (
            <div key={i} className="h-[72px] animate-pulse rounded-xl bg-slate-200/50 dark:bg-white/5" />
          ))}
        </div>
      </DashCard>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <PageHeader
        title={<span className="flex items-center gap-2"><span className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5"><Calendar className="h-5 w-5 text-white" /></span>Compliance Calendar</span>}
        description="Visual overview of certification expirations"
      />

      {/* Item 11: the two filters had no visible labels and, because
          Base UI's <Select.Value> renders the raw value by default,
          both triggers showed bare "all". Each filter gets a label above
          it, and the trigger shows the proper display label. */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div>
          <label className={labelClass}>Employee</label>
          <Select value={employeeFilter} onValueChange={(v) => setEmployeeFilter(v ?? 'all')}>
            <SelectTrigger className="w-full sm:w-56 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200">
              <SelectValue>{selectedEmployeeLabel}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Employees</SelectItem>
              {employees.map((emp) => (
                <SelectItem key={emp.id} value={emp.id}>
                  {emp.first_name} {emp.last_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className={labelClass}>Certification type</label>
          <Select value={certTypeFilter} onValueChange={(v) => setCertTypeFilter(v ?? 'all')}>
            <SelectTrigger className="w-full sm:w-56 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200">
              <SelectValue>{certTypeFilter === 'all' ? 'All Cert Types' : certTypeFilter}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cert Types</SelectItem>
              {certTypeNames.map((name) => (
                <SelectItem key={name} value={name}>{name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <DashCard>
        <div className="flex items-center justify-between px-5 pt-5 pb-2">
          <CardTitle>
            <span className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              {format(currentMonth, 'MMMM yyyy')}
            </span>
          </CardTitle>
          <div className="flex items-center gap-2">
            <DashGhostButton onClick={() => setCurrentMonth(new Date())} className="px-4 py-2 text-xs">
              Today
            </DashGhostButton>
            <DashGhostButton onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="px-3 py-2">
              <ChevronLeft className="h-4 w-4" />
            </DashGhostButton>
            <DashGhostButton onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="px-3 py-2">
              <ChevronRight className="h-4 w-4" />
            </DashGhostButton>
          </div>
        </div>
        <div className="px-5 pb-5">
          <div className="grid grid-cols-7 mb-2">
            {DAY_NAMES.map((day) => (
              <div key={day} className="text-center text-xs font-bold text-slate-400 dark:text-slate-500 py-2 uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((day) => {
              const dateKey = format(day, 'yyyy-MM-dd')
              const dayCerts = certsByDate.get(dateKey) || []
              const inMonth = isSameMonth(day, currentMonth)
              const isSelected = selectedDate && isSameDay(day, selectedDate)
              const today = isToday(day)

              let worstStatus: 'valid' | 'expiring_soon' | 'expired' | null = null
              for (const cert of dayCerts) {
                const status = getCertStatus(cert.expiry_date)
                if (status === 'expired') { worstStatus = 'expired'; break }
                if (status === 'expiring_soon') worstStatus = 'expiring_soon'
                if (!worstStatus) worstStatus = 'valid'
              }

              return (
                <button
                  key={dateKey}
                  onClick={() => setSelectedDate(day)}
                  className={`
                    relative rounded-xl p-2 min-h-[72px] text-left transition-all duration-200 border
                    ${inMonth ? 'bg-white dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-blue-500/5 border-slate-200/70 dark:border-white/10' : 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-100 dark:border-white/5'}
                    ${isSelected ? 'ring-2 ring-indigo-500 shadow-glow-blue bg-indigo-50/40 dark:bg-indigo-500/10' : ''}
                    ${today && !isSelected ? 'border-indigo-300 dark:border-indigo-500/40 bg-indigo-50/40 dark:bg-indigo-500/10' : ''}
                  `}
                >
                  <span className={`text-sm font-medium ${inMonth ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'} ${today ? 'text-white bg-gradient-to-br from-blue-600 to-violet-600 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shadow-glow-blue' : ''}`}>
                    {format(day, 'd')}
                  </span>
                  {dayCerts.length > 0 && (
                    <div className="mt-1 flex items-center gap-1">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full shadow-sm ${
                        worstStatus === 'expired' ? 'bg-rose-500 shadow-rose-500/30' :
                        worstStatus === 'expiring_soon' ? 'bg-amber-500 shadow-amber-500/30' :
                        'bg-emerald-500 shadow-emerald-500/30'
                      }`} />
                      <span className="text-xs text-slate-600 dark:text-slate-300">{dayCerts.length}</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-4 py-3 px-4 bg-slate-100/70 dark:bg-white/5 rounded-2xl text-xs text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-sm shadow-rose-500/30" /> Expired</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-500/30" /> Expiring Soon</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/30" /> Valid</span>
          </div>
        </div>
      </DashCard>

      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            key={format(selectedDate, 'yyyy-MM-dd')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <DashCard className="p-5">
              <CardTitle>
                <span>
                  {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                  {selectedDateCerts.length > 0 && (
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400 ml-2">
                      ({selectedDateCerts.length} certification{selectedDateCerts.length !== 1 ? 's' : ''})
                    </span>
                  )}
                </span>
              </CardTitle>
              {selectedDateCerts.length === 0 ? (
                <div className="text-center py-6">
                  <div className="bg-gradient-to-br from-slate-100 to-slate-200/60 dark:from-white/5 dark:to-white/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                    <Calendar className="h-6 w-6 text-slate-300 dark:text-slate-500" />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">No certifications expiring on this date.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateCerts.map((cert) => {
                    const status = getCertStatus(cert.expiry_date)
                    return (
                      <div key={cert.id} className="flex items-center justify-between p-3 bg-slate-50/80 dark:bg-white/5 rounded-2xl hover:bg-slate-100 dark:hover:bg-white/10 transition-all duration-200">
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {cert.cert_type?.name || cert.custom_name}
                          </p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            {cert.employee
                              ? `${cert.employee.first_name} ${cert.employee.last_name}`
                              : 'Unassigned'}
                          </p>
                        </div>
                        <CertStatusBadge status={status} expiryDate={cert.expiry_date} />
                      </div>
                    )
                  })}
                </div>
              )}
            </DashCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
