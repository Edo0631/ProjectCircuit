/**
 * ============================================================================
 * ARCHIVO: js/data.js
 * DESCRIPCION: Base de datos academica con 3 unidades y 6 niveles.
 *
 * ESTRUCTURA DE CADA NIVEL:
 * - id / unitId: Identificadores fijos usados para guardar el avance (no cambiar).
 * - title / shortDesc: Titulo oficial del tema y resumen corto.
 * - theory: Explicacion del tema (paragraphs) y diagrama SVG (diagramSvg).
 * - formulas: Lista de formulas con nombre, expresion y descripcion.
 * - example: Problema resuelto con enunciado (problem), imagen (image) y pasos (steps).
 * - exercises: Lista de 4 ejercicios ("multiple" o "numeric") con respuesta,
 *   tolerancia, pista (hint) y procedimiento completo (procedure).
 * ============================================================================
 */

const CURRICULUM_DATA = {
  units: [
    /* ========================================================================
       UNIDAD 1: FUNDAMENTOS ELECTRICOS
       ======================================================================== */
    {
      id: 1,
      title: "Unidad 1: Fundamentos Electricos",
      description: "Magnitudes electricas basicas en corriente directa y su relacion matematica.",
      levels: [
        /* --------------------------------------------------------------------
           NIVEL 1
           -------------------------------------------------------------------- */
        {
          id: 1,
          unitId: 1,
          title: "Nivel 1: Voltaje, Corriente y Resistencia",
          shortDesc: "Conceptos fisicos fundamentales, unidades del Sistema Internacional y comportamiento basico.",
          theory: {
            heading: "Conceptos de Voltaje, Corriente y Resistencia",
            paragraphs: [
              "En esta seccion se debe explicar el concepto principal de voltaje (V), corriente (I) y resistencia (R) usando lenguaje claro y ejemplos sencillos.",
              "Agrega aqui las unidades de medida correspondientes: Voltios (V), Amperios (A) y Ohmios (Ohm)."
            ],
            diagramSvg: `
              <svg width="340" height="120" viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="30" width="280" height="60" rx="8" fill="none" stroke="#203943" stroke-width="3"/>
                <rect x="18" y="45" width="24" height="30" fill="#34515A" rx="4"/>
                <text x="30" y="65" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">V</text>
                <rect x="135" y="18" width="70" height="24" fill="#52717A" rx="4"/>
                <text x="170" y="34" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">R (Ohm)</text>
                <text x="170" y="108" fill="#203943" font-size="12" font-weight="bold" text-anchor="middle">Flujo de Corriente I (A) →</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Formula de ejemplo 1",
              expression: "X = Y + Z",
              description: "Descripcion breve de la formula y significado de sus variables."
            },
            {
              name: "Formula de ejemplo 2",
              expression: "A = B / C",
              description: "Descripcion breve de la segunda formula del tema."
            }
          ],
          example: {
            problem: "Problema de ejemplo para mostrar la estructura del Nivel 1.",
            // Ruta de la imagen del ejemplo resuelto (guardar imagen en assets/images/)
            image: `<img src="assets/images/nivel1_ejemplo.png" alt="Circuito de ejemplo Nivel 1">`,
            steps: [
              "Paso 1: Identificar datos.",
              "Paso 2: Aplicar formula.",
              "Paso 3: Sustituir valores.",
              "Paso 4: Obtener resultado."
            ]
          },
          exercises: [
            {
              id: "u1n1e1",
              type: "multiple",
              question: "Ejercicio de ejemplo opcion multiple (Nivel 1)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 1, // Posicion de la respuesta correcta (0=A, 1=B, 2=C, 3=D)
              hint: "Pista de ejemplo para el primer intento.",
              procedure: "Procedimiento de ejemplo explicando por que la Opcion B es correcta."
            },
            {
              id: "u1n1e2",
              type: "numeric",
              question: "Calcula 2 + 3",
              unit: "V",
              answer: 5,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "2 + 3 = 5."
            },
            {
              id: "u1n1e3",
              type: "multiple",
              question: "Segundo ejercicio de ejemplo opcion multiple (Nivel 1)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 0,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            },
            {
              id: "u1n1e4",
              type: "numeric",
              question: "Calcula 10 / 2",
              unit: "A",
              answer: 5,
              tolerance: 0.1,
              hint: "Divide 10 entre 2.",
              procedure: "10 / 2 = 5."
            }
          ]
        },

        /* --------------------------------------------------------------------
           NIVEL 2
           -------------------------------------------------------------------- */
        {
          id: 2,
          unitId: 1,
          title: "Nivel 2: Ley de Ohm y Potencia",
          shortDesc: "Calculo directo de voltaje, corriente, resistencia y consumo energetico en circuitos CD.",
          theory: {
            heading: "Ley de Ohm y Potencia Electrica",
            paragraphs: [
              "En esta seccion se debe explicar la relacion proporcional entre voltaje, corriente y resistencia establecida por la Ley de Ohm.",
              "Agrega aqui la definicion de potencia electrica (P) medida en Watts (W) y su relacion con la energia."
            ],
            diagramSvg: `
              <svg width="340" height="120" viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg">
                <circle cx="95" cy="60" r="42" fill="#203943"/>
                <text x="95" y="48" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">V</text>
                <line x1="65" y1="58" x2="125" y2="58" stroke="#91A9AD" stroke-width="2"/>
                <text x="80" y="78" fill="#E8EEEE" font-size="13" font-weight="bold" text-anchor="middle">I</text>
                <text x="110" y="78" fill="#E8EEEE" font-size="13" font-weight="bold" text-anchor="middle">R</text>
                <circle cx="245" cy="60" r="42" fill="#52717A"/>
                <text x="245" y="48" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">P</text>
                <line x1="215" y1="58" x2="275" y2="58" stroke="#E8EEEE" stroke-width="2"/>
                <text x="230" y="78" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">V</text>
                <text x="260" y="78" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">I</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Formula de ejemplo 1",
              expression: "X = Y + Z",
              description: "Descripcion breve de la formula."
            },
            {
              name: "Formula de ejemplo 2",
              expression: "P = V * I",
              description: "Descripcion breve de la segunda formula."
            }
          ],
          example: {
            problem: "Problema de ejemplo para mostrar la estructura del Nivel 2.",
            image: `<img src="assets/images/nivel2_ejemplo.png" alt="Circuito de ejemplo Nivel 2">`,
            steps: [
              "Paso 1: Identificar datos.",
              "Paso 2: Aplicar formula.",
              "Paso 3: Sustituir valores.",
              "Paso 4: Obtener resultado."
            ]
          },
          exercises: [
            {
              id: "u1n2e1",
              type: "numeric",
              question: "Calcula 2 + 3",
              unit: "A",
              answer: 5,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "2 + 3 = 5."
            },
            {
              id: "u1n2e2",
              type: "multiple",
              question: "Ejercicio de ejemplo opcion multiple (Nivel 2)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 1,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            },
            {
              id: "u1n2e3",
              type: "numeric",
              question: "Calcula 4 * 3",
              unit: "W",
              answer: 12,
              tolerance: 0.1,
              hint: "Multiplica ambos valores.",
              procedure: "4 * 3 = 12."
            },
            {
              id: "u1n2e4",
              type: "multiple",
              question: "Segundo ejercicio de ejemplo opcion multiple (Nivel 2)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 2,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            }
          ]
        }
      ]
    },

    /* ========================================================================
       UNIDAD 2: CIRCUITOS RESISTIVOS
       ======================================================================== */
    {
      id: 2,
      title: "Unidad 2: Circuitos Resistivos",
      description: "Reduccion de arreglos de resistores en serie y paralelo y calculo de magnitudes parciales.",
      levels: [
        /* --------------------------------------------------------------------
           NIVEL 3
           -------------------------------------------------------------------- */
        {
          id: 3,
          unitId: 2,
          title: "Nivel 3: Serie y Paralelo",
          shortDesc: "Calculo de resistencia equivalente en conexiones serie y paralelo.",
          theory: {
            heading: "Asociacion de Resistores en Serie y Paralelo",
            paragraphs: [
              "En esta seccion se debe explicar como se comportan la corriente y el voltaje en una conexion en serie frente a una conexion en paralelo.",
              "Detalla aqui el concepto de resistencia equivalente (Req) para simplificar circuitos."
            ],
            diagramSvg: `
              <svg width="340" height="110" viewBox="0 0 340 110" xmlns="http://www.w3.org/2000/svg">
                <text x="85" y="20" fill="#203943" font-size="12" font-weight="bold" text-anchor="middle">SERIE</text>
                <line x1="20" y1="55" x2="150" y2="55" stroke="#203943" stroke-width="3"/>
                <rect x="40" y="43" width="35" height="24" fill="#52717A" rx="3"/>
                <text x="57" y="59" fill="#FFF" font-size="11" text-anchor="middle">R1</text>
                <rect x="95" y="43" width="35" height="24" fill="#52717A" rx="3"/>
                <text x="112" y="59" fill="#FFF" font-size="11" text-anchor="middle">R2</text>

                <text x="255" y="20" fill="#203943" font-size="12" font-weight="bold" text-anchor="middle">PARALELO</text>
                <line x1="195" y1="55" x2="215" y2="55" stroke="#203943" stroke-width="3"/>
                <line x1="215" y1="35" x2="215" y2="80" stroke="#203943" stroke-width="3"/>
                <line x1="215" y1="35" x2="295" y2="35" stroke="#203943" stroke-width="3"/>
                <line x1="215" y1="80" x2="295" y2="80" stroke="#203943" stroke-width="3"/>
                <line x1="295" y1="35" x2="295" y2="80" stroke="#203943" stroke-width="3"/>
                <line x1="295" y1="55" x2="315" y2="55" stroke="#203943" stroke-width="3"/>
                <rect x="237" y="24" width="36" height="20" fill="#34515A" rx="3"/>
                <text x="255" y="38" fill="#FFF" font-size="10" text-anchor="middle">R1</text>
                <rect x="237" y="69" width="36" height="20" fill="#34515A" rx="3"/>
                <text x="255" y="83" fill="#FFF" font-size="10" text-anchor="middle">R2</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Formula de ejemplo 1",
              expression: "X = Y + Z",
              description: "Descripcion breve de la formula."
            },
            {
              name: "Formula de ejemplo 2",
              expression: "Req = R1 + R2",
              description: "Descripcion breve de la segunda formula."
            }
          ],
          example: {
            problem: "Problema de ejemplo para mostrar la estructura del Nivel 3.",
            image: `<img src="assets/images/nivel3_ejemplo.png" alt="Circuito de ejemplo Nivel 3">`,
            steps: [
              "Paso 1: Identificar datos.",
              "Paso 2: Aplicar formula.",
              "Paso 3: Sustituir valores.",
              "Paso 4: Obtener resultado."
            ]
          },
          exercises: [
            {
              id: "u2n3e1",
              type: "numeric",
              question: "Calcula 2 + 3",
              unit: "Ohm",
              answer: 5,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "2 + 3 = 5."
            },
            {
              id: "u2n3e2",
              type: "multiple",
              question: "Ejercicio de ejemplo opcion multiple (Nivel 3)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 1,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            },
            {
              id: "u2n3e3",
              type: "numeric",
              question: "Calcula 6 + 4",
              unit: "Ohm",
              answer: 10,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "6 + 4 = 10."
            },
            {
              id: "u2n3e4",
              type: "multiple",
              question: "Segundo ejercicio de ejemplo opcion multiple (Nivel 3)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 3,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            }
          ]
        },

        /* --------------------------------------------------------------------
           NIVEL 4
           -------------------------------------------------------------------- */
        {
          id: 4,
          unitId: 2,
          title: "Nivel 4: Divisores de Voltaje y Corriente",
          shortDesc: "Como se reparte la tension en serie y la corriente en paralelo en un circuito.",
          theory: {
            heading: "Divisores de Voltaje y Corriente",
            paragraphs: [
              "Cuando tienes resistencias en serie, la corriente es la misma en todas, pero el voltaje de la fuente se va repartiendo entre ellas. Si una resistencia es mas grande que otra, se queda con una mayor parte del voltaje total.",
              "En cambio, cuando la corriente llega a un nodo y se abre en ramas en paralelo, todas comparten el mismo voltaje pero la corriente se reparte al reves: pasa mas corriente por el camino con menor resistencia y menos por el de mayor resistencia.",
              "Si en un circuito aparecen varias ramas o combinaciones, siempre puedes ir simplificando poco a poco hasta dejar claro que parte se reparte y que parte ya conoces."
            ],
            diagramSvg: `
              <div style="display: flex; flex-wrap: wrap; gap: 2rem; justify-content: center; align-items: center; width: 100%; padding: 0.5rem 0;">
                <svg width="275" height="135" viewBox="0 0 275 135" xmlns="http://www.w3.org/2000/svg">
                  <text x="137" y="18" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">Voltaje en Serie (V total se reparte)</text>
                  
                  <rect x="14" y="50" width="26" height="50" fill="#203943" rx="4"/>
                  <text x="27" y="79" fill="#FFFFFF" font-size="11" font-weight="bold" text-anchor="middle">Vt</text>
                  
                  <line x1="27" y1="50" x2="27" y2="42" stroke="#203943" stroke-width="2.5"/>
                  <line x1="27" y1="42" x2="248" y2="42" stroke="#203943" stroke-width="2.5"/>
                  <line x1="248" y1="42" x2="248" y2="112" stroke="#203943" stroke-width="2.5"/>
                  <line x1="248" y1="112" x2="27" y2="112" stroke="#203943" stroke-width="2.5"/>
                  <line x1="27" y1="112" x2="27" y2="100" stroke="#203943" stroke-width="2.5"/>
                  
                  <rect x="66" y="31" width="58" height="22" fill="#34515A" rx="4"/>
                  <text x="95" y="46" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">R1 → V1</text>
                  
                  <rect x="156" y="31" width="58" height="22" fill="#52717A" rx="4"/>
                  <text x="185" y="46" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">R2 → V2</text>
                </svg>

                <svg width="275" height="135" viewBox="0 0 275 135" xmlns="http://www.w3.org/2000/svg">
                  <text x="137" y="18" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">Corriente en Paralelo (I total se reparte)</text>
                  
                  <line x1="16" y1="76" x2="78" y2="76" stroke="#203943" stroke-width="2.5"/>
                  <text x="46" y="64" fill="#203943" font-size="10.5" font-weight="bold" text-anchor="middle">It →</text>
                  <circle cx="78" cy="76" r="4" fill="#203943"/>
                  
                  <line x1="78" y1="76" x2="118" y2="48" stroke="#52717A" stroke-width="2"/>
                  <line x1="118" y1="48" x2="195" y2="48" stroke="#52717A" stroke-width="2"/>
                  <rect x="128" y="38" width="50" height="20" fill="#34515A" rx="4"/>
                  <text x="153" y="52" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">R1</text>
                  <text x="225" y="52" fill="#203943" font-size="10.5" font-weight="bold">→ I1</text>
                  
                  <line x1="78" y1="76" x2="118" y2="104" stroke="#52717A" stroke-width="2"/>
                  <line x1="118" y1="104" x2="195" y2="104" stroke="#52717A" stroke-width="2"/>
                  <rect x="128" y="94" width="50" height="20" fill="#52717A" rx="4"/>
                  <text x="153" y="108" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">R2</text>
                  <text x="225" y="108" fill="#203943" font-size="10.5" font-weight="bold">→ I2</text>
                </svg>
              </div>
            `
          },
          formulas: [
            {
              name: "Divisor de Voltaje (Serie)",
              expression: "Vx = Vtotal × (Rx / Rtotal)",
              description: "Para resistencias en serie: arriba va la resistencia donde quieres medir el voltaje (Rx)."
            },
            {
              name: "Divisor de Corriente (Rama 1)",
              expression: "I1 = Itotal × [R2 / (R1 + R2)]",
              description: "Para dos ramas en paralelo: arriba va la resistencia opuesta (R2)."
            },
            {
              name: "Divisor de Corriente (Rama 2)",
              expression: "I2 = Itotal × [R1 / (R1 + R2)]",
              description: "Para hallar I2 en dos ramas en paralelo: arriba va R1."
            }
          ],
          // Ejemplo con dos columnas: voltaje en serie y corriente en paralelo
          example: {
            problem: "Resolvamos ambos circuitos simples usando los mismos valores de resistencia (R1 = 2 Ω y R2 = 8 Ω): a la izquierda un Divisor de Voltaje con VT = 20 V, y a la derecha un Divisor de Corriente con IT = 10 A.",
            columns: [
              {
                title: "Divisor de Voltaje (Serie)",
                image: "img/u2-nivel4/nivel4-ejemplo-voltaje.png",
                imageAlt: "Circuito simple de divisor de voltaje con VT, R1 y R2",
                steps: [
                  "<strong>Paso 1:</strong> Como R1 (2 Ω) y R2 (8 Ω) estan en serie, sumamos la resistencia total: Rtotal = 2 + 8 = 10 Ω.",
                  "<strong>Paso 2:</strong> En serie va arriba la resistencia donde mides el voltaje. Para R1: V1 = 20 × (2 / 10) = 4 V.",
                  "<strong>Paso 3:</strong> Para R2: V2 = 20 × (8 / 10) = 16 V. R2 es mayor y se lleva mas voltaje; juntos suman 4 V + 16 V = 20 V."
                ]
              },
              {
                title: "Divisor de Corriente (Paralelo)",
                image: "img/u2-nivel4/nivel4-ejemplo-corriente.png",
                imageAlt: "Circuito simple de divisor de corriente con IT, R1 y R2",
                steps: [
                  "<strong>Paso 1:</strong> Ahora las mismas resistencias (R1 = 2 Ω y R2 = 8 Ω) estan en paralelo con una corriente total IT = 10 A.",
                  "<strong>Paso 2:</strong> En paralelo va arriba la resistencia opuesta. Para I1 (rama de 2 Ω) usamos R2 arriba: I1 = 10 × [8 / (2 + 8)] = 8 A.",
                  "<strong>Paso 3:</strong> Para I2 (rama de 8 Ω) usamos R1 arriba: I2 = 10 × [2 / (2 + 8)] = 2 A. Por R1 (menor resistencia) pasa mas corriente y suman 8 A + 2 A = 10 A."
                ]
              }
            ]
          },
          // Ejercicios del nivel 4 con sus diagramas en img/
          exercises: [
            {
              id: "u2n4e1",
              type: "numeric",
              question: "Observa el circuito de divisor de corriente (IT = 12 A, R1 = 3 Ω y R2 = 6 Ω). Calcula la corriente I1 (en A) que pasa por R1.",
              image: "img/u2-nivel4/nivel4-ej1.png",
              imageAlt: "Divisor de corriente del ejercicio 1 con IT igual a 12 A, R1 de 3 ohmios y R2 de 6 ohmios",
              unit: "A",
              answer: 8,
              tolerance: 0.05,
              hint: "En divisor de corriente va arriba la resistencia opuesta: I1 = 12 × [6 / (3 + 6)].",
              procedure: "I1 = 12 A × [6 / (3 + 6)] = 12 × (6 / 9) = 72 / 9 = 8 A."
            },
            {
              id: "u2n4e2",
              type: "numeric",
              question: "Observa el circuito de divisor de corriente (IT = 10 A, R1 = 4 Ω y R2 = 1 Ω). Calcula la corriente I2 (en A) que pasa por R2.",
              image: "img/u2-nivel4/nivel4-ej2.png",
              imageAlt: "Divisor de corriente del ejercicio 2 con IT igual a 10 A, R1 de 4 ohmios y R2 de 1 ohmio",
              unit: "A",
              answer: 8,
              tolerance: 0.05,
              hint: "Para hallar I2 pon R1 arriba en la fraccion: I2 = 10 × [4 / (4 + 1)].",
              procedure: "I2 = 10 A × [4 / (4 + 1)] = 10 × (4 / 5) = 40 / 5 = 8 A."
            },
            {
              id: "u2n4e3",
              type: "multiple",
              question: "Observa el circuito en serie del divisor de voltaje (VT = V1 + V2). ¿Como se reparte el voltaje total entre R1 y R2?",
              image: "img/u2-nivel4/nivel4-ej3.png",
              imageAlt: "Divisor de voltaje en serie del ejercicio 3 con fuente VT y resistencias R1 y R2",
              options: [
                "La resistencia de mayor valor se lleva mayor voltaje",
                "La resistencia de menor valor se lleva mayor voltaje",
                "Ambos resistores siempre tienen exactamente 0 V",
                "La corriente cambia en cada resistencia del circuito en serie"
              ],
              answer: 0,
              hint: "En serie la corriente I es la misma en ambos elementos y a mayor resistencia le toca mayor caida de voltaje.",
              procedure: "En un circuito en serie, la corriente I es igual en R1 y R2, y el voltaje se reparte proporcionalmente: a mayor resistencia, mayor voltaje."
            },
            {
              id: "u2n4e4",
              type: "numeric",
              question: "Observa el circuito de divisor de voltaje en serie (VT = 15 V, R1 = 3 Ω y R2 = 2 Ω). Calcula el voltaje V1 (en V) en R1.",
              image: "img/u2-nivel4/nivel4-ej4.png",
              imageAlt: "Divisor de voltaje del ejercicio 4 con VT igual a 15 V, R1 de 3 ohmios y R2 de 2 ohmios",
              unit: "V",
              answer: 9,
              tolerance: 0.05,
              hint: "Suma las resistencias en serie (3 + 2 = 5 Ω) y aplica V1 = 15 × (3 / 5).",
              procedure: "Rtotal = 3 + 2 = 5 Ω. Luego V1 = 15 V × (3 / 5) = 45 / 5 = 9 V."
            }
          ]
        }
      ]
    },

    /* ========================================================================
       UNIDAD 3: ANALISIS DE CIRCUITOS
       ======================================================================== */
    {
      id: 3,
      title: "Unidad 3: Analisis de Circuitos",
      description: "Leyes fundamentales de conservacion de carga y energia para resolver redes electricas.",
      levels: [
        /* --------------------------------------------------------------------
           NIVEL 5
           -------------------------------------------------------------------- */
        {
          id: 5,
          unitId: 3,
          title: "Nivel 5: Leyes de Kirchhoff",
          shortDesc: "Ley de Corrientes de Kirchhoff (nodos) y Ley de Voltajes de Kirchhoff (lazos).",
          theory: {
            heading: "Leyes de Kirchhoff (LCK y LVK)",
            paragraphs: [
              "En esta seccion se debe explicar la Ley de Corrientes de Kirchhoff (LCK) aplicada a nodos y la conservacion de la carga.",
              "Explica tambien la Ley de Voltajes de Kirchhoff (LVK) aplicada a trayectorias cerradas o mallas."
            ],
            diagramSvg: `
              <svg width="340" height="105" viewBox="0 0 340 105" xmlns="http://www.w3.org/2000/svg">
                <circle cx="90" cy="52" r="8" fill="#203943"/>
                <line x1="30" y1="52" x2="82" y2="52" stroke="#203943" stroke-width="3"/>
                <line x1="98" y1="25" x2="150" y2="25" stroke="#52717A" stroke-width="3"/>
                <line x1="98" y1="80" x2="150" y2="80" stroke="#52717A" stroke-width="3"/>
                <text x="55" y="42" fill="#203943" font-size="11" font-weight="bold">I1 →</text>
                <text x="125" y="18" fill="#34515A" font-size="11" font-weight="bold">→ I2</text>
                <text x="125" y="96" fill="#34515A" font-size="11" font-weight="bold">→ I3</text>
                <text x="245" y="45" fill="#203943" font-size="12" font-weight="bold" text-anchor="middle">LCK: I1 = I2 + I3</text>
                <text x="245" y="70" fill="#34515A" font-size="12" font-weight="bold" text-anchor="middle">LVK: Suma V = 0</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Formula de ejemplo 1",
              expression: "X = Y + Z",
              description: "Descripcion breve de la formula."
            },
            {
              name: "Formula de ejemplo 2",
              expression: "Suma V = 0",
              description: "Descripcion breve de la segunda formula."
            }
          ],
          example: {
            problem: "Problema de ejemplo para mostrar la estructura del Nivel 5.",
            image: `<img src="assets/images/nivel5_ejemplo.png" alt="Circuito de ejemplo Nivel 5">`,
            steps: [
              "Paso 1: Identificar datos.",
              "Paso 2: Aplicar formula.",
              "Paso 3: Sustituir valores.",
              "Paso 4: Obtener resultado."
            ]
          },
          exercises: [
            {
              id: "u3n5e1",
              type: "numeric",
              question: "Calcula 2 + 3",
              unit: "A",
              answer: 5,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "2 + 3 = 5."
            },
            {
              id: "u3n5e2",
              type: "multiple",
              question: "Ejercicio de ejemplo opcion multiple (Nivel 5)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 1,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            },
            {
              id: "u3n5e3",
              type: "numeric",
              question: "Calcula 9 - 4",
              unit: "V",
              answer: 5,
              tolerance: 0.1,
              hint: "Resta ambos valores.",
              procedure: "9 - 4 = 5."
            },
            {
              id: "u3n5e4",
              type: "multiple",
              question: "Segundo ejercicio de ejemplo opcion multiple (Nivel 5)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 2,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            }
          ]
        },

        /* --------------------------------------------------------------------
           NIVEL 6
           -------------------------------------------------------------------- */
        {
          id: 6,
          unitId: 3,
          title: "Nivel 6: Introduccion a Nodos y Mallas",
          shortDesc: "Conceptos basicos de voltaje nodal, nodo de referencia y ecuaciones de malla.",
          theory: {
            heading: "Analisis Sistematico por Nodos y Mallas",
            paragraphs: [
              "En esta seccion se debe explicar el metodo de voltajes nodales tomando un nodo de referencia (tierra, 0 V).",
              "Describe tambien los pasos generales para plantear corrientes de malla y resolver el sistema de ecuaciones."
            ],
            diagramSvg: `
              <svg width="340" height="105" viewBox="0 0 340 105" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="20" width="120" height="65" fill="none" stroke="#203943" stroke-width="2.5"/>
                <rect x="150" y="20" width="120" height="65" fill="none" stroke="#203943" stroke-width="2.5"/>
                <text x="90" y="57" fill="#34515A" font-size="12" font-weight="bold" text-anchor="middle">Malla I1 ↻</text>
                <text x="210" y="57" fill="#34515A" font-size="12" font-weight="bold" text-anchor="middle">Malla I2 ↻</text>
                <circle cx="150" cy="20" r="5" fill="#203943"/>
                <text x="150" y="13" fill="#203943" font-size="11" font-weight="bold" text-anchor="middle">Nodo V1</text>
                <text x="150" y="99" fill="#52717A" font-size="11" font-weight="bold" text-anchor="middle">Referencia GND (0 V)</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Formula de ejemplo 1",
              expression: "X = Y + Z",
              description: "Descripcion breve de la formula."
            },
            {
              name: "Formula de ejemplo 2",
              expression: "I = (Va - Vb) / R",
              description: "Descripcion breve de la segunda formula."
            }
          ],
          example: {
            problem: "Problema de ejemplo para mostrar la estructura del Nivel 6.",
            image: `<img src="assets/images/nivel6_ejemplo.png" alt="Circuito de ejemplo Nivel 6">`,
            steps: [
              "Paso 1: Identificar datos.",
              "Paso 2: Aplicar formula.",
              "Paso 3: Sustituir valores.",
              "Paso 4: Obtener resultado."
            ]
          },
          exercises: [
            {
              id: "u3n6e1",
              type: "multiple",
              question: "Ejercicio de ejemplo opcion multiple (Nivel 6)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 1,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            },
            {
              id: "u3n6e2",
              type: "numeric",
              question: "Calcula 2 + 3",
              unit: "A",
              answer: 5,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "2 + 3 = 5."
            },
            {
              id: "u3n6e3",
              type: "numeric",
              question: "Calcula 15 / 3",
              unit: "A",
              answer: 5,
              tolerance: 0.1,
              hint: "Divide 15 entre 3.",
              procedure: "15 / 3 = 5."
            },
            {
              id: "u3n6e4",
              type: "multiple",
              question: "Segundo ejercicio de ejemplo opcion multiple (Nivel 6)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 0,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            }
          ]
        }
      ]
    }
  ]
};