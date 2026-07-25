import { Router, type IRouter } from "express";
import { SubmitEnquiryBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/enquire", async (req, res): Promise<void> => {
  const parsed = SubmitEnquiryBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid enquiry body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { name, email, phone, gradeApplyingFor, message, honeypot } =
    parsed.data;

  // Honeypot check — bots fill hidden fields, humans don't
  if (honeypot) {
    req.log.warn("Honeypot triggered — likely bot submission");
    // Return success to not signal detection to bots
    res.json({ success: true, message: "Enquiry received." });
    return;
  }

  req.log.info(
    { name, phone, gradeApplyingFor },
    "Admission enquiry received",
  );

  // --- Email relay ---
  // PLACEHOLDER: Wire up email sending before launch.
  // Recommended: use Nodemailer with an SMTP relay (e.g. SendGrid, Brevo)
  // or a transactional email API. Store credentials in environment secrets,
  // never in code. Example env vars: SMTP_HOST, SMTP_USER, SMTP_PASS, ENQUIRY_TO_EMAIL
  //
  // Sample fields to include in the email:
  //   Name: name
  //   Phone: phone
  //   Email: email ?? "(not provided)"
  //   Grade: gradeApplyingFor
  //   Message: message ?? "(none)"

  // --- WhatsApp relay ---
  // PLACEHOLDER: Use WhatsApp Business API or Twilio to forward lead details
  // to the admissions WhatsApp number. Store credentials in environment secrets.

  // --- Fallback audit log ---
  // PLACEHOLDER: Log each enquiry to a Google Sheet webhook so no lead is
  // lost if the email/WhatsApp relay fails. Use SHEET_WEBHOOK_URL env var.

  // For now, log structured lead data at info level as audit trail
  req.log.info(
    {
      lead: {
        name,
        email: email ?? null,
        phone,
        gradeApplyingFor,
        message: message ?? null,
        timestamp: new Date().toISOString(),
      },
    },
    "Lead captured — relay not yet configured",
  );

  res.json({
    success: true,
    message:
      "Thank you! Our admissions team will contact you shortly.",
  });
});

export default router;
