# G. Seguridad del tratamiento en AWS

AWS responde de la seguridad de la nube (centros de datos, hardware, red física, hipervisor). NEW-Santos responde de la
seguridad en la nube. En RDS, AWS administra además el sistema operativo del servidor de base de datos; NEW-Santos sigue
configurando acceso, cifrado, usuarios y copias, y parchea la instancia EC2.


| Medida | Configuración prevista | Norma que la recomienda | Evidencia a guardar |
|---|---|---|---|
| Región en la UE | Todo en eu-south-2 (España), copias incluidas. Facilita el cumplimiento y reduce transferencias | RGPD arts. 32 y 44; ENS (op.ext / op.nub) | Captura de la consola con la región |
| HTTPS válido | Certificado de Let's Encrypt con Certbot en EC2, renovación automática, redirección 301 de HTTP, TLS 1.2 o superior y HSTS | RGPD art. 32.1 a; ISO/IEC 27001:2022 A.8.24; ENS mp.com | Captura del certificado y de la redirección |
| BD sin acceso público | RDS en subred privada, Public access = No. Security Group de la BD: entrada 3306 solo desde el Security Group web | RGPD art. 32.1 b; ISO A.8.20 y A.8.22; ENS mp.com | Capturas de las reglas; nc - zv fallido desde fuera |
| Cifrado en reposo | Cifrado de RDS con AWS KMS (AES-256) activado al crear la instancia; también en copias | RGPD art. 32.1 a; ISO A.8.24; ENS mp.info | Captura «Encryption: enabled» |
| Copias y restauración | Copias automáticas de RDS (7 días) y snapshot mensual (se conserva 3 meses). Prueba trimestral: restaurar en una instancia temporal, comprobar datos, volver a aplicar supresiones y borrarla | RGPD art. 32.1 c y d; ISO A.8.13; ENS mp.info | Lista de snapshots y acta de la prueba |
| Control de acceso | IAM con un usuario por persona, MFA y sin usar root; roles para EC2; usuarios de BD mínimos (bloque E); SSH solo con clave, sin contraseña ni root, puerto 22 limitado a la IP del administrador | RGPD art. 32.4; ISO A.5.15, A.8.2 y A.8.5; ENS op.acc | Política IAM, SHOW GRANTS, sshd_config |

Cámaras: grabador en una sala cerrada, acceso solo de gerencia, contraseña propia no por defecto, borrado automático a 1
mes y registro de quién extrae imágenes.

Además: actualizaciones automáticas de seguridad en EC2, secretos en AWS Secrets Manager y registros con CloudTrail.
NEWSantos · SAD RA7 · Jorge Moreno · 19



---

# H. Protocolo de brecha de seguridad


| Fase | Quién | Qué y cuándo |
|---|---|---|
| Detectar | Cualquier empleado o proveedor | Avisa de inmediato a gerencia y al administrador (New.santos@gmail.com) |
| Contener | Administrador de sistemas | Aislar, cambiar claves, restaurar y conservar evidencias |
| Valorar y decidir | Gerencia, con el administrador | Qué datos, cuántas personas, consecuencias y riesgo |
| Notificar a la AEPD | Gerencia | Si es probable que haya riesgo: sin dilación y en 72 horas desde que se conoce, por la Sede Electrónica (art. 33). Si falta información, por fases |
| Comunicar a afectados | Gerencia | Si el riesgo es alto: sin dilación, con lenguaje claro y contenido del art. 34 |
| Documentar | Gerencia | Toda brecha, se notifique o no: hechos, efectos, medidas y decisión (art. 33.5) |
| Revisar | Gerencia y administrador | Causa y mejoras |

Los encargados (AWS, Google, gestoría) deben avisar a NEW-Santos sin dilación indebida (art. 33.2).

Simulacro


| [PENDIENTE: pegar el escenario de la profesora, analizarlo con Comunica-Brecha RGPD y justificar si se notifica a la AEPD |
|---|
| y a los afectados] |
| Pregunta | Respuesta |
| ¿Qué ha pasado y cuándo se supo? |  |
| ¿Confidencialidad, integridad o disponibilidad? |  |
| Datos y número de afectados |  |
| ¿Estaban cifrados o hay copia? |  |
| Resultado de Comunica-Brecha |  |
| ¿Se notifica a la AEPD? ¿Plazo límite? |  |
| ¿Se comunica a los afectados? ¿Por qué? |  |
| Medidas |  |

NEWSantos · SAD RA7 · Jorge Moreno · 20

