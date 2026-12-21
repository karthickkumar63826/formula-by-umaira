const META_GRAPH_API_BASE = "https://graph.facebook.com";
const GOWHATS_API_BASE = "https://bot.gowhats.in/api/v1";

function toWhatsAppNumber(input) {
  let number = String(input ?? "")
    .trim()
    .replace(/[^\d+]/g, "");
  if (number.startsWith("00")) number = `+${number.slice(2)}`;
  if (!number.startsWith("+")) {
    const digits = number.replace(/\D/g, "");
    number = `+${digits.length === 10 ? `91${digits}` : digits}`;
  }
  if (!/^\+[1-9]\d{7,14}$/.test(number)) return "";
  return number;
}

function responseMessage(body, status) {
  return (
    body?.message || body?.error?.message || body?.error || `HTTP ${status}`
  );
}

async function sendGoWhatsTemplate({
  number,
  templateEnv,
  params,
  clientReference,
}) {
  const apiKey = process.env.GOWHATS_API_KEY?.trim();
  const templateName = process.env[templateEnv]?.trim();
  if (!apiKey || !templateName) {
    return {
      sent: false,
      reason: `GoWhats API key or ${templateEnv} is not configured`,
    };
  }

  const to = toWhatsAppNumber(number);
  if (!to) return { sent: false, reason: "No valid WhatsApp number" };

  const response = await fetch(`${GOWHATS_API_BASE}/messages/send-template`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      to,
      template: {
        name: templateName,
        language: process.env.GOWHATS_TEMPLATE_LANGUAGE?.trim() || "en",
        body: params.map((value) => String(value ?? "")),
      },
      ...(clientReference ? { clientReference } : {}),
    }),
    signal: AbortSignal.timeout(10000),
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok || body?.success === false) {
    const message = responseMessage(body, response.status);
    console.error("GoWhats API error:", {
      status: response.status,
      code: body?.code,
      message,
      hint: body?.hint,
    });
    throw new Error(`GoWhats API request failed: ${message}`);
  }

  return { sent: true, messageId: body?.data?.messageId };
}

// Keep the previous Meta Cloud API integration available for existing deployments.
async function sendMetaTemplate({ number, templateEnv, params }) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const apiVersion = process.env.WHATSAPP_API_VERSION?.trim().replace(
    /^v/i,
    "",
  );
  const templateName = process.env[templateEnv]?.trim();
  if (!accessToken || !phoneNumberId || !apiVersion || !templateName) {
    return {
      sent: false,
      reason: `WhatsApp credentials or ${templateEnv} are not configured`,
    };
  }

  const to = toWhatsAppNumber(number).replace(/^\+/, "");
  if (!to) return { sent: false, reason: "No valid WhatsApp number" };
  const response = await fetch(
    `${META_GRAPH_API_BASE}/v${apiVersion}/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: templateName,
          language: {
            code: process.env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || "en_US",
          },
          components: [
            {
              type: "body",
              parameters: params.map((text) => ({
                type: "text",
                text: String(text ?? ""),
              })),
            },
          ],
        },
      }),
      signal: AbortSignal.timeout(10000),
    },
  );

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = body?.error?.message || `HTTP ${response.status}`;
    console.error("WhatsApp API error:", { status: response.status, message });
    throw new Error(`WhatsApp API request failed: ${message}`);
  }
  return { sent: true, messageId: body?.messages?.[0]?.id };
}

async function sendTemplate({
  number,
  gowhatsTemplateEnv,
  metaTemplateEnv,
  params,
  clientReference,
}) {
  if (process.env.GOWHATS_API_KEY?.trim()) {
    return sendGoWhatsTemplate({
      number,
      templateEnv: gowhatsTemplateEnv,
      params,
      clientReference,
    });
  }
  return sendMetaTemplate({ number, templateEnv: metaTemplateEnv, params });
}

export function sendEnquiryWhatsAppConfirmation({
  fullName,
  whatsappNumber,
  webinarName,
  enquiryId,
}) {
  return sendTemplate({
    number: whatsappNumber,
    gowhatsTemplateEnv: "GOWHATS_ENQUIRY_TEMPLATE_NAME",
    metaTemplateEnv: "WHATSAPP_ENQUIRY_TEMPLATE_NAME",
    params: [fullName, webinarName || "our webinar"],
    clientReference: enquiryId ? `enquiry-${enquiryId}` : undefined,
  });
}

export function sendRegistrationWhatsAppConfirmation({
  fullName,
  whatsappNumber,
  webinarName,
  registrationId,
}) {
  return sendTemplate({
    number: whatsappNumber,
    gowhatsTemplateEnv: "GOWHATS_REGISTRATION_TEMPLATE_NAME",
    metaTemplateEnv: "WHATSAPP_REGISTRATION_TEMPLATE_NAME",
    params: [fullName, webinarName],
    clientReference: registrationId
      ? `registration-${registrationId}`
      : undefined,
  });
}

export function sendPaymentWhatsAppConfirmation({
  fullName,
  whatsappNumber,
  webinarName,
  amount,
  currency,
  paymentId,
}) {
  return sendTemplate({
    number: whatsappNumber,
    gowhatsTemplateEnv: "GOWHATS_PAYMENT_SUCCESS_TEMPLATE_NAME",
    metaTemplateEnv: "WHATSAPP_PAYMENT_SUCCESS_TEMPLATE_NAME",
    params: [fullName, webinarName, `${currency} ${amount}`],
    clientReference: paymentId ? `payment-${paymentId}` : undefined,
  });
}

export function sendMeetingLinkWhatsApp({
  fullName,
  whatsappNumber,
  webinarName,
  meetingLink,
  registrationId,
}) {
  return sendTemplate({
    number: whatsappNumber,
    gowhatsTemplateEnv: "GOWHATS_MEETING_LINK_TEMPLATE_NAME",
    metaTemplateEnv: "WHATSAPP_MEETING_LINK_TEMPLATE_NAME",
    params: [fullName, webinarName, meetingLink],
    clientReference: registrationId ? `meeting-${registrationId}` : undefined,
  });
}
