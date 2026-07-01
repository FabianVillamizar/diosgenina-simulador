# Diosgenina — Simulador de estudio

Simulador de estudio tipo Anki (React + Vite) para el semillero de diosgenina.
Motor de repetición espaciada SM-2, cascada de prerequisitos al fallar una
tarjeta, racha de estudio y progreso por deck. Todo el estado vive en
`localStorage` del navegador — no hay backend ni base de datos.

## Correr en local

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (por defecto `http://localhost:5173`).

Para generar el build de producción:

```bash
npm run build
npm run preview
```

## Cómo se agregan nuevos decks

1. Crea el archivo `src/data/decks/<id>.json` con un array de tarjetas que
   sigan el schema descrito abajo.
2. Agrega una entrada en `src/data/manifest.json`:

   ```json
   {
     "id": "prot",
     "nombre": "Protocolo y Práctica",
     "archivo": "prot.json",
     "descripcion": "...",
     "total_tarjetas": 40,
     "orden": 5,
     "pendiente": false
   }
   ```

3. Mientras `pendiente` sea `true`, el deck no se carga en la app — esto
   permite reservar el lugar en el manifest antes de tener el contenido listo.

### Schema de tarjeta

```json
{
  "id": "dio_fq_001",
  "deck": "fisicoquimica",
  "nivel": 1,
  "tipo": "opcion_multiple",
  "area": "string",
  "pregunta": "string",
  "opciones": { "A": "", "B": "", "C": "", "D": "" },
  "respuesta_correcta": "A",
  "explicacion": "string",
  "respuesta_modelo": "string",
  "solucion_detallada": "string",
  "hint": "string",
  "conexion_protocolo": "string",
  "dato_extra": "string",
  "proyecto_origen": "string",
  "generalizable": true,
  "prerequisito": ["id1", "id2"],
  "desbloquea": ["id3"]
}
```

- `opciones`, `respuesta_correcta` y `explicacion` solo aplican si
  `tipo = "opcion_multiple"`.
- `solucion_detallada` solo aplica si `tipo = "calculo"`.
- `respuesta_modelo` aplica a los demás tipos (`abierta`, `caso_problema`,
  `diseno_experimental`).

## Despliegue

El push a `main` dispara `.github/workflows/deploy.yml`, que hace build y
publica en GitHub Pages. La primera vez, habilita en el repo
**Settings → Pages → Source: GitHub Actions**.

Con el nombre de repo `diosgenina-simulador`, la app queda publicada en:

```
https://<tu-usuario>.github.io/diosgenina-simulador/
```

Si el repo tiene otro nombre, actualiza `base` en `vite.config.js` para que
coincida.
