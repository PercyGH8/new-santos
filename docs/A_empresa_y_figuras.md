# 0. La empresa y supuestos de partida

NEW-Santos es una discoteca de Santander. A través de una web alojada en AWS venderá entradas en preventa y reservados
para sus fiestas, con pago por Bizum. Clientes: particulares mayores de 18 años. Plantilla: unas 10 personas. No se tratan
categorías especiales de datos de los clientes.

Los datos identificativos de la empresa y de las personas que aparecen en este plan son ficticios.


| Decisión de diseño | Elección |
|---|---|
| Servidor web | Amazon EC2 (Linux, PHP) |
| Base de datos | Amazon RDS for MariaDB |
| Región | eu-south-2 (España) |
| Correo | Gmail (cuentas New.santos@gmail.com y New.santos.derechos@gmail.com, según Facilita). Limitación: una cuenta @gmail.com gratuita no incluye un contrato de encargo específico (art. 28 RGPD); se acepta por ser un proyecto y se propone Google Workspace como mejora |
| Encargados (Facilita) | Gestoría new.gestory (nóminas); LimpiezasLuis LL. (limpieza, acceso accidental); empresa de seguridad y cámaras (Torrelavega) |
| Videovigilancia | Sí, cámaras en el local (cartel y 1 mes de conservación, según Facilita) |
| Pago | Bizum a través del TPV virtual (Redsys) de la entidad bancaria |
| Registro de usuarios | No hay cuentas: se compra como invitado (menos datos, art. 5.1 c RGPD) |
| Analítica | Google Analytics 4, solo si el visitante la acepta |
| Redes sociales | Enlaces simples a Instagram, sin botones ni contenido incrustado |

NEWSantos · SAD RA7 · Jorge Moreno · 3


## Figuras del tratamiento
| Figura | Quién |
|---|---|
| Responsable del tratamiento | New-Santos (NIF ficticio B00000000) |
| Encargados del tratamiento | new.gestory, empresa de cámaras, AWS, Google y GitHub (alojamiento de esta web) |
| Delegado de Protección de Datos | No se designa (art. 37.1 RGPD y art. 34.1 LOPDGDD) |
| Interesados | Clientes, personal, candidatos, proveedores y visitantes |
