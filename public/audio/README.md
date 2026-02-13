# 🎤 Archivos de Audio para Audio-Concierge

Este directorio contiene clips de voz para el sistema de Audio-Concierge.

## Modo Simulación (Desarrollo)

Durante el desarrollo, usa archivos MP3 de prueba o silencio simulado.

**Archivos requeridos:**

- `advice-cart.mp3` - Consejo para el carrito de compras
- `advice-stations.mp3` - Explicación sobre las estaciones
- `advice-dietary.mp3` - Información sobre opciones dietarias

## Modo Producción

### Herramientas Recomendadas para Voice Cloning:

1. **ElevenLabs** (https://elevenlabs.io/)
   - Calidad premium
   - Clonación realista con 10-15 min de muestra
   - Pricing: ~$22/mes (plan Creator)

2. **Play.ht** (https://play.ht/)
   - Excelente relación calidad-precio
   - Interfaz intuitiva
   - Pricing: ~$19/mes

3. **Resemble.ai** (https://www.resemble.ai/)
   - Control fino de entonación
   - API robusta
   - Pricing: desde $0.006 por segundo

### Proceso de Implementación:

1. **Grabar Muestra de Voz**
   - Duración: 10-15 minutos
   - Ambiente: Silencioso, sin eco
   - Formato: WAV o MP3 de alta calidad (44.1kHz, 16-bit)

2. **Entrenar Modelo**
   - Subir muestra a plataforma elegida
   - Esperar 1-2 horas de procesamiento
   - Validar calidad con preview

3. **Generar Clips**
   - Escribir scripts específicos (15-30 segundos cada uno)
   - Generar con IA
   - Revisar entonación y naturalidad

4. **Subir a Sanity.io**
   - Crear asset type `adviceAudio`
   - Asociar a productos/categorías correspondientes

### Especificaciones Técnicas:

- **Formato:** MP3 (mejor compresión) o M4A (mejor calidad)
- **Bitrate:** 128kbps (óptimo para voz)
- **Duración:** 15-30 segundos máximo
- **Tamaño:** ~200-500KB por archivo

### Ejemplos de Scripts:

**Carrito (5+ items):**

> "Hola, soy Catherine. Veo que estás armando un evento para bastantes invitados.
> Te recomiendo agregar nuestra barra premium de gin tonics, es un hit total y
> le da ese toque de distinción que buscas. ¿Hablamos?"

**Estaciones:**

> "Nuestra barra de coctelería usa cristalería Riedel importada porque sabemos que
> el vaso correcto realza los aromas y hace la diferencia. Es uno de esos detalles
> que tus invitados van a notar."

**Dietas Especiales:**

> "¿Invitados veganos? Tenemos opciones increíbles que sorprenden hasta a los carnívoros.
> Nuestro chef desarrolló un menú plant-based que no sacrifica ni sabor ni presentación."

---

**Nota:** En modo desarrollo, estos archivos pueden ser generados con servicios gratuitos de Text-to-Speech (Google TTS, Amazon Polly) solo para testing.
