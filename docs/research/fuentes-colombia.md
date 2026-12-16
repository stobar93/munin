# Fase 0: fuentes de datos personales en Colombia

Investigación hecha el 16 de diciembre de 2026. Responde a tres preguntas:

1. ¿Dónde aparecen los datos de una persona en Colombia cuando se busca por **correo**, **teléfono** o **cédula**?
2. ¿Cómo se consulta cada fuente (API gratuita, API de pago, scraping o revisión manual) y qué tan legal es automatizarla?
3. ¿Cómo se pide la eliminación en cada una?

Al final está la recomendación de qué entra al MVP de la fase 1. Los precios y condiciones de terceros cambian seguido: las fechas de cada dato están en la sección de fuentes.

## Resumen

- **Correo** es el identificador con mejores APIs gratuitas: XposedOrNot (filtraciones, sin llave), Pwned Passwords (contraseñas, sin llave), Gravatar (perfil público, llave gratis) y LeakCheck público. Have I Been Pwned ya no tiene API gratis para buscar un correo: el plan más barato cuesta USD 4,39 al mes.
- **Cédula** aparece sobre todo en registros públicos del Estado (Procuraduría, Policía, Rama Judicial, RUES, SIMIT/RUNT, ADRES, SECOP). Casi todos tienen captcha y prohíben el uso comercial o automatizado; la Superintendencia de Industria y Comercio (SIC) ya ordenó a un sitio dejar de raspar la Rama Judicial. Además, son datos que la ley obliga a publicar, así que **no se pueden eliminar**. En el MVP sirven como lista de enlaces para que el titular revise a mano, no como detectores automáticos.
- **Teléfono** casi no tiene fuentes consultables gratis y legalmente: los identificadores de llamadas (Truecaller, Sync.me, Getcontact) exigen cuenta y prohíben el uso automatizado. Sí permiten salir de su base (Truecaller con un formulario de 24 horas).
- **Buscadores**: la API gratuita de Google (Custom Search JSON) cerró a clientes nuevos el 20 de enero de 2026 y se apaga el 1 de enero de 2027. Brave quitó su plan gratis en febrero de 2026 (queda un crédito de USD 5 al mes, unas 1.000 búsquedas, si se le atribuye). Para el MVP conviene generar búsquedas preparadas ("dorks") que el usuario abre en Google, y dejar Brave como mejora.
- **Eliminación**: en Colombia el camino general es una solicitud de supresión por Habeas Data (Ley 1581 de 2012) al responsable, que tiene 15 días hábiles para responder (prorrogables 8). Si no responde, se puede quejar ante la SIC. Para Google existe el formulario de eliminación de información personal y la herramienta "Resultados sobre ti".

## Marco legal que aplica

| Norma | Qué cubre | Por qué importa a Munin |
| --- | --- | --- |
| Ley 1581 de 2012 (Habeas Data general) y Decreto 1377 de 2013 | Tratamiento de datos personales por empresas y entidades. Derechos de conocer, actualizar, rectificar y **suprimir**. | Base de las solicitudes de eliminación. Art. 14: consultas en 10 días hábiles (+5). Art. 15: reclamos (supresión) en 15 días hábiles (+8); el responsable debe marcar el dato como "reclamo en trámite" en 2 días. Art. 16: solo se puede ir a la SIC después de agotar el reclamo con el responsable. |
| Ley 1266 de 2008 (Habeas Data financiero) | Centrales de riesgo (DataCrédito Experian, TransUnion/CIFIN). | Los reportes negativos tienen plazos de permanencia legales; no se borran a pedido. El titular sí puede consultar gratis su propia historia y reclamar errores. |
| Ley 1712 de 2014 (Transparencia) | Obliga a publicar información pública (contratos, procesos judiciales, sanciones). | Por eso los registros públicos no se pueden eliminar. La SIC reconoce que en esos portales hay datos mixtos y que el titular puede pedir supresión de lo que no tenga deber legal de publicarse. |
| Resolución SIC 63771 de 2022 (caso DataJurídica) | La SIC ordenó a datajuridica.com dejar de usar robots para consultar a personas en la Rama Judicial y respetar su prohibición de uso comercial. | Precedente directo: **Munin no debe raspar masivamente portales judiciales ni republicar sus datos**. Consultar a pedido del propio titular, sobre sí mismo, es otra cosa, pero conviene hacerlo con enlaces y no con robots. |

