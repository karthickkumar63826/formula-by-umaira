const GRAPH_API_BASE = "https://graph.facebook.com";

function getConfig() {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const apiVersion = process.env.WHATSAPP_API_VERSION?.trim().replace(
    /^v/i,
    "",
  );
  if (!accessToken || !phoneNumberId || !apiVersion) return null;
  return { accessToken, phoneNumberId, apiVersion };
}

function toWhatsAppNumber(input) {
  let number = String(input ?? "").replace(/\D/g, "");
  if (number.startsWith("00")) number = number.slice(2);
  if (number.length === 10) number = `91${number}`;
  return number;
}

async function sendTemplate({ number, templateEnv, params }) {
  const config = getConfig();
  const templateName = process.env[templateEnv]?.trim();
  if (!config || !templateName) {
    return {
      sent: false,
      reason: `WhatsApp credentials or ${templateEnv} are not configured`,
    };
  }
  const to = toWhatsAppNumber(number);
  if (!to) return { sent: false, reason: "No valid WhatsApp number" };

  const response = await fetch(
    `${GRAPH_API_BASE}/v${config.apiVersion}/${config.phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.accessToken}`,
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

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("WhatsApp API error:", {
      status: response.status,
      message: errorData?.error?.message,
    });
    throw new Error(
      `WhatsApp API request failed: ${errorData?.error?.message || response.status}`,
    );
  }
  return { sent: true };
}

export function sendEnquiryWhatsAppConfirmation({
  fullName,
  whatsappNumber,
  webinarName,
}) {
  return sendTemplate({
    number: whatsappNumber,
    templateEnv: "WHATSAPP_ENQUIRY_TEMPLATE_NAME",
    params: [fullName, webinarName || "our webinar"],
  });
}

export function sendRegistrationWhatsAppConfirmation({
  fullName,
  whatsappNumber,
  webinarName,
}) {
  return sendTemplate({
    number: whatsappNumber,
    templateEnv: "WHATSAPP_REGISTRATION_TEMPLATE_NAME",
    params: [fullName, webinarName],
  });
}

export function sendPaymentWhatsAppConfirmation({
  fullName,
  whatsappNumber,
  webinarName,
  amount,
  currency,
}) {
  return sendTemplate({
    number: whatsappNumber,
    templateEnv: "WHATSAPP_PAYMENT_SUCCESS_TEMPLATE_NAME",
    params: [fullName, webinarName, `${currency} ${amount}`],
  });
}

export function sendMeetingLinkWhatsApp({
  fullName,
  whatsappNumber,
  webinarName,
  meetingLink,
}) {
  return sendTemplate({
    number: whatsappNumber,
    templateEnv: "WHATSAPP_MEETING_LINK_TEMPLATE_NAME",
    params: [fullName, webinarName, meetingLink],
  });
}
