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
          shortDesc: "Calculo de resistencia equivalente y resistencias incognitas en arreglos serie y paralelo.",
          theory: {
            heading: "Asociacion de Resistores en Serie y Paralelo",
            paragraphs: [
              "En una conexion en serie, los resistores se conectan uno tras otro formando un unico camino para la corriente. Por eso, la corriente es exactamente la misma en todos los elementos, mientras que la resistencia total aumenta al sumarse cada oposicion al paso de electrones.",
              "En una conexion en paralelo, todos los resistores comparten los mismos dos nodos, asi que reciben exactamente el mismo voltaje. Al existir varios caminos disponibles, la corriente se divide y la resistencia equivalente siempre resulta menor que la resistencia mas pequena del grupo.",
              "Cuando un circuito incluye una fuente de voltaje VT y conocemos la corriente total IT, podemos hallar la resistencia equivalente (Req = VT / IT) y despejar cualquier resistencia incognita del arreglo."
            ],
            diagramSvg: `
              <div style="display: flex; flex-wrap: wrap; gap: 2rem; justify-content: center; align-items: center; width: 100%; padding: 0.5rem 0;">
                <svg width="275" height="125" viewBox="0 0 275 125" xmlns="http://www.w3.org/2000/svg">
                  <text x="137" y="18" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">Conexion en Serie (Misma Corriente)</text>
                  <line x1="25" y1="65" x2="250" y2="65" stroke="#203943" stroke-width="2.5"/>
                  <circle cx="25" cy="65" r="4" fill="#203943"/>
                  <circle cx="250" cy="65" r="4" fill="#203943"/>
                  <rect x="65" y="53" width="54" height="24" fill="#34515A" rx="4"/>
                  <text x="92" y="69" fill="#FFFFFF" font-size="11" font-weight="bold" text-anchor="middle">R1</text>
                  <rect x="155" y="53" width="54" height="24" fill="#52717A" rx="4"/>
                  <text x="182" y="69" fill="#FFFFFF" font-size="11" font-weight="bold" text-anchor="middle">R2</text>
                  <text x="137" y="104" fill="#34515A" font-size="10.5" font-weight="bold" text-anchor="middle">Req = R1 + R2</text>
                </svg>

                <svg width="275" height="125" viewBox="0 0 275 125" xmlns="http://www.w3.org/2000/svg">
                  <text x="137" y="18" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">Conexion en Paralelo (Mismo Voltaje)</text>
                  <line x1="30" y1="65" x2="75" y2="65" stroke="#203943" stroke-width="2.5"/>
                  <line x1="75" y1="40" x2="75" y2="90" stroke="#203943" stroke-width="2.5"/>
                  <line x1="75" y1="40" x2="200" y2="40" stroke="#203943" stroke-width="2.5"/>
                  <line x1="75" y1="90" x2="200" y2="90" stroke="#203943" stroke-width="2.5"/>
                  <line x1="200" y1="40" x2="200" y2="90" stroke="#203943" stroke-width="2.5"/>
                  <line x1="200" y1="65" x2="245" y2="65" stroke="#203943" stroke-width="2.5"/>
                  <circle cx="30" cy="65" r="4" fill="#203943"/>
                  <circle cx="245" cy="65" r="4" fill="#203943"/>
                  <rect x="110" y="29" width="54" height="22" fill="#34515A" rx="4"/>
                  <text x="137" y="44" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">R1</text>
                  <rect x="110" y="79" width="54" height="22" fill="#52717A" rx="4"/>
                  <text x="137" y="94" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">R2</text>
                  <text x="137" y="116" fill="#34515A" font-size="10.5" font-weight="bold" text-anchor="middle">Req = (R1 × R2) / (R1 + R2)</text>
                </svg>
              </div>
            `
          },
          formulas: [
            {
              name: "Resistencia Equivalente en Serie",
              expression: "Req = R1 + R2 + ... + Rn",
              description: "En serie se suman directamente todas las resistencias; la corriente es igual en cada una."
            },
            {
              name: "Dos Resistencias en Paralelo",
              expression: "Req = (R1 × R2) / (R1 + R2)",
              description: "Producto sobre suma: formula rapida cuando tienes exactamente dos ramas en paralelo."
            },
            {
              name: "Paralelo General (n Ramas)",
              expression: "1 / Req = 1/R1 + 1/R2 + ... + 1/Rn",
              description: "El inverso de la resistencia equivalente es la suma de los inversos de cada rama."
            }
          ],
          example: {
            problem: "Calculemos la resistencia incognita R3 en dos circuitos alimentados por fuentes de CD: a la izquierda un lazo en serie con VT = 30 V e IT = 2 A (R1 = 4 Ω, R2 = 6 Ω), y a la derecha tres ramas en paralelo con VT = 12 V e IT = 12 A (R1 = 6 Ω, R2 = 3 Ω).",
            columns: [
              {
                title: "Circuito en Serie (VT = 30 V, IT = 2 A)",
                image: "img/u2-nivel3/nivel3-ejemplo-serie.png",
                imageAlt: "Ejemplo de resistencias en serie con fuente VT de 30 V, R1 de 4 ohmios, R2 de 6 ohmios y R3 incognita",
                steps: [
                  "<strong>Paso 1:</strong> Calculamos la resistencia total del circuito con Ley de Ohm: Req = VT / IT = 30 V / 2 A = 15 Ω.",
                  "<strong>Paso 2:</strong> En serie, la resistencia equivalente es la suma de todas: 15 Ω = 4 Ω + 6 Ω + R3.",
                  "<strong>Paso 3:</strong> Despejamos R3: R3 = 15 Ω - 10 Ω = 5 Ω."
                ]
              },
              {
                title: "Circuito en Paralelo (VT = 12 V, IT = 12 A)",
                image: "img/u2-nivel3/nivel3-ejemplo-paralelo.png",
                imageAlt: "Ejemplo de resistencias en paralelo con fuente VT de 12 V, R1 de 6 ohmios, R2 de 3 ohmios y R3 incognita",
                steps: [
                  "<strong>Paso 1:</strong> Calculamos la resistencia equivalente total: Req = VT / IT = 12 V / 12 A = 1 Ω.",
                  "<strong>Paso 2:</strong> Aplicamos la suma de inversos: 1/1 = 1/6 + 1/3 + 1/R3 → 1 = 1/2 + 1/R3.",
                  "<strong>Paso 3:</strong> Despejamos: 1/R3 = 1 - 1/2 = 1/2, por lo tanto R3 = 2 Ω."
                ]
              }
            ]
          },
          exercises: [
            {
              id: "u2n3e1",
              type: "numeric",
              question: "Observa el circuito en serie alimentado por VT = 48 V, por el cual circula una corriente total IT = 2 A. Si R1 = 5 Ω y R2 = 10 Ω, calcula el valor de R3 (en Ω).",
              image: "img/u2-nivel3/nivel3-ej1.png",
              imageAlt: "Circuito en serie del ejercicio 1 con fuente VT de 48 V, R1 de 5 ohmios, R2 de 10 ohmios y R3 incognita",
              unit: "Ohm",
              answer: 9,
              tolerance: 0.05,
              hint: "Primero halla Req = VT / IT = 48 / 2 = 24 Ω. Luego resta R1 y R2 para obtener R3.",
              procedure: "1) Req = 48 V / 2 A = 24 Ω. 2) En serie: 5 + 10 + R3 = 24 Ω → R3 = 24 - 15 = 9 Ω."
            },
            {
              id: "u2n3e2",
              type: "numeric",
              question: "Observa el circuito en paralelo conectado a VT = 24 V que entrega una corriente total IT = 12 A. Si R1 = 12 Ω y R2 = 4 Ω, calcula el valor de R3 (en Ω).",
              image: "img/u2-nivel3/nivel3-ej2.png",
              imageAlt: "Circuito en paralelo del ejercicio 2 con fuente VT de 24 V, R1 de 12 ohmios, R2 de 4 ohmios y R3 incognita",
              unit: "Ohm",
              answer: 6,
              tolerance: 0.05,
              hint: "Calcula Req = 24 / 12 = 2 Ω y sustituye en 1/Req = 1/R1 + 1/R2 + 1/R3.",
              procedure: "1) Req = 24 V / 12 A = 2 Ω. 2) 1/2 = 1/12 + 1/4 + 1/R3 → 6/12 = 4/12 + 1/R3 → 1/R3 = 2/12 = 1/6 → R3 = 6 Ω."
            },
            {
              id: "u2n3e3",
              type: "multiple",
              question: "Observa el circuito en paralelo conectado a la fuente VT = 12 V. ¿Como se comportan el voltaje y la corriente en R1 y R2?",
              image: "img/u2-nivel3/nivel3-ej3.png",
              imageAlt: "Circuito en paralelo del ejercicio 3 conectado a fuente VT de 12 V con ramas R1 y R2",
              options: [
                "Ambas resistencias tienen el mismo voltaje (12 V), pero la corriente se divide entre las ramas",
                "Ambas resistencias tienen exactamente la misma corriente, pero distinto voltaje",
                "La resistencia equivalente siempre es mayor que la suma R1 + R2",
                "Si se desconecta R2, deja de circular corriente por R1"
              ],
              answer: 0,
              hint: "Recuerda que en paralelo todos los elementos estan conectados a los mismos dos nodos de la fuente.",
              procedure: "En paralelo, todos los componentes comparten los mismos nodos, por lo que tienen el mismo voltaje (12 V) y la corriente total se reparte entre cada rama."
            },
            {
              id: "u2n3e4",
              type: "numeric",
              question: "Observa el circuito mixto alimentado por VT = 27 V con una corriente total IT = 3 A. Si R1 = 4 Ω, R2 = 6 Ω y R3 = 6 Ω, calcula el valor de R4 (en Ω).",
              image: "img/u2-nivel3/nivel3-ej4.png",
              imageAlt: "Circuito mixto del ejercicio 4 con fuente VT de 27 V, R1 de 4 ohmios, R2 de 6 ohmios, R3 de 6 ohmios y R4 incognita",
              unit: "Ohm",
              answer: 2,
              tolerance: 0.05,
              hint: "1) Halla Req = 27 / 3 = 9 Ω. 2) Reduce el paralelo R2 || R3 = 3 Ω. 3) Despeja R4 en la malla en serie: 4 + 3 + R4 = 9 Ω.",
              procedure: "1) Req = 27 V / 3 A = 9 Ω. 2) Paralelo R2 || R3: Rp = (6 × 6) / (6 + 6) = 3 Ω. 3) Serie total: 4 + 3 + R4 = 9 Ω → R4 = 9 - 7 = 2 Ω."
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
           NIVEL 6: INTRODUCCION A NODOS Y MALLAS
           -------------------------------------------------------------------- */
        {
          id: 6,
          unitId: 3,
          title: "Nivel 6: Introduccion a Nodos y Mallas",
          shortDesc: "Como identificar nodos y mallas, plantear sus ecuaciones y resolver circuitos paso a paso.",
          // Seccion 1: Explicacion simple y dos diagramas separados (uno para Nodos y otro para Mallas)
          theory: {
            heading: "Como identificar Nodos y Mallas en un circuito",
            paragraphs: [
              "<strong>1. Que es un Nodo y cuando usar Analisis de Nodos:</strong> Un nodo es un punto donde se unen dos o mas cables o componentes. Para analizar por nodos, elegimos el cable de abajo como <strong>Referencia GND (0 V)</strong> y marcamos los puntos principales de arriba (Nodo V1, Nodo V2). Es el metodo mas rapido cuando tenemos fuentes de corriente o varias ramas conectadas en paralelo.",
              "<strong>2. Que es una Malla y cuando usar Analisis de Mallas:</strong> Una malla es cada cuadro o camino cerrado dentro del circuito que no tiene otros caminos adentro. A cada ventana cerrada le asignamos una corriente girando en sentido horario (Malla I1, Malla I2). Es el metodo ideal cuando el circuito tiene varias ventanas cerradas con fuentes de voltaje.",
              "<strong>Regla rapida para identificarlos:</strong> Si cuentas los puntos de union superiores respecto a tierra, estas viendo <strong>Nodos</strong> (calculas voltajes V1, V2). Si cuentas las ventanas cerradas del dibujo, estas viendo <strong>Mallas</strong> (calculas corrientes I1, I2)."
            ],
            diagramSvg: `
              <div style="display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; align-items: center; width: 100%; padding: 0.4rem 0;">
                <svg width="260" height="115" viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">
                  <text x="130" y="15" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">Circuito por Nodos (Puntos de union)</text>
                  <rect x="30" y="34" width="200" height="58" fill="none" stroke="#203943" stroke-width="2.5"/>
                  <line x1="130" y1="34" x2="130" y2="92" stroke="#203943" stroke-width="2.5"/>
                  <circle cx="80" cy="34" r="5" fill="#203943"/>
                  <text x="80" y="27" fill="#203943" font-size="11" font-weight="bold" text-anchor="middle">Nodo V1</text>
                  <circle cx="180" cy="34" r="5" fill="#203943"/>
                  <text x="180" y="27" fill="#203943" font-size="11" font-weight="bold" text-anchor="middle">Nodo V2</text>
                  <text x="130" y="107" fill="#52717A" font-size="11" font-weight="bold" text-anchor="middle">Referencia GND (0 V)</text>
                </svg>

                <svg width="260" height="115" viewBox="0 0 260 115" xmlns="http://www.w3.org/2000/svg">
                  <text x="130" y="15" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">Circuito por Mallas (Ventanas cerradas)</text>
                  <rect x="30" y="34" width="100" height="58" fill="none" stroke="#203943" stroke-width="2.5"/>
                  <rect x="130" y="34" width="100" height="58" fill="none" stroke="#203943" stroke-width="2.5"/>
                  <text x="80" y="67" fill="#34515A" font-size="12" font-weight="bold" text-anchor="middle">Malla I1 ↻</text>
                  <text x="180" y="67" fill="#34515A" font-size="12" font-weight="bold" text-anchor="middle">Malla I2 ↻</text>
                  <text x="130" y="107" fill="#52717A" font-size="11" font-weight="bold" text-anchor="middle">2 trayectorias cerradas</text>
                </svg>
              </div>
            `
          },
          // Seccion 2: 4 formulas cortas (2 de Mallas y 2 de Nodos)
          formulas: [
            {
              name: "Mallas - Ley de Voltajes (LVK)",
              expression: "Suma V = 0",
              description: "En cualquier trayectoria cerrada (malla), la suma de todos los voltajes de fuentes y resistencias es igual a cero."
            },
            {
              name: "Mallas - Voltaje en resistencia",
              expression: "VR = R * I",
              description: "Multiplica la resistencia por la corriente de su malla. Si la resistencia esta entre dos mallas, se usa la resta de ambas corrientes (I1 - I2)."
            },
            {
              name: "Nodos - Ley de Corrientes (LCK)",
              expression: "Suma I_entran = Suma I_salen",
              description: "Se aplica en cada nodo principal: la suma de las corrientes que entran al punto debe ser igual a las que salen."
            },
            {
              name: "Nodos - Corriente en una rama",
              expression: "I = (Va - Vb) / R",
              description: "Para hallar la corriente entre dos nodos, resta el voltaje del nodo de salida menos el de llegada y divide entre la resistencia."
            }
          ],
          // Seccion 3: Ejemplo guiado paso a paso con ambas imagenes
          example: {
            problem: "Observa ambos circuitos de ejemplo (3 Mallas y 3 Nodos). A continuacion se explica paso a paso como plantear todas sus ecuaciones usando solo los nombres de los componentes y las formulas, hasta dejar listo el sistema de ecuaciones para meterlo en la calculadora.",
            columns: [
              {
                title: "Planteamiento en Circuito de 3 Mallas (LVK)",
                image: "img/u2-nivel6/AnalisisMallas.png",
                imageAlt: "Circuito de 3 mallas con V1 y resistencias R1 a R6",
                steps: [
                  "<strong>Paso 1 (Identificar corrientes):</strong> Tenemos 3 ventanas cerradas, asi que dibujamos 3 corrientes en sentido horario: I1 (Malla 1), I2 (Malla 2) e I3 (Malla 3).",
                  "<strong>Paso 2 (Malla 1 con LVK):</strong> Recorremos la primera ventana: +V1 - VR1 - VR2 = 0. Sustituimos cada voltaje usando V = I * R (como R2 esta entre Malla 1 y Malla 2, usamos I1 - I2): <strong>V1 - R1*I1 - R2*(I1 - I2) = 0</strong>.",
                  "<strong>Paso 3 (Malla 2 con LVK):</strong> Recorremos la ventana del centro (aqui no hay fuente): -VR2 - VR3 - VR4 = 0. Sustituimos por I * R (R2 se comparte con I1 y R4 se comparte con I3): <strong>-R2*(I2 - I1) - R3*I2 - R4*(I2 - I3) = 0</strong>.",
                  "<strong>Paso 4 (Malla 3 con LVK):</strong> Recorremos la tercera ventana: -VR4 - VR5 - VR6 = 0. Sustituimos por I * R (R4 se comparte con I2): <strong>-R4*(I3 - I2) - R5*I3 - R6*I3 = 0</strong>.",
                  "<strong>Paso 5 (Sistema listo para calculadora):</strong> Agrupamos los terminos de I1, I2 e I3 en las 3 ecuaciones: <br>1) (R1 + R2)*I1 - R2*I2 + 0*I3 = V1 <br>2) -R2*I1 + (R2 + R3 + R4)*I2 - R4*I3 = 0 <br>3) 0*I1 - R4*I2 + (R4 + R5 + R6)*I3 = 0 <br>Con este sistema de 3x3 ya solo sustituyes los valores de tus resistencias y fuente, lo metes en la calculadora en modo ecuaciones y te entrega directo los valores de I1, I2 e I3."
                ]
              },
              {
                title: "Planteamiento en Circuito de 3 Nodos (LCK)",
                image: "img/u2-nivel6/AnalisisNodos.png",
                imageAlt: "Circuito de 3 nodos con fuente V1 y resistencias R1 a R5",
                steps: [
                  "<strong>Paso 1 (Identificar nodos y referencia):</strong> Marcamos el cable de abajo como Referencia (0 V) y ubicamos los 3 puntos superiores: Nodo 1 (V1_nodo), Nodo 2 (V2) y Nodo 3 (V3).",
                  "<strong>Paso 2 (LCK en Nodo 1):</strong> Aplicamos suma de corrientes igual a cero usando I = (Va - Vb) / R. Como R1 baja a tierra (0 V) y R2 va hacia Nodo 2: <strong>I_fuente - (V_nodo1 / R1) - ((V_nodo1 - V2) / R2) = 0</strong>.",
                  "<strong>Paso 3 (LCK en Nodo 2):</strong> En el punto central se unen R2, R3 (que baja a 0 V) y R4 (que va hacia Nodo 3): <strong>((V_nodo1 - V2) / R2) - (V2 / R3) - ((V2 - V3) / R4) = 0</strong>.",
                  "<strong>Paso 4 (LCK en Nodo 3):</strong> En el punto derecho llegan R4 y baja R5 hacia tierra (0 V): <strong>((V2 - V3) / R4) - (V3 / R5) = 0</strong>.",
                  "<strong>Paso 5 (Sistema listo para calculadora):</strong> Al acomodar las 3 ecuaciones con las incognitas V_nodo1, V2 y V3, obtienes un sistema de 3 ecuaciones con 3 incognitas que se ingresa directo en la calculadora para obtener los 3 voltajes de nodo."
                ]
              }
            ]
          },
          // Seccion 4: 4 ejercicios (2 de mallas y 2 de nodos)
          exercises: [
            {
              id: "u3n6e1",
              type: "multiple",
              question: "Observa el circuito de dos mallas (V1 = 12 V, R1 = 2 Ohm, R2 = 4 Ohm y R3 = 4 Ohm). Aplica la Ley de Voltajes de Kirchhoff (LVK) para calcular la corriente de malla I1 (en A).",
              image: "img/u2-nivel6/Ejercicio1.png",
              imageAlt: "Circuito de dos mallas con V1 de 12 V, R1 de 2 Ohm, R2 de 4 Ohm y R3 de 4 Ohm",
              options: [
                "1.5 A",
                "2.0 A",
                "3.0 A",
                "6.0 A"
              ],
              answer: 2,
              hint: "Plantea LVK en Malla 1: 12 - 2*I1 - 4*(I1 - I2) = 0, y en Malla 2: -4*(I2 - I1) - 4*I2 = 0 (de aqui sale I1 = 2*I2).",
              procedure: "Malla 1: 12 - 2I1 - 4(I1 - I2) = 0 -> 3I1 - 2I2 = 6. Malla 2: -4(I2 - I1) - 4I2 = 0 -> I1 = 2I2. Sustituyendo: 3(2I2) - 2I2 = 6 -> 4I2 = 6 -> I2 = 1.5 A. Finalmente I1 = 2(1.5) = 3 A."
            },
            {
              id: "u3n6e2",
              type: "numeric",
              question: "Observa el circuito de dos mallas con dos fuentes de voltaje (V1 = 16 V, V2 = 8 V, R1 = 2 Ohm, R2 = 4 Ohm y R3 = 4 Ohm). Determina la corriente de malla I1 (en A).",
              image: "img/u2-nivel6/Ejercicio2.png",
              imageAlt: "Circuito de dos mallas con dos fuentes V1 de 16 V y V2 de 8 V",
              unit: "A",
              answer: 3,
              tolerance: 0.05,
              hint: "Malla 1: 16 - 2*I1 - 4*(I1 - I2) = 0. Malla 2: -4*(I2 - I1) - 4*I2 - 8 = 0.",
              procedure: "Malla 1: 6I1 - 4I2 = 16 -> 3I1 - 2I2 = 8. Malla 2: -8I2 + 4I1 = 8 -> I1 = 2 + 2I2. Sustituyendo en Malla 1: 3(2 + 2I2) - 2I2 = 8 -> 4I2 = 2 -> I2 = 0.5 A. Entonces I1 = 2 + 2(0.5) = 3 A."
            },
            {
              id: "u3n6e3",
              type: "multiple",
              question: "Observa el circuito para analisis nodal (I1 = 6 A, R1 = 2 Ohm, R2 = 2 Ohm y R3 = 4 Ohm). Utilizando el metodo de voltajes de nodo con referencia en tierra (0 V), calcula el voltaje en el Nodo 1 (V1 en V).",
              image: "img/u2-nivel6/Ejercicio3.png",
              imageAlt: "Circuito de dos nodos con fuente I1 de 6 A, R1 de 2 Ohm, R2 de 2 Ohm y R3 de 4 Ohm",
              options: [
                "4 V",
                "6 V",
                "9 V",
                "12 V"
              ],
              answer: 2,
              hint: "En Nodo 1: 6 = V1/2 + (V1 - V2)/2. En Nodo 2: (V1 - V2)/2 = V2/4 (de aqui sale 2*V1 = 3*V2).",
              procedure: "LCK Nodo 1: 6 = V1/2 + (V1 - V2)/2 -> 12 = 2V1 - V2 -> V2 = 2V1 - 12. LCK Nodo 2: (V1 - V2)/2 = V2/4 -> 2V1 = 3V2. Sustituyendo: 2V1 = 3(2V1 - 12) -> 4V1 = 36 -> V1 = 9 V (y V2 = 6 V)."
            },
            {
              id: "u3n6e4",
              type: "numeric",
              question: "En el circuito nodal mostrado (I1 = 8 A, I2 = 2 A, R1 = 2 Ohm, R2 = 2 Ohm y R3 = 4 Ohm), calcula el voltaje en el Nodo 2 (V2 en V) tomando el nodo inferior como referencia (0 V).",
              image: "img/u2-nivel6/Ejercicio4.png",
              imageAlt: "Circuito de dos nodos con dos fuentes de corriente I1 de 8 A e I2 de 2 A",
              unit: "V",
              answer: 4,
              tolerance: 0.05,
              hint: "En Nodo 1: 8 = V1/2 + (V1 - V2)/2. En Nodo 2: (V1 - V2)/2 = V2/4 + 2.",
              procedure: "LCK Nodo 1: 8 = V1/2 + (V1 - V2)/2 -> 2V1 - V2 = 16. LCK Nodo 2: (V1 - V2)/2 = V2/4 + 2 -> 2V1 - 3V2 = 8. Restando ambas ecuaciones: 2V2 = 8 -> V2 = 4 V (y V1 = 10 V)."
            }
          ]
        }
      ]
    }
  ]
};