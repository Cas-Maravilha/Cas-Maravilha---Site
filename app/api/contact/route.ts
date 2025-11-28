/**
 * Endpoint para receber formulários de contato
 * Suporta envio online e sincronização offline
 */

import { NextRequest, NextResponse } from 'next/server'

interface ContactFormData {
  name: string
  email: string
  phone?: string
  company?: string
  service?: string
  message?: string
  budget?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactFormData = await request.json()

    // Validação básica
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Nome e email são obrigatórios' },
        { status: 400 }
      )
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    // Aqui você pode:
    // 1. Salvar no banco de dados
    // 2. Enviar email de notificação
    // 3. Integrar com CRM
    // 4. Enviar para webhook externo

    // Exemplo: Log do formulário (substituir por persistência real)
    console.log('📧 Novo formulário de contato recebido:', {
      name: body.name,
      email: body.email,
      phone: body.phone,
      company: body.company,
      service: body.service,
      message: body.message?.substring(0, 100), // Primeiros 100 caracteres
      budget: body.budget,
      timestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown',
      userAgent: request.headers.get('user-agent'),
    })

    // TODO: Implementar persistência real
    // Exemplo com banco de dados:
    // await db.contactForms.create({
    //   data: {
    //     name: body.name,
    //     email: body.email,
    //     phone: body.phone,
    //     company: body.company,
    //     service: body.service,
    //     message: body.message,
    //     budget: body.budget,
    //     createdAt: new Date(),
    //   },
    // })

    // TODO: Enviar email de notificação
    // Exemplo com Resend, SendGrid, etc:
    // await sendEmail({
    //   to: 'contato@casmaravilha.com',
    //   subject: `Novo contato: ${body.name}`,
    //   html: renderContactEmail(body),
    // })

    // Resposta de sucesso
    return NextResponse.json(
      {
        success: true,
        message: 'Formulário recebido com sucesso. Entraremos em contato em breve.',
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Erro ao processar formulário de contato:', error)
    return NextResponse.json(
      {
        error: 'Erro ao processar formulário. Por favor, tente novamente.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
      { status: 500 }
    )
  }
}

// GET para verificar se endpoint está funcionando
export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Endpoint de contato ativo',
    method: 'POST',
    requiredFields: ['name', 'email'],
    optionalFields: ['phone', 'company', 'service', 'message', 'budget'],
  })
}

