const EMAILJS_SEND_URL = 'https://api.emailjs.com/api/v1.0/email/send'

const emailConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
}

export async function sendSelectedServicesEmail({ name, email, serviceNames, serviceDetails, replyTo }) {
  if (!emailConfig.serviceId || !emailConfig.templateId || !emailConfig.publicKey) {
    throw new Error('Email delivery is not configured. Add NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY to the deployment environment.')
  }

  return sendEmail({
    toEmail: email,
    toName: name,
    subject: `BarryTech service information: ${serviceNames.join(', ')}`,
    body: serviceDetails,
    replyTo: replyTo?.email,
    purpose: 'selected service details',
    senderName: replyTo?.name || 'BarryTech',
    senderEmail: replyTo?.email,
  })
}

async function sendEmail({ toEmail, toName, subject, body, replyTo, purpose, senderName, senderEmail }) {
  const response = await fetch(EMAILJS_SEND_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      service_id: emailConfig.serviceId,
      template_id: emailConfig.templateId,
      user_id: emailConfig.publicKey,
      template_params: {
        to_email: toEmail,
        to_name: toName,
        from_name: senderName,
        from_email: senderEmail,
        email_subject: subject,
        email_body: body,
        reply_to: replyTo,
      },
    }),
  })

  if (!response.ok) {
    let providerMessage = ''
    try {
      providerMessage = await response.text()
    } catch {
      providerMessage = ''
    }
    throw new Error(
      providerMessage
        ? `EmailJS could not send ${purpose}: ${providerMessage}`
        : `EmailJS could not send ${purpose}.`,
    )
  }
}
