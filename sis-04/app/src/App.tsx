import { useState } from 'react';
import { checkRoom, DAY_END } from './booking';
import { filterRooms } from './filter';
import { EQUIPMENT, ROOMS } from './rooms';

// The page: reads the form, asks the rules, shows the answer. No room data, no rule of its own.

const toMinutes = (value: string) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

type Request = { start: number; end: number; now: number };

export default function App() {
  const [attendees, setAttendees] = useState(1);
  const [equipment, setEquipment] = useState<string[]>([]);
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [request, setRequest] = useState<Request | null>(null);
  const [error, setError] = useState('');

  const matching = filterRooms(ROOMS, { attendees, equipment });
  // Keep the selection inside the filtered list; with no match there is no room (F4).
  const room = matching.find((r) => r.id === roomId) ?? matching[0];

  function toggle(item: string) {
    setEquipment((cur) => (cur.includes(item) ? cur.filter((x) => x !== item) : [...cur, item]));
  }
  function edit(set: (v: string) => void) {
    return (e: React.ChangeEvent<HTMLInputElement>) => { set(e.target.value); setRequest(null); };
  }
  function check() {
    if (!start || !now || (!end && !endOfDay)) {
      setError('Fill in the current time, the start and the end.');
      setRequest(null);
      return;
    }
    setError('');
    setRequest({ start: toMinutes(start), end: endOfDay ? DAY_END : toMinutes(end), now: toMinutes(now) });
  }

  // F5: the result is computed for the room selected NOW, so switching rooms refreshes it.
  const available = room && request ? checkRoom(ROOMS, room.id, request) : null;

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>

      <fieldset>
        <legend>What do you need?</legend>
        <label>Attendees
          <input type="number" min={1} value={attendees} onChange={(e) => setAttendees(Math.max(1, Number(e.target.value) || 1))} />
        </label>
        <div className="equipment">
          {EQUIPMENT.map((item) => (
            <label key={item} className="inline">
              <input type="checkbox" checked={equipment.includes(item)} onChange={() => toggle(item)} /> {item}
            </label>
          ))}
        </div>
      </fieldset>

      {matching.length === 0 ? (
        <p className="empty" role="status">No room has {attendees}+ seats with {equipment.length ? equipment.join(', ') : 'that equipment'}. Lower the attendees or clear some equipment.</p>
      ) : (
        <fieldset>
          <legend>Room and time</legend>
          <label>Room
            <select value={room?.id} onChange={(e) => setRoomId(e.target.value)}>
              {matching.map((r) => (
                <option key={r.id} value={r.id}>{r.name} ({r.capacity} seats{r.blocked ? ', blocked' : ''})</option>
              ))}
            </select>
          </label>
          <label>Current time<input type="time" value={now} onChange={edit(setNow)} /></label>
          <label>Start<input type="time" value={start} onChange={edit(setStart)} /></label>
          <label>End<input type="time" value={end} disabled={endOfDay} onChange={edit(setEnd)} /></label>
          <label className="inline"><input type="checkbox" checked={endOfDay} onChange={(e) => { setEndOfDay(e.target.checked); setRequest(null); }} /> Ends at 24:00</label>
          <button onClick={check}>Check availability</button>
        </fieldset>
      )}

      {error && <p className="error">{error}</p>}
      {!error && room && request && available !== null && (
        <p className={`result ${available ? 'available' : 'unavailable'}`} role="status">
          {room.name}, {fmt(request.start)}–{fmt(request.end)}: {available ? 'Available' : 'Unavailable'}
        </p>
      )}

      {room && (
        <>
          <h2>{room.name}: {room.equipment.join(', ')}{room.blocked ? ' · blocked' : ''}</h2>
          <ul>{room.bookings.length ? room.bookings.map((b) => <li key={`${b.start}-${b.end}`}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>no bookings</li>}</ul>
        </>
      )}
    </main>
  );
}
