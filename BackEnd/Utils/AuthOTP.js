import transporter from "./sendEmail.js";

const sendOtpMail = async (email, otp) => {

  await transporter.sendMail({
    from: `"Track My Money" <${process.env.EMAIL}>`,
    to: email,
    subject: "Verify Your Email",

    html: `
      <div style="
        max-width:600px;
        margin:auto;
        padding:30px;
        font-family:Arial;
        background:#F8F6F4;
        border-radius:20px;
      ">

        <h1 style="color:#6B4F4F;">
          Verify Your Email
        </h1>

        <p>Your OTP for Track My Money is:</p>

        <h2 style="
          letter-spacing:5px;
          color:#836565;
        ">
          ${otp}
        </h2>

        <p>
          This OTP will expire in 5 minutes.
        </p>

      </div>
    `,
  });
};

export default sendOtpMail;