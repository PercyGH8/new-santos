# I. Autoauditoría del plan

Empresa: NEW-Santos · Autor: Jorge Moreno · Fecha: 14/12/2026

La columna «Inicial» valora el planteamiento de partida de la empresa (venta web con nombre, apellidos, correo y fecha de
nacimiento, pago por Bizum, enlaces a Instagram y correo Gmail). La columna «Ahora» valora el dossier corregido.

| Nº | Comprobación | Norma | Inicial | Ahora | Dónde | Cómo lo comprobaré |
|---|---|---|---|---|---|---|
| Información general (LSSI) |  |  |  |  |  |  |
| 1 | Aviso legal enlazado desde todas las páginas | Art. 10 LSSI | No | Sí | B, pie | Abrir inicio, compra y contacto y revisar el pie |
| 2 | Aviso legal con denominación, NIF, domicilio, correo y datos registrales | Art. 10 LSSI | No | Sí | B.1 | Leer /aviso-legal |
| Privacidad (RGPD) |  |  |  |  |  |  |
| 3 | Política de privacidad enlazada en todas las páginas | Art. 13 RGPD | No | Sí | B, pie | Revisar el pie de cada página |
| 4 | Responsable, finalidades y base de cada una | Art. 13.1 | No | Sí | B.2, puntos 1 y 2 | Leer /privacidad |
| 5 | Destinatarios, encargados (AWS) y transferencias | Art. 13.1 e y f | No | Parcial | A; B.2, 4 y 5 | Comparar con los contratos; verificar la cuenta de Workspace |
| 6 | Plazos de conservación | Art. 13.2 a | No | Sí | A; B.2; E.2 | Leer la política y comprobar que ev_conservacion está activo |
| 7 | Derechos, cómo ejercerlos y reclamación ante la AEPD | Art. 13.2 b y d | No | Sí | B.2, 6 y 7; F | Leer /privacidad y enviar un correo de prueba |
| 8 | Política coherente con RAT y formularios | Art. 5.1 a | No | Sí | A; B.2; C | Comparar cada formulario con su ficha y la política |
| Formularios |  |  |  |  |  |  |
| 9 | Primera capa en cada formulario | Art. 11 LOPDGDD | No | Sí | C.1 a C.4 | Abrir /comprar, /reservar, /newsletter y /contacto |
| 10 | Casillas sin marcar | Arts. 4.11 y 7 | No | Sí | C.1 a C.4 | Cargar cada formulario y revisar que ninguna trae checked |
| 11 | Consentimiento comercial separado | Art. 21 LSSI; art. 7 | No | Sí | C.1, C.2; E.2 | Comprar sin marcar publicidad y revisar la tabla consentimientos |
| 12 | Solo datos necesarios | Art. 5.1 c | Parcial | Sí | C; E.1 | Revisar campos obligatorios y la tabla cliente |
| Cookies |  |  |  |  |  |  |
| 13 | Banner en la primera visita | Art. 22.2 LSSI | No | Sí | D.2 | Abrir en ventana privada |
| 14 | Aceptar y Rechazar al mismo nivel | Guía AEPD | No | Sí | D.2 | Comparar tamaño y color en móvil y ordenador |
| 15 | Nada no exento antes de aceptar | Art. 22.2 LSSI | No | Sí | D.2, D.3 | DevTools antes de pulsar: sin _ga |
| 16 | Política de cookies completa | Art. 22.2 LSSI | No | Parcial | B.3; D.1 | Comparar la tabla con DevTools |
| 17 | Se puede cambiar la elección | Art. 7.3 | No | Sí | D.2 | Usar «Configurar cookies» y retirar |
| Seguridad y derechos |  |  |  |  |  |  |
| 18 | Solo HTTPS con certificado válido | Art. 32 | No | Sí | G | curl -I http://dominio debe redirigir; mirar el candado |
| 19 | BD no accesible desde Internet | Art. 32 | No | Sí | G | Desde fuera de AWS, nc -zv endpoint-RDS 3306 debe fallar |
| 20 | Canal claro para ejercer derechos | Art. 12 | No | Sí | B.2, 6; F.1 | Buscar el correo en la política y probarlo |

NEWSantos · SAD RA7 · Jorge Moreno · 21


| Nº | Comprobación | Norma | Inicial | Ahora | Dónde | Cómo lo comprobaré |
|---|---|---|---|---|---|---|
| 21 | Acceso respondido con un fichero | Arts. 15 y 20 | No | Sí | F.2, F.3 | Ejecutar 03_bloqueF_derechos.sql con un cliente ficticio |
| Videovigilancia y encargados |  |  |  |  |  |  |
| 22 | Cartel de zona videovigilada y conservación de 1 mes | Art. 22 LOPDGDD | No | Sí | A, T8 | Mirar el cartel en la entrada y la configuración del grabador |
| 23 | Contratos con encargados firmados (gestoría, cámaras, limpieza) | Art. 28 RGPD | No | Sí | A, tabla de encargados | Revisar que cada contrato esté firmado |

## I.1 Cambios realizados

| Nº | Qué he cambiado |
|---|---|
| 1 | Se redacta y se enlaza en el pie |
| 2 | Se añaden datos, licencia y precios |
| 3 | Enlace en el pie |
| 4 | Política por capas |
| 5 | Se identifican Google/Gmail y AWS como proveedores y se señala la limitación de Gmail gratuito |
| 6 | Plazo por finalidad y borrado automático |
| 7 | Canal y procedimiento |
| 8 | Se incorporan videovigilancia y resultado de Facilita |
| 9 | Tabla resumida junto al botón |
| 10 | Sin atributo checked |
| 11 | Casilla opcional propia |
| 12 | Se justifica la fecha de nacimiento, se borra tras el evento y no se guarda el teléfono |
| 13 | Banner diseñado |
| 14 | Dos botones iguales |
| 15 | Analítica bloqueada; Instagram como enlace simple |
| 16 | Falta verificar las cookies reales, también las de la pasarela |
| 17 | Enlace permanente en el pie |
| 18 | Certificado y redirección |
| 19 | Subred privada y Security Group |
| 20 | Correo dedicado |
| 21 | Exportación JSON |
| 22 | Cartel, 1 mes y acceso restringido |
| 23 | Cláusulas de Facilita |

## I.2 Resumen
Al empezar: 0 Sí, 1 Parcial y 22 No. Tras las correcciones: 21 Sí, 2 Parcial y 0 No.

Pendiente antes de publicar: resolver el simulacro de brecha (bloque H), verificar las cookies reales, firmar los contratos con
encargados y probar las medidas en la web implementada.

Gravedad si se publicara así: no queda ningún «No». Como referencia de los «Parcial»: omitir en la información un
tratamiento como las cámaras vulneraría el deber de informar (muy grave si la omisión es total, art. 72.1 h LOPDGDD; leve si
es información incompleta, art. 74 a). Instalar cookies sin informar o sin consentimiento es infracción leve (art. 38.4 g LSSI).
NEWSantos · SAD RA7 · Jorge Moreno · 22

Normativa y guías consultadas

Reglamento (UE) 2016/679 (RGPD); Ley Orgánica 3/2018 (LOPDGDD); Ley 34/2002 (LSSI)

AEPD: Facilita RGPD (documentación generada el 16/12/2026); Guía del deber de informar; Guía sobre el uso de las
cookies (julio 2023); Guía de brechas de datos personales; Comunicación de brechas a los interesados
NEWSantos · SAD RA7 · Jorge Moreno · 23

