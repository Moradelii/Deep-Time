# GUÍA DE ARQUITECTURA DE AUDIO Y NARRACIÓN
## TIEMPO PROFUNDO: EL AÑO DE LA TIERRA

Esta guía describe el sistema de audio, locución y narración sincronizada para la plataforma interactiva **Tiempo Profundo**.

---

## 1. Estructura de Carpetas

Todos los archivos de audio deben alojarse en el directorio público de la aplicación con la siguiente jerarquía:

```text
public/
└── audio/
    ├── es/
    │   ├── 01_hadico.mp3
    │   ├── 02_arcaico.mp3
    │   ├── 03_proterozoico.mp3
    │   ├── 04_cambrico.mp3
    │   ├── 05_ordovicico_devonico.mp3
    │   ├── 06_carbonifero.mp3
    │   ├── 07_permico.mp3
    │   ├── 08_triasico_jurasico.mp3
    │   ├── 09_cretacico_kpg.mp3
    │   ├── 10_cenozoico.mp3
    │   └── 11_antropoceno.mp3
    └── en/
        ├── 01_hadean.mp3
        ├── 02_archean.mp3
        ├── 03_proterozoic.mp3
        ├── 04_cambrian.mp3
        ├── 05_ordovician_devonian.mp3
        ├── 06_carboniferous.mp3
        ├── 07_permian.mp3
        ├── 08_triassic_jurassic.mp3
        ├── 09_cretaceous_kpg.mp3
        ├── 10_cenozoic.mp3
        └── 11_anthropocene.mp3
```

---

## 2. Especificaciones Técnicas para la Grabación de Voces

Para garantizar una experiencia digna de un museo digital o documental tipo **Cosmos** o **BBC Earth**:

* **Formato:** MP3 / AAC
* **Tasa de Bits:** 192 kbps o superior (Stereo)
* **Tasa de Muestreo:** 44.1 kHz / 16-bit
* **Tono de Voz:** Científico, reflexivo, sereno, pausado y envolvente (estilo locución documental de divulgación).
* **Normalización:** -14 LUFS con pico máximo en -1.0 dB.

---

## 3. Sustitución y Agregado de Nuevos Audios

1. Grabe el guion correspondiente al período geológico en español o inglés.
2. Exporte el archivo con el nombre exacto especificado en el esquema superior (ejemplo: `public/audio/es/01_hadico.mp3`).
3. Colóquelo en la carpeta `/public/audio/es/` o `/public/audio/en/`.
4. La aplicación detectará automáticamente el archivo estático. Si el MP3 no se encuentra presente, el motor utiliza automáticamente el sintetizador **Web Speech API (TTS)** como respaldo bilingüe.

---

## 4. Sincronización de Subtítulos (Subtitles / Captions)

El reproductor de narración soporta subtítulos dinámicos basados en arreglos temporales. Cada período puede enlazar un archivo JSON de subtítulos en `/public/audio/subtitles/`:

```json
[
  {
    "start": 0.0,
    "end": 4.5,
    "text": "Bienvenido al Hádico: la violenta formación de nuestro planeta."
  },
  {
    "start": 4.6,
    "end": 9.2,
    "text": "Océanos de magma incandescentes y bombardeos de meteoritos dominaban la corteza."
  }
]
```

---

## 5. Activación, Control de Velocidad y Accesibilidad

* **Botonera en Pantalla:** El usuario puede pulsar el botón **"🔊 Narrar"** en la barra de control de la época activa para iniciar la reproducción.
* **Control de Velocidad:** Accesible mediante las configuraciones WCAG de la app (0.75x, 1x, 1.25x, 1.5x).
* **Modo Silencioso:** Permite desactivar los drones atmosféricos sintéticos y mantener únicamente la lectura en pantalla con subtítulos.

---
*Documento preparado por la Arquitectura Técnica de Mora-Grafic's.*
