
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ReplyEmailRequest {
  to: string;
  name: string;
  subject: string;
  replyMessage: string;
  originalMessage: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { to, name, subject, replyMessage, originalMessage }: ReplyEmailRequest = await req.json();

    const emailResponse = await resend.emails.send({
      from: "Max Konnect Visual <konnectmax@gmail.com>",
      to: [to],
      subject: `Re: ${subject || 'Your message'}`,
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="background: linear-gradient(135deg, #FF1493, #00A2E8); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Max Konnect Visual</h1>
            <p style="color: white; margin: 10px 0 0 0; opacity: 0.9;">Professional Visual Services</p>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #FF1493; margin-top: 0;">Hello ${name}!</h2>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              Thank you for contacting Max Konnect Visual. Here's our response to your message:
            </p>
            
            <div style="background: #f8f9fa; padding: 20px; border-left: 4px solid #00A2E8; margin: 20px 0; border-radius: 4px;">
              <h3 style="color: #00A2E8; margin-top: 0;">Our Reply:</h3>
              <p style="white-space: pre-wrap; margin: 0;">${replyMessage}</p>
            </div>
            
            <div style="background: #f1f3f4; padding: 15px; border-radius: 4px; margin: 20px 0;">
              <h4 style="color: #666; margin-top: 0; font-size: 14px;">Your Original Message:</h4>
              <p style="color: #666; font-size: 14px; margin: 0; white-space: pre-wrap;">${originalMessage}</p>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
              <p style="margin-bottom: 10px;"><strong>Contact Information:</strong></p>
              <p style="margin: 5px 0;">📧 Email: konnectmax@gmail.com</p>
              <p style="margin: 5px 0;">🕒 Business Hours: Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p style="margin: 5px 0;">📅 Saturday: 10:00 AM - 4:00 PM</p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666; font-size: 14px;">
                Best regards,<br>
                <strong style="color: #FF1493;">Max Konnect Visual Team</strong>
              </p>
            </div>
          </div>
        </div>
      `,
    });

    console.log("Reply email sent successfully:", emailResponse);

    return new Response(JSON.stringify(emailResponse), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error sending reply email:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
