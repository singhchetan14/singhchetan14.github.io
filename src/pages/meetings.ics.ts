import type { APIRoute } from 'astro';
import { site, meeting } from '../data/site';
import { meetingDays } from '../scripts/meetings';

// One repeating calendar entry for the club's regular meetings.
export const GET: APIRoute = () => {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const [day = 1] = meetingDays(y, m, [...meeting.weeks]);
  const pad = (n: number) => String(n).padStart(2, '0');
  const text = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`);
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Rotaract Club of Bharatpur//Meetings//EN',
    'BEGIN:VTIMEZONE', 'TZID:Asia/Kathmandu', 'BEGIN:STANDARD', 'DTSTART:19860101T000000', 'TZOFFSETFROM:+0545', 'TZOFFSETTO:+0545', 'TZNAME:+0545', 'END:STANDARD', 'END:VTIMEZONE',
    'BEGIN:VEVENT', 'UID:regular-meeting@rotaract-bharatpur',
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART;TZID=Asia/Kathmandu:${y}${pad(m + 1)}${pad(day)}T${meeting.start.replace(':', '')}00`,
    `RRULE:FREQ=MONTHLY;BYDAY=${meeting.weeks.map((w) => `${w}SA`).join(',')}`,
    `SUMMARY:${text(`${site.name} meeting`)}`, `LOCATION:${text(meeting.venue)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return new Response(lines.join('\r\n') + '\r\n', { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
