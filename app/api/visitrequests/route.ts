import prisma from "@/lib/prisma"
import nodemailer from "nodemailer";

import { NextResponse } from "next/server"

export async function POST(req: Request){
    
    try {
        const body = await req.json()
        const {name, email , phone, url}  = body

        if(!name || !email || !phone || !url) return NextResponse.json({error: "missing requiredment"})
        
        const vists = await prisma.visit.create({
            data: {
                name: name,
                email: email,
                phone: phone,
                url: url
            }
        })
        const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

        
              try {
                const transporter = nodemailer.createTransport({
                  service: "gmail",
                  auth: {
                    user: process.env.GMAIL_USER,
                    pass: process.env.GMAIL_PASS, // Use App Password (not real password)
                  },
                });
            
               await transporter.sendMail({
    from: `"Store Alerts" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    replyTo: email,
    subject: `New visit request from ${name}`,
    text: `New visit request\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nStore: ${url}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden">
        <div style="background:#111827;color:#fff;padding:16px 20px">
          <h2 style="margin:0;font-size:18px">New visit request</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          <tr><td style="padding:10px 20px;color:#6b7280;width:90px">Name</td><td style="padding:10px 20px"><b>${escapeHtml(name)}</b></td></tr>
          <tr><td style="padding:10px 20px;color:#6b7280">Phone</td><td style="padding:10px 20px"><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></td></tr>
          <tr><td style="padding:10px 20px;color:#6b7280">Email</td><td style="padding:10px 20px"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:10px 20px;color:#6b7280">Store</td><td style="padding:10px 20px">${escapeHtml(url)}</td></tr>
        </table>
      </div>`,
  });
   return NextResponse.json({vists})
            
         }catch(error){
           return NextResponse.json(error)
         }
        

       

        


    
    } catch (error) {
        return NextResponse.json(error)
    }
    
}