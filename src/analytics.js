// Privacy-friendly anonymous funnel analytics for Mümin Pusulası
// No PII stored — uses random client install_id only.

const ALLOWED_EVENTS = new Set([
  'app_launch',
  'onboarding_step_1',
  'onboarding_step_2',
  'onboarding_step_3',
  'onboarding_location_auto',
  'onboarding_location_manual',
  'onboarding_complete_google',
  'onboarding_complete_guest',
  'screen_view',
  'guest_gate_shown',
  'auth_started',
  'auth_success',
  'auth_cancelled',
  'auth_error'
]);

async function ensureFunnelTable(db) {
  await db.prepare(`
    CREATE TABLE IF NOT EXISTS funnel_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      install_id TEXT NOT NULL,
      event TEXT NOT NULL,
      screen TEXT,
      meta TEXT,
      app_version TEXT,
      is_logged_in INTEGER DEFAULT 0,
      created_at INTEGER NOT NULL
    )
  `).run();
}

export async function handleAnalyticsEvent(request, env, ctx, headers) {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers });
  }

  try {
    const body = await request.json();
    const installId = String(body.installId || '').trim().slice(0, 64);
    const event = String(body.event || '').trim();
    const screen = String(body.screen || '').trim().slice(0, 64);
    const meta = String(body.meta || '').trim().slice(0, 96);
    const appVersion = String(body.appVersion || '').trim().slice(0, 24);
    const isLoggedIn = body.isLoggedIn ? 1 : 0;

    if (!installId || !ALLOWED_EVENTS.has(event)) {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid event' }), { status: 400, headers });
    }

    if (env && env.DB) {
      const writePromise = (async () => {
        await ensureFunnelTable(env.DB);
        const now = Math.floor(Date.now() / 1000);
        await env.DB.prepare(
          'INSERT INTO funnel_events (install_id, event, screen, meta, app_version, is_logged_in, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)'
        ).bind(installId, event, screen, meta, appVersion, isLoggedIn, now).run();
      })();

      if (ctx && ctx.waitUntil) {
        ctx.waitUntil(writePromise);
      } else {
        await writePromise;
      }
    }

    return new Response(JSON.stringify({ ok: true }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: err.message }), { status: 400, headers });
  }
}

export async function handleAdminFunnel(request, url, env, headers, isRequestAuthorized) {
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), { status: 405, headers });
  }

  if (!(await isRequestAuthorized(request))) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 403, headers });
  }

  if (!env || !env.DB) {
    return new Response(JSON.stringify({ error: 'DB missing' }), { status: 500, headers });
  }

  try {
    await ensureFunnelTable(env.DB);
    const days = Math.max(1, Math.min(90, parseInt(url.searchParams.get('days') || '7', 10) || 7));
    const since = Math.floor(Date.now() / 1000) - days * 86400;

    const funnelRows = await env.DB.prepare(`
      SELECT event, COUNT(*) as total_events, COUNT(DISTINCT install_id) as unique_users
      FROM funnel_events
      WHERE created_at >= ?1
      GROUP BY event
      ORDER BY unique_users DESC
    `).bind(since).all();

    const gateRows = await env.DB.prepare(`
      SELECT meta as feature, COUNT(*) as triggers, COUNT(DISTINCT install_id) as unique_users
      FROM funnel_events
      WHERE created_at >= ?1 AND event = 'guest_gate_shown'
      GROUP BY meta
      ORDER BY unique_users DESC
      LIMIT 15
    `).bind(since).all();

    const screenRows = await env.DB.prepare(`
      SELECT screen, COUNT(*) as views, COUNT(DISTINCT install_id) as unique_users
      FROM funnel_events
      WHERE created_at >= ?1 AND event = 'screen_view' AND screen != ''
      GROUP BY screen
      ORDER BY views DESC
      LIMIT 15
    `).bind(since).all();

    return new Response(JSON.stringify({
      success: true,
      days,
      funnel: funnelRows.results || [],
      topDropoffGates: gateRows.results || [],
      screens: screenRows.results || []
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), { status: 500, headers });
  }
}

