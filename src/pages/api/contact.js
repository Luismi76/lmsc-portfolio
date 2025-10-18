export const prerender = false;

import { Resend } from 'resend';
const resend = new Resend(import.meta.env.RESEND_API_KEY);

export const POST = async ({ request }) => {
  const formData = await request.formData();
  const nombre = String(formData.get('nombre') ?? '');
  const email = String(formData.get('email') ?? '');
  const mensaje = String(formData.get('mensaje') ?? '');
  const trap = String(formData.get('website') ?? ''); // ← honeypot invisible

  const mkUrl = (status) => {
    const url = new URL('/', request.url);
    url.searchParams.set('contact', status);
    return url;
  };

  // 🚫 Si el campo trampa está relleno, no enviamos nada (probable bot)
  if (trap) {
    return Response.redirect(mkUrl('ok'), 303);
  }

  // Validación básica
  if (!nombre || !email || !mensaje) {
    return Response.redirect(mkUrl('incompleto'), 303);
  }

  try {
    await resend.emails.send({
      from: 'contacto@lmsc.lmsc.es',            // cámbialo luego a tu remitente verificado
      to: ['luis.miguel.santana.76@gmail.com'], // destino real
      reply_to: email,
      subject: 'Nuevo mensaje de ' + nombre,
      text: `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`,
    });

    return Response.redirect(mkUrl('ok'), 303);
  } catch {
    return Response.redirect(mkUrl('error'), 303);
  }
};
