---
title: FraudOps Sim
author: Alva Vidal
description: Simulador educativo para practicar el análisis de alertas de fraude bancario y fintech en Perú, con 35 casos sintéticos, un laboratorio de reglas y un libro interactivo.
technologies: ["react", "javascript"]
status: "Completado"
---

# Practicar el análisis de fraude antes del primer turno

Una alerta de fraude no es una conclusión. Es el inicio de un trabajo: revisar al cliente, la operación y el rastro técnico, contrastar lo que cada fuente dice y tomar una decisión que se pueda defender. FraudOps Sim recrea ese turno con casos ficticios ambientados en Perú.

Es un proyecto de estudio. No usa datos de ninguna entidad ni reemplaza la experiencia en un área de fraude.

## El problema

Los conceptos se pueden leer: robo de cuenta, pruebas de tarjetas, cuentas mula, falsos positivos. Lo difícil es aplicarlos cuando las señales se contradicen. Bloquear de más frena a un cliente legítimo; aprobar de más deja pasar una pérdida. Ese criterio se entrena decidiendo, y los casos reales son confidenciales.

## Un caso, paso a paso

Un cliente de Piura, con operaciones habituales de unos S/ 210, intenta enviar S/ 3,800 desde su billetera a una cuenta creada ese mismo día.

<figure class="my-6 not-prose">
  <a href="/images/proyectos/fraudops/01-cabina.png" target="_blank" rel="noopener noreferrer" class="block">
    <img src="/images/proyectos/fraudops/01-cabina-movil.png" alt="Cabina del simulador con la cola de alertas, el resumen de una transferencia de S/ 3,800 con score 95, el gráfico de operaciones anteriores y los botones de decisión" class="w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:hidden dark:hidden" loading="lazy" />
    <img src="/images/proyectos/fraudops/01-cabina-movil-dark.png" alt="Cabina del simulador con la cola de alertas, el resumen de una transferencia de S/ 3,800 con score 95, el gráfico de operaciones anteriores y los botones de decisión" class="hidden w-full h-auto border-2 border-neutral-700 max-md:dark:block" loading="lazy" />
    <img src="/images/proyectos/fraudops/01-cabina.png" alt="Cabina del simulador con la cola de alertas, el resumen de una transferencia de S/ 3,800 con score 95, el gráfico de operaciones anteriores y los botones de decisión" class="hidden w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:block dark:md:hidden" loading="lazy" />
    <img src="/images/proyectos/fraudops/01-cabina-dark.png" alt="Cabina del simulador con la cola de alertas, el resumen de una transferencia de S/ 3,800 con score 95, el gráfico de operaciones anteriores y los botones de decisión" class="hidden w-full h-auto border-2 border-neutral-700 md:dark:block" loading="lazy" />
  </a>
  <figcaption class="mt-2 text-left text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"><span class="font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">La alerta</span> · Monto, dispositivo, red y verificación frente a lo habitual del cliente · datos ficticios.</figcaption>
</figure>

1. **Operación:** el monto equivale a 18 veces su ticket promedio.
2. **Rastro técnico:** la sesión usa un Android emulado y la red Tor, 12 minutos después de un cambio de número.
3. **Vínculos:** el mismo equipo entró a las cuentas de otros dos clientes.
4. **Investigación:** la operadora registra un reclamo por una reposición de SIM que el titular no reconoce.

<figure class="my-6 not-prose">
  <a href="/images/proyectos/fraudops/02-vinculos.png" target="_blank" rel="noopener noreferrer" class="block">
    <img src="/images/proyectos/fraudops/02-vinculos-movil.png" alt="Pestaña Vínculos con las cuentas que comparten dispositivo, dirección IP y destino con la operación investigada" class="w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:hidden dark:hidden" loading="lazy" />
    <img src="/images/proyectos/fraudops/02-vinculos-movil-dark.png" alt="Pestaña Vínculos con las cuentas que comparten dispositivo, dirección IP y destino con la operación investigada" class="hidden w-full h-auto border-2 border-neutral-700 max-md:dark:block" loading="lazy" />
    <img src="/images/proyectos/fraudops/02-vinculos.png" alt="Pestaña Vínculos con las cuentas que comparten dispositivo, dirección IP y destino con la operación investigada" class="hidden w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:block dark:md:hidden" loading="lazy" />
    <img src="/images/proyectos/fraudops/02-vinculos-dark.png" alt="Pestaña Vínculos con las cuentas que comparten dispositivo, dirección IP y destino con la operación investigada" class="hidden w-full h-auto border-2 border-neutral-700 md:dark:block" loading="lazy" />
  </a>
  <figcaption class="mt-2 text-left text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"><span class="font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">Los vínculos</span> · Qué otras cuentas comparten el equipo, la IP o el destino. Compartir un dato no prueba una relación · datos ficticios.</figcaption>
