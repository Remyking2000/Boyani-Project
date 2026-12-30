import { useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";

const options = ["I know my dates", "I have a rough idea"];
const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" });
const dayName = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });
const monthDate = (index: number, day = 1) => new Date(Math.floor(index / 12), index % 12, day);
const formatDay = (date?: Date) => date ? dayName.format(date) : "—";

function Step({ unit, back, disabled, move }: {
  unit: string;
  back?: boolean;
  disabled?: boolean;
  move: () => void;
}) {
  const Icon = back ? ChevronLeft : ChevronRight;
  return (
    <button type="button" className="trip-button" disabled={disabled} onClick={move}
      aria-label={(back ? "Previous " : "Next ") + unit}>
      <Icon size={18} aria-hidden />
    </button>
  );
}

export function TravelDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const currentYear = today.getFullYear();
  const currentMonth = currentYear * 12 + today.getMonth();
  const [mode, setMode] = useState<number>();
  const [month, setMonth] = useState(currentMonth);
  const [year, setYear] = useState(currentYear);
  const [months, setMonths] = useState<number[]>([]);
  const [arrival, setArrival] = useState<Date>();
  const [departure, setDeparture] = useState<Date>();
  const summary = months.map(m => monthName.format(monthDate(m))).join(", ") || "Any month";

  function select(date: Date) {
    if (!arrival || departure || date <= arrival) {
      setArrival(date);
      setDeparture(undefined);
    } else {
      setDeparture(date);
    }
  }

  function calendar(index: number) {
    const first = monthDate(index);
    const offset = (first.getDay() + 6) % 7;
    return (
      <div className="travel-month" key={index}>
        <div className="month-title" aria-live="polite">{monthName.format(first)}</div>
        <div className="travel-days">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(d => <span key={d} aria-hidden>{d}</span>)}
          {Array.from({ length: monthDate(index + 1, 0).getDate() }, (_, i) => {
            const date = monthDate(index, i + 1);
            const start = +date === arrival?.getTime();
            const end = +date === departure?.getTime();
            const inside = arrival && departure && date >= arrival && date <= departure;
            return (
              <div key={i} style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                className={inside ? start ? "range-start" : end ? "range-end" : "in-range" : ""}>
                <button type="button" disabled={date < today} aria-pressed={start || end}
                  aria-label={formatDay(date)} onClick={() => select(date)}>
                  {i + 1}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <fieldset className="trip-field">
      <legend>Preferred dates <span>(optional)</span></legend>
      <div className="travel-options">
        {options.map((label, i) => (
          <button key={label} className="trip-button" type="button" aria-pressed={mode === i}
            onClick={() => setMode(mode === i ? undefined : i)}>{label}</button>
        ))}
      </div>
      {mode !== undefined && <input type="hidden" name="Preferred dates" value={options[mode]} />}
      {mode === 0 && <>
        {arrival && <input type="hidden" name="Arrival" value={formatDay(arrival)} />}
        {departure && <input type="hidden" name="Departure" value={formatDay(departure)} />}
      </>}
      {mode === 1 && <input type="hidden" name="Months" value={summary} />}
      {mode === 0 && (
        <div className="travel-panel">
          <div className="travel-calendar">
            <Step unit="month" back disabled={month <= currentMonth} move={() => setMonth(month - 1)} />
            <Step unit="month" move={() => setMonth(month + 1)} />
            {calendar(month)}
            {calendar(month + 1)}
          </div>
          <div className="travel-summary" aria-live="polite">
            <span>Arrival <strong>{formatDay(arrival)}</strong></span>
            <span>Departure <strong>{formatDay(departure)}</strong></span>
          </div>
        </div>
      )}
      {mode === 1 && (
        <div className="travel-panel">
          <div className="travel-year">
            <Step unit="year" back disabled={year <= currentYear} move={() => setYear(year - 1)} />
            <span aria-live="polite">{year}</span>
            <Step unit="year" move={() => setYear(year + 1)} />
          </div>
          <div className="flex-months">
            <button type="button" className="trip-button" aria-pressed={!months.length}
              onClick={() => setMonths([])}>Any month</button>
            {Array.from({ length: 12 }, (_, i) => year * 12 + i).filter(m => m >= currentMonth).map(m => {
              const selected = months.includes(m);
              return (
                <button key={m} type="button" className="trip-button" aria-pressed={selected}
                  aria-label={monthName.format(monthDate(m))}
                  onClick={() => setMonths(selected ? months.filter(n => n !== m) : [...months, m].sort((a,b) => a-b))}>
                  {monthDate(m).toLocaleString("en-GB", { month: "short" })}
                </button>
              );
            })}
          </div>
          <div className="travel-summary" aria-live="polite">{summary}</div>
        </div>
      )}
    </fieldset>
  );
}

const groups = [["Adults", "18+", 1], ["Teenagers", "13–17", 0], ["Children", "0–12", 0]] as const;

export function Travellers() {
  const [counts, setCounts] = useState<number[]>(groups.map(group => group[2]));
  const total = counts.reduce((a, b) => a + b);
  return (
    <fieldset className="trip-field">
      <legend>Guests <span>({total} of 8)</span></legend>
      <div className="travellers">
        {groups.map(([name, ages, min], i) => {
          const change = (step: number) => setCounts(counts.map((n, j) => i === j ? n + step : n));
          return (
            <div key={name}>
              <div>{name}<small>Ages {ages}</small></div>
              <button type="button" className="trip-button" aria-label={"Decrease " + name}
                disabled={counts[i] <= min} onClick={() => change(-1)}><Minus size={16} aria-hidden /></button>
              <output aria-label={name}>{counts[i]}</output>
              <button type="button" className="trip-button" aria-label={"Increase " + name}
                disabled={total >= 8} onClick={() => change(1)}><Plus size={16} aria-hidden /></button>
              <input type="hidden" name={name} value={counts[i]} />
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
