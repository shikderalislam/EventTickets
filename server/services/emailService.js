import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendTicketEmail = async (buyerEmail, ticketData) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: buyerEmail,
      subject: 'Your AfroVistaUK Event Ticket',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #4a1d6f;">🎫 Your Ticket is Ready!</h1>
          <p>Hi ${ticketData.buyerName},</p>
          <p>Thank you for booking with AfroVistaUK. Your ticket is confirmed!</p>
          <div style="background: #f0f0f0; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Ticket ID:</strong> ${ticketData.ticketId}</p>
            <p><strong>Total Amount:</strong> £${ticketData.totalAmount}</p>
          </div>
          <p>Save this email for your records. Show your ticket ID at the event entrance.</p>
          <p>Best regards,<br/>AfroVistaUK Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Ticket email sent to ${buyerEmail}`);
  } catch (error) {
    console.error('Email sending error:', error);
    // Don't throw - email is not critical for booking
  }
};

export const sendAffiliateEarningsEmail = async (email, earnings) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your Affiliate Earnings - AfroVistaUK',
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h1 style="color: #d4af37;">💰 Affiliate Earnings Update</h1>
          <p>Your current earnings: £${earnings}</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email error:', error);
  }
};
