const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587', 10),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendOTP(email, code, purpose = 'login') {
  const subject = purpose === 'admin' ? 'BioLinks Admin Access Code' : 'Your BioLinks login code';
  const html = `
    <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;background:#1E1F22;color:#fff;border-radius:12px;overflow:hidden">
      <div style="background:#5865F2;padding:24px 32px">
        <h1 style="margin:0;font-size:22px;font-weight:700">BioLinks</h1>
      </div>
      <div style="padding:32px">
        <h2 style="margin:0 0 8px;font-size:18px">Your login code</h2>
        <p style="color:#B5BAC1;margin:0 0 24px">Use this code to sign in. It expires in 10 minutes.</p>
        <div style="background:#2B2D31;border-radius:8px;padding:20px;text-align:center;font-size:36px;font-weight:700;letter-spacing:12px;color:#5865F2">${code}</div>
        <p style="color:#80848E;font-size:13px;margin:24px 0 0">If you didn't request this, you can safely ignore this email.</p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject,
    html,
  });
}

async function sendWelcome(email, displayName, handle) {
  const dashboardUrl = `${process.env.FRONTEND_URL}/dashboard`;
  const profileUrl = `${process.env.FRONTEND_URL}/u/${handle}`;
  const html = `
    <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;background:#1E1F22;color:#fff;border-radius:12px;overflow:hidden">
      <div style="background:#5865F2;padding:24px 32px">
        <h1 style="margin:0;font-size:22px;font-weight:700">Welcome to BioLinks!</h1>
      </div>
      <div style="padding:32px">
        <p>Hey ${displayName || 'there'},</p>
        <p style="color:#B5BAC1">Your profile is live at:</p>
        <a href="${profileUrl}" style="display:block;background:#5865F2;color:#fff;text-decoration:none;padding:14px 24px;border-radius:8px;text-align:center;font-weight:600;margin:16px 0">${profileUrl}</a>
        <p style="color:#B5BAC1">Head to your dashboard to add links, customise your page, and track analytics.</p>
        <a href="${dashboardUrl}" style="display:block;background:#2B2D31;color:#fff;text-decoration:none;padding:14px 24px;border-radius:8px;text-align:center;font-weight:600">Go to Dashboard →</a>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Your BioLinks profile is ready!',
    html,
  });
}

async function sendWeeklyStats(email, displayName, stats) {
  const html = `
    <div style="font-family:Inter,sans-serif;max-width:480px;margin:0 auto;background:#1E1F22;color:#fff;border-radius:12px;overflow:hidden">
      <div style="background:#5865F2;padding:24px 32px">
        <h1 style="margin:0;font-size:22px;font-weight:700">Your weekly stats</h1>
      </div>
      <div style="padding:32px">
        <p>Hey ${displayName || 'there'}, here's how your page did this week:</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:24px 0">
          <div style="background:#2B2D31;border-radius:8px;padding:16px;text-align:center">
            <div style="font-size:28px;font-weight:700;color:#5865F2">${stats.views}</div>
            <div style="color:#B5BAC1;font-size:13px">Profile Views</div>
          </div>
          <div style="background:#2B2D31;border-radius:8px;padding:16px;text-align:center">
            <div style="font-size:28px;font-weight:700;color:#57F287">${stats.clicks}</div>
            <div style="color:#B5BAC1;font-size:13px">Link Clicks</div>
          </div>
        </div>
        <a href="${process.env.FRONTEND_URL}/dashboard" style="display:block;background:#5865F2;color:#fff;text-decoration:none;padding:14px 24px;border-radius:8px;text-align:center;font-weight:600">View Full Analytics →</a>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: `Your BioLinks weekly stats: ${stats.views} views, ${stats.clicks} clicks`,
    html,
  });
}

module.exports = { sendOTP, sendWelcome, sendWeeklyStats };