</figure>

Varias fuentes independientes apuntan a lo mismo: alguien tomó el control del número y de la billetera. Corresponde un bloqueo preventivo, con tipología de robo de cuenta (ATO). Después de decidir, el simulador muestra qué señales pesaban, qué límites tenía la evidencia y qué faltó hacer.

<figure class="my-6 not-prose">
  <a href="/images/proyectos/fraudops/03-debriefing.png" target="_blank" rel="noopener noreferrer" class="block">
    <img src="/images/proyectos/fraudops/03-debriefing-movil.png" alt="Resultado del caso con la decisión tomada, el dinero protegido, las señales a favor y en contra y la explicación de la evidencia" class="w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:hidden dark:hidden" loading="lazy" />
    <img src="/images/proyectos/fraudops/03-debriefing-movil-dark.png" alt="Resultado del caso con la decisión tomada, el dinero protegido, las señales a favor y en contra y la explicación de la evidencia" class="hidden w-full h-auto border-2 border-neutral-700 max-md:dark:block" loading="lazy" />
    <img src="/images/proyectos/fraudops/03-debriefing.png" alt="Resultado del caso con la decisión tomada, el dinero protegido, las señales a favor y en contra y la explicación de la evidencia" class="hidden w-full h-auto border-2 border-neutral-900 dark:border-neutral-700 md:block dark:md:hidden" loading="lazy" />
    <img src="/images/proyectos/fraudops/03-debriefing-dark.png" alt="Resultado del caso con la decisión tomada, el dinero protegido, las señales a favor y en contra y la explicación de la evidencia" class="hidden w-full h-auto border-2 border-neutral-700 md:dark:block" loading="lazy" />
  </a>
  <figcaption class="mt-2 text-left text-xs leading-relaxed text-neutral-500 dark:text-neutral-400"><span class="font-bold uppercase tracking-wider text-orange-800 dark:text-orange-300">El resultado</span> · La decisión comparada con la esperada y cómo ponderar la evidencia · datos ficticios.</figcaption>
</figure>

## Qué incluye

- **Cabina:** 35 casos en tres niveles. Son 20 fraudes y 15 operaciones legítimas, para que bloquear todo no funcione.
- **Laboratorio de reglas:** 200 transacciones y cuatro controles para ajustar un motor de bloqueo. Con la calibración inicial, detiene 30 de 56 fraudes y frena 2 operaciones legítimas; al mover los controles se ve qué se gana y qué se pierde.
- **Libro interactivo:** 13 capítulos con preguntas, un caso guiado y repaso espaciado, además de un glosario de 93 conceptos.

## Decisiones de diseño

- **La palabra del cliente es evidencia, no la verdad.** Cada declaración se contrasta con el canal registrado y con una fuente técnica o del comercio.
- **El score orienta, no decide.** Las pruebas comprueban que ningún umbral resuelve por sí solo los casos.
- **Menos ayuda en cada nivel.** El primero explica los pasos y colorea las señales; el último deja la lectura a cargo de quien analiza.

## Límites

- Los scores, umbrales y tiempos son didácticos, no los de una entidad real.
- El libro cita normas peruanas con su fuente, pero ninguna persona con formación legal ha validado el contenido.
- Las marcas y comercios aparecen solo para dar contexto. No hay relación con ellos.

## Tecnología

React construye la interfaz y Vite genera un único archivo HTML que funciona sin conexión. La lógica de fraude está separada de la pantalla y la respaldan 300 pruebas automáticas. El progreso se guarda en el navegador. Lo desarrollé con asistencia de herramientas de IA.
