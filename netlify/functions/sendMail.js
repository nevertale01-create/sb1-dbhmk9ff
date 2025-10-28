import { Resend } from 'resend';

export async function handler(event, context) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  // Ontvang formuliergegevens van de frontend
  const body = JSON.parse(event.body);
  const { name, email, message } = body;

  try {
    await resend.emails.send({
      from: 'Website Rima Poorten <info@rima-poorten.be>', // afzender
      to: 'info@rima-poorten.be', // ontvanger (je zakelijke mailbox)
      subject: `Nieuw bericht van ${name}`,
      html: `
        <h3>Nieuw bericht via contactformulier</h3>
        <p><b>Naam:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Bericht:</b><br>${message}</p>
      `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
}
