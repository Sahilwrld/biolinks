import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { APP } from '../data/config'

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']

function loadServices(handle) {
  try { return JSON.parse(localStorage.getItem(`apt_services_${handle}`) || 'null') } catch { return null }
}
function saveBooking(handle, booking) {
  try {
    const existing = JSON.parse(localStorage.getItem(`bookings_${handle}`) || '[]')
    localStorage.setItem(`bookings_${handle}`, JSON.stringify([...existing, booking]))
  } catch {}
}

function generateSlots(service, dateStr) {
  const slots = []
  const [sh, sm] = service.startTime.split(':').map(Number)
  const [eh, em] = service.endTime.split(':').map(Number)
  let cur = sh * 60 + sm
  const end = eh * 60 + em
  const step = service.duration + (service.gap || 0)
  while (cur + service.duration <= end) {
    const h = Math.floor(cur / 60)
    const m = cur % 60
    const label = `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
    slots.push({ label, value: `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}` })
    cur += step
  }
  return slots
}

function MiniCalendar({ service, selectedDate, onSelectDate }) {
  const today = new Date()
  const [viewYear, setViewYear]   = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  const isAvailable = (day) => {
    if (!day) return false
    const date = new Date(viewYear, viewMonth, day)
    if (date < new Date(today.getFullYear(), today.getMonth(), today.getDate())) return false
    return service.days.includes(date.getDay())
  }

  const toDateStr = (day) => `${viewYear}-${String(viewMonth + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`

  const prevMonth = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y-1) } else setViewMonth(m => m-1) }
  const nextMonth = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y+1) } else setViewMonth(m => m+1) }

  return (
    <div className="select-none">
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 cursor-pointer bg-white hover:border-gray-400 text-sm">‹</button>
        <span className="font-bold text-gray-900 text-sm">{MONTHS[viewMonth]} {viewYear}</span>
        <button onClick={nextMonth} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 cursor-pointer bg-white hover:border-gray-400 text-sm">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map(d => <div key={d} className="text-center text-[0.65rem] font-bold text-gray-400">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          const avail = isAvailable(day)
          const ds = day ? toDateStr(day) : ''
          const isSel = ds === selectedDate
          return (
            <button
              key={i}
              disabled={!avail}
              onClick={() => avail && onSelectDate(ds)}
              className={`h-9 w-full rounded-xl text-[0.78rem] font-semibold border-none cursor-pointer transition-all ${
                !day ? 'invisible' :
                isSel ? 'bg-indigo-600 text-white' :
                avail ? 'bg-white hover:bg-indigo-50 text-gray-800 hover:text-indigo-700' :
                'bg-transparent text-gray-200 cursor-not-allowed'
              }`}
            >
              {day}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function BookingPage() {
  const { handle } = useParams()
  const navigate   = useNavigate()
  const services   = useMemo(() => loadServices(handle), [handle])

  const [step, setStep]           = useState(0) // 0=service, 1=date, 2=time, 3=form, 4=done
  const [selected, setSelected]   = useState(null)   // service
  const [selDate, setSelDate]     = useState('')
  const [selTime, setSelTime]     = useState('')
  const [form, setForm]           = useState({ name: '', email: '', notes: '' })
  const [loading, setLoading]     = useState(false)
  const [errors, setErrors]       = useState({})

  if (!services || services.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5">
        <div className="text-center">
          <div className="text-5xl mb-4">📅</div>
          <h1 className="text-xl font-black text-gray-900 mb-2">No bookings available</h1>
          <p className="text-gray-400 text-sm">This creator hasn't set up their booking page yet.</p>
          <button onClick={() => navigate('/')} className="mt-6 text-indigo-600 text-sm font-semibold bg-transparent border-none cursor-pointer">
            ← Back to {APP.name}
          </button>
        </div>
      </div>
    )
  }

  const slots = selected && selDate ? generateSlots(selected, selDate) : []

  const handleConfirm = async () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name required.'
    if (!form.email.includes('@')) e.email = 'Valid email required.'
    if (Object.keys(e).length) { setErrors(e); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    saveBooking(handle, {
      id: `b${Date.now()}`,
      serviceName: selected.name,
      serviceId:   selected.id,
      visitorName: form.name,
      visitorEmail:form.email,
      notes:       form.notes,
      date:        selDate,
      time:        selTime,
      status:      'pending',
      createdAt:   new Date().toISOString(),
    })
    setLoading(false)
    setStep(4)
  }

  const formatDate = (ds) => {
    if (!ds) return ''
    const [y, m, d] = ds.split('-').map(Number)
    return new Date(y, m-1, d).toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' })
  }

  const STEP_LABELS = ['Service', 'Date', 'Time', 'Details']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-5 py-4 flex items-center gap-3">
        <button onClick={() => navigate('/')} className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-black text-xs bg-transparent border-none cursor-pointer p-0">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-black text-xs">BL</div>
        </button>
        <div>
          <div className="font-black text-gray-900 text-sm">Book with @{handle}</div>
          <div className="text-[0.7rem] text-gray-400">{APP.name} Appointments</div>
        </div>
      </div>

      {step < 4 && (
        <div className="max-w-lg mx-auto px-5 pt-5">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {STEP_LABELS.map((label, i) => (
              <div key={i} className="flex items-center gap-2 flex-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[0.65rem] font-bold flex-shrink-0 ${
                  i < step ? 'bg-green-500 text-white' : i === step ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-[0.7rem] font-medium hidden sm:inline ${i === step ? 'text-gray-900' : 'text-gray-400'}`}>{label}</span>
                {i < STEP_LABELS.length - 1 && <div className="flex-1 h-px bg-gray-200 hidden sm:block" />}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-lg mx-auto px-5 pb-12">
        <AnimatePresence mode="wait">
          {/* Step 0 — Select service */}
          {step === 0 && (
            <motion.div key="s0" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }} transition={{ duration:0.22 }}>
              <h2 className="text-xl font-black text-gray-900 mb-1">Select a service</h2>
              <p className="text-[0.82rem] text-gray-400 mb-6">Choose what you'd like to book.</p>
              <div className="flex flex-col gap-3">
                {services.map(s => (
                  <button
                    key={s.id}
                    onClick={() => { setSelected(s); setSelDate(''); setSelTime(''); setStep(1) }}
                    className="bg-white border border-gray-200 rounded-2xl p-5 text-left cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="font-bold text-gray-900">{s.name}</div>
                      <div className="font-black text-indigo-600 text-sm">{s.price === 0 ? 'Free' : `$${s.price}`}</div>
                    </div>
                    <div className="text-[0.75rem] text-gray-400 mb-1">{s.duration} min · {s.days.map(d => DAYS_OF_WEEK[d]).join(', ')}</div>
                    {s.desc && <div className="text-[0.78rem] text-gray-500">{s.desc}</div>}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 1 — Select date */}
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }} transition={{ duration:0.22 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1">
                  <h2 className="text-xl font-black text-gray-900 mb-0.5">{selected?.name}</h2>
                  <p className="text-[0.82rem] text-gray-400">Pick an available date</p>
                </div>
                <button onClick={() => setStep(0)} className="text-[0.78rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-700">← Back</button>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <MiniCalendar service={selected} selectedDate={selDate} onSelectDate={setSelDate} />
              </div>
              <button
                disabled={!selDate}
                onClick={() => setStep(2)}
                className="mt-5 w-full btn-gradient text-white font-bold py-3.5 rounded-2xl border-none cursor-pointer text-sm disabled:opacity-40"
              >
                {selDate ? `Continue — ${formatDate(selDate)}` : 'Select a date to continue'} →
              </button>
            </motion.div>
          )}

          {/* Step 2 — Select time */}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }} transition={{ duration:0.22 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1">
                  <h2 className="text-xl font-black text-gray-900 mb-0.5">Pick a time</h2>
                  <p className="text-[0.82rem] text-gray-400">{formatDate(selDate)}</p>
                </div>
                <button onClick={() => setStep(1)} className="text-[0.78rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-700">← Back</button>
              </div>
              {slots.length === 0 ? (
                <div className="text-center py-8 text-[0.82rem] text-gray-400">No slots available for this date.</div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {slots.map(slot => (
                    <button
                      key={slot.value}
                      onClick={() => { setSelTime(slot.label); setStep(3) }}
                      className={`py-3 rounded-xl text-[0.82rem] font-bold border-none cursor-pointer transition-all ${
                        selTime === slot.label ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-800 hover:border-indigo-300'
                      }`}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Step 3 — Details form */}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-16 }} transition={{ duration:0.22 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1">
                  <h2 className="text-xl font-black text-gray-900 mb-0.5">Your details</h2>
                  <p className="text-[0.82rem] text-gray-400">{selected?.name} · {formatDate(selDate)} · {selTime}</p>
                </div>
                <button onClick={() => setStep(2)} className="text-[0.78rem] text-gray-400 bg-transparent border-none cursor-pointer hover:text-gray-700">← Back</button>
              </div>

              {/* Summary card */}
              <div className="bg-indigo-50 rounded-2xl p-4 mb-5 text-[0.82rem]">
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600 font-semibold">Service</span>
                  <span className="font-bold text-gray-900">{selected?.name}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600 font-semibold">Date & Time</span>
                  <span className="font-bold text-gray-900">{formatDate(selDate)}, {selTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 font-semibold">Duration</span>
                  <span className="font-bold text-gray-900">{selected?.duration} min</span>
                </div>
                <div className="flex justify-between border-t border-indigo-100 pt-2 mt-2">
                  <span className="text-gray-600 font-bold">Price</span>
                  <span className="font-black text-indigo-700">{selected?.price === 0 ? 'Free' : `$${selected?.price}`}</span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Your Name</label>
                  <input value={form.name} onChange={e => { setForm(f => ({...f, name: e.target.value})); setErrors(er => ({...er, name:''})) }}
                    className="input" placeholder="Jane Smith" />
                  {errors.name && <p className="text-red-500 text-[0.72rem] mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Email Address</label>
                  <input type="email" value={form.email} onChange={e => { setForm(f => ({...f, email: e.target.value})); setErrors(er => ({...er, email:''})) }}
                    className="input" placeholder="you@example.com" />
                  {errors.email && <p className="text-red-500 text-[0.72rem] mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-[0.78rem] font-semibold text-gray-600 mb-1.5">Notes (optional)</label>
                  <textarea value={form.notes} onChange={e => setForm(f => ({...f, notes: e.target.value}))}
                    rows={3} className="input resize-none" placeholder="Anything you'd like them to know beforehand…" />
                </div>
              </div>

              <button
                onClick={handleConfirm}
                disabled={loading}
                className="mt-6 w-full btn-gradient text-white font-bold py-4 rounded-2xl border-none cursor-pointer text-sm disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10" />
                    </svg>
                    Confirming…
                  </span>
                ) : `Confirm Booking →`}
              </button>
            </motion.div>
          )}

          {/* Step 4 — Confirmation */}
          {step === 4 && (
            <motion.div key="s4" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} transition={{ duration:0.3 }} className="text-center py-10">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto mb-5">✓</div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">You're booked!</h2>
              <p className="text-gray-500 text-sm mb-2">A confirmation will be sent to <strong>{form.email}</strong>.</p>
              <div className="bg-gray-50 rounded-2xl p-4 text-left text-[0.82rem] mb-8 mt-5">
                <div className="flex justify-between mb-2"><span className="text-gray-500">Service</span><span className="font-bold text-gray-900">{selected?.name}</span></div>
                <div className="flex justify-between mb-2"><span className="text-gray-500">Date</span><span className="font-bold text-gray-900">{formatDate(selDate)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Time</span><span className="font-bold text-gray-900">{selTime}</span></div>
              </div>
              <button onClick={() => navigate('/')} className="btn-gradient text-white font-bold px-8 py-3 rounded-xl border-none cursor-pointer text-sm">
                Back to {APP.name}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
