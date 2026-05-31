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
    fetchData()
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
    <div className="space-y-6 animate-in fade-in duration-500 fill-mode-both">
      <div>
        <div className="h-7 w-52 bg-gray-200 rounded-lg animate-pulse" />
        <div className="h-4 w-64 bg-gray-100 rounded-lg animate-pulse mt-2" />
      </div>
      <div className="flex gap-4">
        <div className="h-9 w-56 bg-gray-100 rounded-lg animate-pulse" />
        <div className="h-9 w-56 bg-gray-100 rounded-lg animate-pulse" />
      </div>
      <div className="rounded-xl border bg-card p-6">
        <div className="h-6 w-40 bg-gray-200 rounded animate-pulse mb-4" />
        <div className="grid grid-cols-7 gap-1">
          {[...Array(35)].map((_, i) => (
            <div key={i} className="h-[72px] bg-gray-50 rounded animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Compliance Calendar</h1>
        <p className="text-gray-500">Visual overview of certification expirations</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Select value={employeeFilter} onValueChange={(v) => setEmployeeFilter(v ?? 'all')}>
          <SelectTrigger className="w-full sm:w-56">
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
          <SelectTrigger className="w-full sm:w-56">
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

      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              {format(currentMonth, 'MMMM yyyy')}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date())}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 mb-2">
            {DAY_NAMES.map((day) => (
              <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 border-t border-l">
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
                    relative border-r border-b p-2 min-h-[72px] text-left transition-all duration-150
                    ${inMonth ? 'bg-white' : 'bg-gray-50'}
                    ${isSelected ? 'ring-2 ring-blue-500 ring-inset' : ''}
                    ${today ? 'bg-blue-50 ring-2 ring-blue-400 ring-inset' : ''}
                    hover:bg-blue-50/50 hover:shadow-sm
                  `}
                >
                  <span className={`text-sm ${inMonth ? 'text-gray-900' : 'text-gray-400'} ${today ? 'font-bold text-white bg-blue-600 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs' : ''}`}>
                    {format(day, 'd')}
                  </span>
                  {dayCerts.length > 0 && (
                    <div className="mt-1 flex items-center gap-1">
                      <span className={`inline-block w-2.5 h-2.5 rounded-full ${
                        worstStatus === 'expired' ? 'bg-red-500' :
                        worstStatus === 'expiring_soon' ? 'bg-yellow-500' :
                        'bg-green-500'
                      }`} />
                      <span className="text-xs text-gray-600">{dayCerts.length}</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-6 mt-4 py-3 px-4 bg-gray-50 rounded-lg text-xs text-gray-600">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Expired</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500" /> Expiring Soon</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Valid</span>
          </div>
        </CardContent>
      </Card>

      {selectedDate && (
        <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300 fill-mode-both">
          <CardHeader>
            <CardTitle className="text-lg">
              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
              {selectedDateCerts.length > 0 && (
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({selectedDateCerts.length} certification{selectedDateCerts.length !== 1 ? 's' : ''})
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateCerts.length === 0 ? (
              <p className="text-gray-500 text-sm">No certifications expiring on this date.</p>
            ) : (
              <div className="space-y-3">
                {selectedDateCerts.map((cert) => {
                  const status = getCertStatus(cert.expiry_date)
                  return (
                    <div key={cert.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div>
                        <p className="font-medium text-gray-900">
                          {cert.cert_type?.name || cert.custom_name}
                        </p>
                        <p className="text-sm text-gray-500">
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
      )}
    </div>
  )
}
