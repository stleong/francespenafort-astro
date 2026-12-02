import { CSV_URL, parseCSV, getEligibleSessions } from '../_lib/preview-schedule.js';

export async function onRequestGet() {
  try {
    const response = await fetch(CSV_URL, {
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) throw new Error('Schedule unavailable');

    const records = parseCSV(await response.text());
    const sessions = getEligibleSessions(records).map(r => ({
      session_id: r.session_id,
      preview_title: r.preview_title,
      preview_date: r.preview_date,
      start_time: r.start_time,
      timezone: r.timezone,
      duration_minutes: Number(r.duration_minutes),
      description: r.description,
      capacity: Number(r.capacity)
    }));

    return Response.json({ success: true, sessions }, {
      headers: { 'Cache-Control': 'public, max-age=60' }
    });
  } catch {
    return Response.json({
      success: false,
      sessions: [],
      message: 'Preview schedule temporarily unavailable.'
    }, {
      status: 503,
      headers: { 'Cache-Control': 'no-store' }
    });
  }
}
