// Herramientas para hacerle tú el mantenimiento al Ford Explorer 4.0 V6 OHV (1996), según el libro Haynes
// (capítulos 0, 1, 2A, 3, 9 y 10) y las medidas de tu coche. Precios orientativos en España (diciembre de 2026).
// [nombre, para qué sirve en TU coche, precio aprox., nivel] — nivel: 1 = imprescindible, 2 = muy útil, 3 = trabajos grandes
window.HERRAMIENTAS = [
  { g: "🧰 Lo básico (empieza por aquí)", items: [
    ["Juego de vasos y carraca de 3/8\" (8 a 19 mm) con alargadores", "Casi todos los tornillos del motor. Tu coche es americano pero casi todo es métrico", "40-70 €", 1],
    ["Juego de llaves combinadas 8 a 19 mm", "Donde no entra la carraca", "20-35 €", 1],
    ["Juego de puntas Torx (T20 a T55)", "El libro las pide en el cárter, la placa del árbol de levas y piezas de carrocería", "10-20 €", 1],
    ["Destornilladores planos y de estrella", "Abrazaderas, tapas y mil cosas", "10-15 €", 1],
    ["Alicates (normales, de punta y de abrazaderas)", "Manguitos del agua y conectores", "15-25 €", 1],
    ["Linterna frontal o de taller", "Para ver debajo del coche y del capó", "10-20 €", 1],
    ["Guantes de nitrilo y trapos", "Aceite y líquidos", "8 €", 1]
  ]},
  { g: "🛢️ Cambio de aceite y filtros", items: [
    ["Llave para el filtro de aceite (de cinta o de copa)", "Quitar el filtro FL-1A / Mahle OC 59", "8-15 €", 1],
    ["Bandeja para recoger el aceite (mín. 8 L)", "Le caben 4,7 L de aceite", "10-15 €", 1],
    ["Embudo largo", "Aceite, ATF de la caja y refrigerante", "5 €", 1],
    ["Herramienta para soltar tubos de gasolina de Ford (spring lock, juego de colores)", "Imprescindible para el filtro de gasolina y el aire acondicionado: sin ella no se sueltan", "8-15 €", 1],
    ["Bomba de aceite manual (jeringa grande)", "Rellenar diferenciales y caja transfer por el tapón de llenado", "15-25 €", 2]
  ]},
  { g: "🔥 Bujías y encendido", items: [
    ["Vaso de bujías de 5/8\" (16 mm) con goma", "Tus bujías Motorcraft SP-486", "6-10 €", 1],
    ["Galga de bujías", "Separación 1,4 mm", "5 €", 1],
    ["Grasa dieléctrica", "Dentro de los capuchones de los cables de bujía", "6 €", 2],
    ["Polímetro (multímetro)", "Batería, carga del alternador, fusibles, sensores (capítulos 5, 6 y 12)", "20-35 €", 1],
    ["Lector OBD-II (tu coche ya es OBD-II, de 1996)", "Leer los códigos de la luz CHECK ENGINE (capítulo 6)", "20-40 €", 1]
  ]},
  { g: "🚗 Levantar el coche (seguridad)", items: [
    ["Gato hidráulico de carro de 2,5 a 3 toneladas", "Tu coche pesa 2.150 kg en vacío", "60-120 €", 1],
    ["Borriquetas de 3 toneladas (2 pares)", "NUNCA trabajes debajo con solo el gato", "40-60 €", 1],
    ["Calzos para las ruedas", "Que no se mueva al levantarlo", "10 €", 1],
    ["Llave dinamométrica 40-200 Nm (1/2\")", "Ruedas a 135 Nm, rótulas, suspensión, volante (30 Nm + 90°)", "40-80 €", 1],
    ["Llave de cruz o vaso de ruedas", "Tuercas de las ruedas", "15 €", 1]
  ]},
  { g: "🛑 Frenos (capítulo 9)", items: [
    ["Herramienta para recoger el pistón de la pinza (o sargento grande)", "Al cambiar pastillas", "10-25 €", 1],
    ["Kit de purgado de frenos (botella con tubo)", "Cambiar el líquido DOT 4 y quitar aire", "10-20 €", 1],
    ["Llave de tubos de freno (llave de carraca abierta)", "No redondear las tuercas de los tubos", "10-15 €", 2],
    ["Cepillo de alambre y limpiador de frenos", "Limpiar pinzas y soportes", "10 €", 2]
  ]},
  { g: "❄️ Refrigeración y correa (capítulo 3)", items: [
    ["Llave para la correa (larga, para el tensor)", "Cambiar la correa 6PK2215", "15-25 €", 2],
    ["Embudo de purgado del refrigerante (sin derrames)", "Llenar los 7,4 L sin dejar aire", "15-25 €", 2],
    ["Llave del ventilador del embrague viscoso (juego Ford)", "Quitar el ventilador para sacar el radiador o la correa", "20-30 €", 2],
    ["Comprobador de anticongelante (densímetro)", "Ver si protege a −40 °C", "5 €", 2]
  ]},
  { g: "🔩 Suspensión y dirección (capítulo 10)", items: [
    ["Separador de rótulas (horquilla o extractor)", "Montar los brazos superiores nuevos", "15-30 €", 2],
    ["Llave dinamométrica pequeña 5-60 Nm (3/8\")", "Tornillos pequeños sin pasarse: cárter 7-9 Nm, tapas 8-10 Nm", "30-50 €", 2],
    ["Aflojatodo (WD-40 o similar)", "Tornillos oxidados de 30 años", "6 €", 1],
    ["Barra de palanca (palanqueta)", "Mover brazos y soportes", "10-15 €", 2]
  ]},
  { g: "⚙️ Trabajos grandes de motor (capítulos 2A y 2D)", items: [
    ["Juego de galgas de espesores", "Holguras de válvulas, cadena y suplementos del cárter", "8 €", 3],
    ["Reloj comparador con base magnética", "Alzada de las levas y holgura del cigüeñal", "25-40 €", 3],
    ["Comprobador de compresión", "Saber cómo está el motor por dentro", "20-35 €", 2],
    ["Extractor de poleas (de garras)", "Polea del cigüeñal", "20-30 €", 3],
    ["Herramienta para meter retenes (o vasos grandes)", "Retenes del cigüeñal", "20 €", 3],
    ["Grúa de taller y soporte de motor", "Solo si hay que sacar el motor (cárter, árbol de levas). Mejor alquilar", "alquiler", 3]
  ]}
];
