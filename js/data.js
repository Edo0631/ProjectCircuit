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
          shortDesc: "Herramientas rapidas para hallar tensiones en serie y corrientes en paralelo.",
          theory: {
            heading: "Reglas de Division de Voltaje y Corriente",
            paragraphs: [
              "En esta seccion se debe explicar como repartir el voltaje total entre resistencias en serie mediante el divisor de voltaje.",
              "Explica tambien como calcular la corriente de una rama en paralelo usando el divisor de corriente."
            ],
            diagramSvg: `
              <svg width="340" height="100" viewBox="0 0 340 100" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="15" width="260" height="70" rx="8" fill="#E8EEEE" stroke="#52717A" stroke-width="2"/>
                <text x="170" y="42" fill="#203943" font-size="13" font-weight="bold" text-anchor="middle">Divisor de Voltaje: Vx = Vt * (Rx / Req)</text>
                <text x="170" y="68" fill="#34515A" font-size="13" font-weight="bold" text-anchor="middle">Divisor de Corriente: I1 = It * (R2 / (R1 + R2))</text>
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
              expression: "Vx = Vt * (Rx / Rt)",
              description: "Descripcion breve de la segunda formula."
            }
          ],
          example: {
            problem: "Problema de ejemplo para mostrar la estructura del Nivel 4.",
            image: `<img src="assets/images/nivel4_ejemplo.png" alt="Circuito de ejemplo Nivel 4">`,
            steps: [
              "Paso 1: Identificar datos.",
              "Paso 2: Aplicar formula.",
              "Paso 3: Sustituir valores.",
              "Paso 4: Obtener resultado."
            ]
          },
          exercises: [
            {
              id: "u2n4e1",
              type: "numeric",
              question: "Calcula 2 + 3",
              unit: "V",
              answer: 5,
              tolerance: 0.1,
              hint: "Suma ambos valores.",
              procedure: "2 + 3 = 5."
            },
            {
              id: "u2n4e2",
              type: "numeric",
              question: "Calcula 8 - 3",
              unit: "V",
              answer: 5,
              tolerance: 0.1,
              hint: "Resta ambos valores.",
              procedure: "8 - 3 = 5."
            },
            {
              id: "u2n4e3",
              type: "multiple",
              question: "Ejercicio de ejemplo opcion multiple (Nivel 4)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 1,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
            },
            {
              id: "u2n4e4",
              type: "multiple",
              question: "Segundo ejercicio de ejemplo opcion multiple (Nivel 4)",
              options: ["Opcion A", "Opcion B", "Opcion C", "Opcion D"],
              answer: 0,
              hint: "Pista de ejemplo.",
              procedure: "Procedimiento de ejemplo."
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