import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    // Obtener los datos del formulario
    const formData = await request.json()
    
    // Preparar los datos para la API externa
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

    console.log('📤 PROXY: Enviando datos a la API externa:', apiData)

    // Probar diferentes formatos de autorización
    console.log('🔑 PROXY: Usando API Key:', 'SRjqF0378zxayzAT1ioU53w8svHy5WEz')
    
    const bodyData = new URLSearchParams(apiData).toString()
    console.log('📦 PROXY: Body enviado:', bodyData)

    // Intentar múltiples formatos de autorización
    const authFormats = [
      'SRjqF0378zxayzAT1ioU53w8svHy5WEz',
      'Bearer SRjqF0378zxayzAT1ioU53w8svHy5WEz',
      'Token SRjqF0378zxayzAT1ioU53w8svHy5WEz'
    ]

    let response: Response | null = null
    let lastError = ''

    for (let i = 0; i < authFormats.length; i++) {
      const authHeader = authFormats[i]
      console.log(`🔄 PROXY: Intentando formato ${i + 1}: ${authHeader}`)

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

        console.log(`📥 PROXY: Respuesta formato ${i + 1}:`, {
          status: response.status,
          statusText: response.statusText,
          ok: response.ok
        })

        // Si la respuesta es exitosa, salir del loop
        if (response.ok) {
          console.log(`✅ PROXY: Formato exitoso: ${authHeader}`)
          break
        } else if (response.status !== 401) {
          // Si no es error de autorización, también salir del loop
          break
        }

      } catch (error) {
        console.error(`❌ PROXY: Error con formato ${i + 1}:`, error)
        lastError = error instanceof Error ? error.message : 'Error desconocido'
      }
    }

    if (!response) {
      throw new Error(`No se pudo conectar con la API: ${lastError}`)
    }

    const responseText = await response.text()
    
    console.log('📥 PROXY: Respuesta de la API externa:', {
      status: response.status,
      statusText: response.statusText,
      body: responseText
    })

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
    console.error('🚨 PROXY: Error al procesar la petición:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Error interno del servidor',
      details: error instanceof Error ? error.message : 'Error desconocido'
    }, { status: 500 })
  }
}
