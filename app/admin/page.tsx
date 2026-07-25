'use client'

import { useState, useEffect } from 'react'
import {
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
  addAppointment,
  getServices,
  getSpecialists,
  type Appointment,
} from '@/lib/storage'
import {
  Calendar,
  Users,
  CheckCircle,
  Clock,
  Search,
  Plus,
  Trash2,
  Check,
  X,
  Sparkles,
  TrendingUp,
  Award,
  Stethoscope,
  Activity,
  ArrowLeft,
  Settings,
} from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'patients' | 'specialists' | 'services'>('overview')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [showAddModal, setShowAddModal] = useState(false)

  // New appointment form state
  const [newAppt, setNewAppt] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    service: 'Porcelain Veneers',
    specialist: 'Dr. Sofia Dante',
    date: new Date().toISOString().split('T')[0],
    time: '10:30 AM',
    notes: 'Direct concierge registration',
  })

  const services = getServices()
  const specialists = getSpecialists()

  const refreshData = () => {
    setAppointments(getAppointments())
  }

  useEffect(() => {
    refreshData()
    const handleStorage = () => refreshData()
    window.addEventListener('ivory-appointment-created', handleStorage)
    return () => window.removeEventListener('ivory-appointment-created', handleStorage)
  }, [])

  // Action handlers
  const handleStatusChange = (id: string, status: Appointment['status']) => {
    updateAppointmentStatus(id, status)
    refreshData()
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this appointment record?')) {
      deleteAppointment(id)
      refreshData()
    }
  }

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault()
    addAppointment({
      ...newAppt,
      status: 'Confirmed',
      source: 'Concierge',
    })
    setShowAddModal(false)
    refreshData()
  }

  // Filtered appointments
  const filteredAppointments = appointments.filter((a) => {
    const matchesStatus = statusFilter === 'All' || a.status === statusFilter
    const matchesSearch =
      a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.specialist.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  // Stats calculation
  const totalCount = appointments.length
  const confirmedCount = appointments.filter((a) => a.status === 'Confirmed').length
  const pendingCount = appointments.filter((a) => a.status === 'Pending').length
  const estimatedRevenue = appointments
    .filter((a) => a.status !== 'Cancelled')
    .reduce((sum, a) => {
      const s = services.find((srv) => srv.name === a.service)
      const numericPrice = s ? parseInt(s.price.replace(/[^0-9]/g, '')) || 950 : 950
      return sum + numericPrice
    }, 0)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Header */}
      <header className="sticky top-0 z-40 border-b border-ivory/10 bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Clinic Site</span>
            </Link>
            <div className="h-4 w-px bg-ivory/10" />
            <span className="font-serif text-2xl tracking-[0.3em] text-ivory">IVORY</span>
            <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground transition-all hover:brightness-110"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Appointment</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-ivory/10 pb-4">
          {[
            { id: 'overview', label: 'Overview & Stats', icon: Activity },
            { id: 'appointments', label: `Appointments (${appointments.length})`, icon: Calendar },
            { id: 'patients', label: 'Patients Directory', icon: Users },
            { id: 'specialists', label: 'Specialists & Schedule', icon: Stethoscope },
            { id: 'services', label: 'Services & Pricing', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium uppercase tracking-[0.15em] transition-all ${
                  isActive
                    ? 'border border-gold/50 bg-gold/15 text-gold shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                    : 'border border-transparent text-ivory/60 hover:bg-ivory/5 hover:text-ivory'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-gold/30 bg-card p-6 shadow-lg">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Total Bookings</span>
                  <Calendar className="h-5 w-5 text-gold" />
                </div>
                <p className="mt-3 font-serif text-4xl font-light text-ivory">{totalCount}</p>
                <p className="mt-1 text-[11px] text-ivory/60">
                  <span className="text-emerald-400">+18%</span> from last week
                </p>
              </div>

              <div className="rounded-2xl border border-ivory/10 bg-card p-6 shadow-lg">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Confirmed</span>
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                </div>
                <p className="mt-3 font-serif text-4xl font-light text-ivory">{confirmedCount}</p>
                <p className="mt-1 text-[11px] text-ivory/60">
                  {totalCount > 0 ? Math.round((confirmedCount / totalCount) * 100) : 0}% confirmation rate
                </p>
              </div>

              <div className="rounded-2xl border border-ivory/10 bg-card p-6 shadow-lg">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Pending Approval</span>
                  <Clock className="h-5 w-5 text-amber-400" />
                </div>
                <p className="mt-3 font-serif text-4xl font-light text-ivory">{pendingCount}</p>
                <p className="mt-1 text-[11px] text-ivory/60">Requires concierge review</p>
              </div>

              <div className="rounded-2xl border border-gold/30 bg-card p-6 shadow-lg">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold">Est. Treatment Revenue</span>
                  <TrendingUp className="h-5 w-5 text-gold" />
                </div>
                <p className="mt-3 font-serif text-4xl font-light text-gold">
                  £{estimatedRevenue.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-ivory/60">Based on scheduled services</p>
              </div>
            </div>

            {/* Quick Action Table */}
            <div className="rounded-2xl border border-ivory/10 bg-card p-6">
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4">
                <div>
                  <h3 className="font-serif text-xl text-ivory">Recent Appointments</h3>
                  <p className="text-xs text-muted-foreground">Latest patient submissions needing review</p>
                </div>
                <button
                  onClick={() => setActiveTab('appointments')}
                  className="text-xs text-gold hover:underline"
                >
                  View All Appointments →
                </button>
              </div>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-ivory/10 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      <th className="py-3 px-2">ID</th>
                      <th className="py-3 px-2">Patient</th>
                      <th className="py-3 px-2">Treatment</th>
                      <th className="py-3 px-2">Doctor</th>
                      <th className="py-3 px-2">Schedule</th>
                      <th className="py-3 px-2">Status</th>
                      <th className="py-3 px-2 text-right">Quick Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory/5">
                    {appointments.slice(0, 5).map((a) => (
                      <tr key={a.id} className="hover:bg-ivory/5">
                        <td className="py-3.5 px-2 font-mono text-gold">{a.id}</td>
                        <td className="py-3.5 px-2">
                          <p className="font-medium text-ivory">{a.patientName}</p>
                          <p className="text-[10px] text-muted-foreground">{a.patientPhone}</p>
                        </td>
                        <td className="py-3.5 px-2 text-ivory/90">{a.service}</td>
                        <td className="py-3.5 px-2 text-ivory/80">{a.specialist}</td>
                        <td className="py-3.5 px-2 text-ivory/70">{a.date} ({a.time})</td>
                        <td className="py-3.5 px-2">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.15em] ${
                              a.status === 'Confirmed'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                : a.status === 'Pending'
                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                : a.status === 'Completed'
                                ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                                : 'bg-red-500/10 text-red-400 border border-red-500/30'
                            }`}
                          >
                            {a.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {a.status === 'Pending' && (
                              <button
                                onClick={() => handleStatusChange(a.id, 'Confirmed')}
                                title="Approve & Confirm"
                                className="rounded-lg bg-emerald-500/20 p-1.5 text-emerald-400 hover:bg-emerald-500/30"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(a.id)}
                              title="Delete Record"
                              className="rounded-lg bg-red-500/10 p-1.5 text-red-400 hover:bg-red-500/20"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Full Appointments Manager */}
        {activeTab === 'appointments' && (
          <div className="rounded-2xl border border-ivory/10 bg-card p-6 space-y-6">
            {/* Filter & Search Controls */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by patient, ID, service, or doctor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-ivory/15 bg-background pl-9 pr-4 py-2 text-xs text-ivory outline-none focus:border-gold"
                />
              </div>

              {/* Status Pill Filters */}
              <div className="flex flex-wrap gap-2 text-xs">
                {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] transition-all ${
                      statusFilter === st
                        ? 'border border-gold bg-gold/20 text-gold'
                        : 'border border-ivory/10 text-ivory/60 hover:text-ivory'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-ivory/10 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    <th className="py-3 px-3">Appt ID</th>
                    <th className="py-3 px-3">Patient Details</th>
                    <th className="py-3 px-3">Treatment</th>
                    <th className="py-3 px-3">Specialist</th>
                    <th className="py-3 px-3">Date & Time</th>
                    <th className="py-3 px-3">Source</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory/5">
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-muted-foreground">
                        No appointments found matching your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((a) => (
                      <tr key={a.id} className="hover:bg-ivory/5">
                        <td className="py-4 px-3 font-mono font-medium text-gold">{a.id}</td>
                        <td className="py-4 px-3">
                          <p className="font-semibold text-ivory">{a.patientName}</p>
                          <p className="text-[11px] text-muted-foreground">{a.patientEmail}</p>
                          <p className="text-[10px] text-ivory/60">{a.patientPhone}</p>
                        </td>
                        <td className="py-4 px-3 font-medium text-ivory/90">{a.service}</td>
                        <td className="py-4 px-3 text-ivory/80">{a.specialist}</td>
                        <td className="py-4 px-3 text-ivory/70">
                          <p>{a.date}</p>
                          <p className="text-[10px] text-gold">{a.time}</p>
                        </td>
                        <td className="py-4 px-3">
                          <span className="rounded bg-ivory/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-ivory/70">
                            {a.source}
                          </span>
                        </td>
                        <td className="py-4 px-3">
                          <select
                            value={a.status}
                            onChange={(e) => handleStatusChange(a.id, e.target.value as any)}
                            className={`rounded-lg border px-2 py-1 text-[10px] font-semibold uppercase outline-none ${
                              a.status === 'Confirmed'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40'
                                : a.status === 'Pending'
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/40'
                                : a.status === 'Completed'
                                ? 'bg-blue-500/10 text-blue-400 border-blue-500/40'
                                : 'bg-red-500/10 text-red-400 border-red-500/40'
                            }`}
                          >
                            <option value="Confirmed" className="bg-card text-emerald-400">Confirmed</option>
                            <option value="Pending" className="bg-card text-amber-400">Pending</option>
                            <option value="Completed" className="bg-card text-blue-400">Completed</option>
                            <option value="Cancelled" className="bg-card text-red-400">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-4 px-3 text-right">
                          <button
                            onClick={() => handleDelete(a.id)}
                            title="Delete Appointment"
                            className="rounded-lg border border-red-500/30 bg-red-500/10 p-1.5 text-red-400 transition-colors hover:bg-red-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Patients Directory */}
        {activeTab === 'patients' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from(new Set(appointments.map((a) => a.patientEmail))).map((email) => {
              const patientAppts = appointments.filter((a) => a.patientEmail === email)
              const first = patientAppts[0]
              return (
                <div key={email} className="rounded-2xl border border-ivory/10 bg-card p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-serif text-base text-gold">
                      {first.patientName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-medium text-ivory">{first.patientName}</h4>
                      <p className="text-xs text-muted-foreground">{first.patientEmail}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 border-t border-ivory/5 pt-3 text-xs text-ivory/70">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone:</span>
                      <span>{first.patientPhone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Visits Registered:</span>
                      <span className="font-semibold text-gold">{patientAppts.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Primary Doctor:</span>
                      <span>{first.specialist}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Tab 4: Specialists & Schedule */}
        {activeTab === 'specialists' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {specialists.map((sp) => {
              const assigned = appointments.filter((a) => a.specialist === sp.name)
              return (
                <div key={sp.id} className="rounded-2xl border border-gold/30 bg-card p-6 flex gap-5">
                  <img
                    src={sp.avatar}
                    alt={sp.name}
                    className="h-20 w-20 rounded-xl object-cover border border-gold"
                  />
                  <div className="flex-1 space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold">{sp.role}</span>
                    <h3 className="font-serif text-2xl text-ivory">{sp.name}</h3>
                    <p className="text-xs text-muted-foreground">{sp.specialty}</p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2">
                      <span className="text-[10px] text-ivory/60">Available:</span>
                      {sp.availableDays.map((d) => (
                        <span key={d} className="rounded bg-gold/15 px-2 py-0.5 text-[9px] text-gold font-medium">
                          {d}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-ivory/70 pt-1">
                      Active Scheduled Patients: <strong className="text-gold">{assigned.length}</strong>
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Tab 5: Services & Pricing */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.id} className="rounded-2xl border border-ivory/10 bg-card p-5 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gold">{s.category}</span>
                  <span className="font-serif text-lg text-gold font-medium">{s.price}</span>
                </div>
                <h4 className="font-serif text-2xl text-ivory">{s.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.description}</p>
                <div className="text-[10px] text-ivory/50 border-t border-ivory/5 pt-2">
                  Duration: {s.duration}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Manual Add Appointment Modal for Admin */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-md" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-gold/40 bg-card p-6 shadow-2xl">
            <div className="flex justify-between items-center pb-4 border-b border-ivory/10">
              <h3 className="font-serif text-2xl text-ivory">Register Concierge Appointment</h3>
              <button onClick={() => setShowAddModal(false)} className="text-ivory/60 hover:text-gold">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase text-ivory/70 mb-1">Patient Name</label>
                <input
                  type="text"
                  required
                  placeholder="Patient Full Name"
                  value={newAppt.patientName}
                  onChange={(e) => setNewAppt({ ...newAppt, patientName: e.target.value })}
                  className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-ivory/70 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={newAppt.patientEmail}
                    onChange={(e) => setNewAppt({ ...newAppt, patientEmail: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-ivory/70 mb-1">Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="+44 7700..."
                    value={newAppt.patientPhone}
                    onChange={(e) => setNewAppt({ ...newAppt, patientPhone: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-ivory/70 mb-1">Service</label>
                  <select
                    value={newAppt.service}
                    onChange={(e) => setNewAppt({ ...newAppt, service: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-ivory/70 mb-1">Doctor</label>
                  <select
                    value={newAppt.specialist}
                    onChange={(e) => setNewAppt({ ...newAppt, specialist: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                  >
                    {specialists.map((sp) => (
                      <option key={sp.id} value={sp.name}>{sp.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-ivory/70 mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={newAppt.date}
                    onChange={(e) => setNewAppt({ ...newAppt, date: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-ivory/70 mb-1">Time</label>
                  <input
                    type="text"
                    required
                    value={newAppt.time}
                    onChange={(e) => setNewAppt({ ...newAppt, time: e.target.value })}
                    className="w-full rounded-lg border border-ivory/15 bg-background p-2.5 text-ivory outline-none focus:border-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-gold py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-primary-foreground hover:brightness-110 mt-2"
              >
                Create Confirmed Appointment
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
