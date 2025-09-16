import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()
    
    const apiData = {
      nombre: formData.nombre,
      apellido_paterno: formData.apellido_paterno,
      apellido_materno: formData.apellido_materno,
      email: formData.email,
      celular: formData.celular,
      fecha: "2000-01-01",
      modalidad: "DIS",
      sede: "501",
      carrera: formData.carrera,
      ciudad: formData.ciudad,
      campaign: "17545702",
      origen: "TPPLP",
      externo: "true"
    }

    const bodyData = new URLSearchParams(apiData).toString()
    const authFormats = [
      'SRjqF0378zxayzAT1ioU53w8svHy5WEz',
      'Bearer SRjqF0378zxayzAT1ioU53w8svHy5WEz',
      'Token SRjqF0378zxayzAT1ioU53w8svHy5WEz'
    ]

    let response: Response | null = null
    let lastError = ''

    for (let i = 0; i < authFormats.length; i++) {
      const authHeader = authFormats[i]
      try {
        response = await fetch('https://tc.continental.education/put_lead', {
          method: 'POST',
          headers: {
            'Authorization': authHeader,
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            'Accept': 'application/json',
            'User-Agent': 'UC-LIVE-Registration/1.0'
          },
          body: bodyData
        })
        
        if (response.status === 200 || response.status === 201) {
          break
        }
        
      } catch (error) {
        lastError = error instanceof Error ? error.message : 'Error desconocido'
      }
    }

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
