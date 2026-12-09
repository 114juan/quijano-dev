# Deploy de `quijano.dev` en GCP (Firebase Hosting, $0/mes)

El sitio es estático (HTML + JS + Three.js local), así que no necesita servidor.
La opción más barata dentro de GCP es **Firebase Hosting**:

| Opción en GCP | Costo aproximado | Por qué |
|---|---|---|
| **Firebase Hosting, plan Spark** | **$0** | CDN global, HTTPS gratis, dominio propio. Spark no tiene tarjeta: no se puede cobrar nada. |
| Cloud Run | ~$0 con free tier | Funciona, pero hay que empaquetar un contenedor y tiene arranques en frío. Innecesario. |
| Cloud Storage + Load Balancer | ~$18+/mes | El balanceador (necesario para HTTPS con dominio propio) cobra por hora aunque no haya visitas. |

Límites gratis de Spark: 10 GB almacenados y 360 MB/día de transferencia
(unos 10 GB/mes). El sitio pesa ~0.9 MB sin comprimir y Firebase lo sirve
comprimido, así que alcanza para varios cientos de visitas al día.
Si se pasa del límite en Spark, el sitio se pausa hasta el día siguiente; nunca cobra.

---

## 1. Dónde vive (ya configurado)

- Proyecto: `agile-producer-402504` ("My First Project"). **No tiene facturación
  asociada**, así que es equivalente al plan Spark: no puede generar cobros.
- Sitio de Hosting: `quijano-dev` → `https://quijano-dev.web.app`.
- `.firebaserc` y `firebase.json` (`"site": "quijano-dev"`) ya apuntan ahí.

No le asocies una cuenta de facturación a ese proyecto.
(No se creó un proyecto nuevo porque la cuenta llegó a su cupo de proyectos.)

## 2. Probar en local con el emulador

```bash
cd deliverables/quijano-dev
firebase emulators:start --only hosting
```

Abre `http://127.0.0.1:5000` y revisa que todo cargue igual que en el servidor de prueba.

## 3. Publicar

```bash
# primero un canal de vista previa (URL temporal, expira en 7 días)
firebase hosting:channel:deploy preview --expires 7d

# cuando esté bien, a producción
firebase deploy --only hosting
```

Queda en `https://quijano-dev.web.app`.

## 4. Conectar `quijano.dev`

Estado al 2026-12-08: el dominio **todavía no está comprado** (el registro de `.dev`
responde "not found"). En Firebase ya están creados los dos dominios personalizados
(`quijano.dev` y `www.quijano.dev` → redirige a `quijano.dev`), esperando DNS.

1. Compra `quijano.dev` (Cloudflare Registrar cobra a precio de costo, ~USD 12/año).
2. En el DNS del dominio crea exactamente estos registros. En Cloudflare, con el
   **proxy en gris ("DNS only")**; con la nube naranja Firebase no puede emitir el certificado.

   | Tipo  | Nombre | Valor                    |
   |-------|--------|--------------------------|
   | A     | `@`    | `199.36.158.100`         |
   | TXT   | `@`    | `hosting-site=quijano-dev` |
   | CNAME | `www`  | `quijano-dev.web.app`    |

   Si el registrador crea registros A/AAAA por defecto en `@` o `www`, bórralos.
3. Espera a que Firebase Console → Hosting muestre ambos como *Connected*
   (de minutos a unas horas). `.dev` exige HTTPS; Firebase emite el certificado solo.

Para ver el estado desde la terminal:

```bash
TOK=$(gcloud auth print-access-token)
curl -s -H "Authorization: Bearer $TOK" -H "x-goog-user-project: agile-producer-402504" \
  https://firebasehosting.googleapis.com/v1beta1/projects/agile-producer-402504/sites/quijano-dev/customDomains/quijano.dev
```

`hostState: HOST_ACTIVE` y `certState: CERT_ACTIVE` significan que ya quedó.

## 5. Después del deploy

- Revisa la vista previa del link en
  [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) con `https://quijano.dev`
  (usa `assets/og-image.png`).
- Actualiza el sitio en tu perfil de GitHub:
  `gh api --method PATCH user -f blog="https://quijano.dev"`

## Qué se publica

`firebase.json` publica la carpeta tal cual, excepto archivos ocultos, los `.md`
y `assets/cards/` (las imágenes de tarjetas que ya no usa la página).
Caché: Three.js 30 días, imágenes 7 días, JS/CSS 1 hora, HTML y PDFs siempre revalidados,
así cada deploy se ve de inmediato.
