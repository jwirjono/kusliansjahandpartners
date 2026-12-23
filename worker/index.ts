import tls from 'node:tls';
import nodemailer from 'nodemailer';

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  CONTACT_LIMIT: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
  CONTACT_TO: string;
  GMAIL_USER: string;
  GMAIL_APP_PASSWORD: string;
}

// Longest accepted value per field; the form sets the same limits.
const FIELDS = { name: 200, email: 254, phone: 50, preference: 20, message: 5000 };
type Enquiry = Record<keyof typeof FIELDS, string>;

function isEnquiry(form: Partial<Enquiry> | null): form is Enquiry {
  return (
    Object.entries(FIELDS).every(([key, max]) => {
      const value: unknown = form?.[key as keyof Enquiry];
      return typeof value === 'string' && value.length <= max;
    }) &&
    !!form?.name?.trim() &&
    !!form.message?.trim() &&
    /^[^\s@]+@[^\s@]+$/.test(form.email ?? '')
  );
}

const reply = (status: number) => new Response(null, { status });

const worker = {
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return reply(405);

    const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') ?? '' });
    if (!success) return reply(429);

    const form = await request.json().catch(() => null);
    if (!isEnquiry(form) || 'botcheck' in form) return reply(400);

    try {
      const transport = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: env.GMAIL_USER, pass: env.GMAIL_APP_PASSWORD },
        // Workers check the certificate against the host connected to, and nodemailer would connect to an IP.
        getSocket: (_options, callback) =>
          callback(null, { connection: tls.connect({ host: 'smtp.gmail.com', port: 465 }), secured: true })
      });
      await transport.sendMail({
        from: { name: 'Kusliansjah and Partners website', address: env.GMAIL_USER },
        to: env.CONTACT_TO,
        replyTo: { name: form.name, address: form.email },
        subject: `Website enquiry from ${form.name}`,
        text: `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || '-'}\nPreferred contact: ${form.preference}\n\n${form.message}`
      });
      return reply(200);
    } catch (error) {
      console.error('Enquiry not sent:', error);
      return reply(502);
    }
  }
};

export default worker;
