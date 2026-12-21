
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, phone, storeId } = body;

    if (!name || !email || !phone || !storeId) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof storeId !== "string" ||
      name.trim().length < 2 ||
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 20 ||
      storeId.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      phone.replace(/\D/g, "").length < 10
    ) {
      return NextResponse.json(
        { error: "Invalid request details." },
        { status: 400 }
      );
    }

    await transporter.sendMail({
      from: `"Visit Requests" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email.trim(),
      subject: `New Visit Request - ${name.trim()}`,
      text: `
New Store Visit Request

Visitor Name: ${name.trim()}
Visitor Email: ${email.trim()}
Phone Number: ${phone.trim()}
Store ID: ${storeId}

Please contact the visitor to schedule a visit.
      `,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Store Visit Request</h2>
          <p>You have received a new visit request.</p>

          <table cellpadding="10" cellspacing="0" border="1"
            style="border-collapse: collapse; width: 100%;">
            <tr>
              <td><strong>Name</strong></td>
              <td>${escapeHtml(name.trim())}</td>
            </tr>
            <tr>
              <td><strong>Email</strong></td>
              <td>${escapeHtml(email.trim())}</td>
            </tr>
            <tr>
              <td><strong>Phone</strong></td>
              <td>${escapeHtml(phone.trim())}</td>
            </tr>
        <tr>
  <td><strong>Store</strong></td>
  <td>
    <a
      href="https://www.splitat.com/dashboard/store/${encodeURIComponent(storeId)}"
      target="_blank"
      style="color: #2563eb; text-decoration: none;"
    >
      View Store Dashboard
    </a>
  </td>
</tr>
          </table>

          <p>Please contact the visitor to schedule a visit.</p>
        </div>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Visit request email sent successfully.",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Visit request email error:", error);

    return NextResponse.json(
      { error: "Unable to send email. Please try again." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}
