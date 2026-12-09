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
          shortDesc: "Conceptos físicos fundamentales, unidades del Sistema Internacional y clasificación de materiales.",
          theory: {
            heading: "Conceptos de Voltaje, Corriente y Resistencia",
            paragraphs: [
              "<strong>Carga eléctrica y circuito:</strong> La carga eléctrica (Q) es la responsable de todos los fenómenos eléctricos y se mide en <strong>Coulombs (C)</strong> (1 electrón equivale a −1.602 × 10⁻¹⁹ C). Un <strong>circuito eléctrico</strong> es un conjunto de elementos interconectados donde existe al menos una trayectoria cerrada.",
              "<strong>Corriente eléctrica (I):</strong> Es la razón de cambio de la carga eléctrica con respecto al tiempo (i = dq/dt; en corriente directa constante, I = Q / t) y se mide en <strong>Amperios (A)</strong>, donde 1 A = 1 C/s. A diferencia de la Corriente Alterna (CA) que oscila, la <strong>Corriente Directa (CD)</strong> mantiene su valor constante y requiere dos parámetros: <strong>magnitud y dirección</strong> (invertir la flecha cambia el signo, por ejemplo 3 A → equivale a ← −3 A).",
              "<strong>Voltaje (V):</strong> También llamado diferencia de potencial o tensión, es el trabajo o energía necesaria para mover 1 C de carga de una terminal a otra (V = W / Q). Se mide en <strong>Voltios (V)</strong>, donde 1 V = 1 J/C. Al invertir las terminales de polaridad (+ y −), el valor cambia de signo (por ejemplo, +2 V − equivale a − −2 V +).",
              "<strong>Resistencia eléctrica (R):</strong> Es la oposición al paso de la corriente eléctrica y se mide en <strong>Ohmios (Ω)</strong>. Según su nivel de oposición, los materiales se clasifican en <strong>conductores</strong> (cobre, oro, metales), <strong>semiconductores</strong> (silicio, germanio) y <strong>aislantes</strong> (hule, madera, plástico)."
            ],
            diagramSvg: `
              <svg width="380" height="135" viewBox="0 0 380 135" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="28" width="300" height="66" rx="8" fill="none" stroke="#203943" stroke-width="3"/>
                <rect x="22" y="44" width="36" height="34" fill="#34515A" rx="5"/>
                <text x="40" y="65" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">V (V)</text>
                <rect x="148" y="15" width="84" height="26" fill="#52717A" rx="5"/>
                <text x="190" y="32" fill="#FFFFFF" font-size="12" font-weight="bold" text-anchor="middle">R (Ω)</text>
                <text x="190" y="114" fill="#203943" font-size="12" font-weight="bold" text-anchor="middle">Flujo de Corriente I (A) →</text>
                <text x="190" y="130" fill="#52717A" font-size="10.5" font-weight="bold" text-anchor="middle">Voltaje impulsa • Corriente fluye • Resistencia se opone</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Corriente Eléctrica",
              expression: "i = dq / dt   |   I = Q / t",
              description: "Razón de cambio de la carga respecto al tiempo. En CD constante se divide carga Q (C) entre tiempo t (s); 1 A = 1 C/s."
            },
            {
              name: "Voltaje (Diferencia de Potencial)",
              expression: "V = W / Q",
              description: "Trabajo o energía W (en Joules, J) necesaria para mover una carga Q (en Coulombs, C) entre terminales; 1 V = 1 J/C."
            }
          ],
          example: {
            problem: "Apliquemos las definiciones fundamentales de corriente y voltaje en dos casos básicos de corriente directa: a la izquierda calcularemos la corriente a partir de la carga y el tiempo, y a la derecha el voltaje a partir de la energía entregada.",
            columns: [
              {
                title: "Cálculo de Corriente Eléctrica (Q = 30 C, t = 6 s)",
                image: "img/u1-nivel1/nivel1-ejemplo-corriente.png",
                imageAlt: "Conductor por el que circulan 30 Coulombs de carga en 6 segundos",
                steps: [
                  "<strong>Paso 1:</strong> Identificamos los datos: carga Q = 30 C y tiempo t = 6 s.",
                  "<strong>Paso 2:</strong> Aplicamos la definición de corriente eléctrica en CD: I = Q / t.",
                  "<strong>Paso 3:</strong> Sustituimos los valores: I = 30 C / 6 s = 5 A."
                ]
              },
              {
                title: "Cálculo de Voltaje en una Fuente (W = 48 J, Q = 4 C)",
                image: "img/u1-nivel1/nivel1-ejemplo-voltaje.png",
                imageAlt: "Fuente de corriente directa que entrega 48 Joules para mover 4 Coulombs",
                steps: [
                  "<strong>Paso 1:</strong> Identificamos los datos: energía W = 48 J y carga Q = 4 C.",
                  "<strong>Paso 2:</strong> Aplicamos la definición de voltaje: V = W / Q.",
                  "<strong>Paso 3:</strong> Sustituimos los valores: V = 48 J / 4 C = 12 V."
                ]
              }
            ]
          },
          exercises: [
            {
              id: "u1n1e1",
              type: "multiple",
              question: "Observa el circuito básico de corriente directa. ¿Cuál opción relaciona correctamente cada magnitud eléctrica con su unidad en el Sistema Internacional?",
              image: "img/u1-nivel1/nivel1-ej1.png",
              imageAlt: "Circuito básico de corriente directa con voltaje V, corriente I y resistencia R",
              options: [
                "Voltaje en Amperios (A), Corriente en Ohmios (Ω), Resistencia en Voltios (V)",
                "Voltaje en Voltios (V), Corriente en Amperios (A), Resistencia en Ohmios (Ω)",
                "Voltaje en Watts (W), Corriente en Voltios (V), Resistencia en Coulombs (C)",
                "Voltaje en Joules (J), Corriente en Watts (W), Resistencia en Amperios (A)"
              ],
              answer: 1,
              hint: "Recuerda la relación directa: Voltaje → Voltios (V), Corriente → Amperios (A) y Resistencia → Ohmios (Ω).",
              procedure: "En el Sistema Internacional, el voltaje (diferencia de potencial) se mide en Voltios (V), la corriente eléctrica en Amperios (A) y la resistencia eléctrica en Ohmios (Ω)."
            },
            {
              id: "u1n1e2",
              type: "numeric",
              question: "Observa el conductor mostrado: si por su sección transversal pasan Q = 45 C de carga eléctrica durante un tiempo t = 15 s, calcula la corriente I (en A) que circula por él.",
              image: "img/u1-nivel1/nivel1-ej2.png",
              imageAlt: "Conductor con flujo de carga Q de 45 Coulombs en un tiempo de 15 segundos",
              unit: "A",
              answer: 3,
              tolerance: 0.05,
              hint: "Aplica la fórmula I = Q / t dividiendo 45 C entre 15 s.",
              procedure: "Usando la definición de corriente eléctrica: I = Q / t = 45 C / 15 s = 3 A."
            },
            {
              id: "u1n1e3",
              type: "numeric",
              question: "Una fuente de corriente directa entrega un trabajo W = 72 J para mover una carga Q = 8 C desde su terminal negativa hasta la positiva. Calcula el voltaje V (en V) de la fuente.",
              image: "img/u1-nivel1/nivel1-ej3.png",
              imageAlt: "Fuente de voltaje que realiza un trabajo de 72 Joules sobre una carga de 8 Coulombs",
              unit: "V",
              answer: 9,
              tolerance: 0.05,
              hint: "El voltaje es la energía por unidad de carga: V = W / Q.",
              procedure: "Aplicando V = W / Q: V = 72 J / 8 C = 9 V."
            },
            {
              id: "u1n1e4",
              type: "multiple",
              question: "Observa la clasificación de materiales según su resistencia eléctrica. ¿Cuál opción agrupa correctamente un conductor, un semiconductor y un aislante, en ese orden?",
              image: "img/u1-nivel1/nivel1-ej4.png",
              imageAlt: "Clasificación de materiales en conductores, semiconductores y aislantes según su resistencia eléctrica",
              options: [
                "Cobre (conductor), silicio (semiconductor) y hule (aislante)",
                "Madera (conductor), cobre (semiconductor) y silicio (aislante)",
                "Plástico (conductor), oro (semiconductor) y germanio (aislante)",
                "Silicio (conductor), hule (semiconductor) y cobre (aislante)"
              ],
              answer: 0,
              hint: "Los metales como el cobre o el oro son conductores; el silicio y el germanio son semiconductores; el hule, la madera y el plástico son aislantes.",
              procedure: "El cobre ofrece baja oposición al paso de corriente (conductor), el silicio tiene conducción intermedia controlable (semiconductor) y el hule bloquea el paso de corriente (aislante)."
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
          shortDesc: "Cálculo de voltaje, corriente, resistencia y potencia absorbida o entregada en circuitos CD.",
          theory: {
            heading: "Ley de Ohm y Potencia Eléctrica",
            paragraphs: [
              "<strong>Ley de Ohm:</strong> Establece que la corriente eléctrica (I) que circula por un resistor es directamente proporcional al voltaje (V) aplicado en sus terminales e inversamente proporcional a su resistencia (R). Su forma principal es <strong>V = I × R</strong>, y permite despejar cualquiera de las tres magnitudes conociendo las otras dos.",
              "<strong>Potencia eléctrica (P):</strong> Es la razón de cambio de la energía con respecto al tiempo (p = dw/dt). Se mide en <strong>Watts (W)</strong>, donde 1 W = 1 J/s = 1 V·A, y se calcula mediante <strong>P = V × I</strong>. Al combinarla con la Ley de Ohm en resistores obtenemos <strong>P = I² × R</strong> y <strong>P = V² / R</strong>.",
              "<strong>¿Absorbe (+) o entrega (−) potencia?</strong> Para saberlo aplicamos la convención pasiva de signos: si la corriente I <strong>entra por la terminal positiva (+)</strong> del elemento, usamos P = V × I (un resultado positivo indica que <strong>absorbe potencia</strong> y uno negativo que <strong>entrega potencia</strong>). Si la corriente entra por la terminal negativa (−), se usa P = −(V × I), o bien se invierte la flecha cambiando el signo de I."
            ],
            diagramSvg: `
              <svg width="360" height="130" viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg">
                <circle cx="95" cy="58" r="42" fill="#203943"/>
                <text x="95" y="46" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">V</text>
                <line x1="65" y1="56" x2="125" y2="56" stroke="#91A9AD" stroke-width="2"/>
                <text x="80" y="76" fill="#E8EEEE" font-size="13" font-weight="bold" text-anchor="middle">I</text>
                <text x="110" y="76" fill="#E8EEEE" font-size="13" font-weight="bold" text-anchor="middle">R</text>
                <text x="95" y="118" fill="#203943" font-size="11" font-weight="bold" text-anchor="middle">Ley de Ohm</text>

                <circle cx="265" cy="58" r="42" fill="#52717A"/>
                <text x="265" y="46" fill="#FFFFFF" font-size="14" font-weight="bold" text-anchor="middle">P</text>
                <line x1="235" y1="56" x2="295" y2="56" stroke="#E8EEEE" stroke-width="2"/>
                <text x="250" y="76" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">V</text>
                <text x="280" y="76" fill="#FFFFFF" font-size="13" font-weight="bold" text-anchor="middle">I</text>
                <text x="265" y="118" fill="#34515A" font-size="11" font-weight="bold" text-anchor="middle">Potencia Eléctrica</text>
              </svg>
            `
          },
          formulas: [
            {
              name: "Ley de Ohm (Voltaje)",
              expression: "V = I × R",
              description: "El voltaje (en V) equivale al producto de la corriente (en A) por la resistencia (en Ω)."
            },
            {
              name: "Ley de Ohm (Despejes)",
              expression: "I = V / R   |   R = V / I",
              description: "Permiten calcular la corriente o la resistencia directamente a partir de las otras dos magnitudes."
            },
            {
              name: "Potencia Eléctrica Base",
              expression: "p = dw / dt   |   P = V × I",
              description: "1 W = 1 J/s = 1 V·A. Si I entra por (+): P > 0 absorbe potencia; P < 0 entrega potencia."
            },
            {
              name: "Potencia en un Resistor",
              expression: "P = I² × R   |   P = V² / R",
              description: "Formas equivalentes útiles cuando conoces solo corriente y resistencia, o solo voltaje y resistencia."
            }
          ],
          example: {
            problem: "Resolvamos dos circuitos básicos de corriente directa: a la izquierda hallaremos la corriente con la Ley de Ohm (V = 24 V, R = 8 Ω), y a la derecha calcularemos la potencia y su signo en un resistor (V = 12 V, R = 6 Ω).",
            columns: [
              {
                title: "Ley de Ohm (V = 24 V, R = 8 Ω)",
                image: "img/u1-nivel2/nivel2-ejemplo-ohm.png",
                imageAlt: "Circuito de CD con fuente de 24 V y resistencia de 8 ohmios para calcular I",
                steps: [
                  "<strong>Paso 1:</strong> Identificamos los datos del circuito: V = 24 V y R = 8 Ω.",
                  "<strong>Paso 2:</strong> Elegimos el despeje de corriente de la Ley de Ohm: I = V / R.",
                  "<strong>Paso 3:</strong> Sustituimos valores: I = 24 V / 8 Ω = 3 A."
                ]
              },
              {
                title: "Potencia Eléctrica y Signo (V = 12 V, R = 6 Ω)",
                image: "img/u1-nivel2/nivel2-ejemplo-potencia.png",
                imageAlt: "Circuito de CD con fuente de 12 V y resistencia de 6 ohmios con polaridad positiva arriba donde entra la corriente",
                steps: [
                  "<strong>Paso 1:</strong> Hallamos la corriente con Ley de Ohm: I = V / R = 12 V / 6 Ω = 2 A.",
                  "<strong>Paso 2:</strong> Como I entra por la terminal positiva (+) del resistor, aplicamos P = +V × I = (12 V)(2 A) = +24 W (también P = V² / R = 144 / 6 = 24 W).",
                  "<strong>Paso 3:</strong> Como el resultado es positivo (+24 W), el resistor <strong>absorbe potencia</strong> (mientras que la fuente, donde I sale por +, tiene P = −24 W y <strong>entrega potencia</strong>)."
                ]
              }
            ]
          },
          exercises: [
            {
              id: "u1n2e1",
              type: "numeric",
              question: "Observa el circuito de corriente directa alimentado por una fuente V = 18 V conectada a un resistor R = 6 Ω. Calcula la corriente I (en A) que circula por el circuito.",
              image: "img/u1-nivel2/nivel2-ej1.png",
              imageAlt: "Circuito con fuente de 18 V y resistencia de 6 ohmios",
              unit: "A",
              answer: 3,
              tolerance: 0.05,
              hint: "Despeja la corriente usando la Ley de Ohm: I = V / R.",
              procedure: "Aplicando la Ley de Ohm: I = V / R = 18 V / 6 Ω = 3 A."
            },
            {
              id: "u1n2e2",
              type: "numeric",
              question: "En el circuito mostrado circula una corriente I = 2.5 A a través de una resistencia R = 10 Ω. Calcula el voltaje V (en V) de la fuente.",
              image: "img/u1-nivel2/nivel2-ej2.png",
              imageAlt: "Circuito con resistencia de 10 ohmios y corriente de 2.5 amperios",
              unit: "V",
              answer: 25,
              tolerance: 0.05,
              hint: "Multiplica corriente por resistencia usando V = I × R.",
              procedure: "Por Ley de Ohm: V = I × R = 2.5 A × 10 Ω = 25 V."
            },
            {
              id: "u1n2e3",
              type: "numeric",
              question: "Observa el circuito donde una corriente I = 3 A atraviesa un resistor R = 4 Ω. Calcula la potencia eléctrica P (en W) disipada por el resistor.",
              image: "img/u1-nivel2/nivel2-ej3.png",
              imageAlt: "Circuito con corriente de 3 amperios circulando por una resistencia de 4 ohmios",
              unit: "W",
              answer: 36,
              tolerance: 0.05,
              hint: "Usa la fórmula P = I² × R (recuerda elevar primero 3 al cuadrado y después multiplicar por 4).",
              procedure: "Aplicando P = I² × R: P = (3 A)² × 4 Ω = 9 × 4 = 36 W. (También: V = 3 × 4 = 12 V, y P = 12 V × 3 A = 36 W)."
            },
            {
              id: "u1n2e4",
              type: "multiple",
              question: "Observa el elemento X con un voltaje V = 5 V (+ a la izquierda, − a la derecha) y una corriente I = 4 A que entra por la terminal negativa (−). ¿Cuál es su potencia y el elemento absorbe o entrega potencia?",
              image: "img/u1-nivel2/nivel2-ej4.png",
              imageAlt: "Elemento eléctrico X con voltaje de 5 V y corriente de 4 A entrando por la terminal negativa",
              options: [
                "P = +20 W (el elemento absorbe potencia)",
                "P = −20 W (el elemento entrega potencia)",
                "P = +9 W (el elemento absorbe potencia)",
                "P = −1.25 W (el elemento entrega potencia)"
              ],
              answer: 1,
              hint: "La corriente entra por la terminal negativa (−), por lo que en la convención pasiva se antepone signo menos: P = −(V × I).",
              procedure: "Como I = 4 A entra por la terminal negativa (−) (equivalente a −4 A entrando por +), aplicamos P = −(V × I) = −(5 V × 4 A) = −20 W. Al ser negativa, el elemento entrega potencia."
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
              expression: "Req = 1 / (1/R1 + 1/R2 + ... + 1/Rn)",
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
          shortDesc: "Ley de Corrientes de Kirchhoff (nodos) y Ley de Voltajes de Kirchhoff (lazos cerrados).",
          theory: {
            heading: "Leyes de Kirchhoff (LCK y LVK)",
            paragraphs: [
              "<strong>1. Ley de Corrientes de Kirchhoff (LCK):</strong> Se basa en la conservación de la carga eléctrica y se aplica en cualquier <strong>nodo</strong> (punto donde se unen dos o más ramas). Establece que la suma de las corrientes que entran a un nodo es exactamente igual a la suma de las corrientes que salen (<strong>Σ I_entran = Σ I_salen</strong>), o bien que su suma algebraica es cero.",
              "<strong>2. Ley de Voltajes de Kirchhoff (LVK):</strong> Se basa en la conservación de la energía y se aplica en cualquier <strong>lazo o trayectoria cerrada</strong>. Establece que la suma algebraica de todas las subidas y caídas de voltaje alrededor del lazo es igual a cero (<strong>Σ V = 0</strong>).",
              "<strong>Convención de signos en LVK:</strong> Al recorrer un lazo (por ejemplo, en sentido horario), si entras por la terminal negativa (−) y sales por la positiva (+) hay una subida de voltaje (+V); si entras por (+) y sales por (−) hay una caída de voltaje (−V)."
            ],
            diagramSvg: `
              <div style="display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; align-items: center; width: 100%; padding: 0.4rem 0;">
                <svg width="265" height="118" viewBox="0 0 265 118" xmlns="http://www.w3.org/2000/svg">
                  <text x="132" y="16" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">LCK en un Nodo (Corrientes)</text>
                  <line x1="35" y1="62" x2="118" y2="62" stroke="#203943" stroke-width="2.5"/>
                  <line x1="118" y1="62" x2="215" y2="38" stroke="#52717A" stroke-width="2.5"/>
                  <line x1="118" y1="62" x2="215" y2="86" stroke="#52717A" stroke-width="2.5"/>
                  <circle cx="118" cy="62" r="6" fill="#203943"/>
                  <text x="68" y="52" fill="#203943" font-size="11" font-weight="bold" text-anchor="middle">I1 →</text>
                  <text x="180" y="34" fill="#34515A" font-size="11" font-weight="bold">→ I2</text>
                  <text x="180" y="99" fill="#34515A" font-size="11" font-weight="bold">→ I3</text>
                  <text x="132" y="112" fill="#203943" font-size="11" font-weight="bold" text-anchor="middle">I1 = I2 + I3</text>
                </svg>

                <svg width="265" height="118" viewBox="0 0 265 118" xmlns="http://www.w3.org/2000/svg">
                  <text x="132" y="16" fill="#203943" font-size="11.5" font-weight="bold" text-anchor="middle">LVK en un Lazo (Voltajes)</text>
                  <rect x="42" y="34" width="180" height="58" rx="6" fill="none" stroke="#203943" stroke-width="2.5"/>
                  <rect x="30" y="50" width="24" height="26" fill="#203943" rx="4"/>
                  <text x="42" y="67" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">VT</text>
                  <rect x="104" y="24" width="56" height="20" fill="#34515A" rx="4"/>
                  <text x="132" y="38" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">V1</text>
                  <rect x="104" y="82" width="56" height="20" fill="#52717A" rx="4"/>
                  <text x="132" y="96" fill="#FFFFFF" font-size="10.5" font-weight="bold" text-anchor="middle">V2</text>
                  <text x="132" y="67" fill="#52717A" font-size="11" font-weight="bold" text-anchor="middle">↻ ΣV = 0</text>
                  <text x="132" y="114" fill="#203943" font-size="10.5" font-weight="bold" text-anchor="middle">VT − V1 − V2 = 0</text>
                </svg>
              </div>
            `
          },
          formulas: [
            {
              name: "LCK (Balance en un Nodo)",
              expression: "Σ I_entran = Σ I_salen",
              description: "La suma de corrientes que entran a un nodo siempre equivale a la suma de las que salen."
            },
            {
              name: "LCK (Forma Algebraica)",
              expression: "Σ I = 0",
              description: "Con signo (+) para corrientes entrantes y (−) para salientes, la suma total en el nodo es cero."
            },
            {
              name: "LVK (Trayectoria Cerrada)",
              expression: "Σ V = 0",
              description: "Al recorrer cualquier lazo cerrado, la suma algebraica de subidas y caídas de voltaje es cero."
            },
            {
              name: "LVK (Fuentes y Caídas)",
              expression: "Σ V_fuentes = Σ V_cargas",
              description: "El voltaje suministrado por las fuentes del lazo se reparte entre las caídas en sus resistores."
            }
          ],
          example: {
            problem: "Apliquemos ambas leyes de Kirchhoff paso a paso: a la izquierda encontraremos una corriente faltante en el Nodo A mediante LCK, y a la derecha determinaremos una caída de voltaje en un lazo cerrado mediante LVK.",
            columns: [
              {
                title: "Aplicación de LCK en el Nodo A",
                image: "img/u3-nivel5/nivel5-ejemplo-lck.png",
                imageAlt: "Nodo A donde entran I1 de 7 A e I2 de 3 A, y salen I3 de 4 A e I4 incógnita",
                steps: [
                  "<strong>Paso 1:</strong> Identificamos las corrientes que entran al nodo (I1 = 7 A, I2 = 3 A) y las que salen (I3 = 4 A, I4).",
                  "<strong>Paso 2:</strong> Aplicamos LCK (Σ I_entran = Σ I_salen): 7 A + 3 A = 4 A + I4.",
                  "<strong>Paso 3:</strong> Despejamos I4: 10 A − 4 A = I4 → I4 = 6 A."
                ]
              },
              {
                title: "Aplicación de LVK en un Lazo Cerrado",
                image: "img/u3-nivel5/nivel5-ejemplo-lvk.png",
                imageAlt: "Lazo cerrado con fuente VT de 20 V y caídas V1 de 6 V, V2 de 9 V y V3 incógnita",
                steps: [
                  "<strong>Paso 1:</strong> Recorremos el lazo en sentido horario aplicando LVK (Σ V = 0): +VT − V1 − V2 − V3 = 0.",
                  "<strong>Paso 2:</strong> Sustituimos los voltajes conocidos: +20 V − 6 V − 9 V − V3 = 0.",
                  "<strong>Paso 3:</strong> Despejamos V3: V3 = 20 V − 15 V = 5 V."
                ]
              }
            ]
          },
          exercises: [
            {
              id: "u3n5e1",
              type: "numeric",
              question: "Observa el Nodo A: entran las corrientes I1 = 8 A e I2 = 5 A, y salen I3 = 4 A e I4. Aplicando la Ley de Corrientes de Kirchhoff (LCK), calcula el valor de I4 (en A).",
              image: "img/u3-nivel5/nivel5-ej1.png",
              imageAlt: "Nodo A con corrientes entrantes de 8 A y 5 A, y corrientes salientes de 4 A e I4",
              unit: "A",
              answer: 9,
              tolerance: 0.05,
              hint: "Iguala la suma de corrientes que entran (8 + 5) con la suma de las que salen (4 + I4).",
              procedure: "Por LCK: I1 + I2 = I3 + I4 → 8 A + 5 A = 4 A + I4 → 13 A = 4 A + I4 → I4 = 13 − 4 = 9 A."
            },
            {
              id: "u3n5e2",
              type: "numeric",
              question: "Observa el lazo cerrado alimentado por VT = 24 V con tres resistencias cuyas caídas son V1 = 7 V, V2 = 11 V y V3. Aplicando la Ley de Voltajes de Kirchhoff (LVK), calcula V3 (en V).",
              image: "img/u3-nivel5/nivel5-ej2.png",
              imageAlt: "Lazo cerrado con fuente VT de 24 V y caídas V1 de 7 V, V2 de 11 V y V3 incógnita",
              unit: "V",
              answer: 6,
              tolerance: 0.05,
              hint: "Plantea la LVK en sentido horario: 24 − 7 − 11 − V3 = 0 y despeja V3.",
              procedure: "Aplicando LVK en sentido horario: +24 V − 7 V − 11 V − V3 = 0 → V3 = 24 − 18 = 6 V."
            },
            {
              id: "u3n5e3",
              type: "multiple",
              question: "Observa el lazo cerrado con dos fuentes de voltaje en serie que se suman (V1 = 10 V y V2 = 6 V) y dos resistores con caídas VR1 = 9 V y VR2. Según la LVK, ¿cuál es el valor de VR2?",
              image: "img/u3-nivel5/nivel5-ej3.png",
              imageAlt: "Lazo cerrado con fuentes V1 de 10 V y V2 de 6 V en serie y caídas VR1 de 9 V y VR2 incógnita",
              options: [
                "4 V",
                "7 V",
                "13 V",
                "25 V"
              ],
              answer: 1,
              hint: "Al recorrer el lazo en sentido horario ambas fuentes aportan subida (+10 V y +6 V) y ambas resistencias producen caída (−9 V − VR2 = 0).",
              procedure: "Recorriendo el lazo en sentido horario con LVK: +10 V − 9 V − VR2 + 6 V = 0 → 16 V − 9 V = VR2 → VR2 = 7 V."
            },
            {
              id: "u3n5e4",
              type: "multiple",
              question: "Observa el Nodo B donde entran I1 = 6 A e I2 = 2 A, y sale I3 = 10 A junto con una cuarta rama I4. ¿Cuál debe ser la magnitud y dirección de I4 para que se cumpla la LCK?",
              image: "img/u3-nivel5/nivel5-ej4.png",
              imageAlt: "Nodo B donde entran 6 A y 2 A, sale 10 A y se desconoce magnitud y dirección de I4",
              options: [
                "I4 = 2 A saliendo del nodo",
                "I4 = 18 A saliendo del nodo",
                "I4 = 2 A entrando al nodo",
                "I4 = 4 A entrando al nodo"
              ],
              answer: 2,
              hint: "Hasta ahora entran 6 + 2 = 8 A, pero salen 10 A. ¿Cuánta corriente hace falta que entre al nodo para equilibrar el balance?",
              procedure: "Las corrientes entrantes conocidas suman 6 A + 2 A = 8 A, mientras que sale I3 = 10 A. Para cumplir Σ I_entran = Σ I_salen deben entrar 2 A adicionales por I4 (8 A + 2 A = 10 A)."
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
                image: "img/u3-nivel6/AnalisisMallas.png",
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
                image: "img/u3-nivel6/AnalisisNodos.png",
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
              image: "img/u3-nivel6/Ejercicio1.png",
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
              image: "img/u3-nivel6/Ejercicio2.png",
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
              image: "img/u3-nivel6/Ejercicio3.png",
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
              image: "img/u3-nivel6/Ejercicio4.png",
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