import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { email, name, role } = await request.json();

    // 1. VALIDACIÓN BÁSICA
    if (!email || !role) {
      return NextResponse.json({ error: "Faltan datos (email o rol)" }, { status: 400 });
    }

    // 2. CONFIGURACIÓN DEL TRANSPORTE (Tu Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, 
        pass: process.env.GMAIL_PASS, 
      },
    });

    // 3. LÓGICA DINÁMICA SEGÚN EL ROL
    const isCreator = role === 'creator';
    
    // URL base (En producción cambiarías localhost por tu dominio real)
    const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
    
    // ENLACE CORRECTO AL DASHBOARD
    const dashboardLink = isCreator 
        ? `${baseUrl}/dashboard?view=creator` 
        : `${baseUrl}/dashboard?view=student`;

    // COLORES Y ESTILOS
    const primaryColor = isCreator ? '#9333ea' : '#155dff'; // Morado vs Azul SkillNet
    const gradientBg = isCreator 
        ? 'linear-gradient(135deg, #7e22ce 0%, #a855f7 100%)' // Gradiente Morado
        : 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)'; // Gradiente Azul
    
    // TEXTOS PERSONALIZADOS
    const welcomeTitle = isCreator ? "¡Tu estudio creativo está listo! 💎" : "¡Bienvenido a bordo de SkillNet! 🚀";
    const heroEmoji = isCreator ? "💎" : "🚀";
    const roleName = isCreator ? "Creador" : "Estudiante";
    const subTitle = isCreator ? "Comienza a monetizar tu talento hoy mismo." : "Tu futuro profesional comienza hoy.";
    
    // LISTA DE BENEFICIOS SEGÚN ROL
    const benefitsList = isCreator 
        ? `
            <li style="margin-bottom: 12px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">📈</span> 
                <span><strong>Panel de Ventas:</strong> Sigue tus ingresos en tiempo real.</span>
            </li>
            <li style="margin-bottom: 12px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">🎥</span> 
                <span><strong>Subida de Cursos:</strong> Herramientas fáciles para alojar contenido.</span>
            </li>
            <li style="margin-bottom: 12px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">🤝</span> 
                <span><strong>Red de Afiliados:</strong> Deja que otros vendan por ti.</span>
            </li>
          `
        : `
            <li style="margin-bottom: 12px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">📚</span> 
                <span><strong>Acceso Ilimitado:</strong> Tus cursos siempre disponibles.</span>
            </li>
            <li style="margin-bottom: 12px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">🏆</span> 
                <span><strong>Certificados:</strong> Valida tus nuevas habilidades.</span>
            </li>
            <li style="margin-bottom: 12px; display: flex; align-items: center;">
                <span style="margin-right: 10px;">💬</span> 
                <span><strong>Comunidad:</strong> Aprende junto a miles de estudiantes.</span>
            </li>
          `;

    // 4. PLANTILLA HTML DEL CORREO
    const mailOptions = {
      from: '"SkillNet Team" <no-reply@skillnet.com>',
      to: email,
      subject: welcomeTitle,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Bienvenido a SkillNet</title>
        </head>
        <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; margin: 0; padding: 20px;">
          
          <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
            
            <div style="background: ${gradientBg}; padding: 40px 20px; text-align: center;">
               <div style="background-color: rgba(255,255,255,0.2); width: 64px; height: 64px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
                  <span style="font-size: 32px;">${heroEmoji}</span>
               </div>
               <h1 style="color: white; margin: 0; font-size: 28px; letter-spacing: 1px; font-weight: 800;">SkillNet</h1>
               <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 2px; font-weight: 600;">${roleName} Hub</p>
            </div>

            <div style="padding: 40px 30px; color: #334155;">
              <h2 style="color: #0f172a; margin-top: 0; font-size: 24px; text-align: center;">¡Hola, ${name}! 👋</h2>
              
              <p style="font-size: 16px; line-height: 1.6; color: #475569; text-align: center; margin-bottom: 30px;">
                Nos alegra muchísimo que te hayas unido. Tu cuenta ha sido verificada exitosamente. ${subTitle}
              </p>

              <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 25px; margin-bottom: 35px;">
                <h3 style="margin-top: 0; color: ${primaryColor}; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">🚀 Lo que puedes hacer ahora:</h3>
                <ul style="list-style-type: none; padding: 0; margin: 15px 0 0; font-size: 15px; color: #334155;">
                  ${benefitsList}
                </ul>
              </div>

              <div style="text-align: center; margin: 40px 0;">
                <a href="${dashboardLink}" style="background-color: ${primaryColor}; color: white; padding: 16px 40px; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; display: inline-block; box-shadow: 0 4px 15px rgba(0,0,0,0.15);">
                  Ir a mi Dashboard
                </a>
                <p style="margin-top: 15px; font-size: 13px; color: #94a3b8;">Acceso inmediato a tu perfil de ${roleName}.</p>
              </div>
            </div>

            <div style="background-color: #1e293b; padding: 30px; text-align: center; color: #94a3b8; font-size: 12px; border-top: 4px solid ${primaryColor};">
              <p style="margin: 0 0 10px;">© 2026 SkillNet Inc. Todos los derechos reservados.</p>
              <p style="margin: 0;">
                <a href="#" style="color: #cbd5e1; text-decoration: none; margin: 0 10px;">Centro de Ayuda</a> | 
                <a href="#" style="color: #cbd5e1; text-decoration: none; margin: 0 10px;">Términos</a>
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // 5. ENVIAR CORREO
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Correo de bienvenida (${role}) enviado a: ${email}. ID: ${info.messageId}`);
    
    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("❌ ERROR AL ENVIAR CORREO DE BIENVENIDA:", error);
    return NextResponse.json({ error: "Error enviando correo" }, { status: 500 });
  }
}