/**
 * Cloudflare Pages Function — POST /api/register
 * ----------------------------------------------
 * Anti-lead-loss handler:
 * - Validates Broker (Exness / XM / HFM), MT4/MT5 Account ID, and Email.
 * - Forwards JSON payload to `env.LEAD_WEBHOOK_URL` (Web3Forms / Apps Script / Webhook)
 *   ONLY when configured.
 * - NEVER fakes success when `LEAD_WEBHOOK_URL` is missing or fails: returns HTTP 503/502
 *   with `{ delivered: false, fallback: "mailto" }` so frontend activates the pre-filled
 *   mailto + 1-tap manual copy workflow immediately.
 */

interface Env {
  LEAD_WEBHOOK_URL?: string;
}

interface RegisterPayload {
  broker?: string;
  account_id?: string;
  email?: string;
  request_type?: string;
  note?: string;
  locale?: string;
}

const ALLOWED_BROKERS = new Set(['Exness', 'XM', 'HFM']);

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export const onRequestPost = async (context: { request: Request; env: Env }): Promise<Response> => {
  const { request, env } = context;

  let payload: RegisterPayload;
  try {
    payload = (await request.json()) as RegisterPayload;
  } catch {
    return jsonResponse({ ok: false, delivered: false, error: 'invalid_json', fallback: 'mailto' }, 400);
  }

  const broker = String(payload.broker || '').trim();
  const accountId = String(payload.account_id || '').trim();
  const email = String(payload.email || '').trim();
  const requestType = String(payload.request_type || 'new').trim();
  const note = String(payload.note || '').trim().slice(0, 500);
  const locale = payload.locale === 'vi' ? 'vi' : 'en';

  if (!ALLOWED_BROKERS.has(broker)) {
    return jsonResponse({ ok: false, delivered: false, error: 'invalid_broker', fallback: 'mailto' }, 400);
  }
  if (accountId.length < 3 || accountId.length > 40) {
    return jsonResponse({ ok: false, delivered: false, error: 'invalid_account_id', fallback: 'mailto' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, delivered: false, error: 'invalid_email', fallback: 'mailto' }, 400);
  }

  const webhookUrl = (env?.LEAD_WEBHOOK_URL || '').trim();
  if (!webhookUrl || !webhookUrl.startsWith('https://')) {
    return jsonResponse(
      {
        ok: false,
        delivered: false,
        fallback: 'mailto',
        reason: 'webhook_not_configured',
      },
      503
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        source: 'rebatelab.org',
        submitted_at: new Date().toISOString(),
        locale,
        broker,
        account_id: accountId,
        email,
        request_type: requestType,
        note,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return jsonResponse(
        {
          ok: false,
          delivered: false,
          fallback: 'mailto',
          reason: `upstream_http_${res.status}`,
        },
        502
      );
    }

    return jsonResponse({ ok: true, delivered: true }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        delivered: false,
        fallback: 'mailto',
        reason: 'upstream_timeout_or_network',
      },
      502
    );
  } finally {
    clearTimeout(timer);
  }
};
