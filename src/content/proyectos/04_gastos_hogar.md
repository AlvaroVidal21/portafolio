---
title: GastosHogar
author: Alva Vidal
description: Bot de Telegram y aplicación web que convierten mensajes, notas de voz y fotos de boletas en gastos listos para confirmar, con IA local y revisión humana antes de guardar.
technologies: ["python", "telegram", "llamacpp", "fastapi", "postgres", "sql"]
status: "En progreso"
---

# Registrar un gasto con un mensaje de Telegram

«Hoy gasté 18 soles en pasajes y 32.50 en la farmacia.» Con ese mensaje, el bot reconoce dos gastos, les pone fecha, importe y categoría, y pregunta si los guarda. El bot no registra nada hasta que una persona lo confirma.

## El problema

El control de gastos de un hogar suele abandonarse por cansancio: abrir una aplicación y llenar un formulario por cada compra toma demasiado. GastosHogar lleva el registro al lugar donde la familia ya conversa, y deja a la IA el trabajo de ordenar los datos.

## Una conversación con el bot

<figure class="my-6 not-prose">
  <a href="/images/proyectos/gastos-hogar/01-telegram.png" target="_blank" rel="noopener noreferrer" class="block">
    <img src="/images/proyectos/gastos-hogar/01-telegram-movil.png" alt="Conversación con el bot: un mensaje con dos gastos, la propuesta separada por importe, fecha y categoría, la corrección de una descripción con botones y la confirmación final" class="w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:hidden dark:hidden" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/01-telegram-movil-dark.png" alt="Conversación con el bot: un mensaje con dos gastos, la propuesta separada por importe, fecha y categoría, la corrección de una descripción con botones y la confirmación final" class="hidden w-full h-auto border-2 border-neutral-700 max-md:dark:block" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/01-telegram.png" alt="Conversación con el bot: un mensaje con dos gastos, la propuesta separada por importe, fecha y categoría, la corrección de una descripción con botones y la confirmación final" class="hidden w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:block dark:md:hidden" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/01-telegram-dark.png" alt="Conversación con el bot: un mensaje con dos gastos, la propuesta separada por importe, fecha y categoría, la corrección de una descripción con botones y la confirmación final" class="hidden w-full h-auto border-2 border-neutral-700 md:dark:block" loading="lazy" />
  </a>
  <figcaption class="mt-2 text-left text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"><span class="font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">Telegram</span> · Respuestas reales del bot y de un modelo local, con datos ficticios. El aspecto del chat es una recreación.</figcaption>
</figure>

1. **Interpreta:** separa los gastos del mensaje y muestra de qué fragmento sacó cada dato.
2. **Corrige:** los botones permiten cambiar importe, fecha, descripción o categoría. Lo que escribe la persona se guarda tal cual, sin pasar otra vez por la IA.
3. **Confirma:** recién entonces los gastos se guardan, todos juntos en una sola operación.

El bot también responde el saldo y los últimos gastos, acepta notas de voz y fotos de boletas, y solo atiende en chats privados a las personas autorizadas.

## Cómo se usa la IA

- **Texto, en el equipo primero.** Un modelo abierto (Qwen 3.5) corre con llama.cpp en la propia computadora, sin tarjeta gráfica. En la web, las listas de varios productos pueden ir a un proveedor externo; también se puede elegir siempre el modelo local.
- **Voz, transcrita en local.** El audio se convierte en texto en el equipo y después sigue el mismo camino que un mensaje.
- **Fotos, con un modelo externo con visión.** El modelo local no lee imágenes, así que la boleta sale del equipo y el bot lo avisa.
- **Respaldo con aviso.** Si el modelo local falla, el bot prueba otros proveedores en orden y avisa que el gasto salió del equipo. Ese permiso se puede revocar.
- **Acceso para agentes.** Un servidor MCP permite que un asistente de IA consulte el saldo o registre movimientos. Pasa por las mismas validaciones de la aplicación.

## La IA propone, la persona decide

La misma revisión existe en la aplicación web. Si falta un dato, el gasto queda pendiente y no afecta el saldo hasta completarlo.

<figure class="my-6 not-prose">
  <a href="/images/proyectos/gastos-hogar/02-revision.png" target="_blank" rel="noopener noreferrer" class="block">
    <img src="/images/proyectos/gastos-hogar/02-revision-movil.png" alt="Pantalla web de revisión con dos gastos interpretados, su total y los botones para revisar, descartar o guardar" class="w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:hidden dark:hidden" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/02-revision-movil-dark.png" alt="Pantalla web de revisión con dos gastos interpretados, su total y los botones para revisar, descartar o guardar" class="hidden w-full h-auto border-2 border-neutral-700 max-md:dark:block" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/02-revision.png" alt="Pantalla web de revisión con dos gastos interpretados, su total y los botones para revisar, descartar o guardar" class="hidden w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:block dark:md:hidden" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/02-revision-dark.png" alt="Pantalla web de revisión con dos gastos interpretados, su total y los botones para revisar, descartar o guardar" class="hidden w-full h-auto border-2 border-neutral-700 md:dark:block" loading="lazy" />
  </a>
  <figcaption class="mt-2 text-left text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"><span class="font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">Revisión</span> · Dos gastos interpretados desde una sola frase, antes de guardarse · datos ficticios.</figcaption>
</figure>

<figure class="my-6 not-prose">
  <a href="/images/proyectos/gastos-hogar/03-resumen.png" target="_blank" rel="noopener noreferrer" class="block">
    <img src="/images/proyectos/gastos-hogar/03-resumen-movil.png" alt="Resumen del hogar con el saldo calculado, accesos para registrar gastos e ingresos y la tabla de movimientos recientes" class="w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:hidden dark:hidden" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/03-resumen-movil-dark.png" alt="Resumen del hogar con el saldo calculado, accesos para registrar gastos e ingresos y la tabla de movimientos recientes" class="hidden w-full h-auto border-2 border-neutral-700 max-md:dark:block" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/03-resumen.png" alt="Resumen del hogar con el saldo calculado, accesos para registrar gastos e ingresos y la tabla de movimientos recientes" class="hidden w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:block dark:md:hidden" loading="lazy" />
    <img src="/images/proyectos/gastos-hogar/03-resumen-dark.png" alt="Resumen del hogar con el saldo calculado, accesos para registrar gastos e ingresos y la tabla de movimientos recientes" class="hidden w-full h-auto border-2 border-neutral-700 md:dark:block" loading="lazy" />
  </a>
  <figcaption class="mt-2 text-left text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"><span class="font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">Resumen</span> · Lo confirmado en Telegram aparece en la web, porque ambos usan la misma base · datos ficticios.</figcaption>
</figure>

## Límites

- El modelo se equivoca: por eso muestra el fragmento original y pide confirmación.
- Los proveedores externos reciben la foto o el texto que se les envía; el resto de los datos del hogar permanece en el equipo.
- Está en desarrollo y pensado para un solo hogar, no como servicio público.

## Tecnología

Python, FastAPI y PostgreSQL, con SQL directo mediante asyncpg. El bot consulta los mensajes de Telegram por long polling, así que no necesita un servidor expuesto a internet. llama.cpp ejecuta el modelo local.
