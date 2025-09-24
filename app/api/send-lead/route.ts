import { NextRequest, NextResponse } from 'next/server'

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secretKey = process.env.NEXT_CAPTCHA_PRIVATE_KEY;
  const verificationUrl = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${token}`;

  try {
    const response = await fetch(verificationUrl, { method: 'POST' });
    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json();
    
    // Verify reCAPTCHA token
    const recaptchaToken = formData.recaptchaToken;
    if (!recaptchaToken) {
      return NextResponse.json({ 
        success: false, 
        error: 'reCAPTCHA token is required' 
      }, { status: 400 });
    }
    
    const isRecaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!isRecaptchaValid) {
      return NextResponse.json({ 
        success: false, 
        error: 'reCAPTCHA verification failed' 
      }, { status: 400 });
    }
    
    const apiData = {
      nombre: formData.nombre,
      apellido_paterno: formData.apellido_paterno,
      apellido_materno: formData.apellido_materno,
      email: formData.email,
      celular: formData.celular,
      dni: formData.dni,
      fecha: "2000-01-01",
      modalidad: "DIS",
      sede: "S01",
      carrera: formData.carrera,
      ciudad: formData.ciudad,
      campaign: "1757545702",
      origen: "IPPLP",
      externo: "true"
    }

    const bodyData = new URLSearchParams(apiData).toString()
    const apiKey = process.env.NEXT_UC_API_KEY || '';
    const authFormats = [
      apiKey,
      `Bearer ${apiKey}`,
      `Token ${apiKey}`
    ]

    let response: Response | null = null
    let lastError = ''

    // for (let i = 0; i < authFormats.length; i++) {
    //   const authHeader = authFormats[i]
      try {
        response = await fetch('https://tc.continental.education/put_lead', {
          method: 'POST',
          headers: {
            'Authorization': apiKey,
            'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
            'Accept': 'application/json',
            'User-Agent': 'UC-LIVE-Registration/1.0'
          },
          body: bodyData
        })
        // if (response.status === 200 || response.status === 201) {
        //   break
        // }
        
      } catch (error) {
        lastError = error instanceof Error ? error.message : 'Error desconocido'
      }
    // }

    if (!response) {
      throw new Error(`No se pudo conectar con la API: ${lastError}`)
    }

    const responseText = await response.text()
    
    if (response.ok) {
      return NextResponse.json({ 
        success: true, 
        message: 'Lead enviado exitosamente',
        data: responseText 
      })
    } else {
      return NextResponse.json({ 
        success: false, 
        error: `Error ${response.status}: ${response.statusText}`,
        details: responseText 
      }, { status: response.status })
    }

  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      error: 'Error interno del servidor',
      details: error instanceof Error ? error.message : 'Error desconocido'
    }, { status: 500 })
  }
}
