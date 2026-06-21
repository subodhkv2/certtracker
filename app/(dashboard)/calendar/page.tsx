'use client'

import { useEffect, useState, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import { CertStatusBadge } from '@/components/dashboard/cert-status-badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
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
      const { data: profile } = await supabase.from('profiles').select('company_id').single()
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
        <div className="h-7 w-52 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
        <div className="h-4 w-64 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg mt-2" />
      </div>
      <div className="flex gap-4">
        <div className="h-9 w-56 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
        <div className="h-9 w-56 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
      </div>
      <div className="rounded-xl border-0 bg-white dark:bg-slate-900 shadow-sm border border-gray-100 dark:border-white/10 p-6">
        <div className="h-6 w-40 bg-gradient-to-r from-gray-100 via-gray-200/70 to-gray-100 dark:from-slate-800 dark:via-slate-700/70 dark:to-slate-800 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded mb-4" />
        <div className="grid grid-cols-7 gap-1">
          {[...Array(35)].map((_, i) => (
            <div key={i} className="h-[72px] bg-gradient-to-r from-gray-50 via-gray-100/50 to-gray-50 dark:from-slate-800/50 dark:via-slate-800 dark:to-slate-800/50 animate-[shimmer_2s_infinite] bg-[length:200%_100%] rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-1.5 rounded-lg">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          Compliance Calendar
        </h1>
        <p className="text-gray-500 dark:text-gray-400">Visual overview of certification expirations</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={employeeFilter} onValueChange={(v) => setEmployeeFilter(v ?? 'all')}>
          <SelectTrigger className="w-full sm:w-56 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200">
            <SelectValue placeholder="All Employees" />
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
        <Select value={certTypeFilter} onValueChange={(v) => setCertTypeFilter(v ?? 'all')}>
          <SelectTrigger className="w-full sm:w-56 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200">
            <SelectValue placeholder="All Cert Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cert Types</SelectItem>
            {certTypeNames.map((name) => (
              <SelectItem key={name} value={name}>{name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="border-0 bg-white dark:bg-slate-900 shadow-sm border border-gray-100 dark:border-white/10 hover:shadow-md transition-all duration-300">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              {format(currentMonth, 'MMMM yyyy')}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date())} className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-300 transition-all duration-200">
                Today
              </Button>
              <Button variant="outline" size="sm" aria-label="Previous month" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-300 transition-all duration-200">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" aria-label="Next month" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-300 transition-all duration-200">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 mb-2">
            {DAY_NAMES.map((day) => (
              <div key={day} className="text-center text-xs font-semibold text-gray-500 dark:text-gray-400 py-2 uppercase tracking-wider">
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
                    relative rounded-lg p-2 min-h-[72px] text-left transition-all duration-200 border
                    ${inMonth ? 'bg-white dark:bg-slate-900 hover:bg-blue-50/50 dark:hover:bg-blue-500/5 hover:shadow-sm border-gray-100 dark:border-white/10' : 'bg-gray-50/50 dark:bg-slate-800/30 border-gray-50 dark:border-white/5'}
                    ${isSelected ? 'ring-2 ring-blue-500 shadow-md bg-blue-50/30 dark:bg-blue-500/10' : ''}
                    ${today && !isSelected ? 'border-blue-200 bg-blue-50/40 dark:bg-blue-500/10' : ''}
                  `}
                >
                  <span className={`text-sm font-medium ${inMonth ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'} ${today ? 'text-white bg-blue-600 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold' : ''}`}>
                    {format(day, 'd')}
                  </span>
                  {dayCerts.length > 0 && (
                    <div className="mt-1 flex items-center gap-1">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full shadow-sm ${
                        worstStatus === 'expired' ? 'bg-red-500 shadow-red-500/30' :
                        worstStatus === 'expiring_soon' ? 'bg-yellow-500 shadow-yellow-500/30' :
                        'bg-green-500 shadow-green-500/30'
                      }`} />
                      <span className="text-xs text-gray-600 dark:text-gray-300">{dayCerts.length}</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-4 py-3 px-4 bg-gray-50/80 dark:bg-slate-800/50 rounded-lg text-xs text-gray-600 dark:text-gray-300">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500/30" /> Expired</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-sm shadow-yellow-500/30" /> Expiring Soon</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-sm shadow-green-500/30" /> Valid</span>
          </div>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            key={format(selectedDate, 'yyyy-MM-dd')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="border-0 bg-white dark:bg-slate-900 shadow-sm border border-gray-100 dark:border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">
                  {format(selectedDate, 'EEEE, MMMM d, yyyy')}
                  {selectedDateCerts.length > 0 && (
                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400 ml-2">
                      ({selectedDateCerts.length} certification{selectedDateCerts.length !== 1 ? 's' : ''})
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDateCerts.length === 0 ? (
                  <div className="text-center py-6">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-800/50 dark:to-slate-800 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                      <Calendar className="h-6 w-6 text-gray-300 dark:text-gray-600" />
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">No certifications expiring on this date.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedDateCerts.map((cert) => {
                      const status = getCertStatus(cert.expiry_date)
                      return (
                        <div key={cert.id} className="flex items-center justify-between p-3 bg-gray-50/80 dark:bg-slate-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 hover:shadow-sm transition-all duration-200">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {cert.cert_type?.name || cert.custom_name}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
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
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
