import { getAppointments, type Appointment } from './storage'

export interface PatientRecall {
  id: string
  patientName: string
  patientEmail: string
  patientPhone: string
  treatment: string
  specialist: string
  lastVisitDate: string
  nextCleaningDate: string
  nextCheckupDate: string
  status: 'Upcoming' | 'Due Soon' | 'Overdue' | 'Completed'
  cleaningDaysRemaining: number
  checkupDaysRemaining: number
  notes?: string
}

function addMonths(dateStr: string, months: number): string {
  const date = new Date(dateStr)
  if (isNaN(date.getTime())) {
    const fallback = new Date()
    fallback.setMonth(fallback.getMonth() + months)
    return fallback.toISOString().split('T')[0]
  }
  date.setMonth(date.getMonth() + months)
  return date.toISOString().split('T')[0]
}

function calculateDaysDifference(targetDateStr: string): number {
  const target = new Date(targetDateStr)
  const today = new Date()
  // Reset time portions for pure day calculation
  target.setHours(0, 0, 0, 0)
  today.setHours(0, 0, 0, 0)
  const diffTime = target.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

function computeRecallStatus(cleaningDays: number, checkupDays: number): 'Upcoming' | 'Due Soon' | 'Overdue' {
  if (cleaningDays < 0 || checkupDays < 0) return 'Overdue'
  if (cleaningDays <= 30 || checkupDays <= 30) return 'Due Soon'
  return 'Upcoming'
}

export function getRecalls(): PatientRecall[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem('ivory_recalls')
  if (stored) {
    try {
      const parsed: PatientRecall[] = JSON.parse(stored)
      // Recalculate days remaining live on read
      return parsed.map((item) => {
        const cDays = calculateDaysDifference(item.nextCleaningDate)
        const chDays = calculateDaysDifference(item.nextCheckupDate)
        return {
          ...item,
          cleaningDaysRemaining: cDays,
          checkupDaysRemaining: chDays,
          status: item.status === 'Completed' ? 'Completed' : computeRecallStatus(cDays, chDays),
        }
      })
    } catch {
      // Fall through to auto-generate
    }
  }

  // Generate initial recalls from existing appointments if no recall storage exists yet
  return syncRecallsFromAppointments()
}

export function saveRecalls(list: PatientRecall[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem('ivory_recalls', JSON.stringify(list))
}

export function syncRecallsFromAppointments(): PatientRecall[] {
  const appointments: Appointment[] = getAppointments()
  const existingRecalls: PatientRecall[] = (() => {
    if (typeof window === 'undefined') return []
    const s = localStorage.getItem('ivory_recalls')
    if (!s) return []
    try {
      return JSON.parse(s)
    } catch {
      return []
    }
  })()

  const recallMap = new Map<string, PatientRecall>()
  existingRecalls.forEach((r) => recallMap.set(r.patientEmail.toLowerCase(), r))

  appointments.forEach((appt) => {
    const key = appt.patientEmail.toLowerCase()
    const lastDate = appt.date || new Date().toISOString().split('T')[0]
    const nextCleaning = addMonths(lastDate, 6)
    const nextCheckup = addMonths(lastDate, 12)
    const cDays = calculateDaysDifference(nextCleaning)
    const chDays = calculateDaysDifference(nextCheckup)

    if (!recallMap.has(key)) {
      recallMap.set(key, {
        id: `RCL-${Math.floor(1000 + Math.random() * 9000)}`,
        patientName: appt.patientName,
        patientEmail: appt.patientEmail,
        patientPhone: appt.patientPhone,
        treatment: appt.service,
        specialist: appt.specialist,
        lastVisitDate: lastDate,
        nextCleaningDate: nextCleaning,
        nextCheckupDate: nextCheckup,
        status: computeRecallStatus(cDays, chDays),
        cleaningDaysRemaining: cDays,
        checkupDaysRemaining: chDays,
        notes: `Auto-generated recall from booking ${appt.id}`,
      })
    } else {
      const existing = recallMap.get(key)!
      // Update if the appointment is newer
      if (new Date(lastDate) > new Date(existing.lastVisitDate)) {
        recallMap.set(key, {
          ...existing,
          lastVisitDate: lastDate,
          nextCleaningDate: nextCleaning,
          nextCheckupDate: nextCheckup,
          cleaningDaysRemaining: cDays,
          checkupDaysRemaining: chDays,
          status: existing.status === 'Completed' ? 'Completed' : computeRecallStatus(cDays, chDays),
        })
      }
    }
  })

  const result = Array.from(recallMap.values())
  saveRecalls(result)
  return result
}

export function updateRecallStatus(id: string, status: PatientRecall['status']) {
  const current = getRecalls()
  const updated = current.map((r) => (r.id === id ? { ...r, status } : r))
  saveRecalls(updated)
  return updated
}

export function deleteRecall(id: string) {
  const current = getRecalls()
  const updated = current.filter((r) => r.id !== id)
  saveRecalls(updated)
  return updated
}
