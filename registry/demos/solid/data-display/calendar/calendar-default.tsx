import { createSignal } from "solid-js";
import Calendar from "@registry/components/solid/data-display/calendar";

export function CalendarDefault() {
  const [date, setDate] = createSignal(new Date().toISOString().slice(0, 10));
  return <Calendar value={date()} onChange={setDate} class="bg-base-100 border border-base-300 rounded-box" />;
}
