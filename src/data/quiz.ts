import { QuizQuestion } from '../types/atlas';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Tema 1: Anatomía del corazón
  {
    id: 'q1-1',
    moduleId: 1,
    type: 'clic_3d',
    prompt: 'Haz clic directamente en el modelo 3D sobre el Ventrículo Izquierdo (formador del ápex cardíaco).',
    hint: 'Se ubica hacia abajo, adelante y a la izquierda anatómica (tu derecha en vista anterior).',
    targetStructureId: 'ventriculo_izquierdo',
    sceneScopeRequired: 'macro',
    explanation:
      'El ventrículo izquierdo posee la pared miocárdica más gruesa (10–14 mm) y forma el vértice (ápex) cardíaco a nivel del 5.º espacio intercostal izquierdo.',
  },
  {
    id: 'q1-2',
    moduleId: 1,
    type: 'clic_3d',
    prompt: 'Localiza y haz clic en la Aurícula Derecha en el modelo 3D.',
    hint: 'Forma el borde derecho del corazón y recibe la vena cava superior e inferior.',
    targetStructureId: 'auricula_derecha',
    sceneScopeRequired: 'macro',
    explanation:
      'La aurícula derecha contiene músculos pectíneos, cresta terminal, fosa oval y los orificios de VCS, VCI (válvula de Eustaquio) y seno coronario (válvula de Tebesio).',
  },
  {
    id: 'q1-3',
    moduleId: 1,
    type: 'opcion_multiple',
    prompt: '¿Qué estructura característica del ventrículo derecho conduce la rama derecha del haz de His hacia el músculo papilar anterior?',
    hint: 'También se conoce como trabécula septomarginal.',
    options: [
      'Cresta terminal',
      'Trabécula septomarginal (banda moderadora)',
      'Vestíbulo aórtico',
      'Seno oblicuo de Haller',
    ],
    correctOptionIndex: 1,
    explanation:
      'La banda moderadora (trabécula septomarginal) cruza la cavidad del ventrículo derecho llevando la rama derecha del haz de His para coordinar el cierre tricuspídeo.',
  },
  {
    id: 'q1-4',
    moduleId: 1,
    type: 'opcion_multiple',
    prompt: '¿Dónde se originan las arterias coronarias derecha e izquierda?',
    hint: 'Dilataciones situadas inmediatamente por encima de las cúspides semilunares aórticas.',
    options: [
      'En el cayado aórtico junto al tronco braquiocefálico',
      'En los senos de Valsalva sobre la válvula aórtica',
      'En el seno coronario posterior',
      'En el cono arterioso del ventrículo derecho',
    ],
    correctOptionIndex: 1,
    explanation:
      'Las arterias coronarias nacen de los senos aórticos (de Valsalva) derecho e izquierdo, cuyos remolinos evitan que los ostia queden obstruidos durante la eyección.',
  },

  // Tema 2: Circulación mayor y menor
  {
    id: 'q2-1',
    moduleId: 2,
    type: 'clic_3d',
    prompt: 'Haz clic en el vaso que transporta sangre desoxigenada desde el ventrículo derecho hacia los pulmones.',
    hint: 'Sale del cono arterioso derecho en dirección superior y se bifurca bajo el cayado aórtico.',
    targetStructureId: 'tronco_pulmonar',
    sceneScopeRequired: 'macro',
    explanation:
      'El tronco pulmonar y sus arterias pulmonares son las únicas arterias posnatales que transportan sangre desoxigenada hacia los capilares alveolares.',
  },
  {
    id: 'q2-2',
    moduleId: 2,
    type: 'opcion_multiple',
    prompt: '¿Cuál es el orden anatómico correcto desde la hematosis alveolar hasta la circulación sistémica?',
    hint: 'Recuerda qué vasos drenan los pulmones y en qué aurícula desembocan.',
    options: [
      'Arterias pulmonares → AI → Válvula tricúspide → VI → Aorta',
      'Venas pulmonares → AI → Válvula mitral → VI → Válvula aórtica → Aorta',
      'Venas cavas → AD → Válvula mitral → VD → Aorta',
      'Venas pulmonares → AD → Válvula pulmonar → VI → Aorta',
    ],
    correctOptionIndex: 1,
    explanation:
      'La sangre oxigenada regresa por las 4 venas pulmonares a la aurícula izquierda, cruza la válvula mitral hacia el VI y sale por la válvula aórtica hacia la aorta.',
  },

  // Tema 3: Fisiología cardíaca
  {
    id: 'q3-1',
    moduleId: 3,
    type: 'clic_3d',
    prompt: 'En el visor 3D en corte interno, haz clic sobre la Válvula Mitral (bicúspide).',
    hint: 'Separa la aurícula izquierda del ventrículo izquierdo.',
    targetStructureId: 'valvula_mitral',
    sceneScopeRequired: 'macro',
    explanation:
      'El cierre súbito de las válvulas mitral y tricúspide al inicio de la contracción isovolumétrica origina el primer ruido cardíaco (S1).',
  },
  {
    id: 'q3-2',
    moduleId: 3,
    type: 'opcion_multiple',
    prompt: 'Según la Ley de Laplace (T = P·r / 2h), ¿por qué la hipertensión arterial crónica induce hipertrofia concéntrica del VI?',
    hint: 'Observa qué parámetro en el denominador compensa el aumento de presión P.',
    options: [
      'Para reducir el grosor h y facilitar la relajación',
      'Para aumentar el grosor parietal h y normalizar el estrés T',
      'Para incrementar el radio ventricular r y la precarga',
      'Para disminuir el retorno venoso hacia la aurícula derecha',
    ],
    correctOptionIndex: 1,
    explanation:
      'Al aumentar la presión sistólica P, el miocardio añade sarcómeros en paralelo aumentando el grosor h para mantener constante la tensión parietal T.',
  },
  {
    id: 'q3-3',
    moduleId: 3,
    type: 'opcion_multiple',
    prompt: '¿Qué evento acústico marca el inicio de la fase de relajación isovolumétrica?',
    hint: 'Ocurre cuando la presión ventricular cae por debajo de la presión aórtica y pulmonar.',
    options: [
      'El primer ruido S1 por cierre auriculoventricular',
      'El segundo ruido S2 por cierre de las válvulas aórtica y pulmonar',
      'La patada auricular al final de la diástole',
      'La apertura de la válvula mitral',
    ],
    correctOptionIndex: 1,
    explanation:
      'El cierre de las válvulas semilunares (aórtica y pulmonar) genera S2 ("dub") e inicia la relajación isovolumétrica.',
  },

  // Tema 4: Conducción cardíaca
  {
    id: 'q4-1',
    moduleId: 4,
    type: 'clic_3d',
    prompt: 'Haz clic en el Nodo Sinoauricular (SA), marcapasos fisiológico del corazón.',
    hint: 'Se encuentra en la parte superior de la aurícula derecha junto a la desembocadura de la VCS.',
    targetStructureId: 'nodo_sa',
    sceneScopeRequired: 'macro',
    explanation:
      'El nodo SA descarga espontáneamente entre 60 y 100 lpm y gobierna el ritmo normal mediante supresión por sobreestimulación.',
  },
  {
    id: 'q4-2',
    moduleId: 4,
    type: 'clic_3d',
    prompt: 'Haz clic sobre el Nodo Auriculoventricular (AV), responsable del retraso fisiológico.',
    hint: 'Está ubicado en la base del tabique interauricular, justo sobre el anillo tricuspídeo.',
    targetStructureId: 'nodo_av',
    sceneScopeRequired: 'macro',
    explanation:
      'El nodo AV retrasa la conducción ~0.10 s permitiendo completar el llenado ventricular antes de la sístole y funciona como marcapasos secundario a 40–60 lpm.',
  },
  {
    id: 'q4-3',
    moduleId: 4,
    type: 'opcion_multiple',
    prompt: '¿Qué estructura anatómica constituye la única conexión eléctrica fisiológica que atraviesa el esqueleto fibroso entre aurículas y ventrículos?',
    hint: 'Posteriormente se divide en rama derecha y rama izquierda (con fascículos anterior y posterior).',
    options: [
      'Haz de Bachmann',
      'Haz de His',
      'Tracto internodal posterior de Thorel',
      'Seno coronario',
    ],
    correctOptionIndex: 1,
    explanation:
      'El haz de His perfora el cuerpo fibroso central y conduce el impulso hacia las ramas derecha e izquierda y las fibras de Purkinje (20–40 lpm).',
  },

  // Tema 16: Potencial de acción cardíaco
  {
    id: 'q16-1',
    moduleId: 16,
    type: 'opcion_multiple',
    prompt: '¿Qué corriente iónica es la principal responsable de la Fase 2 (meseta) del potencial de acción ventricular de respuesta rápida?',
    hint: 'Equilibra la salida de potasio manteniendo el potencial cercano a 0 mV.',
    options: [
      'Entrada rápida de sodio (INa)',
      'Entrada lenta de calcio tipo L (ICa-L) equilibrada con salida de K⁺',
      'Corriente marcapasos funny (If)',
      'Activación exclusiva de la bomba Na⁺/K⁺ ATPasa',
    ],
    correctOptionIndex: 1,
    explanation:
      'La entrada sostenida de Ca²⁺ por canales tipo L durante la fase 2 desencadena la liberación de Ca²⁺ del retículo sarcoplásmico y prolonga el período refractario absoluto.',
  },
  {
    id: 'q16-2',
    moduleId: 16,
    type: 'opcion_multiple',
    prompt: '¿Por qué el músculo cardíaco NO puede sufrir contracción tetánica sostenida como el músculo esquelético?',
    hint: 'Relaciona la duración de la meseta (Fase 2) con el período refractario absoluto.',
    options: [
      'Porque el corazón carece de retículo sarcoplásmico y troponina',
      'Porque el período refractario absoluto (PRA) dura casi lo mismo que la contracción mecánica',
      'Porque las células marcapasos solo descargan una vez por minuto',
      'Porque los canales de K⁺ permanecen cerrados durante la Fase 3',
    ],
    correctOptionIndex: 1,
    explanation:
      'Durante casi toda la sístole los canales de Na⁺ permanecen inactivos (PRA ~200 ms), garantizando que el miocardio se relaje en diástole para llenarse de sangre.',
  },
  {
    id: 'q16-3',
    moduleId: 16,
    type: 'opcion_multiple',
    prompt: 'En las células marcapasos de respuesta lenta (Nodo SA y Nodo AV), ¿qué corriente inicia la despolarización diastólica espontánea en la Fase 4?',
    hint: 'Se activa tras la hiperpolarización al final de la repolarización.',
    options: [
      'Corriente "Funny" (If) de entrada lenta de Na⁺',
      'Corriente rápida masiva de Na⁺ (INa)',
      'Corriente transitoria de salida de K⁺ (Ito)',
      'Salida masiva de Ca²⁺ hacia el espacio extracelular',
    ],
    correctOptionIndex: 0,
    explanation:
      'La corriente If ("funny") eleva lentamente el potencial desde -60 mV hacia el umbral de -40 mV, donde los canales Ca²⁺ tipo L disparan la Fase 0.',
  },

  // Tema 17: Electrocardiograma (ECG)
  {
    id: 'q17-1',
    moduleId: 17,
    type: 'opcion_multiple',
    prompt: 'A velocidad estándar del papel de ECG (25 mm/s), ¿cuánto tiempo representa 1 cuadro pequeño (1 mm) y 1 cuadro grande (5 mm)?',
    hint: 'Cinco cuadros grandes equivalen exactamente a 1.00 segundo.',
    options: [
      '0.01 s y 0.05 s',
      '0.04 s (40 ms) y 0.20 s (200 ms)',
      '0.10 s y 0.50 s',
      '0.20 s y 1.00 s',
    ],
    correctOptionIndex: 1,
    explanation:
      'A 25 mm/s cada milímetro horizontal equivale a 0.04 s (40 ms) y cada cuadro grande de 5 mm a 0.20 s (200 ms).',
  },
  {
    id: 'q17-2',
    moduleId: 17,
    type: 'opcion_multiple',
    prompt: 'En un ritmo regular, si entre dos ondas R consecutivas hay exactamente 4 cuadros grandes, ¿cuál es la frecuencia cardíaca?',
    hint: 'Aplica la regla práctica de dividir 300 entre el número de cuadros grandes.',
    options: ['60 lpm', '75 lpm', '100 lpm', '150 lpm'],
    correctOptionIndex: 1,
    explanation:
      'Con la regla 300 / cuadros grandes (300 / 4), obtenemos 75 latidos por minuto (3 cuadros = 100 lpm; 5 cuadros = 60 lpm).',
  },
  {
    id: 'q17-3',
    moduleId: 17,
    type: 'opcion_multiple',
    prompt: '¿Qué grupo de derivaciones explora directamente la cara inferior (diafragmática) del ventrículo izquierdo?',
    hint: 'Pertenecen al plano frontal y apuntan hacia la parte inferior del corazón (+60° a +120°).',
    options: [
      'V1 y V2',
      'DI y aVL',
      'DII, DIII y aVF',
      'V5 y V6',
    ],
    correctOptionIndex: 2,
    explanation:
      'DII, DIII y aVF observan la cara inferior; V1–V2 la cara septal, V3–V4 la cara anterior, y DI, aVL, V5–V6 las caras laterales alta y baja.',
  },

  // Tema 9: Anatomía respiratoria
  {
    id: 'q9-1',
    moduleId: 9,
    type: 'clic_3d',
    prompt: 'Haz clic en la Carina traqueal, sitio de bifurcación de la tráquea y máximo reflejo tusígeno.',
    hint: 'Cresta cartilaginosa en la base de la tráquea a nivel de T4–T5.',
    targetStructureId: 'carina',
    sceneScopeRequired: 'macro',
    explanation:
      'La carina marca la bifurcación hacia los bronquios principales derecho e izquierdo y posee receptores tusígenos muy sensibles.',
  },
  {
    id: 'q9-2',
    moduleId: 9,
    type: 'clic_3d',
    prompt: 'Haz clic sobre el Pulmón Izquierdo (caracterizado por 2 lóbulos, escotadura cardíaca y língula).',
    hint: 'Se ubica en el lado izquierdo anatómico (tu derecha en vista anterior).',
    targetStructureId: 'pulmon_izquierdo',
    sceneScopeRequired: 'macro',
    explanation:
      'El pulmón izquierdo posee solo fisura oblicua (lóbulos superior e inferior), escotadura cardíaca para alojar el ápex y la língula.',
  },
  {
    id: 'q9-3',
    moduleId: 9,
    type: 'opcion_multiple',
    prompt: '¿Hasta qué nivel anatómico se extiende la zona de conducción (espacio muerto anatómico) sin intercambio gaseoso?',
    hint: 'A partir de la generación 17 aparecen las primeras evaginaciones alveolares.',
    options: [
      'Bronquios segmentarios (generación 4)',
      'Bronquiolos terminales (generación 16)',
      'Bronquiolos respiratorios (generación 17)',
      'Conductos alveolares (generación 20)',
    ],
    correctOptionIndex: 1,
    explanation:
      'Los bronquiolos terminales constituyen el final de la zona de conducción (~150 mL de espacio muerto anatómico); los bronquiolos respiratorios inician la zona de hematosis.',
  },

  // Tema 10: Fisiología de la respiración
  {
    id: 'q10-1',
    moduleId: 10,
    type: 'clic_3d',
    prompt: 'En el visor Alvéolo-Capilar, haz clic sobre el Neumocito Tipo II (productor de surfactante).',
    hint: 'Célula cúbica verde esmeralda situada en la pared alveolar.',
    targetStructureId: 'neumocito_2_surfactante',
    sceneScopeRequired: 'alveolus',
    explanation:
      'Los neumocitos tipo II secretan surfactante pulmonar para reducir la tensión superficial, aumentar la distensibilidad y evitar el colapso alveolar (Ley de Laplace).',
  },
  {
    id: 'q10-2',
    moduleId: 10,
    type: 'opcion_multiple',
    prompt: '¿De qué forma química se transporta la mayor proporción (~70 %) del CO2 en la sangre?',
    hint: 'Requiere la enzima anhidrasa carbónica eritrocitaria y el desplazamiento de cloruros.',
    options: [
      'Disuelto directamente en el plasma',
      'Como ion bicarbonato (HCO3⁻) en el plasma',
      'Unido al grupo hemo de la hemoglobina',
      'Unido a albúmina plasmática',
    ],
    correctOptionIndex: 1,
    explanation:
      'Alrededor del 70 % del CO2 se hidrata dentro del eritrocito via anhidrasa carbónica a H2CO3 → H+ + HCO3⁻; el bicarbonato sale al plasma intercambiado por Cl⁻.',
  },
  {
    id: 'q10-3',
    moduleId: 10,
    type: 'opcion_multiple',
    prompt: '¿Qué desplazamiento produce el Efecto Bohr en la curva de disociación hemoglobina-O2 cuando aumenta el CO2 y cae el pH tisular?',
    hint: 'En los tejidos metabólicamente activos se necesita liberar más oxígeno.',
    options: [
      'Desviación hacia la izquierda (mayor afinidad por O2)',
      'Desviación hacia la derecha (menor afinidad y mayor entrega tisular de O2)',
      'Desaparición de la forma sigmoidea hacia hipérbola',
      'Bloqueo irreversible del hierro férrico',
    ],
    correctOptionIndex: 1,
    explanation:
      'El aumento de H+, PCO2, temperatura y 2,3-BPG desvía la curva a la derecha (↑ P50), favoreciendo la descarga de O2 hacia los tejidos activos.',
  },

  // Tema 5: HTA sistémica
  {
    id: 'q5-1',
    moduleId: 5,
    type: 'clic_3d',
    prompt: 'Haz clic en el modelo 3D sobre la cámara cardíaca que desarrolla hipertrofia concéntrica frente a la poscarga elevada de la HTA.',
    hint: 'Es la cámara de pared gruesa que eyecta hacia la aorta y forma el ápex cardíaco.',
    targetStructureId: 'ventriculo_izquierdo',
    sceneScopeRequired: 'macro',
    explanation:
      'El ventrículo izquierdo añade sarcómeros en paralelo para aumentar su espesor parietal (h) y compensar el incremento crónico de la presión sistólica aórtica.',
  },
  {
    id: 'q5-2',
    moduleId: 5,
    type: 'opcion_multiple',
    prompt: '¿Qué grupo antihipertensivo bloquea la enzima que convierte angiotensina I en angiotensina II, reduciendo poscarga y remodelado ventricular?',
    hint: 'Sus principios activos terminan habitualmente en "-pril".',
    options: [
      'Diuréticos de asa (furosemida)',
      'IECA (ej. enalapril, ramipril)',
      'Broncodilatadores β2 (salbutamol)',
      'Nitratos sublinguales (nitroglicerina)',
    ],
    correctOptionIndex: 1,
    explanation:
      'Los IECA inhiben el sistema renina-angiotensina-aldosterona (SRAA), producen vasodilatación mixta y protegen frente al remodelado e hipertrofia miocárdica.',
  },

  // Tema 6: Insuficiencia cardíaca
  {
    id: 'q6-1',
    moduleId: 6,
    type: 'clic_3d',
    prompt: 'En la insuficiencia cardíaca izquierda, el aumento de presión se transmite retrógradamente causando congestión pulmonar. Haz clic en los vasos que drenan los pulmones hacia la AI.',
    hint: 'Son cuatro vasos rojos que desembocan en la cara posterior de la aurícula izquierda.',
    targetStructureId: 'venas_pulmonares',
    sceneScopeRequired: 'macro',
    explanation:
      'La elevación de la presión telediastólica del VI y AI se transmite directamente a las venas y capilares pulmonares, originando disnea, ortopnea y edema pulmonar.',
  },
  {
    id: 'q6-2',
    moduleId: 6,
    type: 'opcion_multiple',
    prompt: '¿Cuál de los siguientes fármacos forma parte de los cuatro pilares modificadores de pronóstico en insuficiencia cardíaca con FEVI reducida?',
    hint: 'Además de ARNI/IECA, betabloqueantes y antagonistas mineralocorticoides, se añade un grupo originalmente antidiabético.',
    options: [
      'Inhibidores SGLT2 (dapagliflozina, empagliflozina)',
      'Antileucotrienos (montelukast)',
      'Mucolíticos (N-acetilcisteína)',
      'Corticoides inhalados (budesonida)',
    ],
    correctOptionIndex: 0,
    explanation:
      'Los iSGLT2 junto con ARNI/IECA, betabloqueantes y antagonistas mineralocorticoides reducen hospitalizaciones y mortalidad cardiovascular en ICFEr.',
  },

  // Tema 7: Trastornos del ritmo cardíaco
  {
    id: 'q7-1',
    moduleId: 7,
    type: 'clic_3d',
    prompt: 'Haz clic en la cámara cardíaca cuya orejuela es el sitio más frecuente de formación de trombos durante la fibrilación auricular.',
    hint: 'Recibe las cuatro venas pulmonares en la parte posterosuperior del corazón.',
    targetStructureId: 'auricula_izquierda',
    sceneScopeRequired: 'macro',
    explanation:
      'Durante la fibrilación auricular se pierde la contracción mecánica auricular y la sangre se estanca en la orejuela izquierda, favoreciendo tromboembolismos cerebrales.',
  },
  {
    id: 'q7-2',
    moduleId: 7,
    type: 'opcion_multiple',
    prompt: '¿Qué medicación es fundamental en pacientes con fibrilación auricular y factores de riesgo embólico para prevenir el ictus cardioembólico?',
    hint: 'Actúa sobre la cascada de coagulación (como apixabán, rivaroxabán o dabigatrán).',
    options: [
      'Broncodilatadores anticolinérgicos',
      'Anticoagulantes orales directos o antagonistas de vitamina K',
      'Nitratos de acción prolongada',
      'Antibióticos macrólidos',
    ],
    correctOptionIndex: 1,
    explanation:
      'La anticoagulación oral reduce de forma drástica la formación de trombos auriculares y el riesgo de accidente cerebrovascular isquémico en la FA.',
  },

  // Tema 8: Angina de pecho / Infarto agudo de miocardio
  {
    id: 'q8-1',
    moduleId: 8,
    type: 'clic_3d',
    prompt: 'Haz clic en la red arterial epicárdica donde la rotura de una placa aterosclerótica provoca isquemia o infarto agudo de miocardio.',
    hint: 'Discurre por los surcos interventricular anterior y coronario.',
    targetStructureId: 'arteria_coronaria_izquierda',
    acceptedStructureIds: ['arteria_coronaria_izquierda', 'arteria_coronaria_derecha', 'arterias_coronarias'],
    preferredViewMode: 'general',
    sceneScopeRequired: 'macro',
    explanation:
      'La oclusión trombótica aguda de una arteria coronaria (como la descendente anterior) interrumpe el aporte de O2 y desencadena necrosis miocárdica si no se revasculariza.',
  },
  {
    id: 'q8-2',
    moduleId: 8,
    type: 'opcion_multiple',
    prompt: '¿Qué diferencia fisiopatológica distingue principalmente a la angina de pecho estable del infarto agudo de miocardio (IAM)?',
    hint: 'Considera si el daño celular es reversible o si ocurre necrosis por oclusión trombótica completa.',
    options: [
      'En la angina hay necrosis irreversible y elevación de troponinas; en el IAM no',
      'La angina es una isquemia transitoria reversible sin necrosis; el IAM cursa con oclusión trombótica y necrosis miocárdica',
      'El IAM solo ocurre durante el ejercicio intenso y dura menos de 2 minutos',
      'La angina afecta exclusivamente a las venas pulmonares',
    ],
    correctOptionIndex: 1,
    explanation:
      'La angina estable produce isquemia reversible ante aumento de demanda con placa fija; en el IAM se rompe la placa, se forma un trombo oclusivo y se elevan las troponinas por necrosis.',
  },

  // Tema 11: Asma bronquial
  {
    id: 'q11-1',
    moduleId: 11,
    type: 'clic_3d',
    prompt: 'Haz clic en el árbol bronquial derecho, cuyas ramificaciones con músculo liso sufren broncoconstricción y edema durante una crisis asmática.',
    hint: 'Se origina tras la carina hacia el pulmón derecho.',
    targetStructureId: 'bronquio_derecho',
    sceneScopeRequired: 'macro',
    explanation:
      'La contracción del músculo liso bronquial/bronquiolar reduce el radio luminal (R ∝ 1/r⁴), aumentando drásticamente la resistencia espiratoria y generando sibilancias.',
  },
  {
    id: 'q11-2',
    moduleId: 11,
    type: 'opcion_multiple',
    prompt: '¿Qué clase de medicamentos constituye la base antiinflamatoria de mantenimiento en el asma bronquial persistente?',
    hint: 'Reducen la inflamación eosinofílica de la mucosa aérea con mínimos efectos sistémicos.',
    options: [
      'Corticoides inhalados (ej. budesonida, fluticasona)',
      'Diuréticos tiazídicos (hidroclorotiazida)',
      'Estatinas de alta intensidad (atorvastatina)',
      'Antiagregantes plaquetarios (clopidogrel)',
    ],
    correctOptionIndex: 0,
    explanation:
      'Los corticoides inhalados controlan la inflamación crónica de la vía aérea y disminuyen la hiperreactividad bronquial y el riesgo de exacerbaciones graves.',
  },

  // Tema 12: EPOC (bronquitis)
  {
    id: 'q12-1',
    moduleId: 12,
    type: 'clic_3d',
    prompt: 'Haz clic en la Tráquea (conducción central afectada por tos crónica productiva e inflamación mucosa en la bronquitis crónica).',
    hint: 'Conducto central con anillos cartilaginosos en forma de C.',
    targetStructureId: 'traquea',
    sceneScopeRequired: 'macro',
    explanation:
      'En la bronquitis crónica la exposición al tabaco induce hipertrofia de glándulas mucosas, pérdida ciliar y tos productiva crónica durante ≥ 3 meses al año por ≥ 2 años.',
  },
  {
    id: 'q12-2',
    moduleId: 12,
    type: 'opcion_multiple',
    prompt: '¿Cuál es el pilar terapéutico de primera línea para reducir síntomas y atrapamiento aéreo en la EPOC estable?',
    hint: 'Incluye antimuscarínicos (LAMA) y β2-agonistas (LABA) inhalados.',
    options: [
      'Broncodilatadores de acción prolongada (LAMA y/o LABA)',
      'Anticoagulantes orales directos',
      'Nitratos sublinguales antes del ejercicio',
      'Antifúngicos sistémicos diarios',
    ],
    correctOptionIndex: 0,
    explanation:
      'Los broncodilatadores inhalados de acción prolongada (tiotropio, indacaterol, etc.) mejoran la permeabilidad de la vía aérea, la tolerancia al esfuerzo y reducen agudizaciones.',
  },

  // Tema 13: EPOC (enfisema)
  {
    id: 'q13-1',
    moduleId: 13,
    type: 'clic_3d',
    prompt: 'En el visor Alvéolo-Capilar, haz clic en el epitelio alveolar (Neumocitos Tipo I) cuya destrucción destruye la superficie de hematosis en el enfisema.',
    hint: 'Forma las delgadas paredes de los sacos alveolares.',
    targetStructureId: 'alveolo_neumocito_1',
    sceneScopeRequired: 'alveolus',
    explanation:
      'La destrucción proteolítica (elastasa vs α1-antitripsina) elimina tabiques alveolares, reduce el área de difusión (↓DLCO) y suprime la retracción elástica pulmonar.',
  },
  {
    id: 'q13-2',
    moduleId: 13,
    type: 'opcion_multiple',
    prompt: '¿Cómo se encuentran la distensibilidad pulmonar (compliance) y el volumen residual (VR) en un paciente con enfisema pulmonar?',
    hint: 'Al destruirse las fibras elásticas, el pulmón se estira con facilidad pero no logra vaciarse al espirar.',
    options: [
      'Distensibilidad disminuida y volumen residual bajo',
      'Distensibilidad aumentada y volumen residual elevado por atrapamiento aéreo',
      'Ambos parámetros permanecen estrictamente normales',
      'Distensibilidad igual a cero con colapso total inmediato',
    ],
    correctOptionIndex: 1,
    explanation:
      'La pérdida de elastina eleva la distensibilidad pulmonar y provoca colapso dinámico bronquiolar en la espiración, aumentando el volumen residual (hiperinsuflación).',
  },

  // Tema 14: Neumonía
  {
    id: 'q14-1',
    moduleId: 14,
    type: 'clic_3d',
    prompt: 'Haz clic en el Pulmón Derecho, sitio anatómico más frecuente de consolidación neumónica por aspiración debido a la verticalidad de su bronquio.',
    hint: 'Órgano trilobulado situado a tu izquierda en la vista anterior.',
    targetStructureId: 'pulmon_derecho',
    sceneScopeRequired: 'macro',
    explanation:
      'El bronquio principal derecho es más ancho y vertical que el izquierdo, facilitando que secreciones aspiradas lleguen al lóbulo inferior derecho y originen consolidación.',
  },
  {
    id: 'q14-2',
    moduleId: 14,
    type: 'opcion_multiple',
    prompt: '¿Qué alteración fisiopatológica explica la hipoxemia en una neumonía con alvéolos llenos de exudado purulento pero aún perfundidos?',
    hint: 'La ventilación local cae a cero mientras continúa el flujo sanguíneo capilar.',
    options: [
      'Espacio muerto fisiológico extremo (V/Q = ∞)',
      'Efecto cortocircuito intrapulmonar o shunt (V/Q = 0)',
      'Exceso de surfactante en el neumocito tipo II',
      'Aumento del espesor del pericardio fibroso',
    ],
    correctOptionIndex: 1,
    explanation:
      'Los alvéolos ocupados por exudado no se ventilan (V = 0), por lo que la sangre venosa atraviesa los capilares sin oxigenarse creando un cortocircuito (shunt) intrapulmonar.',
  },

  // Tema 15: Tuberculosis
  {
    id: 'q15-1',
    moduleId: 15,
    type: 'clic_3d',
    prompt: 'En el visor Alvéolo-Capilar, haz clic en la célula inmunitaria alveolar que fagocita a Mycobacterium tuberculosis pero donde el bacilo logra sobrevivir.',
    hint: 'Célula fagocítica libre amarilla/ámbar situada dentro de la luz alveolar.',
    targetStructureId: 'macrofago_alveolar',
    sceneScopeRequired: 'alveolus',
    explanation:
      'M. tuberculosis inhibe la maduración del fagolisosoma dentro del macrófago alveolar, desencadenando la formación de granulomas caseificantes mediados por linfocitos T.',
  },
  {
    id: 'q15-2',
    moduleId: 15,
    type: 'opcion_multiple',
    prompt: '¿Por qué las lesiones tuberculosas de reactivación tienen predilección por los vértices (ápices) pulmonares?',
    hint: 'Relaciona la gravedad en bipedestación con la relación V/Q apical y las necesidades de oxígeno del bacilo.',
    options: [
      'Porque los ápices reciben menor oxígeno alveolar que las bases',
      'Porque en bipedestación los ápices tienen la relación V/Q más alta (> 3) y mayor PAO2, favoreciendo a este bacilo aerobio estricto',
      'Porque no existen capilares ni macrófagos en los lóbulos inferiores',
      'Porque la tráquea desemboca directamente en el vértice izquierdo',
    ],
    correctOptionIndex: 1,
    explanation:
      'La baja perfusión relativa apical en bipedestación eleva la PAO2 (> 130 mmHg), creando un microambiente rico en oxígeno ideal para la proliferación de M. tuberculosis.',
  },
];
