# Fonts Setup - Neue Plak

## ¿Cómo obtener la fuente Neue Plak?

### Opción 1: Fuente Original (Recomendada)
1. **Comprar licencia** en: https://www.fontsquirrel.com/fonts/neue-plak
2. **Descargar archivos** WOFF2 y WOFF
3. **Colocar en esta carpeta** con estos nombres:
   - `NeuePlak-Semibold.woff2`
   - `NeuePlak-Semibold.woff`
   - `NeuePlak-Bold.woff2`
   - `NeuePlak-Bold.woff`

### Opción 2: Fuente Similar (Temporal)
Si no tienes acceso a Neue Plak, puedes usar **Work Sans** que ya está configurada como fallback:

#### ✅ **Ya Configurado:**
- ✅ Work Sans (Google Fonts) - Muy similar a Neue Plak
- ✅ Poppins (Google Fonts) - Alternativa moderna
- ✅ System fonts como fallback

## Cómo usar las fuentes

### En componentes:
```jsx
// Títulos principales
<h1 className="text-brand-display text-6xl">UC LIVE</h1>

// Subtítulos
<h2 className="text-brand-heading text-3xl">Encuentra tu camino</h2>

// Texto con Neue Plak Semibold
<p className="font-neue-plak-semibold">Texto importante</p>

// Texto con Neue Plak Bold
<p className="font-neue-plak-bold">Texto destacado</p>
```

### Clases disponibles:
- `font-neue-plak` - Fuente base
- `font-neue-plak-semibold` - Semibold (600)
- `font-neue-plak-bold` - Bold (700)
- `text-brand-display` - Para títulos principales
- `text-brand-heading` - Para subtítulos

## Estado Actual

🟡 **Fallback activo**: El proyecto usa Work Sans mientras obtienes Neue Plak
🟢 **Completamente funcional**: Las clases ya están listas para usar
🟢 **Responsive**: Funciona en todos los dispositivos
