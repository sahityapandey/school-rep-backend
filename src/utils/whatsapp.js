import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const sendWhatsApp = async (to, message) => {
  return client.messages.create({
    from: process.env.WHATSAPP_FROM,
    to: `whatsapp:${to}`,
    body: message
  });
};
