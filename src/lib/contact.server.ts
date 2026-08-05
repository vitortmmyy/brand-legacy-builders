const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

const DESTINATION = "wezzendesign@gmail.com";

export interface ContactPayload {
  nome: string;
  email: string;
  whatsapp: string;
  esporte: string;
  objetivo: string;
  mensagem: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function encodeHeader(value: string): string {
  // RFC 2047 encoded-word so accents in the subject survive.
  return `=?UTF-8?B?${Buffer.from(value, "utf8").toString("base64")}?=`;
}

function buildRawEmail(payload: ContactPayload): string {
  const subject = encodeHeader(`Nova aplicação — ${payload.nome}`);
  const rows: Array<[string, string]> = [
    ["Nome", payload.nome],
    ["E-mail", payload.email],
    ["WhatsApp", payload.whatsapp],
    ["Esporte / Modalidade", payload.esporte],
    ["Objetivo principal", payload.objetivo],
    ["Mensagem", payload.mensagem],
  ];

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#121212">
<h2 style="font-weight:400">Nova aplicação — WEZZEN SPORTS</h2>
<table cellpadding="8" cellspacing="0" style="border-collapse:collapse">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="border:1px solid #eee;font-weight:600">${escapeHtml(label)}</td><td style="border:1px solid #eee;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
  )
  .join("\n")}
</table>
</div>`;

  const message = [
    `To: ${DESTINATION}`,
    `Reply-To: ${payload.email}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    'Content-Type: text/html; charset="UTF-8"',
    "",
    html,
  ].join("\r\n");

  return Buffer.from(message, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const lovableApiKey = process.env["LOVABLE_API_KEY"];
  const connectionKey = process.env["GOOGLE_MAIL_API_KEY"];

  if (!lovableApiKey || !connectionKey) {
    throw new Error("E-mail não configurado. Conecte o Gmail no projeto.");
  }

  const response = await fetch(`${GATEWAY_URL}/users/me/messages/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableApiKey}`,
      "X-Connection-Api-Key": connectionKey,
    },
    body: JSON.stringify({ raw: buildRawEmail(payload) }),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error(`Gmail send failed [${response.status}]: ${body}`);
    throw new Error(`Falha ao enviar e-mail [${response.status}]`);
  }
}
