import transporter from "./sendEmail.js";

const sendWelcomeMail = async (email, name) => {
  try {
    await transporter.sendMail({
      from: `"Track My Money" <${process.env.EMAIL}>`,
      to: email,
      subject: "Welcome to Track My Money 🎉",

      html: `
      <div style="
        max-width:600px;
        margin:auto;
        padding:30px;
        font-family:Arial,sans-serif;
        background:#F8F6F4;
        border-radius:20px;
        border:1px solid #E5DADA;
      ">

        <h1 style="
          color:#2D1F1F;
          text-align:center;
        ">
          Welcome to Track My Money 🎉
        </h1>

        <p style="
          color:#555;
          font-size:16px;
          line-height:1.6;
        ">
          Hello ${name},
        </p>

        <p style="
          color:#555;
          font-size:16px;
          line-height:1.6;
        ">
          Your account has been created successfully.
        </p>

        <p style="
          color:#555;
          font-size:16px;
          line-height:1.6;
        ">
          Now you can:
        </p>

        <ul style="
          color:#555;
          font-size:16px;
          line-height:1.8;
        ">
          <li>Track your daily expenses</li>
          <li>Manage your budget</li>
          <li>View smart insights</li>
          <li>Monitor spending habits</li>
        </ul>

        <div style="text-align:center; margin-top:30px;">
          <a 
            href="http://localhost:5173"
            style="
              background:#2D1F1F;
              color:white;
              padding:12px 24px;
              text-decoration:none;
              border-radius:12px;
              display:inline-block;
              font-weight:bold;
            "
          >
            Open Track My Money
          </a>
        </div>

        <p style="
          margin-top:40px;
          color:#888;
          font-size:14px;
          text-align:center;
        ">
          Thank you for joining Track My Money ❤️
        </p>

      </div>
      `,
    });

    console.log("Welcome email sent");
  } catch (error) {
    console.log(error);
  }
};

export default sendWelcomeMail;