import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const formData: ContactFormData = await req.json();

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    let emailSent = false;
    let emailError = null;

    const emailBody = `
Nieuwe contactaanvraag van RIMA-Poorten website

═══════════════════════════════════════

Naam: ${formData.name}
E-mail: ${formData.email}
Telefoonnummer: ${formData.phone || 'Niet opgegeven'}

═══════════════════════════════════════

Bericht:
${formData.message}

═══════════════════════════════════════

Dit bericht werd verstuurd via het contactformulier op www.rima-poorten.be
    `.trim();

    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    if (resendApiKey) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: 'RIMA-Poorten Website <onboarding@resend.dev>',
            to: ['info@rima-poorten.be'],
            reply_to: formData.email,
            subject: `Nieuwe contactaanvraag van ${formData.name}`,
            text: emailBody,
          }),
        });

        if (res.ok) {
          emailSent = true;
        } else {
          const error = await res.text();
          emailError = error;
          console.error('Resend API error:', error);
        }
      } catch (error) {
        emailError = error instanceof Error ? error.message : 'Unknown error';
        console.error('Error sending email:', error);
      }
    }

    const { data, error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || '',
          message: formData.message,
          email_sent: emailSent,
          email_error: emailError,
        }
      ])
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      throw new Error('Failed to save contact submission');
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Contactaanvraag ontvangen',
        email_sent: emailSent,
        email_error: emailError
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error instanceof Error ? error.message : 'Er is een fout opgetreden',
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});