Implicación de diseño: Munin solo debe consultar datos **del propio usuario** y con su autorización explícita (aviso de privacidad y autorización según Ley 1581, ver TD-004). Buscar a terceros convertiría a Munin en el tipo de servicio que quiere combatir.

## Fuentes por categoría

Leyenda de acceso: `free-api` (API gratuita), `paid-api`, `scraping`, `manual` (enlace para que el usuario revise). Coincide con el tipo `SourceDefinition` de `packages/core/src/sources.ts`.

### 1. Filtraciones de datos y contraseñas (`breach`)

| Fuente | Busca por | Qué expone | Acceso | Condiciones | Eliminación |
| --- | --- | --- | --- | --- | --- |
| [Have I Been Pwned](https://haveibeenpwned.com/API/v3) (`breachedaccount`) | Correo | Lista de filtraciones donde aparece el correo y qué tipos de datos se filtraron. | `paid-api`. No hay llaves gratis salvo para correos de prueba. Core 1: USD 4,39/mes (anual) o mes a mes, 10 solicitudes/min. | Requiere `User-Agent` propio. Datos bajo CC BY 4.0: hay que citar a HIBP con enlace. | No aplica: la filtración ya ocurrió. HIBP permite "opt-out" para que el correo no salga en búsquedas públicas. Munin recomienda cambiar contraseñas. |
| [HIBP Pwned Passwords](https://haveibeenpwned.com/API/v3#PwnedPasswords) | Contraseña (hash SHA-1, se envían solo 5 caracteres: k-anonimato) | Cuántas veces apareció esa contraseña en filtraciones. | `free-api`, sin llave, sin límite de tasa. | Sin licencia ni atribución obligatoria. La contraseña nunca sale del dispositivo completa. | No aplica. Recomendación: cambiarla. |
| [HIBP catálogo de filtraciones](https://haveibeenpwned.com/API/v3#AllBreaches) | (ninguno) | Detalle de cada filtración (fecha, sitio, clases de datos). | `free-api`, sin llave. | CC BY 4.0. | No aplica. Sirve para enriquecer resultados de XposedOrNot. |
| [XposedOrNot](https://github.com/XposedOrNot/XposedOrNot-API) (`/v1/check-email`, `/v1/breach-analytics`) | Correo | Filtraciones donde aparece el correo, análisis de riesgo, contraseñas expuestas (en forma de estadística). | `free-api`, sin llave. Límite por IP: 2/s, 25/h, 100/día. | Código abierto (MIT) y autoalojable. | No aplica. Tiene opción de que el titular oculte su correo. |
| [LeakCheck API pública](https://github.com/LeakCheck/leakcheck-api) (`leakcheck.io/api/public`) | Correo, usuario | Nombres de las fuentes filtradas donde aparece. | `free-api` limitada (sin cuotas publicadas). La API completa (también por **teléfono**) es de pago. | Uso limitado; validar términos antes de producción. | No aplica. |
| Intelligence X, DeHashed, BreachDirectory | Correo, teléfono, usuario | Registros filtrados, a veces con contraseñas en texto plano. | `paid-api` (algunas con muestra gratis). | **No recomendadas**: exponer contraseñas en texto plano contradice el propósito de Munin. | No aplica. |

Contexto local: según ERC Colombia (citado por Infobae, junio de 2026), el 42 % de los datos filtrados en Colombia son datos personales como nombres y cédulas, también teléfonos. En noviembre de 2026 un vendedor en un foro dijo tener datos de 41,4 millones de personas de la Registraduría (sin confirmar). Esas bases no tienen API pública de consulta: Munin no puede detectarlas de forma automática, pero sí puede explicar el riesgo.

### 2. Registros públicos del Estado (`public-registry`)

Todos se consultan por **cédula** (salvo donde se indica). Todos son `manual` en el MVP: tienen captcha o términos que prohíben robots, y sus datos son públicos por ley, así que el `removal` es `not-removable` (salvo errores, que se corrigen con la entidad).

| Fuente | Busca por | Qué expone | Notas |
| --- | --- | --- | --- |
| [Procuraduría: antecedentes](https://apps.procuraduria.gov.co/webcert/inicio.aspx?tpo=1) | Cédula | Nombre completo; sanciones disciplinarias, penales, contractuales, fiscales e inhabilidades. | Captcha. Certificado en PDF. |
| Policía Nacional: antecedentes judiciales (`antecedentes.policia.gov.co`) | Cédula | Nombre; si tiene asuntos pendientes con autoridades judiciales. | Captcha y aceptación de términos. |
| Contraloría: boletín de responsables fiscales | Cédula | Si está en el boletín de responsabilidad fiscal. | Captcha. |
| [Rama Judicial: Consulta de Procesos (CPNU)](https://www.ramajudicial.gov.co/pregunta-cpnu) | **Nombre** o razón social, radicado | Procesos judiciales donde aparece como parte: tipo de proceso, despacho, actuaciones. | La Rama prohíbe el uso comercial. Caso DataJurídica: no raspar. Es la fuente que más expone a personas comunes (demandas, tutelas). |
| SIMIT (`fcm.org.co/simit`) | Cédula | Nombre, multas de tránsito, comparendos, acuerdos de pago. | Captcha. |
| RUNT (`runt.gov.co`) | Cédula | Licencias de conducción (estado, categoría), vehículos, SOAT, revisión técnica. | Captcha. |
| ADRES: BDUA (afiliación a salud) | Cédula | Nombre, EPS, régimen, estado de afiliación, municipio. | Dato de salud (semiprivado). Captcha. |
| Registraduría: estado de cédula y puesto de votación | Cédula | Vigencia del documento, lugar de votación, si es jurado. | Captcha. |
| Ejército: libreta militar | Cédula | Situación militar. | |
| [RUES](https://www.rues.org.co) (Cámaras de Comercio) | Cédula / NIT / nombre | Matrícula mercantil, establecimientos, dirección y a veces teléfono y correo comercial, cargos de representante legal. | Si la persona tiene negocio registrado, su dirección y teléfono quedan públicos. Se pueden actualizar (no eliminar) en la Cámara de Comercio. |
| DIAN: estado RUT | Cédula / NIT | Nombre, estado del RUT. | |
| SECOP I y II (datos abiertos en `datos.gov.co`) | Cédula (documento del proveedor) | Contratos con el Estado: nombre del contratista persona natural, valor, objeto, entidad. | **Tiene API gratuita** (Socrata/SODA). Es el único registro público con API oficial. Pendiente verificar campos en local: el proxy de la nube bloqueó `datos.gov.co`. |
| SIGEP (Función Pública) | Nombre | Hoja de vida y salario de servidores públicos. | Solo aplica a quien haya trabajado en el Estado. |
| Listas de sanciones (OFAC, ONU) | Nombre | Si aparece en listas restrictivas. | Relevante solo para casos excepcionales. |

### 3. Agregadores y buscadores de personas (`people-search`, `data-broker`)

En Colombia no existe un mercado de "data brokers" tan visible como en Estados Unidos (Spokeo, Whitepages). Lo que sí hay:

| Fuente | Busca por | Qué expone | Acceso | Eliminación |
| --- | --- | --- | --- | --- |
| Agregadores de registros públicos (ej. [Cédula 360](https://cedula360.tech/), sitios tipo DataJurídica, "consulta RUNT por cédula") | Cédula, nombre | Junta en un solo informe lo que dicen los registros públicos (procesos, sanciones, afiliación a salud, contratos). | `manual` (son de pago o con captcha; no raspar). | `habeas-data-email`: el agregador sí es responsable del tratamiento y está sujeto a la Ley 1581, aunque la fuente original sea pública. Es el mejor objetivo de supresión de Colombia. |
| Centrales de riesgo: [DataCrédito Experian](https://www.midatacredito.com) y TransUnion | Cédula | Historia crediticia, productos financieros, reportes negativos, a veces direcciones y teléfonos. | `manual`: el titular consulta gratis su propia historia. Terceros necesitan autorización. | Ley 1266: los reportes tienen tiempo de permanencia legal. Se pueden reclamar errores y datos de contacto desactualizados. |
| Directorios comerciales (Páginas Amarillas, directorios de profesionales, colegios profesionales) | Nombre, teléfono | Nombre, teléfono y dirección de negocios o profesionales. | `manual` / búsqueda en Google. | `web-form` o `habeas-data-email`. |
| Bases de datos de "marketing" vendidas en foros o por WhatsApp | Teléfono, cédula | Nombre, teléfono, dirección, correo. | No consultables. | Se combate con el Registro de Números Excluidos (RNE) de la CRC, que bloquea llamadas y mensajes comerciales, y con quejas ante la SIC a cada empresa que contacte sin autorización. |

### 4. Identificadores de llamadas y mensajería (`messaging`)

| Fuente | Busca por | Qué expone | Acceso | Eliminación |
| --- | --- | --- | --- | --- |
| Truecaller | Teléfono | Nombre con el que otros usuarios guardaron el número, a veces foto, correo y empresa. | `manual`: buscar exige cuenta; sin API pública; términos prohíben automatizar. | `web-form`: [truecaller.com/unlisting](https://www.truecaller.com/unlisting). Pide el número y captcha; efecto en unas 24 horas. Si el usuario tiene la app, primero debe desactivar su cuenta. |
| Sync.me, Getcontact, Eyecon | Teléfono | Nombre y etiquetas con las que lo guardaron otros, a veces foto de redes. | `manual`. | `web-form` (cada uno tiene formulario de exclusión). |
| WhatsApp / Telegram | Teléfono | Foto y nombre de perfil, estado. | `manual` (es configuración de privacidad del propio usuario). | Ajustes de privacidad. Munin puede dar la guía. |

### 5. Correo: cuentas y perfiles públicos (`social`)

| Fuente | Busca por | Qué expone | Acceso | Eliminación |
| --- | --- | --- | --- | --- |
| [Gravatar](https://docs.gravatar.com/rest/api-data-specifications/) | Correo (hash SHA-256) | Foto, nombre, ubicación, enlaces a redes, si el correo tiene perfil público. | `free-api`: llave gratuita, 1.000 solicitudes/hora. | Configuración de la cuenta de Gravatar (enlace). |
| Redes sociales (Facebook, Instagram, LinkedIn, X, TikTok) | Correo, teléfono | Perfil asociado. | `manual`. Las APIs no permiten buscar por correo o teléfono, y los métodos de "recuperar contraseña" para saber si hay cuenta (estilo holehe) violan sus términos. | Configuración de privacidad de cada red ("permitir que te encuentren por correo/teléfono"). Munin puede dar enlaces directos. |

### 6. Buscadores (`search-engine`)

| Fuente | Qué permite | Acceso | Eliminación |
| --- | --- | --- | --- |
| Google Search, consultas manuales | Buscar el correo, teléfono o cédula entre comillas, en sitios concretos (`site:`), en PDFs (`filetype:pdf`), etc. Los PDFs de entidades públicas (listas de admitidos, actas, resoluciones, notificaciones) son la fuente más común de cédulas expuestas. | `manual`: Munin arma los enlaces y el usuario los abre. Gratis y sin problemas de términos. | `search-deindex`: [formulario de eliminación de información personal](https://support.google.com/websearch/answer/12719076) (teléfono, correo, dirección, números de identificación, datos de acceso; no exige cuenta). Además, pedir al sitio de origen la supresión por Habeas Data, porque Google solo deja de mostrar el resultado. |
| Google "Resultados sobre ti" | Monitorea Google y avisa cuando aparecen tu teléfono, correo o dirección; desde febrero de 2026 también números de identificación, pero solo en EE. UU. | `manual` (requiere cuenta de Google del titular). Pendiente confirmar si está activo en Colombia. | Desde la misma herramienta. |
| Google Custom Search JSON API | Búsquedas automáticas. | **Cerrada** a clientes nuevos desde el 20/01/2026; se apaga el 01/01/2027. | |
| Brave Search API | Búsquedas automáticas en un índice propio. | `paid-api` con crédito de USD 5/mes (≈1.000 búsquedas) si se atribuye a Brave. Sin plan gratis desde feb. 2026. | |
| Bing | | Su API de búsqueda se retiró en agosto de 2025. | `search-deindex`: formulario de Bing para contenido personal. |

## Cómo pedir la eliminación

1. **Sitio colombiano privado** (agregador, directorio, empresa): solicitud de supresión por Habeas Data al correo del responsable que figura en su política de tratamiento. Debe incluir: nombre, cédula, dato a suprimir, URL donde aparece, la petición expresa de supresión y revocatoria de la autorización (Ley 1581, art. 8 y 15), y un medio de respuesta. Plazo: 15 días hábiles (+8). Si no responde o se niega sin causa legal: queja ante la SIC (art. 16), adjuntando la solicitud enviada.
2. **Entidad pública**: no se puede suprimir lo que la ley obliga a publicar. Sí se puede pedir que se oculte la cédula en documentos publicados cuando no sea necesaria (por ejemplo, PDFs de listas), con un derecho de petición (Ley 1755 de 2015, 15 días hábiles) y citando la Ley 1581.
3. **Google y Bing**: formulario de eliminación de información personal; en paralelo, el punto 1 o 2 contra el sitio de origen.
4. **Identificadores de llamadas y servicios globales**: su formulario de exclusión ("opt-out").
5. **Filtraciones**: no se pueden borrar. La acción es cambiar contraseñas, activar 2FA y, si la filtración es de una empresa colombiana, preguntarle por Habeas Data qué datos suyos se expusieron.

Munin puede generar el texto de las solicitudes (fase 2) a partir de una plantilla con los datos del usuario y la URL del hallazgo.

## Recomendación para el MVP (fase 1)

Objetivo de la fase 1: que Sebastian sepa dónde están sus datos por correo, teléfono y cédula, con un escaneo manual y sin pagar.

**Detectores automáticos (corren en la Server Action `scan`):**

| Id propuesto | Fuente | Identificador | Por qué |
| --- | --- | --- | --- |
| `xposedornot` | XposedOrNot `check-email` + `breach-analytics` | Correo | Gratis, sin llave, código abierto. 100 consultas/día bastan para uso personal. |
| `hibp-breaches` | Catálogo de HIBP | (enriquecimiento) | Gratis. Describe cada filtración en detalle. |
| `pwned-passwords` | HIBP Pwned Passwords | Contraseña (opcional) | Gratis y privado (k-anonimato). El hash debe calcularse en el dispositivo, no en el servidor. |
| `gravatar` | Gravatar Profiles API | Correo | Gratis. Muestra si el correo tiene perfil público con nombre y foto. |
| `secop` | SECOP II en datos.gov.co | Cédula | Único registro público con API oficial gratuita. Verificar campos en local primero. |

**Revisión guiada (estado `manual-check`, con enlace y explicación):**

- Google: 4 a 6 búsquedas preparadas por identificador (texto exacto, `filetype:pdf`, `site:gov.co`, variantes de formato del teléfono como `300 123 4567`, `+57 3001234567`, y de la cédula con y sin puntos).
- Procuraduría, Policía, Rama Judicial (por nombre), SIMIT, RUNT, ADRES y RUES: enlace directo con la instrucción de qué buscar.
- Truecaller y Sync.me: enlace para buscar y enlace para salir.
- DataCrédito: enlace a la consulta gratuita del titular.

**Fuera del MVP:**

- HIBP `breachedaccount` (USD 4,39/mes). Vale la pena si XposedOrNot se queda corto; es la base más completa. Decisión de Sebastian.
- Brave Search API (búsqueda automática en la web, ≈1.000 consultas gratis al mes con atribución). Mejor en la fase 2, cuando haya que vigilar URLs concretas.
- LeakCheck (sin cuotas claras), APIs que devuelven contraseñas en texto plano, cualquier scraping de portales del Estado o de redes sociales.

**Cambios que implica en el código:**

- Registrar las fuentes de arriba como `SourceDefinition` en `packages/core` (los tipos actuales ya cubren todo; `access: "manual"` + `FindingStatus: "manual-check"` sirven para la revisión guiada).
- Las llamadas van en el servidor con caché por identificador y el límite de solicitudes de TD-010, para no gastar las 100 consultas diarias de XposedOrNot.
- Atribuir a HIBP (CC BY 4.0) donde se muestren sus datos.
- Antes de guardar resultados reales: aviso de privacidad y autorización de tratamiento (TD-004).

## Pendientes de verificar

- Campos exactos de los datasets de SECOP II en `datos.gov.co` (si traen el documento del proveedor persona natural) y la respuesta real de XposedOrNot. El proxy de la nube bloqueó ambos hosts, así que hay que probarlos en local.
- Si "Resultados sobre ti" de Google está disponible para cuentas en Colombia.
- Cuota real de la API pública de LeakCheck.

## Fuentes consultadas

- Have I Been Pwned: [documentación API v3](https://haveibeenpwned.com/API/v3), [planes](https://haveibeenpwned.com/subscription), [sin llaves gratis](https://support.haveibeenpwned.com/hc/en-au/articles/10388846218511-Do-you-provide-free-trials-sample-data-or-free-API-Keys) (consultado 16/12/2026).
- [XposedOrNot API (GitHub)](https://github.com/XposedOrNot/XposedOrNot-API) y [LeakCheck API (GitHub)](https://github.com/LeakCheck/leakcheck-api).
- [Gravatar REST API](https://docs.gravatar.com/rest/api-data-specifications/).
- Cierre de Google Custom Search JSON API: [Firecrawl](https://www.firecrawl.dev/blog/google-search-json-api-alternative), [Brave](https://brave.com/learn/google-api-shutdown/). Fin del plan gratis de Brave: [Implicator](https://www.implicator.ai/brave-drops-free-search-api-tier-puts-all-developers-on-metered-billing/).
- Google: [eliminar información personal de la Búsqueda](https://support.google.com/websearch/answer/12719076), [números de identificación en Resultados sobre ti (feb. 2026)](https://blog.google/products-and-platforms/products/search/results-about-you-government-id-numbers/).
- Ley 1581, procedimientos de consultas y reclamos: [encolombia.com](https://encolombia.com/derecho/leyes/ley-habeas-data/procedimientos-data/).
- Caso DataJurídica (Resolución SIC 63771 de 2022): [Escuela de Privacidad](https://escueladeprivacidad.co/2023/02/10/sic-impone-sancion-a-responsables-de-pagina-web-por-consultar-personal-en-las-paginas-de-consulta-en-procesos-de-la-rama-judicial-sin-la-autorizacion/).
- Registros públicos por cédula: [Semana](https://www.semana.com/como/articulo/que-se-puede-saber-de-una-persona-con-su-numero-de-cedula/202300/), [Noticias RCN](https://www.noticiasrcn.com/economia/datos-que-pueden-obtener-de-una-persona-usando-solo-su-numero-de-cedula-764345), [HunterX: 22 fuentes oficiales](https://www.hunterx.com.co/fuentes-oficiales-antes-de-contratar-a-alguien-en-colombia/), [Rama Judicial: CPNU](https://www.ramajudicial.gov.co/pregunta-cpnu), [Procuraduría](https://apps.procuraduria.gov.co/webcert/inicio.aspx?tpo=1).
- Agregador: [Cédula 360](https://cedula360.tech/).
- Truecaller: [guía de exclusión (Incogni)](https://blog.incogni.com/truecaller-opt-out/).
- Filtraciones en Colombia: [Infobae, junio 2026](https://www.infobae.com/tecno/2026/06/21/colombia-sufrio-mas-de-10-billones-de-intentos-de-ciberataques-42-de-los-datos-filtrados-son-cedulas-y-telefonos/), [Publimetro, noviembre 2026](https://www.publimetro.co/noticias/2026/11/05/denuncian-hackeo-a-la-registraduria-estarian-vendiendo-fotos-y-huellas-de-41-millones-de-colombianos/).
- SECOP II datos abiertos: [Colombia Compra Eficiente](https://www.colombiacompra.gov.co/archivos/app-datos-abiertos/secop-ii).
