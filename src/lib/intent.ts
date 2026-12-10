export type FieldKey = "action" | "person" | "date" | "time" | "duration" | "topic";

export type Span = { field: FieldKey; start: number; end: number };

export type Intent = {
  action: string;
  person: string;
  date: string;
  time: string;
  duration: string;
  topic: string;
  spans: Span[];
};

export const actions = [
  "Schedule a meeting",
  "Set a reminder",
  "Reschedule",
  "Send a message",
  "Create a task",
];
export const durations = ["15", "30", "45", "60", "90"];

const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

function iso(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(base: Date, n: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
}

function find(text: string, re: RegExp) {
  const m = re.exec(text);
  return m ? { m, start: m.index, end: m.index + m[0].length } : null;
}

export function parseIntent(text: string, today: Date): Intent {
  const spans: Span[] = [];
  const out: Intent = { action: "", person: "", date: "", time: "", duration: "", topic: "", spans };
  const lower = text.toLowerCase();

  const actionRules: [RegExp, string][] = [
    [/\b(remind me|reminder)\b/, "Set a reminder"],
    [/\b(move|reschedule|push back|push)\b/, "Reschedule"],
    [/\b(book|schedule|set up|arrange|plan)\b/, "Schedule a meeting"],
    [/\b(send|email|message|text|ping)\b/, "Send a message"],
    [/\b(add|create|todo|to-do)\b/, "Create a task"],
    [/\b(lunch|coffee|dinner|breakfast|call|meeting|sync|catch up|1:1|standup)\b/, "Schedule a meeting"],
  ];
  for (const [re, label] of actionRules) {
    const hit = find(lower, re);
    if (hit) {
      out.action = label;
      spans.push({ field: "action", start: hit.start, end: hit.end });
      break;
    }
  }

  for (const m of text.matchAll(
    /\b(?:with|to|email|message|ping|text|ask|call)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/g,
  )) {
    const name = m[1];
    if (WEEKDAYS.includes(name.split(" ")[0].toLowerCase())) continue;
    const start = m.index + m[0].lastIndexOf(name);
    out.person = name;
    spans.push({ field: "person", start, end: start + name.length });
    break;
  }

  const rel = find(lower, /\b(today|tonight|tomorrow|day after tomorrow)\b/);
  const wd = find(lower, new RegExp(`\\b(next\\s+|this\\s+|on\\s+)?(${WEEKDAYS.join("|")})\\b`));
  const inDays = find(lower, /\bin\s+(\d+|a|one|two|three)\s+days?\b/);
  if (rel) {
    const n = { today: 0, tonight: 0, tomorrow: 1, "day after tomorrow": 2 }[rel.m[1]] ?? 0;
    out.date = iso(addDays(today, n));
    spans.push({ field: "date", start: rel.start, end: rel.end });
  } else if (wd) {
    const target = WEEKDAYS.indexOf(wd.m[2]);
    let diff = (target - today.getDay() + 7) % 7;
    if (diff === 0) diff = 7;
    if (wd.m[1]?.trim() === "next" && diff < 7 && today.getDay() !== 0 && target > today.getDay()) diff += 7;
    out.date = iso(addDays(today, diff));
    spans.push({ field: "date", start: wd.start, end: wd.end });
  } else if (inDays) {
    const words: Record<string, number> = { a: 1, one: 1, two: 2, three: 3 };
    const n = words[inDays.m[1]] ?? Number(inDays.m[1]);
    out.date = iso(addDays(today, n));
    spans.push({ field: "date", start: inDays.start, end: inDays.end });
  }

  const clock = find(lower, /\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b|\bat\s+(\d{1,2}):(\d{2})\b/);
  const part = find(lower, /\b(morning|noon|lunch(?:time)?|afternoon|evening|tonight)\b/);
  if (clock) {
    let h = Number(clock.m[1] ?? clock.m[4]);
    const min = clock.m[2] ?? clock.m[5] ?? "00";
    const mer = clock.m[3];
    if (mer === "pm" && h < 12) h += 12;
    if (mer === "am" && h === 12) h = 0;
    if (h <= 23) {
      out.time = `${String(h).padStart(2, "0")}:${min}`;
      spans.push({ field: "time", start: clock.start, end: clock.end });
    }
  } else if (part) {
    const map: Record<string, string> = {
      morning: "09:00",
      noon: "12:00",
      lunch: "12:00",
      lunchtime: "12:00",
      afternoon: "14:00",
      evening: "18:00",
      tonight: "19:00",
    };
    out.time = map[part.m[1]];
    spans.push({ field: "time", start: part.start, end: part.end });
  }

  const dur = find(
    lower,
    /\b(\d{1,3})[\s-]*(minutes?|mins?|m)\b|\b(half an hour|an hour|one hour|1 hour|(\d(?:\.5)?)\s*hours?)\b/,
  );
  if (dur) {
    let minutes: number;
    if (dur.m[1]) minutes = Number(dur.m[1]);
    else if (dur.m[3] === "half an hour") minutes = 30;
    else if (dur.m[4]) minutes = Math.round(Number(dur.m[4]) * 60);
    else minutes = 60;
    out.duration = String(minutes);
    spans.push({ field: "duration", start: dur.start, end: dur.end });
  }

  const topic =
    find(
      text,
      /\b(?:about|to discuss|re:|regarding)\s+(.+?)(?=\s+(?:on|at|next|this|tomorrow|today|in|with|for)\b|[.?!]?$)/i,
    ) ??
    (out.action === "Set a reminder" || out.action === "Create a task"
      ? find(text, /\bto\s+(.+?)(?=\s+(?:on|at|next|this|tomorrow|today|tonight|in)\b|[.?!]?$)/i)
      : null);
  if (topic) {
    const value = topic.m[1].trim();
    const start = topic.start + topic.m[0].indexOf(value);
    out.topic = value.charAt(0).toUpperCase() + value.slice(1);
    spans.push({ field: "topic", start, end: start + value.length });
  }

  spans.sort((a, b) => a.start - b.start);
  const clean: Span[] = [];
  for (const s of spans) {
    if (clean.length && s.start < clean[clean.length - 1].end) continue;
    clean.push(s);
  }
  out.spans = clean;
  return out;
}
