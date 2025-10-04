import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ success: false, error: "Email is required" }, { status: 400 });
    }

    // Debug: Check environment variables
    console.log("EMAIL_USER:", process.env.EMAIL_USER);
    console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "***" : "NOT SET");

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json({ 
        success: false, 
        error: "Email configuration missing. Please check environment variables." 
      }, { status: 500 });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: "shopifycourseapp@gmail.com", // Your email where you want to receive notifications
      subject: "New AI Mastery Newsletter Subscription",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #F9A826;">New Newsletter Subscription</h2>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>Source:</strong> AI Mastery Website</p>
          <hr style="margin: 20px 0; border: 1px solid #eee;">
          <p style="color: #666; font-size: 14px;">
            This email was sent from the AI Mastery website newsletter subscription form.
          </p>
        </div>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    // Send confirmation email to subscriber
    const confirmationOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to AI Mastery Newsletter!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #F9A826; margin-bottom: 10px;">Welcome to AI Mastery!</h1>
            <p style="color: #666; font-size: 18px;">Thank you for subscribing to our newsletter</p>
          </div>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="color: #1C1C1E; margin-bottom: 15px;">What to expect:</h3>
            <ul style="color: #666; line-height: 1.6;">
              <li>Weekly AI development insights and tips</li>
              <li>Course updates and new module announcements</li>
              <li>Exclusive access to beta features</li>
              <li>Industry news and trends</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="#" style="background: linear-gradient(45deg, #F9A826, #E63946); color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600;">
              Explore Our Courses
            </a>
          </div>
          
          <hr style="margin: 30px 0; border: 1px solid #eee;">
          <p style="color: #999; font-size: 12px; text-align: center;">
            You can unsubscribe at any time by clicking the link in our emails.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(confirmationOptions);

    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { success: false, error: "Failed to send email" },
      { status: 500 }
    );
  }
}
