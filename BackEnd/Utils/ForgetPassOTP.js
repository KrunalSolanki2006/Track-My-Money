import transporter from "./sendEmail.js";

const sendResetPasswordMail = async (email, otp) => {

  await transporter.sendMail({

    from: `"Track My Money" <${process.env.EMAIL_USER}>`,

    to: email,

    subject: "Reset Your Password",

    html: `
    
      <div style="
        max-width:600px;
        margin:auto;
        padding:40px;
        background:#F8F6F4;
        border-radius:20px;
        font-family:Arial,sans-serif;
        color:#2D1F1F;
      ">

        <div style="text-align:center;">

          <h1 style="
            color:#6B4F4F;
            margin-bottom:10px;
          ">
            Track My Money
          </h1>

          <p style="
            font-size:16px;
            color:#555;
            margin-bottom:30px;
          ">
            Smart Expense Tracker
          </p>

        </div>

        <h2 style="
          color:#6B4F4F;
          margin-bottom:15px;
        ">
          Password Reset Request
        </h2>

        <p style="
          font-size:15px;
          line-height:1.6;
          color:#444;
        ">
          We received a request to reset your password.
          Use the OTP below to continue.
        </p>

        <div style="
          text-align:center;
          margin:35px 0;
        ">

          <div style="
            display:inline-block;
            background:#836565;
            color:white;
            padding:18px 35px;
            border-radius:14px;
            font-size:32px;
            font-weight:bold;
            letter-spacing:8px;
          ">
            ${otp}
          </div>

        </div>

        <p style="
          font-size:14px;
          color:#666;
          line-height:1.6;
        ">
          This OTP will expire in
          <strong>10 minutes</strong>.
        </p>

        <p style="
          font-size:14px;
          color:#666;
          line-height:1.6;
        ">
          If you did not request this password reset,
          please ignore this email.
        </p>

        <hr style="
          margin:30px 0;
          border:none;
          border-top:1px solid #DDD;
        ">

        <p style="
          text-align:center;
          font-size:13px;
          color:#888;
        ">
        Track My Money
        </p>

      </div>
    `,
  });
};

export default sendResetPasswordMail;