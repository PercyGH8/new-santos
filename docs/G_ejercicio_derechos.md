# F. Ejercicio de derechos


## F.1 Procedimiento

| Paso | Qué se hace |
|---|---|
| 1. Entrada | Correo a New.santos.derechos@gmail.com. Se anota fecha, persona y derecho |
| 2. Identidad | Debe escribir desde el correo registrado; se le envía un código de un solo uso. Solo si hay dudas razonables se pide información adicional (art. 12.6), sin guardar copias de DNI |
| 3. Ejecución | El responsable de privacidad (gerencia) ejecuta las consultas con el usuario gestor_rgpd |
| 4. Plazo | Un mes desde la recepción; ampliable dos meses avisando dentro del primero (art. 12.3). Gratuito (art. 12.5) |
| 5. Negativa | Se explican los motivos y el derecho a reclamar ante la AEPD (art. 12.4) |
| 6. Registro | Se guarda solicitud y respuesta 3 años |

## F.2 Consultas: acceso, rectificación, supresión y portabilidad

```
-- Bloque F · Ejercicio de derechos. Ejecutar con gestor_rgpd tras verificar la identidad.
USE newsantos;
SET @email = 'lucia.ficticia@example.com';
-- ACCESO (art. 15) y PORTABILIDAD (art. 20): exportación en JSON
SELECT JSON_OBJECT(
'nombre', c.nombre, 'apellidos', c.apellidos, 'email', c.email,
'fecha_nacimiento', c.fecha_nacimiento,
'pedidos', (SELECT JSON_ARRAYAGG(JSON_OBJECT('evento', e.nombre, 'fecha_evento', e.fecha,
'tipo', p.tipo, 'personas', p.num_personas, 'importe', p.importe,
'referencia_bizum', p.ref_bizum, 'comprado', p.creado))
FROM pedido p JOIN evento e USING (id_evento) WHERE p.id_cliente = c.id_cliente),
'consentimientos', (SELECT JSON_ARRAYAGG(JSON_OBJECT('finalidad', k.finalidad, 'fecha', k.fecha,
'version_politica', k.version_politica, 'origen', k.origen,
'retirado', k.fecha_retirada))
FROM consentimientos k WHERE k.id_cliente = c.id_cliente)
) AS datos
FROM cliente c WHERE c.email = @email;
-- RECTIFICACIÓN (art. 16)
UPDATE cliente SET apellidos = 'Ejemplo Corregida' WHERE email = @email;
-- SUPRESIÓN (art. 17). Si hay pedidos que la ley obliga a conservar, se BLOQUEA
-- (art. 32 LOPDGDD); si no los hay, se borra todo.
START TRANSACTION;
UPDATE consentimientos k JOIN cliente c USING (id_cliente)
SET k.fecha_retirada = NOW()
WHERE c.email = @email AND k.fecha_retirada IS NULL;
UPDATE cliente c SET c.bloqueado = TRUE, c.fecha_nacimiento = NULL
WHERE c.email = @email
AND EXISTS (SELECT 1 FROM pedido p WHERE p.id_cliente = c.id_cliente);
DELETE c FROM cliente c
WHERE c.email = @email
AND NOT EXISTS (SELECT 1 FROM pedido p WHERE p.id_cliente = c.id_cliente);
COMMIT;
```

## F.3 Ejemplo resuelto
Solicitud (10/12/2026). «Hola, soy Lucía Ejemplo Ficticia. Quiero saber qué datos míos tenéis y recibirlos en un archivo.»
Enviada desde lucia.ficticia@example.com; verificada con código.

Fichero generado (acceso_lucia.json):


```
{
"nombre": "Lucía",
```
NEWSantos · SAD RA7 · Jorge Moreno · 17


```
"apellidos": "Ejemplo Ficticia",
"email": "lucia.ficticia@example.com",
"fecha_nacimiento": "2000-05-14",
"pedidos": [
{
"evento": "Fiesta de Nochevieja",
"fecha_evento": "2026-12-31",
"tipo": "entrada",
"personas": 1,
"importe": 15.0,
"referencia_bizum": "BZ-FICT-0001",
"comprado": "2026-12-10 18:30:00"
}
],
"consentimientos": [
{
"finalidad": "comercial",
"fecha": "2026-12-10 18:30:00",
"version_politica": "1.0",
"origen": "compra_entrada",
"retirado": null
}
]
}
```
Asunto: Respuesta a tu solicitud de acceso y portabilidad

Hola, Lucía:

Te confirmamos que New-Santos trata tus datos. Adjuntamos el fichero acceso_lucia.json con tus datos identificativos, tu
compra para la Fiesta de Nochevieja y tu consentimiento comercial.

Para qué: gestionar tu compra, verificar tu edad y, porque lo autorizaste, enviarte publicidad. Bases: contrato, obligación
legal y consentimiento. Destinatarios: AWS, Google, entidades de pago y Administraciones cuando lo exija la ley.
Transferencias: posibles fuera del EEE con Data Privacy Framework o cláusulas contractuales tipo. Plazos: fecha de
nacimiento, 30 días tras el evento; compra, 6 años; publicidad, hasta que la retires o 2 años sin comprar. Origen: tú, en el
formulario de compra. No hay perfiles ni decisiones basadas en ellos.

Puedes pedir rectificación, supresión, limitación u oposición, retirar tu consentimiento y reclamar ante la AEPD.
Un saludo,

NEW-Santos · New.santos.derechos@gmail.com

NEWSantos · SAD RA7 · Jorge Moreno · 18

