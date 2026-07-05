import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PageHeader } from '../../components/ui';
import { calendarEvents } from '../../data/mockData';
import type { CalendarEvent } from '../../types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function formatDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 6, 2));
  const [selectedDate, setSelectedDate] = useState('2026-07-02');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    calendarEvents.forEach((event) => {
      if (!map[event.date]) map[event.date] = [];
      map[event.date].push(event);
    });
    return map;
  }, []);

  const selectedEvents = eventsByDate[selectedDate] ?? [];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const eventTypeColors: Record<string, string> = {
    appointment: 'bg-emerald-500',
    surgery: 'bg-red-500',
    meeting: 'bg-blue-500',
    break: 'bg-gray-400',
  };

  return (
    <div>
      <PageHeader
        title="Calendar"
        subtitle="Manage your schedule and appointments"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Calendar Grid */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h3 className="text-lg font-semibold text-slate-900">
                {MONTHS[month]} {year}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={prevMonth}
                  className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => {
                    setCurrentDate(new Date(2026, 6, 2));
                    setSelectedDate('2026-07-02');
                  }}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-emerald-600 transition-colors hover:bg-emerald-50"
                >
                  Today
                </button>
                <button
                  onClick={nextMonth}
                  className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="mb-2 grid grid-cols-7 gap-1">
                {DAYS.map((day) => (
                  <div key={day} className="py-2 text-center text-xs font-semibold uppercase text-slate-400">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="aspect-square" />;
                  }

                  const dateKey = formatDateKey(year, month, day);
                  const dayEvents = eventsByDate[dateKey] ?? [];
                  const isSelected = dateKey === selectedDate;
                  const isToday = dateKey === '2026-07-02';

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDate(dateKey)}
                      className={`relative aspect-square rounded-xl p-1 text-sm transition-colors ${
                        isSelected
                          ? 'bg-emerald-500 text-white'
                          : isToday
                            ? 'bg-emerald-50 font-bold text-emerald-700'
                            : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block pt-1">{day}</span>
                      {dayEvents.length > 0 && (
                        <div className="mt-0.5 flex justify-center gap-0.5">
                          {dayEvents.slice(0, 3).map((ev, i) => (
                            <span
                              key={i}
                              className={`h-1.5 w-1.5 rounded-full ${isSelected ? 'bg-white' : ev.color}`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap gap-4">
            {Object.entries(eventTypeColors).map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${color}`} />
                <span className="text-xs capitalize text-slate-500">{type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Day Events */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h3 className="font-semibold text-slate-900">
              {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </h3>
            <p className="text-sm text-slate-400">{selectedEvents.length} events</p>
          </div>

          <div className="divide-y divide-slate-100">
            {selectedEvents.length === 0 ? (
              <div className="px-5 py-12 text-center text-sm text-slate-400">
                No events scheduled
              </div>
            ) : (
              selectedEvents
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map((event) => (
                  <div key={event.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div className={`mt-1 h-8 w-1 rounded-full ${event.color}`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{event.title}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {event.startTime} - {event.endTime}
                        </p>
                        {event.patientName && (
                          <p className="mt-1 text-xs text-emerald-600">{event.patientName}</p>
                        )}
                        <span className="mt-2 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize text-slate-500">
                          {event.type}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
