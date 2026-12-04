import { ModuleData } from '../types/atlas';

export const MODULES: ModuleData[] = [
  // =========================================================================
  // CATEGORÍA 1: CORAZÓN Y FISIOLOGÍA CARDÍACA (1–4)
  // =========================================================================
  {
    id: 1,
    numberLabel: '01',
    category: 'cardio',
    title: 'Anatomía del corazón',
    shortTitle: 'Anatomía del corazón',
    subtitle: 'Mediastino medio inferior (T5–T8), capas, 4 cavidades, válvulas, coronarias e inervación',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.45, pericardio: 0.88, vasos: 1, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: false,
      showAirFlow: false,
      showConduction: false,
      heartbeatBpm: 72,
      breathingRpm: 14,
      pathology: 'normal',
      featuredHotspots: [
        'pericardio',
        'auricula_derecha',
        'ventriculo_derecho',
        'ventriculo_izquierdo',
        'arterias_coronarias',
        'aorta',
      ],
    },
    keyFacts: [
      { label: 'Ubicación', value: 'Mediastino medio inferior (T5–T8)' },
      { label: 'Peso medio', value: '250–350 g' },
      { label: 'Ápex', value: '5.º EII · Línea medioclavicular' },
      { label: 'Inervación', value: 'Simpática T1–T4 · Vago (X)' },
    ],
    overviewSections: [
      {
        id: 'ubicacion-configuracion',
        title: 'Ubicación, Eje, Caras, Bordes y Surcos',
        content:
          'El corazón se sitúa en el mediastino medio inferior, entre los cuerpos vertebrales T5 y T8, inclinado oblicuamente hacia abajo, adelante y a la izquierda (2/3 de su masa a la izquierda de la línea media).',
        bullets: [
          {
            label: 'Bordes cardíacos',
            text: 'Derecho (aurícula derecha entre VCS y VCI), Inferior (principalmente ventrículo derecho y ápex del VI), Izquierdo (ventrículo izquierdo y orejuela izquierda) y Superior (aurículas y salida de grandes vasos).',
          },
          {
            label: 'Caras anatómicas',
            text: 'Esternocostal o anterior (ventrículo derecho), Diafragmática o inferior (ventrículo izquierdo 2/3 y derecho 1/3 sobre el centro tendinoso) y Pulmonares derecha e izquierda.',
          },
          {
            label: 'Surcos externos',
            text: 'Surco coronario o auriculoventricular (aloja ACD, Cx y seno coronario) y surcos interventriculares anterior y posterior (marcan la proyección del tabique).',
          },
        ],
      },
      {
        id: 'capas-pericardio',
        title: 'Pericardio y Capas de la Pared Cardíaca',
        content:
          'Envuelto por un saco fibroseroso inextensible que fija el corazón al diafragma y al esternón, mientras permite el deslizamiento sin fricción.',
        bullets: [
          {
            label: 'Pericardio fibroso y seroso',
            text: 'El fibroso es tejido conectivo denso externo; el seroso posee lámina parietal y lámina visceral (epicardio), delimitando la cavidad pericárdica (15–50 mL).',
          },
          {
            label: 'Senos pericárdicos',
            text: 'Seno transverso de Theile (posterior a aorta y tronco pulmonar, anterior a VCS) y seno oblicuo de Haller (fondo de saco posterior a la aurícula izquierda entre las venas pulmonares).',
          },
          {
            label: 'Capas parietales',
            text: 'Epicardio (mesotelio + tejido adiposo subepicárdico con coronarias), Miocardio (fibras musculares helicoidales estriadas involuntarias) y Endocardio (endotelio + subendocardio con red de Purkinje).',
          },
        ],
      },
      {
        id: 'cavidades-detalles',
        title: 'Cuatro Cavidades y Relieves Internos',
        content:
          'Activa el modo "Corte Interno / Rayos X" en la barra superior para observar el interior de las cámaras, músculos papilares y tabiques.',
        bullets: [
          {
            label: 'Aurícula derecha',
            text: 'Orejuela derecha y porción anterior con músculos pectíneos limitados por la cresta terminal; porción posterior lisa (seno venoso); tabique con la fosa oval; desembocadura de VCS, VCI (válvula de Eustaquio) y seno coronario (válvula de Tebesio).',
          },
          {
            label: 'Ventrículo derecho',
            text: 'Pared de 3–5 mm con trabéculas carnosas, 3 músculos papilares (anterior, posterior y septal) conectados por cuerdas tendinosas, trabécula septomarginal (banda moderadora) que lleva la rama derecha del haz de His, y cono arterioso (infundíbulo).',
          },
          {
            label: 'Aurícula izquierda',
            text: 'Pared posterior lisa que recibe las 4 venas pulmonares (2 derechas, 2 izquierdas) y orejuela izquierda trabeculada.',
          },
          {
            label: 'Ventrículo izquierdo',
            text: 'Pared gruesa (10–14 mm), 2 músculos papilares robustos (anterior y posterior), trabéculas finas y vestíbulo aórtico liso bajo la válvula aórtica.',
          },
        ],
      },
      {
        id: 'esqueleto-valvulas',
        title: 'Esqueleto Fibroso y Válvulas Cardíacas',
        content:
          'Cuatro anillos fibrosos densos unidos por los trígonos fibrosos derecho e izquierdo y el tabique membranoso; sirven de anclaje valvular, soporte mecánico y aislante eléctrico entre aurículas y ventrículos.',
        bullets: [
          {
            label: 'Válvulas auriculoventriculares',
            text: 'Tricúspide (3 valvas: anterior, posterior, septal) y Mitral/Bicúspide (2 valvas: anterior y posterior), estabilizadas en sístole por cuerdas tendinosas y músculos papilares.',
          },
          {
            label: 'Válvula pulmonar',
            text: 'Tres valvas semilunares con engrosamientos centrales fibrosos llamados nódulos de Morgagni.',
          },
          {
            label: 'Válvula aórtica',
            text: 'Tres cúspides semilunares con nódulos de Arancio y dilataciones superiores denominadas senos de Valsalva (origen de las arterias coronarias).',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'coronarias-inervacion',
        title: 'Irrigación Coronaria, Drenaje Venoso e Inervación',
        content:
          'El miocardio extrae ~70–75 % del oxígeno arterial en reposo, por lo que depende de una perfusión coronaria continua predominante en diástole.',
        bullets: [
          {
            label: 'Arteria coronaria izquierda',
            text: 'Nace del seno de Valsalva izquierdo; se divide en Descendente Anterior (ADA: 2/3 anteriores del tabique y cara anterior del VI) y Circunfleja (Cx: cara lateral y posterior del VI).',
          },
          {
            label: 'Arteria coronaria derecha (ACD)',
            text: 'Nace del seno derecho; irriga AD, VD, nodo SA (60 %) y nodo AV (85–90 % en dominancia derecha via descendente posterior).',
          },
          {
            label: 'Drenaje venoso',
            text: 'Venas cardíacas magna, media y menor convergen en el seno coronario (surco AV posterior), que desemboca en la aurícula derecha; existen también venas cardíacas mínimas (de Tebesio).',
          },
          {
            label: 'Inervación autónoma (Plexo Cardíaco)',
            text: 'Fibras simpáticas preganglionares T1–T4 (efecto cronotrópico, inotrópico y dromotrópico positivo via receptores β1) y parasimpáticas del nervio vago / X par (efecto negativo principalmente sobre nodos SA y AV via M2).',
          },
        ],
      },
    ],
    relatedStructureIds: [
      'pericardio',
      'epicardio',
      'miocardio',
      'endocardio',
      'tabique_interauricular',
      'tabique_auriculoventricular',
      'tabique_interventricular',
      'auricula_derecha',
      'ventriculo_derecho',
      'banda_moderadora',
      'cono_arterioso',
      'auricula_izquierda',
      'ventriculo_izquierdo',
      'vestibulo_aortico',
      'valvula_tricuspide',
      'valvula_mitral',
      'valvula_pulmonar',
      'valvula_aortica',
      'aorta',
      'tronco_pulmonar',
      'vena_cava_superior',
      'vena_cava_inferior',
      'venas_pulmonares',
      'arteria_coronaria_derecha',
      'arteria_coronaria_izquierda',
      'seno_coronario',
    ],
  },

  {
    id: 2,
    numberLabel: '02',
    category: 'cardio',
    title: 'Circulación mayor y menor',
    shortTitle: 'Circulación mayor y menor',
    subtitle: 'Circuitos en serie pulmonar (baja presión) y sistémico (alta presión)',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.32, pericardio: 0.35, vasos: 1, cavidades: 0.92 },
      xrayCutaway: true,
      showBloodFlow: true,
      showAirFlow: false,
      showConduction: false,
      heartbeatBpm: 72,
      breathingRpm: 14,
      pathology: 'normal',
      featuredHotspots: [
        'vena_cava_superior',
        'auricula_derecha',
        'tronco_pulmonar',
        'venas_pulmonares',
        'auricula_izquierda',
        'aorta',
      ],
    },
    keyFacts: [
      { label: 'Presión pulmonar', value: '25 / 8 mmHg (PAM ~15)' },
      { label: 'Presión sistémica', value: '120 / 80 mmHg (PAM ~93)' },
      { label: 'Gasto equivalente', value: '~5.0 L/min en ambos' },
      { label: 'Resistencia', value: 'RVP ≈ 1/10 de la RVS' },
    ],
    overviewSections: [
      {
        id: 'circulacion-menor',
        title: 'Circulación Menor o Pulmonar (Hematosis)',
        content:
          'Circuito de baja presión y baja resistencia vascular que transporta el 100 % del gasto cardíaco derecho hacia los capilares alveolares para oxigenar la sangre y eliminar CO2.',
        bullets: [
          {
            label: 'Paso 1 · Retorno venoso',
            text: 'Sangre desoxigenada (PvO2 ~40 mmHg, SaO2 ~75 %) entra por VCS, VCI y seno coronario a la aurícula derecha.',
          },
          {
            label: 'Paso 2 · Bombeo derecho',
            text: 'Cruza la válvula tricúspide hacia el ventrículo derecho y es eyectada por la válvula pulmonar hacia el tronco pulmonar.',
          },
          {
            label: 'Paso 3 · Intercambio gaseoso',
            text: 'Las arterias pulmonares derecha e izquierda llegan a los lechos capilares alveolares, donde ocurre la hematosis (PaO2 sube a ~100 mmHg, SaO2 ~98 %).',
          },
          {
            label: 'Paso 4 · Retorno oxigenado',
            text: 'Las 4 venas pulmonares devuelven la sangre rica en oxígeno a la aurícula izquierda.',
          },
        ],
      },
      {
        id: 'circulacion-mayor',
        title: 'Circulación Mayor o Sistémica (Perfusión Tisular)',
        content:
          'Circuito de alta presión impulsado por el ventrículo izquierdo para vencer la resistencia vascular sistémica (RVS) y perfundir todos los órganos en paralelo.',
        bullets: [
          {
            label: 'Paso 1 · Cámara izquierda',
            text: 'De la aurícula izquierda pasa por la válvula mitral hacia el ventrículo izquierdo.',
          },
          {
            label: 'Paso 2 · Eyección aórtica',
            text: 'Atraviesa la válvula aórtica hacia aorta ascendente, cayado (tronco braquiocefálico, carótida izquierda, subclavia izquierda) y aorta descendente.',
          },
          {
            label: 'Paso 3 · Distribución capilar',
            text: 'Arterias musculares y arteriolas de resistencia regulan el flujo regional hacia capilares tisulares, entregando O2 y nutrientes.',
          },
          {
            label: 'Paso 4 · Retorno venoso',
            text: 'Las vénulas y venas confluyen en las venas cavas superior e inferior reiniciando el ciclo en la aurícula derecha.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'comparacion-hemodinamica',
        title: 'Comparación Hemodinámica: Serie y Gradientes de Presión',
        content:
          'Ambos ventrículos están dispuestos en serie y eyectan el mismo volumen sistólico (~70 mL/latido), pero contra resistencias diez veces diferentes.',
        metrics: [
          { label: 'Presión VD / Arteria Pulmonar', value: '25 / 8 mmHg', note: 'Baja poscarga; pared delgada' },
          { label: 'Presión VI / Aorta', value: '120 / 80 mmHg', note: 'Alta poscarga; pared gruesa' },
          { label: 'Presión Capilar Pulmonar (PCP)', value: '8–12 mmHg', note: 'Si > 18–20 mmHg → edema pulmonar' },
          { label: 'Presión Venosa Central (PVC)', value: '2–6 mmHg', note: 'Refleja precarga derecha' },
        ],
      },
    ],
    relatedStructureIds: [
      'vena_cava_superior',
      'auricula_derecha',
      'valvula_tricuspide',
      'ventriculo_derecho',
      'tronco_pulmonar',
      'venas_pulmonares',
      'auricula_izquierda',
      'valvula_mitral',
      'ventriculo_izquierdo',
      'aorta',
    ],
  },

  {
    id: 3,
    numberLabel: '03',
    category: 'cardio',
    title: 'Fisiología cardíaca',
    shortTitle: 'Fisiología cardíaca',
    subtitle: 'Ciclo cardíaco (S1/S2), gasto cardíaco, Frank-Starling y Ley de Laplace',
    isComplete: true,
    config3D: {
      preset: 'cutaway',
      sceneScope: 'macro',
      opacities: { pulmones: 0.16, pericardio: 0.25, vasos: 0.9, cavidades: 1 },
      xrayCutaway: true,
      showBloodFlow: true,
      showAirFlow: false,
      showConduction: false,
      heartbeatBpm: 70,
      breathingRpm: 14,
      pathology: 'normal',
      featuredHotspots: [
        'valvula_mitral',
        'valvula_tricuspide',
        'valvula_aortica',
        'valvula_pulmonar',
        'ventriculo_izquierdo',
      ],
    },
    interactiveWidget: 'cardiac_cycle',
    keyFacts: [
      { label: 'Ciclo (75 lpm)', value: '0.8 s (Sístole 0.3s · Diástole 0.5s)' },
      { label: 'Fracción Eyección', value: '55–70 % (Normal)' },
      { label: 'Gasto Cardíaco', value: 'GC = FC × VS (~5.0 L/min)' },
      { label: 'Ley de Laplace', value: 'T = (P × r) / (2 × h)' },
    ],
    overviewSections: [
      {
        id: 'fases-ciclo',
        title: 'Fases del Ciclo Cardíaco (Diagrama de Wiggers)',
        content:
          'Cada latido alterna una fase de contracción y vaciado (sístole) con una de relajación y llenado (diástole). Observa el movimiento sincronizado de las 4 válvulas en el modelo 3D.',
        bullets: [
          {
            label: '1. Llenado rápido y diástasis',
            text: 'Al caer la presión ventricular bajo la auricular, se abren las válvulas AV (tricúspide y mitral) y fluye el ~80 % del llenado ventricular pasivamente.',
          },
          {
            label: '2. Patada auricular (Sístole auricular)',
            text: 'La contracción auricular (onda P → onda a venosa) aporta el último ~20 % del volumen telediastólico (esencial en taquicardia o hipertrofia rígida).',
          },
          {
            label: '3. Contracción isovolumétrica (S1)',
            text: 'La presión ventricular supera a la auricular cerrando súbitamente las válvulas mitral y tricúspide (primer ruido cardíaco S1 "lub"). Todas las válvulas permanecen cerradas sin cambio de volumen.',
          },
          {
            label: '4. Eyección ventricular',
            text: 'Al superar la presión aórtica (~80 mmHg) y pulmonar (~8 mmHg), se abren las válvulas sigmoideas. Se eyecta el volumen sistólico (~70 mL de un VTD ~120 mL → FE normal 55–70 %).',
          },
          {
            label: '5. Relajación isovolumétrica (S2)',
            text: 'Al descender la presión ventricular bajo la arterial, la sangre intenta refluir y cierra las válvulas aórtica y pulmonar (segundo ruido S2 "dub", con desdoblamiento inspiratorio fisiológico A2–P2).',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'determinantes-gc',
        title: 'Determinantes del Gasto Cardíaco y Leyes Mecánicas',
        content:
          'El gasto cardíaco (GC = FC × VS) se adapta continuamente a las demandas metabólicas tisulares mediante la regulación del volumen sistólico por tres variables: precarga, contractilidad y poscarga.',
        bullets: [
          {
            label: 'Precarga y Ley de Frank-Starling',
            text: 'Grado de estiramiento de los cardiomiocitos al final de la diástole (VTD). A mayor retorno venoso, mayor estiramiento sarcomérico hasta un límite óptimo (2.2 µm), incrementando la sensibilidad al Ca2+ y la fuerza de eyección.',
          },
          {
            label: 'Contractilidad (Inotropismo)',
            text: 'Fuerza intrínseca de acortamiento independiente de la precarga. Aumenta con catecolaminas (β1 → AMPc → ↑Ca2+ citosólico) y disminuye con hipoxia, acidosis o β-bloqueantes.',
          },
          {
            label: 'Poscarga y Ley de Laplace',
            text: 'Resistencia contra la cual se vacía el ventrículo (RVS e impedancia aórtica). Según Laplace, la tensión parietal T = (P × r) / (2h): un aumento de presión (HTA) o radio (dilatación) eleva la tensión y el consumo de O2; el aumento del grosor (h, hipertrofia) la compensa.',
          },
        ],
      },
    ],
    relatedStructureIds: [
      'valvula_mitral',
      'valvula_tricuspide',
      'valvula_aortica',
      'valvula_pulmonar',
      'ventriculo_izquierdo',
      'ventriculo_derecho',
    ],
  },

  {
    id: 4,
    numberLabel: '04',
    category: 'cardio',
    title: 'Conducción cardíaca',
    shortTitle: 'Conducción cardíaca',
    subtitle: 'Anatomía del sistema cardionector, jerarquía de marcapasos y propagación ventricular',
    isComplete: true,
    config3D: {
      preset: 'cutaway',
      sceneScope: 'macro',
      opacities: { pulmones: 0.14, pericardio: 0.2, vasos: 0.65, cavidades: 0.95 },
      xrayCutaway: true,
      showBloodFlow: false,
      showAirFlow: false,
      showConduction: true,
      heartbeatBpm: 72,
      breathingRpm: 14,
      pathology: 'normal',
      featuredHotspots: ['nodo_sa', 'vias_internodales', 'nodo_av', 'haz_his_purkinje', 'fibras_purkinje'],
    },
    interactiveWidget: 'conduction_sequence',
    keyFacts: [
      { label: 'Nodo SA (Primario)', value: '60–100 lpm' },
      { label: 'Nodo AV (Secundario)', value: '40–60 lpm · Retraso 0.10 s' },
      { label: 'Purkinje (Terciario)', value: '20–40 lpm · 2–4 m/s' },
      { label: 'Aislamiento fibroso', value: 'Solo cruza el Haz de His' },
    ],
    overviewSections: [
      {
        id: 'via-conduccion-anatomia',
        title: 'Anatomía y Secuencia Fisiológica de la Conducción',
        content:
          'El corazón genera y propaga su propio impulso eléctrico siguiendo un circuito anatómico especializado que garantiza la contracción auricular previa a la ventricular.',
        bullets: [
          {
            label: '1. Nodo Sinoauricular (SA)',
            text: 'Marcapasos principal del corazón (60–100 lpm). Situado en el espesor subepicárdico de la aurícula derecha junto a la desembocadura de la vena cava superior (extremo superior de la cresta terminal).',
          },
          {
            label: '2. Vías Internodales y Haz de Bachmann',
            text: 'Tres tractos auriculares conducen el impulso a ~1.0 m/s desde el nodo SA hasta el nodo AV: tracto anterior (emite el haz de Bachmann hacia la aurícula izquierda para despolarizar ambas aurículas casi al unísono), tracto medio (de Wenckebach) y tracto posterior (de Thorel).',
          },
          {
            label: '3. Nodo Auriculoventricular (AV)',
            text: 'Ubicado en la base del tabique interauricular dentro del triángulo de Koch (sobre el anillo tricuspídeo y cerca del seno coronario). Conduce lentamente (~0.05 m/s) generando un retraso fisiológico de ~0.10 s; además actúa como marcapasos secundario de respaldo (40–60 lpm).',
          },
          {
            label: '4. Haz de His y Ramas Derecha e Izquierda',
            text: 'Única vía eléctrica capaz de perforar el esqueleto fibroso aislante auriculoventricular. Se bifurca en el tabique interventricular en rama derecha (recorre la banda moderadora hacia el músculo papilar anterior) y rama izquierda (dividida en fascículo anterior superior y fascículo posterior inferior).',
          },
          {
            label: '5. Fibras de Purkinje',
            text: 'Red terminal subendocárdica de conducción ultrarrápida (2–4 m/s; automatismo de escape de 20–40 lpm) que excita primero el ápex y asciende hacia la base ventricular para impulsar la sangre hacia la aorta y el tronco pulmonar.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'jerarquia-y-retraso',
        title: 'Jerarquía de Marcapasos y Papel del Retraso AV',
        content:
          'Si el marcapasos superior falla o se bloquea, la estación inmediatamente inferior asume el ritmo a su frecuencia intrínseca.',
        metrics: [
          { label: 'Nodo Sinoauricular (SA)', value: '60–100 lpm', note: 'Supresión por sobreestimulación sobre los demás nodos' },
          { label: 'Nodo AV / Unión AV', value: '40–60 lpm', note: 'Ritmo de escape nodal y filtro ante taquiarritmias auriculares' },
          { label: 'Sistema His–Purkinje', value: '20–40 lpm', note: 'Ritmo idioventricular de rescate extremo' },
          { label: 'Retraso fisiológico AV', value: '~0.10 s', note: 'Permite completar la patada auricular antes de la sístole ventricular' },
        ],
      },
    ],
    relatedStructureIds: ['nodo_sa', 'vias_internodales', 'nodo_av', 'haz_his_purkinje', 'fibras_purkinje'],
  },

  {
    id: 16,
    numberLabel: '16',
    category: 'cardio',
    title: 'Potencial de acción cardíaco',
    shortTitle: 'Potencial de acción',
    subtitle: 'Electrofisiología celular: respuesta rápida vs lenta, canales iónicos y períodos refractarios',
    isComplete: true,
    config3D: {
      preset: 'cutaway',
      sceneScope: 'macro',
      opacities: { pulmones: 0.14, pericardio: 0.2, vasos: 0.65, cavidades: 0.95 },
      xrayCutaway: true,
      showBloodFlow: false,
      showAirFlow: false,
      showConduction: true,
      heartbeatBpm: 72,
      breathingRpm: 14,
      pathology: 'normal',
      featuredHotspots: ['ventriculo_izquierdo', 'nodo_sa', 'nodo_av', 'fibras_purkinje'],
    },
    interactiveWidget: 'action_potential',
    keyFacts: [
      { label: 'Reposo miocito (Rápida)', value: '-90 mV (IK1)' },
      { label: 'Duración meseta (Fase 2)', value: '150–200 ms (ICa-L / IK)' },
      { label: 'Marcapasos (Lenta)', value: '-60 mV → -40 mV (If)' },
      { label: 'Sin tetania cardíaca', value: 'PRA ~200 ms (Fase 2)' },
    ],
    overviewSections: [
      {
        id: 'respuesta-rapida-vs-lenta',
        title: 'Dos Perfiles Eléctricos: Respuesta Rápida vs Respuesta Lenta',
        content:
          'Las células cardíacas se dividen en dos grandes tipos según su potencial de reposo y el canal responsable de la fase 0 de despolarización.',
        bullets: [
          {
            label: 'Respuesta Rápida (Miocitos ventriculares, auriculares y Purkinje)',
            text: 'Poseen un potencial de reposo muy negativo (-90 mV) mantenido por canales de K⁺ IK1. Esto mantiene disponibles los canales rápidos de Na⁺ (INa), generando un ascenso vertical rápido y una meseta prolongada (Fase 2) con duración total de 250–300 ms.',
          },
          {
            label: 'Respuesta Lenta (Células marcapasos de Nodo SA y Nodo AV)',
            text: 'Carecen de corriente IK1 intensa; su potencial diastólico máximo ronda los -60 mV, por lo que los canales rápidos de Na⁺ están inactivos. Su despolarización depende de la entrada lenta de Ca²⁺ tipo L (ICa-L) y muestran despolarización diastólica espontánea en Fase 4.',
          },
        ],
      },
      {
        id: 'fases-ionicas-resumen',
        title: 'Canales Iónicos Fase por Fase',
        content:
          'Cada inflexión de la curva mV vs ms refleja la apertura o el cierre coordinado de compuertas selectivas de Na⁺, Ca²⁺ y K⁺.',
        bullets: [
          {
            label: 'Fase 0 (Ascenso)',
            text: 'Respuesta rápida: apertura masiva de canales rápidos de Na⁺ (INa) de -90 a +20 mV. Respuesta lenta: apertura de canales lentos Ca²⁺ tipo L (ICa-L) desde el umbral de -40 mV.',
          },
          {
            label: 'Fase 1 (Repolarización temprana)',
            text: 'Solo presente en respuesta rápida: cierre/inactivación de INa y breve salida transitoria de K⁺ (corriente Ito) que forma una muesca.',
          },
          {
            label: 'Fase 2 (Meseta / Plateau)',
            text: 'Exclusiva de respuesta rápida: equilibrio entre la entrada sostenida de Ca²⁺ por canales tipo L (ICa-L, esencial para el acoplamiento excitación-contracción) y la salida gradual de K⁺ (IKr, IKs).',
          },
          {
            label: 'Fase 3 (Repolarización final)',
            text: 'Se cierran los canales de Ca²⁺ tipo L y predomina la salida rápida de K⁺ (IKr, IKs e IK1 al final), devolviendo la membrana a su valor basal.',
          },
          {
            label: 'Fase 4 (Reposo vs Prepotencial)',
            text: 'En miocitos contráctiles es estable (-90 mV por IK1 y bomba Na⁺/K⁺ ATPasa). En células marcapasos asciende espontáneamente (-60 a -40 mV) por la corriente "Funny" If (entrada lenta de Na⁺) y canales Ca²⁺ tipo T (ICa-T).',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'periodos-refractarios-tetania',
        title: 'Períodos Refractarios y Prevención de la Tetania Cardíaca',
        content:
          'A diferencia del músculo esquelético, el miocardio no puede entrar en contracción tetánica sostenida porque la duración del potencial de acción iguala casi a la duración de la contracción mecánica.',
        bullets: [
          {
            label: 'Período Refractario Absoluto (PRA)',
            text: 'Abarca las Fases 0, 1, 2 y parte inicial de la Fase 3 (hasta ~ -50 mV). Ningún estímulo, por intenso que sea, puede generar un nuevo potencial de acción porque las compuertas de inactivación de los canales de Na⁺ siguen cerradas.',
          },
          {
            label: 'Período Refractario Relativo (PRR)',
            text: 'Comprende el tramo final de la Fase 3 (-50 a -90 mV). Algunos canales de Na⁺ ya se han recuperado: un estímulo supraumbral sí puede disparar un potencial prematuro (extrasístole), aunque de menor amplitud y conducción más lenta.',
          },
          {
            label: 'Importancia hemodinámica',
            text: 'Al proteger casi toda la sístole con el PRA gracias a la meseta de Fase 2, el corazón garantiza una relajación diastólica completa entre latidos para volver a llenarse de sangre.',
          },
        ],
      },
    ],
    relatedStructureIds: ['ventriculo_izquierdo', 'nodo_sa', 'nodo_av', 'fibras_purkinje'],
  },

  {
    id: 17,
    numberLabel: '17',
    category: 'cardio',
    title: 'Electrocardiograma (ECG)',
    shortTitle: 'Electrocardiograma',
    subtitle: 'Lectura paso a paso: calibración del papel, 12 derivaciones, ondas y método en 4 pasos',
    isComplete: true,
    config3D: {
      preset: 'cutaway',
      sceneScope: 'macro',
      opacities: { pulmones: 0.14, pericardio: 0.2, vasos: 0.65, cavidades: 0.95 },
      xrayCutaway: true,
      showBloodFlow: false,
      showAirFlow: false,
      showConduction: true,
      heartbeatBpm: 75,
      breathingRpm: 14,
      pathology: 'normal',
      featuredHotspots: ['nodo_sa', 'nodo_av', 'haz_his_purkinje', 'ventriculo_izquierdo'],
    },
    interactiveWidget: 'ecg_reader',
    keyFacts: [
      { label: 'Velocidad estándar', value: '25 mm/s (1 mm = 0.04 s)' },
      { label: 'Voltaje estándar', value: '10 mm/mV (1 mm = 0.1 mV)' },
      { label: 'Intervalo PR normal', value: '0.12–0.20 s (3–5 mm)' },
      { label: 'Regla rápida FC', value: '300 / cuadros grandes' },
    ],
    overviewSections: [
      {
        id: 'ecg-calibracion',
        title: 'Calibración del Papel Milimetrado del ECG',
        content:
          'Antes de interpretar cualquier trazo, verifica siempre el rectángulo de calibración impreso al inicio del papel.',
        metrics: [
          { label: 'Velocidad estándar del papel', value: '25 mm/s', note: '5 cuadros grandes equivalen a 1 segundo' },
          { label: '1 cuadro pequeño (1 mm) horizontal', value: '0.04 s (40 ms)', note: 'Unidad mínima de tiempo' },
          { label: '1 cuadro grande (5 mm) horizontal', value: '0.20 s (200 ms)', note: 'Formado por 5 cuadros pequeños' },
          { label: 'Voltaje estándar (calibración)', value: '10 mm/mV', note: '1 cuadro pequeño = 0.1 mV · 2 cuadros grandes = 1.0 mV' },
        ],
      },
      {
        id: 'ecg-derivaciones',
        title: 'Derivaciones Cardíacas y Territorios Anatómicos',
        content:
          'El ECG estándar de 12 derivaciones observa la actividad eléctrica desde dos planos perpendiculares: 6 en el plano frontal (miembros) y 6 en el plano horizontal (precordiales).',
        bullets: [
          {
            label: 'Plano Frontal Bipolares (DI, DII, DIII)',
            text: 'DI (0°, lateral alta), DII (+60°, paralela al eje anatómico, ideal para ritmo/onda P) y DIII (+120°, inferior).',
          },
          {
            label: 'Plano Frontal Monopolares Aumentadas (aVR, aVL, aVF)',
            text: 'aVR (-150°, apunta a cavidad derecha/hombro derecho: ondas normalmente negativas), aVL (-30°, lateral alta) y aVF (+90°, cara inferior).',
          },
          {
            label: 'Plano Horizontal / Precordiales (V1–V6)',
            text: 'V1–V2 (4.º EIC paraesternal: cara septal), V3–V4 (cara anterior y ápex, zona de transición R ≈ S) y V5–V6 (5.º EIC axilar anterior/media: cara lateral baja del VI).',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'ecg-guia-4-pasos',
        title: 'Guía Práctica en 4 Pasos para Leer un ECG Normal',
        content:
          'Aplica siempre el mismo orden sistemático para no pasar por alto arritmias, bloqueos ni signos de isquemia.',
        bullets: [
          {
            label: 'Paso 1 · Frecuencia Cardíaca (FC)',
            text: 'En ritmo regular: divide 300 entre el número de cuadros grandes entre dos ondas R consecutivas (ej. 4 cuadros = 75 lpm) o 1,500 entre cuadros pequeños. En ritmo irregular: cuenta los QRS en 6 segundos (30 cuadros grandes) y multiplica por 10.',
          },
          {
            label: 'Paso 2 · Ritmo y Regularidad',
            text: 'Confirma intervalos R–R iguales y criterios de ritmo sinusal: toda onda P precede a un QRS, intervalo PR constante (0.12–0.20 s) y onda P positiva en DI, DII y aVF (negativa en aVR).',
          },
          {
            label: 'Paso 3 · Eje Eléctrico (DI y aVF)',
            text: 'Normal (-30° a +90°): QRS predominantemente positivo en DI y en aVF. Si DI(+) y aVF(-), revisa DII para distinguir eje izquierdo fisiológico vs patológico (< -30°). Si DI(-) y aVF(+), desviación a la derecha (> +90°).',
          },
          {
            label: 'Paso 4 · Ondas, Intervalos, Punto J y Segmento ST',
            text: 'Revisa PR (0.12–0.20 s), QRS (< 0.12 s), Punto J (unión exacta entre el final de la onda S y el inicio del ST), Segmento ST isoeléctrico (sin supradesnivel ni infradesnivel), Onda T asimétrica concordante y QTc (350–440 ms).',
          },
        ],
      },
    ],
    relatedStructureIds: ['nodo_sa', 'nodo_av', 'haz_his_purkinje', 'ventriculo_izquierdo', 'fibras_purkinje'],
  },

  // =========================================================================
  // CATEGORÍA 2: PULMONES Y FISIOLOGÍA RESPIRATORIA (9–10)
  // =========================================================================
  {
    id: 9,
    numberLabel: '09',
    category: 'respiratorio',
    title: 'Anatomía respiratoria',
    shortTitle: 'Anatomía respiratoria',
    subtitle: 'Vías aéreas superiores e inferiores, árbol bronquial, lóbulos, pleuras y unidad alveolar',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.58, pericardio: 0.35, vasos: 0.55, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: false,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 72,
      breathingRpm: 15,
      pathology: 'normal',
      featuredHotspots: [
        'cavidad_nasal_faringe',
        'laringe',
        'traquea',
        'carina',
        'bronquio_derecho',
        'pulmon_derecho',
        'pulmon_izquierdo',
        'pleura',
        'diafragma',
      ],
    },
    keyFacts: [
      { label: 'Generaciones vía aérea', value: '23 (0–16 Conducción · 17–23 Resp.)' },
      { label: 'Espacio muerto anatómico', value: '~150 mL (sin hematosis)' },
      { label: 'Área alveolar total', value: '70–100 m² (~400M alvéolos)' },
      { label: 'Presión intrapleural', value: '-4 a -8 cmH2O' },
    ],
    overviewSections: [
      {
        id: 'vias-superiores',
        title: 'Vías Aéreas Superiores: Acondicionamiento y Protección',
        content:
          'Antes de alcanzar los pulmones, el aire es filtrado, calentado a 37 °C y saturado con vapor de agua al 100 %.',
        bullets: [
          {
            label: 'Narinas, vibrisas y vestíbulo nasal',
            text: 'Orificios de entrada revestidos por piel con pelos gruesos (vibrisas) que atrapan partículas > 10 µm.',
          },
          {
            label: 'Tabique, cornetes y meatos nasales',
            text: 'El tabique divide ambas fosas; los cornetes superior, medio e inferior crean flujo aéreo turbulento que impacta partículas contra la mucosa ciliada y drena los senos paranasales y conducto nasolagrimal en los meatos.',
          },
          {
            label: 'Mucosa ciliada, senos paranasales y coanas',
            text: 'Epitelio ciliado secretor de moco; los senos (frontal, etmoidal, esfenoidal, maxilar) calientan/humidifican aire y actúan como resonadores; las coanas abren hacia la nasofaringe.',
          },
          {
            label: 'Faringe (naso, oro y laringofaringe)',
            text: 'Nasofaringe (exclusivamente aérea, amígdala faríngea y trompa de Eustaquio), orofaringe y laringofaringe (encrucijada común digestiva y respiratoria).',
          },
          {
            label: 'Laringe y glotis',
            text: 'Armazón cartilaginoso con cartílago tiroides (protección anterior), cricoides (anillo completo de soporte), epiglotis (sella la entrada al deglutir), aritenoides (rotan para tensar/aducir las cuerdas vocales) y glotis (hendidura entre cuerdas vocales verdaderas para fonación y maniobra de Valsalva).',
          },
        ],
      },
      {
        id: 'vias-inferiores',
        title: 'Vías Aéreas Inferiores: Zona de Conducción (Gen. 0–16)',
        content:
          'Comprende el espacio muerto anatómico (~150 mL), encargado exclusivamente de conducir el aire sin realizar intercambio gaseoso.',
        bullets: [
          {
            label: 'Tráquea y Carina',
            text: 'Tubo de 10–12 cm con 16–20 anillos cartilaginosos en C que evitan el colapso y músculo traqueal liso posterior (permite paso esofágico y acelera la tos). Se bifurca en la carina (T4–T5), zona de máxima sensibilidad tusígena.',
          },
          {
            label: 'Bronquios principales: Derecho vs Izquierdo',
            text: 'El bronquio derecho es más ancho, más corto (~2.5 cm) y más vertical (principal vía de aspiración); el izquierdo es más estrecho, más largo (~5 cm) y más horizontal al pasar bajo el cayado aórtico.',
          },
          {
            label: 'Bronquios lobares, segmentarios y bronquiolos',
            text: 'Los lobares (3 derechos, 2 izquierdos) se dividen en segmentarios (10 derechos, 8–10 izquierdos, unidad quirúrgica broncopulmonar). Los bronquiolos carecen de cartílago y poseen abundante músculo liso (regulan resistencia al flujo) hasta los bronquiolos terminales (gen. 16).',
          },
        ],
      },
      {
        id: 'zona-respiratoria',
        title: 'Zona Respiratoria y Unidad Alveolar (Gen. 17–23)',
        content:
          'Cambia al visor microscópico "Alvéolo-Capilar" desde la barra inferior para inspeccionar estas células en 3D.',
        bullets: [
          {
            label: 'Bronquiolos respiratorios, conductos y sacos alveolares',
            text: 'Primeras estructuras con alvéolos parietales donde comienza la hematosis.',
          },
          {
            label: 'Neumocitos Tipo I',
            text: 'Células epiteliales planas ultrafinas (~95 % de la superficie alveolar) que conforman la barrera de difusión.',
          },
          {
            label: 'Neumocitos Tipo II',
            text: 'Células cúbicas secretoras de surfactante pulmonar (fosfolípidos) y precursoras de reparación epitelial.',
          },
          {
            label: 'Macrófagos alveolares',
            text: 'Células fagocíticas libres encargadas de limpiar microorganismos y polvo del espacio alveolar.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'lobulos-pleuras-circulacion',
        title: 'Lóbulos, Fisuras, Pleuras y Doble Circulación Pulmonar',
        content:
          'Organización macroscópica y vascular que sustenta la expansión mecánica y nutrición tisular.',
        bullets: [
          {
            label: 'Pulmón derecho vs izquierdo',
            text: 'Derecho: 3 lóbulos (superior, medio e inferior) separados por fisura horizontal y fisura oblicua. Izquierdo: 2 lóbulos (superior e inferior) separados por fisura oblicua, con escotadura cardíaca y língula.',
          },
          {
            label: 'Pleuras y cavidad pleural',
            text: 'Pleura visceral (adherida al pulmón) y parietal (tapiza caja torácica y diafragma); entre ambas la cavidad pleural con líquido seroso a presión subatmosférica que acopla el pulmón al tórax.',
          },
          {
            label: 'Doble circulación',
            text: 'Circulación pulmonar (funcional, todo el GC derecho para hematosis) y circulación bronquial (nutricia, ~1–2 % del GC izquierdo nacido de la aorta torácica para irrigar bronquios y tejido de sostén).',
          },
        ],
      },
    ],
    relatedStructureIds: [
      'narinas_vestibulo',
      'tabique_nasal',
      'cornetes_meatos',
      'senos_paranasales',
      'coanas',
      'faringe',
      'laringe',
      'traquea',
      'carina',
      'bronquio_derecho',
      'bronquio_izquierdo',
      'bronquios_lobares',
      'bronquios_segmentarios',
      'bronquiolos',
      'bronquiolos_terminales',
      'pulmon_derecho',
      'pulmon_izquierdo',
      'pleura_visceral',
      'pleura_parietal',
      'cavidad_pleural',
      'diafragma',
      'bronquiolo_respiratorio',
      'alveolo_neumocito_1',
      'neumocito_2_surfactante',
      'macrofago_alveolar',
      'red_capilar_alveolar',
    ],
  },

  {
    id: 10,
    numberLabel: '10',
    category: 'respiratorio',
    title: 'Fisiología de la respiración',
    shortTitle: 'Fisiología respiratoria',
    subtitle: 'Mecánica (Boyle/Laplace), volúmenes, difusión, relación V/Q, transporte O2/CO2 y control',
    isComplete: true,
    config3D: {
      preset: 'alveolus',
      sceneScope: 'alveolus',
      opacities: { pulmones: 0.88, pericardio: 0.5, vasos: 1, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: true,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 72,
      breathingRpm: 16,
      pathology: 'normal',
      featuredHotspots: [
        'bronquiolo_respiratorio',
        'alveolo_neumocito_1',
        'neumocito_2_surfactante',
        'macrofago_alveolar',
        'red_capilar_alveolar',
      ],
    },
    interactiveWidget: 'respiratory_mechanics',
    keyFacts: [
      { label: 'Volumen Corriente (VT)', value: '~500 mL (Vent. alv. ~4.2 L/min)' },
      { label: 'Capacidad Vital (CV)', value: '~4,600 mL (VT + VRI + VRE)' },
      { label: 'Relación V/Q media', value: '0.8 (Ápex > 3 · Base < 0.6)' },
      { label: 'P50 Hemoglobina', value: '27 mmHg (Efecto Bohr)' },
    ],
    overviewSections: [
      {
        id: 'mecanica-ventilatoria',
        title: 'Mecánica Ventilatoria, Distensibilidad y Surfactante',
        content:
          'La ventilación obedece a la Ley de Boyle (P₁·V₁ = P₂·V₂): al expandir la caja torácica cae la presión alveolar (-1 a -2 cmH2O) aspirando aire hacia el interior.',
        bullets: [
          {
            label: 'Músculos respiratorios',
            text: 'Inspiración normal (activa): diafragma (75 % del trabajo) e intercostales externos; inspiratoria forzada añade ECM, escalenos y pectorales. Espiración tranquila (pasiva por retracción elástica); espiración forzada usa abdominales (rectos/oblicuos) e intercostales internos.',
          },
          {
            label: 'Distensibilidad (Compliance = ΔV / ΔP)',
            text: 'Facilidad de expansión pulmonar determinada por fibras elásticas y tensión superficial alveolar. Disminuye en fibrosis o edema; aumenta en el enfisema por pérdida de elastina.',
          },
          {
            label: 'Tensión superficial, Surfactante y Ley de Laplace',
            text: 'Por Laplace (P = 2T / r), un alvéolo pequeño tendría mayor presión de colapso que uno grande. El surfactante reduce la tensión superficial T proporcionalmente más en alvéolos pequeños, estabilizando su apertura.',
          },
        ],
      },
      {
        id: 'difusion-vq',
        title: 'Barrera Alveolocapilar, Difusión y Relación V/Q',
        content:
          'Los gases atraviesan pasivamente la membrana respiratoria (~0.5 µm) a favor de su gradiente de presión parcial según la Ley de Fick.',
        bullets: [
          {
            label: 'Gradientes alveolocapilares',
            text: 'En sangre venosa mixta entra PO2 = 40 mmHg y PCO2 = 45 mmHg; frente al gas alveolar (PAO2 = 104 mmHg, PACO2 = 40 mmHg), el equilibrio se alcanza en ~0.25 s (1/3 del tiempo de tránsito capilar).',
          },
          {
            label: 'Relación Ventilación / Perfusión (V/Q)',
            text: 'Media global ~0.8. Por gravedad en bipedestación, la base recibe mucha más perfusión que ventilación relativa (V/Q ~0.6), mientras el ápex está sobreventilado respecto a su perfusión (V/Q > 3). V/Q = 0 equivale a cortocircuito (shunt); V/Q = ∞ equivale a espacio muerto fisiológico.',
          },
        ],
      },
      {
        id: 'volumenes-espirometria',
        title: 'Volúmenes y Capacidades Pulmonares',
        content:
          'Explora la barra interactiva en la pestaña "Fisiología e Interactivos" para visualizar cómo se suman los 4 volúmenes en las 4 capacidades.',
        metrics: [
          { label: 'Volumen Corriente (VT)', value: '500 mL', note: 'Respiración basal tranquila' },
          { label: 'Vol. Reserva Inspiratoria (VRI)', value: '3,000 mL', note: 'Inspiración máxima adicional' },
          { label: 'Vol. Reserva Espiratoria (VRE)', value: '1,100 mL', note: 'Espiración forzada adicional' },
          { label: 'Volumen Residual (VR)', value: '1,200 mL', note: 'Permanece tras espiración máxima (no espirométrico)' },
          { label: 'Capacidad Vital (CV)', value: '4,600 mL', note: 'VT + VRI + VRE' },
          { label: 'Capacidad Pulmonar Total (CPT)', value: '5,800 mL', note: 'CV + VR' },
          { label: 'Capacidad Residual Funcional (CRF)', value: '2,300 mL', note: 'VRE + VR (equilibrio elástico tórax-pulmón)' },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'transporte-gases-bohr',
        title: 'Transporte de O2 y CO2 en Sangre y Efecto Bohr',
        content:
          'La hemoglobina multiplica por ~65 la capacidad de transporte de O2 de la sangre, mientras que el sistema tampón bicarbonato transporta la mayor parte del CO2.',
        bullets: [
          {
            label: 'Transporte de O2 y Curva de Disociación Hb-O2',
            text: '98.5 % unido a hemoglobina (oxihemoglobina, forma sigmoidea por cooperatividad alostérica) y 1.5 % disuelto (determina la PaO2). Efecto Bohr: en tejidos activos (↑CO2, ↓pH, ↑T°, ↑2,3-BPG) la curva se desvía a la derecha facilitando la liberación de O2.',
          },
          {
            label: 'Transporte de CO2 y Desplazamiento de Cloruros',
            text: '~70 % como HCO3⁻ (dentro del eritrocito la anhidrasa carbónica hidrata CO2 + H2O ⇄ H2CO3 ⇄ H⁺ + HCO3⁻; el HCO3⁻ sale al plasma intercambiado por Cl⁻ mediante la banda 3 o desplazamiento de cloruros de Hamburger), ~23 % unido a grupos amino de Hb (carbaminohemoglobina, favorecido por efecto Haldane) y ~7 % disuelto.',
          },
        ],
      },
      {
        id: 'control-respiratorio',
        title: 'Control Bulbar/Protuberancial y Quimiorreceptores',
        content:
          'El ritmo automático nace en el tronco encefálico y se modula continuamente por sensores químicos de pH, PCO2 y PO2.',
        bullets: [
          {
            label: 'Centros bulbares y protuberanciales',
            text: 'Grupo Respiratorio Dorsal (GRD, rampa inspiratoria), complejo pre-Bötzinger (generador del ritmo), Grupo Respiratorio Ventral (GRV, espiración forzada), Centro Neumotáxico protuberancial (limita la duración inspiratoria aumentando la frecuencia) y Centro Apnéustico.',
          },
          {
            label: 'Quimiorreceptores centrales y periféricos',
            text: 'Centrales (superficie ventral del bulbo): principal estímulo minuto a minuto; responden a cambios de H⁺ en el LCR derivados de la difusión de PaCO2. Periféricos (cuerpos carotídeos via IX par y aórticos via X par): detectan hipoxemia significativa (PaO2 < 60 mmHg), hipercapnia y acidosis metabólica.',
          },
        ],
      },
    ],
    relatedStructureIds: [
      'diafragma',
      'pleura',
      'bronquiolo_respiratorio',
      'alveolo_neumocito_1',
      'neumocito_2_surfactante',
      'macrofago_alveolar',
      'red_capilar_alveolar',
    ],
  },

  // =========================================================================
  // CATEGORÍA 3: PATOLOGÍAS CARDIOPULMONARES (5–8 y 11–15 — Ficha Completa)
  // =========================================================================
  {
    id: 5,
    numberLabel: '05',
    category: 'patologia',
    title: 'HTA sistémica',
    shortTitle: 'HTA sistémica',
    subtitle: 'Elevación sostenida de la presión arterial, sobrecarga de poscarga e hipertrofia ventricular izquierda',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.42, pericardio: 0.88, vasos: 1, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: true,
      showAirFlow: false,
      showConduction: false,
      heartbeatBpm: 86,
      breathingRpm: 15,
      pathology: 'hta',
      featuredHotspots: ['ventriculo_izquierdo', 'aorta', 'valvula_aortica'],
    },
    keyFacts: [
      { label: 'Diagnóstico', value: 'PA ≥ 140/90 mmHg en consulta' },
      { label: 'Cambio 3D activo', value: 'Hipertrofia concéntrica del VI' },
      { label: 'Determinante', value: 'PA = Gasto Cardíaco × RVP' },
      { label: 'Órganos diana', value: 'Corazón · Cerebro · Riñón · Retina' },
    ],
    overviewSections: [
      {
        id: 'hta-que-es',
        title: 'Qué es',
        content:
          'La hipertensión arterial (HTA) sistémica es una enfermedad cardiovascular crónica caracterizada por una elevación persistente de la presión que ejerce la sangre contra las paredes arteriales (≥ 140/90 mmHg en mediciones repetidas; ≥ 130/80 mmHg según guías AHA/ACC).',
      },
      {
        id: 'hta-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Surge de un desequilibrio entre el gasto cardíaco y la resistencia vascular periférica (RVP), mediado por hiperactividad simpática, activación del sistema renina-angiotensina-aldosterona (SRAA), retención renal de sodio y disfunción endotelial.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'Observa el engrosamiento marcado de la pared del ventrículo izquierdo (hipertrofia concéntrica). Al aumentar la poscarga aórtica (P), el miocardio añade sarcómeros en paralelo para incrementar el espesor parietal (h) y normalizar el estrés según la Ley de Laplace (T = P·r / 2h), reduciendo la distensibilidad diastólica.',
          },
        ],
      },
      {
        id: 'hta-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'En ~90–95 % de los pacientes es HTA primaria (esencial), de origen multifactorial genético y ambiental; el 5–10 % restante es secundaria (enfermedad renal parenquimatosa, estenosis arterial renal, hiperaldosteronismo primario, apnea del sueño).',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Suele cursar asintomática durante años ("asesino silencioso"). En cifras muy altas o daño orgánico puede presentar cefalea occipital matutina, acúfenos, fosfenos, disnea de esfuerzo o epistaxis.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'hta-prevenir',
        title: 'Cómo prevenir',
        content:
          'Las medidas de estilo de vida reducen significativamente la presión arterial sistólica y potencian el tratamiento farmacológico.',
        bullets: [
          {
            label: 'Nutrición y sodio',
            text: 'Dieta tipo DASH rica en frutas, verduras y potasio; restringir el consumo de sal (< 5 g/día) y ultraprocesados.',
          },
          {
            label: 'Hábitos saludables',
            text: 'Ejercicio aeróbico regular (150 min/semana), control del peso corporal, abandono del tabaco, moderación del alcohol y manejo del estrés/sueño.',
          },
        ],
      },
      {
        id: 'hta-medicamentos',
        title: 'Medicamentos habituales',
        content:
          'El tratamiento suele iniciarse con combinaciones a dosis bajas para controlar distintas vías presoras.',
        bullets: [
          {
            label: 'IECA y ARA-II (ej. enalapril, ramipril / losartán, valsartán)',
            text: 'Bloquean el SRAA produciendo vasodilatación arterial/venosa y frenando el remodelado e hipertrofia ventricular.',
          },
          {
            label: 'Calcioantagonistas dihidropiridínicos (ej. amlodipino)',
            text: 'Inhiben canales de calcio tipo L en músculo liso arteriolar disminuyendo directamente la resistencia vascular periférica.',
          },
          {
            label: 'Diuréticos tiazídicos (ej. hidroclorotiazida, clortalidona, indapamida)',
            text: 'Favorecen la natriuresis reduciendo el volumen plasmático y la reactividad vascular a largo plazo.',
          },
          {
            label: 'Betabloqueantes (ej. bisoprolol, metoprolol)',
            text: 'Disminuyen frecuencia cardíaca, contractilidad y liberación de renina; indicados especialmente si coexiste cardiopatía isquémica o insuficiencia cardíaca.',
          },
        ],
      },
    ],
    relatedStructureIds: ['ventriculo_izquierdo', 'aorta', 'valvula_aortica'],
  },

  {
    id: 6,
    numberLabel: '06',
    category: 'patologia',
    title: 'Insuficiencia cardíaca',
    shortTitle: 'Insuficiencia cardíaca',
    subtitle: 'Incapacidad de bombeo o llenado adecuado, dilatación cavitaria y congestión retrógrada',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.48, pericardio: 0.85, vasos: 0.95, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: true,
      showAirFlow: false,
      showConduction: false,
      heartbeatBpm: 96,
      breathingRpm: 20,
      pathology: 'insuficiencia_cardiaca',
      featuredHotspots: ['ventriculo_izquierdo', 'ventriculo_derecho', 'venas_pulmonares', 'vena_cava_superior'],
    },
    keyFacts: [
      { label: 'Clasificación FEVI', value: 'Reducida (<40%) · Preservada (≥50%)' },
      { label: 'Cambio 3D activo', value: 'Dilatación ventricular e hipocinesia' },
      { label: 'Biomarcador', value: 'BNP / NT-proBNP elevado' },
      { label: 'Hallazgo clave', value: 'Congestión pulmonar y sistémica' },
    ],
    overviewSections: [
      {
        id: 'ic-que-es',
        title: 'Qué es',
        content:
          'La insuficiencia cardíaca (IC) es un síndrome clínico complejo en el que el corazón es incapaz de bombear sangre suficiente para cubrir las demandas metabólicas del organismo, o solo logra hacerlo elevando anormalmente las presiones de llenado ventricular.',
      },
      {
        id: 'ic-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Tras un daño miocárdico o sobrecarga crónica, cae el volumen sistólico y el organismo activa mecanismos neurohormonales compensadores (sistema simpático y SRAA) que inicialmente sostienen la perfusión pero a largo plazo empeoran la poscarga, retienen sodio/agua y provocan remodelado adverso.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'El visor muestra dilatación excéntrica de ambos ventrículos con contracción débil (hipocinesia). El aumento de presión telediastólica se transmite retrógradamente por las venas pulmonares (edema pulmonar) y las venas cavas (congestión hepática y edemas periféricos).',
          },
        ],
      },
      {
        id: 'ic-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'Las causas más frecuentes son la cardiopatía isquémica (infarto previo), la hipertensión arterial de larga evolución, las valvulopatías y las miocardiopatías.',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Fallo izquierdo: disnea progresiva de esfuerzo, ortopnea (necesidad de dormir con varias almohadas), disnea paroxística nocturna y crepitantes pulmonares. Fallo derecho: ingurgitación yugular, hepatomegalia, ascitis y edemas maleolares con fóvea; fatiga generalizada por bajo gasto.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'ic-prevenir',
        title: 'Cómo prevenir',
        content:
          'La prevención se centra en evitar el daño estructural miocárdico antes de que aparezca la disfunción ventricular.',
        bullets: [
          {
            label: 'Control de causas primarias',
            text: 'Detección y control estricto de la HTA, diabetes mellitus, dislipemia y prevención coronaria (evitar tabaquismo).',
          },
          {
            label: 'Prevención de descompensaciones',
            text: 'Control diario de peso corporal, moderación de ingesta de sodio/líquidos en fases avanzadas, vacunación antigripal/antineumocócica y adherencia farmacológica.',
          },
        ],
      },
      {
        id: 'ic-medicamentos',
        title: 'Medicamentos habituales (Cuatro pilares en ICFEr)',
        content:
          'El tratamiento moderno bloquea el eje neurohormonal, reduce la mortalidad y revierte el remodelado ventricular.',
        bullets: [
          {
            label: 'ARNI (sacubitrilo/valsartán) o IECA/ARA-II',
            text: 'Potencian péptidos natriuréticos vasodilatadores e inhiben la angiotensina II reduciendo poscarga y fibrosis.',
          },
          {
            label: 'Betabloqueantes (bisoprolol, carvedilol, metoprolol succinato)',
            text: 'Protegen al miocardio del exceso adrenérgico crónico, reducen la frecuencia cardíaca y mejoran la fracción de eyección.',
          },
          {
            label: 'Antagonistas mineralocorticoides (espironolactona, eplerenona)',
            text: 'Bloquean la aldosterona disminuyendo fibrosis miocárdica y retención hidrosalina.',
          },
          {
            label: 'Inhibidores SGLT2 (dapagliflozina, empagliflozina) y Diuréticos de asa (furosemida)',
            text: 'Los iSGLT2 mejoran el metabolismo energético y reducen hospitalizaciones; la furosemida alivia rápidamente la congestión y disnea eliminando volumen.',
          },
        ],
      },
    ],
    relatedStructureIds: ['ventriculo_izquierdo', 'ventriculo_derecho', 'venas_pulmonares', 'vena_cava_superior'],
  },

  {
    id: 7,
    numberLabel: '07',
    category: 'patologia',
    title: 'Trastornos del ritmo cardíaco',
    shortTitle: 'Trastornos del ritmo',
    subtitle: 'Arritmias por alteración del automatismo, reentrada o bloqueos de conducción',
    isComplete: true,
    config3D: {
      preset: 'cutaway',
      sceneScope: 'macro',
      opacities: { pulmones: 0.25, pericardio: 0.22, vasos: 0.7, cavidades: 1 },
      xrayCutaway: true,
      showBloodFlow: false,
      showAirFlow: false,
      showConduction: true,
      heartbeatBpm: 128,
      breathingRpm: 16,
      pathology: 'arritmia',
      featuredHotspots: ['nodo_sa', 'nodo_av', 'haz_his_purkinje', 'auricula_izquierda'],
    },
    keyFacts: [
      { label: 'Arritmia sostenida más común', value: 'Fibrilación auricular (FA)' },
      { label: 'Cambio 3D activo', value: 'Activación eléctrica caótica' },
      { label: 'Mecanismos', value: 'Reentrada · Automatismo · Disparo' },
      { label: 'Riesgo mayor en FA', value: 'Trombo en orejuela izq. → Ictus' },
    ],
    overviewSections: [
      {
        id: 'arritmia-que-es',
        title: 'Qué es',
        content:
          'Los trastornos del ritmo cardíaco (arritmias) son alteraciones en la formación o propagación del impulso eléctrico del corazón, manifestándose como ritmos demasiado rápidos (taquiarritmias > 100 lpm), lentos (bradiarritmias < 60 lpm) o irregulares (como la fibrilación auricular).',
      },
      {
        id: 'arritmia-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Ocurren por tres mecanismos electrofisiológicos: circuitos de reentrada (un impulso gira en bucle alrededor de tejido cicatricial o vías accesorias), aumento del automatismo ectópico o actividad desencadenada (posdespolarizaciones), además de bloqueos en el nodo AV o ramas de His.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'Observa el parpadeo eléctrico asincrónico en el sistema de conducción y la contracción auricular temblorosa e ineficaz. En la fibrilación auricular, focos ectópicos cercanos a los ostia de las venas pulmonares descargan a > 350 lpm, generando estasis sanguínea en la orejuela izquierda.',
          },
        ],
      },
      {
        id: 'arritmia-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'Se asocian frecuentemente a hipertensión arterial, cardiopatía isquémica, dilatación auricular, valvulopatías, hipertiroidismo, alteraciones electrolíticas (K+, Mg2+) y consumo excesivo de alcohol o estimulantes.',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Palpitaciones rápidas o irregulares, mareo, presíncope o síncope, disnea, fatiga al esfuerzo, dolor torácico o, en bradicardias extremas, intolerancia marcada al ejercicio.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'arritmia-prevenir',
        title: 'Cómo prevenir',
        content:
          'Reducir los factores que remodelan o irritan eléctricamente las aurículas y ventrículos.',
        bullets: [
          {
            label: 'Control estructural y metabólico',
            text: 'Mantener presión arterial normal, tratar la apnea obstructiva del sueño, corregir trastornos tiroideos y electrolíticos.',
          },
          {
            label: 'Estilo de vida',
            text: 'Limitar alcohol ("corazón de fin de semana") y cafeína en exceso, evitar tabaco y drogas simpaticomiméticas.',
          },
        ],
      },
      {
        id: 'arritmia-medicamentos',
        title: 'Medicamentos habituales y terapias',
        content:
          'Se orientan al control de frecuencia ventricular, mantenimiento del ritmo sinusal y prevención embólica.',
        bullets: [
          {
            label: 'Frenadores del nodo AV: Betabloqueantes (metoprolol) y Calcioantagonistas no-DHP (diltiazem, verapamilo)',
            text: 'Prolongan el período refractario del nodo AV para controlar la respuesta ventricular en taquiarritmias supraventriculares.',
          },
          {
            label: 'Antiarrítmicos (amiodarona, flecainida, propafenona, sotalol)',
            text: 'Modulan canales de Na+ o K+ (clasificación Vaughan-Williams) para suprimir focos ectópicos y restaurar el ritmo sinusal.',
          },
          {
            label: 'Anticoagulantes orales (apixabán, rivaroxabán, dabigatrán, warfarina)',
            text: 'Previenen la formación de trombos en la orejuela izquierda y el ictus cardioembólico en pacientes con fibrilación auricular.',
          },
        ],
      },
    ],
    relatedStructureIds: ['nodo_sa', 'nodo_av', 'haz_his_purkinje', 'auricula_izquierda'],
  },

  {
    id: 8,
    numberLabel: '08',
    category: 'patologia',
    title: 'Angina de pecho / Infarto agudo de miocardio',
    shortTitle: 'Angina / Infarto (IAM)',
    subtitle: 'Desequilibrio aporte-demanda coronario, placa aterotrombótica e isquemia/necrosis',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.38, pericardio: 0.8, vasos: 1, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: true,
      showAirFlow: false,
      showConduction: false,
      heartbeatBpm: 92,
      breathingRpm: 18,
      pathology: 'isquemia_iam',
      featuredHotspots: ['arterias_coronarias', 'ventriculo_izquierdo', 'seno_coronario'],
    },
    keyFacts: [
      { label: 'Diferencia clave', value: 'Angina (reversible) vs IAM (necrosis)' },
      { label: 'Cambio 3D activo', value: 'Placa en ADA + área isquémica anterior' },
      { label: 'Diagnóstico IAM', value: 'Troponina I/T + cambios ECG (ST/T)' },
      { label: 'Arteria más crítica', value: 'Descendente Anterior (ADA)' },
    ],
    overviewSections: [
      {
        id: 'iam-que-es',
        title: 'Qué es',
        content:
          'La cardiopatía isquémica abarca desde la angina estable (isquemia miocárdica transitoria y reversible desencadenada por esfuerzo ante una placa coronaria fija) hasta el infarto agudo de miocardio (IAM), donde la oclusión trombótica súbita produce muerte celular (necrosis) irreversible.',
      },
      {
        id: 'iam-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'La aterosclerosis deposita lípidos y células inflamatorias en la íntima coronaria formando una placa. En la angina estable la luz estrechada (> 70 %) limita el flujo al aumentar la demanda; en el IAM la rotura de una placa vulnerable expone colágeno y factor tisular, activando plaquetas y cascada de coagulación hasta ocluir la luz.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'Se destaca una placa aterotrombótica amarilla en la arteria descendente anterior (ADA) junto a la zona violácea isquémica/necrótica en la pared anterior del ventrículo izquierdo, comprometiendo su contractilidad segmentaria.',
          },
        ],
      },
      {
        id: 'iam-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'Los factores de riesgo principales son tabaquismo, dislipemia (LDL elevado), hipertensión arterial, diabetes mellitus, obesidad abdominal y antecedentes familiares precoces.',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Dolor torácico opresivo retroesternal ("peso o losa en el pecho") irradiado a brazo izquierdo, cuello, mandíbula o epigastrio; dura < 10 min y cede con reposo/nitroglicerina en angina, mientras en el IAM persiste > 20 min con sudoración fría (diaforesis), náuseas y disnea.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'iam-prevenir',
        title: 'Cómo prevenir',
        content:
          'Estabilizar el endotelio coronario y evitar la progresión o rotura de placas ateroscleróticas.',
        bullets: [
          {
            label: 'Prevención primaria y secundaria',
            text: 'Abandono absoluto del tabaco, dieta mediterránea pobre en grasas trans/saturadas, ejercicio regular y control estricto de LDL-colesterol, HbA1c y presión arterial.',
          },
        ],
      },
      {
        id: 'iam-medicamentos',
        title: 'Medicamentos habituales',
        content:
          'El manejo busca aliviar la isquemia, evitar la trombosis plaquetaria, estabilizar la placa y proteger el miocardio (complementado con angioplastia primaria urgente en IAMCEST).',
        bullets: [
          {
            label: 'Antiagregantes plaquetarios (ácido acetilsalicílico / clopidogrel, ticagrelor, prasugrel)',
            text: 'Bloquean la agregación plaquetaria impidiendo el crecimiento del trombo coronario.',
          },
          {
            label: 'Estatinas de alta intensidad (atorvastatina, rosuvastatina)',
            text: 'Reducen el colesterol LDL y estabilizan la cápsula fibrosa de las placas reduciendo la inflamación vascular.',
          },
          {
            label: 'Nitratos (nitroglicerina, dinitrato de isosorbida)',
            text: 'Venodilatadores que reducen la precarga, el estrés parietal y dilatan arterias coronarias para aliviar rápidamente el dolor anginoso.',
          },
          {
            label: 'Betabloqueantes e IECA',
            text: 'Disminuyen el consumo miocárdico de O2 (bajan FC y PA) y previenen el remodelado postinfarto.',
          },
        ],
      },
    ],
    relatedStructureIds: ['arterias_coronarias', 'ventriculo_izquierdo', 'valvula_mitral'],
  },

  {
    id: 11,
    numberLabel: '11',
    category: 'patologia',
    title: 'Asma bronquial',
    shortTitle: 'Asma bronquial',
    subtitle: 'Inflamación crónica eosinofílica/Th2, hiperreactividad y broncoconstricción reversible',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.42, pericardio: 0.45, vasos: 0.5, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: false,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 88,
      breathingRpm: 24,
      pathology: 'asma',
      featuredHotspots: ['bronquio_derecho', 'bronquio_izquierdo', 'traquea'],
    },
    keyFacts: [
      { label: 'Patrón espirométrico', value: 'Obstructivo reversible (↑VEF1 ≥ 12%)' },
      { label: 'Cambio 3D activo', value: 'Estrechamiento e inflamación bronquiolar' },
      { label: 'Mediadores', value: 'IgE · Histamina · Leucotrienos' },
      { label: 'Signo auscultatorio', value: 'Sibilancias espiratorias' },
    ],
    overviewSections: [
      {
        id: 'asma-que-es',
        title: 'Qué es',
        content:
          'El asma bronquial es una enfermedad inflamatoria crónica de las vías aéreas caracterizada por hiperreactividad bronquial y episodios recurrentes de obstrucción variable al flujo aéreo, generalmente reversible de forma espontánea o con broncodilatadores.',
      },
      {
        id: 'asma-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Ante alérgenos o irritantes se activa una respuesta inmune (frecuentemente tipo Th2 con mastocitos, eosinófilos e IgE) que libera histamina y leucotrienos. Esto desencadena tres fenómenos simultáneos: contracción brusca del músculo liso bronquiolar, edema de la mucosa e hipersecreción de moco espeso.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'Observa las ramas bronquiales segmentarias y bronquiolos estrechados (broncoconstricción) con coloración eritematosa inflamatoria. Al reducirse el radio luminal r, la resistencia al flujo crece a la cuarta potencia (Ley de Poiseuille, R ∝ 1/r⁴), dificultando sobre todo la espiración.',
          },
        ],
      },
      {
        id: 'asma-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'Desencadenantes frecuentes: ácaros del polvo, pólenes, epitelio de mascotas, infecciones respiratorias virales, aire frío, ejercicio intenso, humo de tabaco y ciertos fármacos (AINEs/AAS en subtipos sensibles).',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Sibilancias ("pitos" en el pecho), disnea episódica, opresión torácica y tos seca de predominio nocturno o matutino.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'asma-prevenir',
        title: 'Cómo prevenir',
        content:
          'Controlar la inflamación basal y reducir la exposición a desencadenantes ambientales.',
        bullets: [
          {
            label: 'Control ambiental y plan de acción',
            text: 'Fundas antiácaros, evitar humo de tabaco y alérgenos conocidos, vacunación antigripal anual y uso constante del tratamiento controlador aunque no haya síntomas.',
          },
        ],
      },
      {
        id: 'asma-medicamentos',
        title: 'Medicamentos habituales',
        content:
          'Se dividen en fármacos de rescate (alivio inmediato del broncoespasmo) y de mantenimiento (control antiinflamatorio).',
        bullets: [
          {
            label: 'Corticoides inhalados — CSI (budesonida, fluticasona, beclometasona)',
            text: 'Base del tratamiento de mantenimiento; reducen la inflamación eosinofílica y la hiperreactividad de la mucosa con mínimos efectos sistémicos.',
          },
          {
            label: 'Broncodilatadores β2-agonistas de acción corta — SABA (salbutamol) y larga — LABA (formoterol, salmeterol)',
            text: 'Relajan el músculo liso bronquiolar activando receptores β2 (↑AMPc). El salbutamol o la combinación CSI-formoterol actúan como rescate.',
          },
          {
            label: 'Antileucotrienos (montelukast) y Anticolinérgicos (ipratropio/tiotropio)',
            text: 'Bloquean mediadores broncoconstrictores o el tono vagal muscarínico en casos persistentes.',
          },
        ],
      },
    ],
    relatedStructureIds: ['bronquio_derecho', 'bronquio_izquierdo', 'carina', 'traquea'],
  },

  {
    id: 12,
    numberLabel: '12',
    category: 'patologia',
    title: 'EPOC (bronquitis crónica)',
    shortTitle: 'EPOC (bronquitis)',
    subtitle: 'Hiperplasia glandular mucosa, tos productiva crónica, hipoxemia e hipercapnia',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.44, pericardio: 0.45, vasos: 0.5, cavidades: 1 },
      xrayCutaway: false,
      showBloodFlow: false,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 82,
      breathingRpm: 20,
      pathology: 'epoc_bronquitis',
      featuredHotspots: ['traquea', 'bronquio_derecho', 'bronquio_izquierdo'],
    },
    keyFacts: [
      { label: 'Criterio clínico', value: 'Tos productiva ≥ 3 meses / ≥ 2 años' },
      { label: 'Cambio 3D activo', value: 'Engrosamiento inflamatorio bronquial' },
      { label: 'Espirometría EPOC', value: 'VEF1/CVF < 0.70 posbroncodilatador' },
      { label: 'Complicación', value: 'Hipoxemia → Cor pulmonale' },
    ],
    overviewSections: [
      {
        id: 'bronquitis-que-es',
        title: 'Qué es',
        content:
          'La bronquitis crónica es uno de los fenotipos principales de la Enfermedad Pulmonar Obstructiva Crónica (EPOC), definida clínicamente por tos con expectoración mucosa casi diaria durante al menos 3 meses al año en 2 años consecutivos, acompañada de limitación crónica poco reversible al flujo aéreo.',
      },
      {
        id: 'bronquitis-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'La exposición crónica a humo e irritantes induce inflamación neutrofílica/macrófágica, metaplasia escamosa con pérdida de cilios, fibrosis de vía aérea pequeña e hipertrofia/hiperplasia de glándulas mucosas submucosas (aumento del índice de Reid). Los tapones mucosos obstruyen los bronquiolos creando zonas mal ventiladas pero perfundidas (baja relación V/Q → hipoxemia e hipercapnia).',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'El árbol bronquial presenta engrosamiento parietal marcado y tonalidad congestiva rojo oscura, representando la hipertrofia glandular y edema crónico de la mucosa.',
          },
        ],
      },
      {
        id: 'bronquitis-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'El tabaquismo activo o pasivo es la causa principal (> 80–85 %); también contribuyen el humo de biomasa en interiores, polvo laboral y contaminación ambiental.',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Tos productiva crónica matutina, esputo mucoso o mucopurulento, disnea progresiva, roncus y sibilancias; en fases avanzadas aparece cianosis, poliglobulia secundaria e insuficiencia cardíaca derecha (cor pulmonale) por vasoconstricción hipóxica pulmonar.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'bronquitis-prevenir',
        title: 'Cómo prevenir',
        content:
          'La única intervención que frena el deterioro acelerado de la función pulmonar es eliminar el agente irritante.',
        bullets: [
          {
            label: 'Cesación tabáquica y protección respiratoria',
            text: 'Abandono completo del tabaco, evitar exposición a humo de leña o polvos industriales, y vacunación anual contra gripe, neumococo y COVID-19 para evitar exacerbaciones infecciosas.',
          },
        ],
      },
      {
        id: 'bronquitis-medicamentos',
        title: 'Medicamentos habituales',
        content:
          'Orientados a abrir la vía aérea de forma sostenida, reducir exacerbaciones y facilitar el aclaramiento mucociliar.',
        bullets: [
          {
            label: 'Broncodilatadores de acción prolongada: LAMA (tiotropio, umeclidinio) y LABA (indacaterol, olodaterol)',
            text: 'Piedra angular del tratamiento; relajan el músculo liso bronquial y reducen el atrapamiento aéreo y las agudizaciones.',
          },
          {
            label: 'Corticoides inhalados (en fenotipos con eosinofilia/exacerbaciones frecuentes) y Roflumilast',
            text: 'El roflumilast (inhibidor PDE-4) reduce las exacerbaciones en bronquitis crónica grave con tos productiva persistente.',
          },
          {
            label: 'Mucolíticos (N-acetilcisteína, carbocisteína) y Oxigenoterapia crónica domiciliaria',
            text: 'Disminuyen la viscosidad del moco; el oxígeno suplementario mejora la supervivencia cuando existe hipoxemia crónica grave.',
          },
        ],
      },
    ],
    relatedStructureIds: ['traquea', 'bronquio_derecho', 'bronquio_izquierdo', 'pulmon_derecho'],
  },

  {
    id: 13,
    numberLabel: '13',
    category: 'patologia',
    title: 'EPOC (enfisema)',
    shortTitle: 'EPOC (enfisema)',
    subtitle: 'Destrucción irreversible de tabiques alveolares, pérdida de elasticidad e hiperinsuflación',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.72, pericardio: 0.55, vasos: 0.65, cavidades: 0.9 },
      xrayCutaway: false,
      showBloodFlow: false,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 80,
      breathingRpm: 20,
      pathology: 'epoc_enfisema',
      featuredHotspots: ['pulmon_derecho', 'pulmon_izquierdo', 'diafragma'],
    },
    keyFacts: [
      { label: 'Lesión anatómica', value: 'Destrucción de paredes alveolares' },
      { label: 'Cambio 3D activo', value: 'Pulmones pálidos, bullas y sin tabique' },
      { label: 'Mecánica pulmonar', value: '↑ Distensibilidad · ↑ VR y CRF' },
      { label: 'Difusión (DLCO)', value: 'Marcadamente disminuida' },
    ],
    overviewSections: [
      {
        id: 'enfisema-que-es',
        title: 'Qué es',
        content:
          'El enfisema pulmonar es un fenotipo estructural de EPOC definido anatomopatológicamente por el agrandamiento permanente y anormal de los espacios aéreos distales al bronquiolo terminal, acompañado de destrucción de los tabiques alveolares sin fibrosis evidente.',
      },
      {
        id: 'enfisema-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Un desequilibrio entre proteasas (elastasa de neutrófilos) y antiproteasas (α1-antitripsina) degrada las fibras de elastina del parénquima. Al perderse el soporte radial elástico, los bronquiolos colapsan prematuramente durante la espiración atrapando aire en los alvéolos.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'En la vista torácica los pulmones lucen pálidos, hiperinsuflados y con bullas subpleurales blanquecinas; si pulsas "Zoom Alvéolo-Capilar" observarás la desaparición del tabique interalveolar, reduciendo el área útil para el intercambio gaseoso.',
          },
        ],
      },
      {
        id: 'enfisema-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'El tabaquismo produce enfisema centroacinar (predominio en lóbulos superiores); el déficit genético de α1-antitripsina causa enfisema panacinar precoz de predominio basal.',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Disnea progresiva intensa con poca tos o esputo, espiración prolongada con labios fruncidos (para generar presión positiva y evitar el colapso bronquiolar), tórax en tonel, descenso del diafragma y pérdida de peso ("soplador rosado").',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'enfisema-prevenir',
        title: 'Cómo prevenir',
        content:
          'Evitar la activación inflamatoria proteolítica en el acino respiratorio.',
        bullets: [
          {
            label: 'Medidas clave',
            text: 'Dejar de fumar de forma definitiva, evitar exposición a contaminantes inhalados y realizar cribado de déficit de α1-antitripsina en enfisemas precoces o en no fumadores.',
          },
        ],
      },
      {
        id: 'enfisema-medicamentos',
        title: 'Medicamentos habituales y soporte',
        content:
          'Aunque el tejido alveolar destruido no se regenera, los fármacos mejoran la mecánica ventilatoria y la tolerancia al esfuerzo.',
        bullets: [
          {
            label: 'Doble broncodilatación LAMA + LABA (tiotropio/olodaterol, glicopirronio/indacaterol)',
            text: 'Reduce el atrapamiento aéreo y el volumen residual, permitiendo al diafragma trabajar con mejor ventaja mecánica.',
          },
          {
            label: 'Terapia sustitutiva con α1-antitripsina (en déficit genético)',
            text: 'Infusión intravenosa de inhibidor de proteasas humano para frenar la destrucción parenquimatosa.',
          },
          {
            label: 'Rehabilitación pulmonar y Oxigenoterapia',
            text: 'Entrenamiento muscular periférico y técnicas de respiración con labios fruncidos; válvulas endobronquiales o reducción volumétrica en bullas seleccionadas.',
          },
        ],
      },
    ],
    relatedStructureIds: ['pulmon_derecho', 'pulmon_izquierdo', 'diafragma', 'alveolo_neumocito_1'],
  },

  {
    id: 14,
    numberLabel: '14',
    category: 'patologia',
    title: 'Neumonía',
    shortTitle: 'Neumonía',
    subtitle: 'Infección aguda del parénquima con exudado alveolar, consolidación y efecto shunt',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.72, pericardio: 0.55, vasos: 0.7, cavidades: 0.95 },
      xrayCutaway: false,
      showBloodFlow: true,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 94,
      breathingRpm: 24,
      pathology: 'neumonia',
      featuredHotspots: ['pulmon_derecho', 'bronquio_derecho', 'macrofago_alveolar'],
    },
    keyFacts: [
      { label: 'Agente típico NAC', value: 'Streptococcus pneumoniae' },
      { label: 'Cambio 3D activo', value: 'Consolidación en lóbulo inferior der.' },
      { label: 'Alteración V/Q', value: 'Cortocircuito intrapulmonar (V/Q = 0)' },
      { label: 'Hallazgo físico', value: 'Crepitantes y soplo tubárico' },
    ],
    overviewSections: [
      {
        id: 'neumonia-que-es',
        title: 'Qué es',
        content:
          'La neumonía es una infección aguda del parénquima pulmonar distal (bronquiolos respiratorios y alvéolos) que provoca inflamación intensa y ocupación de los espacios aéreos por líquido, fibrina, neutrófilos y restos celulares (consolidación).',
      },
      {
        id: 'neumonia-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Los microorganismos alcanzan los alvéolos por microaspiración orofaríngea o inhalación y superan la fagocitosis de los macrófagos alveolares. La respuesta inflamatoria aumenta la permeabilidad capilar llenando los alvéolos de exudado; la sangre capilar sigue perfundiendo esos alvéolos sin aire (efecto shunt V/Q = 0), causando hipoxemia que responde mal al O2 suplementario simple.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'Observa la consolidación pardo-amarillenta localizada en el lóbulo inferior derecho, sitio muy frecuente en neumonías adquiridas y por aspiración debido al trayecto más vertical y ancho del bronquio principal derecho.',
          },
        ],
      },
      {
        id: 'neumonia-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'En la comunidad (NAC) predomina Streptococcus pneumoniae, seguido de Haemophilus influenzae, bacterias atípicas (Mycoplasma, Legionella) y virus respiratorios (gripe, SARS-CoV-2, VRS).',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Fiebre alta con escalofríos, tos productiva con esputo purulento o herrumbroso, dolor torácico pleurítico (aumenta al inspirar), taquipnea, taquicardia, matidez a la percusión y crepitantes inspiratorios.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'neumonia-prevenir',
        title: 'Cómo prevenir',
        content:
          'Reforzar la inmunidad específica y las barreras de defensa de la vía aérea.',
        bullets: [
          {
            label: 'Inmunización y hábitos',
            text: 'Vacunación antineumocócica (conjugada) y antigripal anual, higiene de manos, cese del tabaquismo (que paraliza los cilios) y cuidado de la deglución en adultos mayores.',
          },
        ],
      },
      {
        id: 'neumonia-medicamentos',
        title: 'Medicamentos habituales',
        content:
          'El tratamiento etiológico precoz junto con soporte respiratorio e hidratación reduce drásticamente la mortalidad.',
        bullets: [
          {
            label: 'Antibióticos β-lactámicos (amoxicilina/clavulánico, ceftriaxona)',
            text: 'Inhiben la síntesis de la pared celular bacteriana frente a neumococo y bacterias grampositivas/negativas.',
          },
          {
            label: 'Macrólidos (azitromicina, claritromicina) o Fluoroquinolonas respiratorias (levofloxacino)',
            text: 'Cubren gérmenes intracelulares/atípicos (Mycoplasma, Chlamydophila, Legionella) inhibiendo síntesis proteica o ADN girasa.',
          },
          {
            label: 'Antivirales específicos (oseltamivir en gripe) y Soporte (oxígeno, antipiréticos)',
            text: 'Indicados cuando el origen es viral confirmado; la oxigenoterapia mantiene la saturación mientras resuelve el exudado alveolar.',
          },
        ],
      },
    ],
    relatedStructureIds: ['pulmon_derecho', 'bronquio_derecho', 'macrofago_alveolar'],
  },

  {
    id: 15,
    numberLabel: '15',
    category: 'patologia',
    title: 'Tuberculosis',
    shortTitle: 'Tuberculosis',
    subtitle: 'Infección por Mycobacterium tuberculosis, granuloma caseificante y cavitación apical',
    isComplete: true,
    config3D: {
      preset: 'anterior',
      sceneScope: 'macro',
      opacities: { pulmones: 0.68, pericardio: 0.52, vasos: 0.62, cavidades: 0.95 },
      xrayCutaway: false,
      showBloodFlow: false,
      showAirFlow: true,
      showConduction: false,
      heartbeatBpm: 84,
      breathingRpm: 18,
      pathology: 'tuberculosis',
      featuredHotspots: ['pulmon_derecho', 'macrofago_alveolar', 'alveolo_neumocito_1'],
    },
    keyFacts: [
      { label: 'Agente causal', value: 'Mycobacterium tuberculosis (BAAR)' },
      { label: 'Cambio 3D activo', value: 'Lesión cavitaria en vértice derecho' },
      { label: 'Predilección apical', value: 'Alta PAO2 por relación V/Q > 3' },
      { label: 'Lesión histológica', value: 'Granuloma con necrosis caseosa' },
    ],
    overviewSections: [
      {
        id: 'tb-que-es',
        title: 'Qué es',
        content:
          'La tuberculosis (TB) es una enfermedad infectocontagiosa crónica causada por el bacilo ácido-alcohol resistente Mycobacterium tuberculosis, que afecta principalmente los pulmones formando granulomas necrosantes y cavidades.',
      },
      {
        id: 'tb-como-ocurre',
        title: 'Cómo ocurre (Fisiopatología y correlación 3D)',
        content:
          'Los bacilos inhalados son fagocitados por macrófagos alveolares, pero evaden la fusión fagolisosomal multiplicándose en su interior. La inmunidad celular (linfocitos T CD4+ e IFN-γ) forma granulomas epitelioides con células gigantes de Langhans y necrosis caseosa central que, al licuarse y drenar a un bronquio, dejan una caverna altamente contagiosa.',
        bullets: [
          {
            label: 'Correlación con el modelo 3D',
            text: 'La lesión cavitaria dorada se ubica en el lóbulo superior derecho (vértice pulmonar). En bipedestación, los ápices tienen la mayor relación ventilación/perfusión (V/Q > 3) y la mayor presión parcial de O2 (PAO2 > 130 mmHg), ambiente ideal para este bacilo aerobio estricto.',
          },
        ],
      },
      {
        id: 'tb-comun',
        title: 'Lo más común (Causas y síntomas)',
        content:
          'Se transmite por vía aérea mediante núcleos goticulares al toser o hablar. La reactivación ocurre con mayor frecuencia en inmunosupresión (VIH), desnutrición, diabetes, silicosis o hacinamiento.',
        bullets: [
          {
            label: 'Síntomas y signos típicos',
            text: 'Tos persistente (> 2–3 semanas) productiva o con hemoptisis (expectoración con sangre), febrícula vespertina, sudoración nocturna profusa, pérdida involuntaria de peso y astenia.',
          },
        ],
      },
    ],
    physiologySections: [
      {
        id: 'tb-prevenir',
        title: 'Cómo prevenir',
        content:
          'Interrumpir la cadena de transmisión aérea y tratar la infección latente en grupos de riesgo.',
        bullets: [
          {
            label: 'Control de transmisión y tamizaje',
            text: 'Diagnóstico y aislamiento respiratorio temprano de casos bacilíferos, ventilación adecuada, mascarillas de alta filtración (N95/FFP2), tratamiento de TB latente (prueba PPD/IGRA positiva) y vacuna BCG en recién nacidos de zonas endémicas (previene formas graves meníngeas/miliares).',
          },
        ],
      },
      {
        id: 'tb-medicamentos',
        title: 'Medicamentos habituales (Terapia combinada prolongada)',
        content:
          'Se requieren múltiples fármacos simultáneos durante 6 meses (esquema RIPE: 2 meses intensivos con 4 fármacos + 4 meses de continuación con 2) para evitar la aparición de cepas multirresistentes.',
        bullets: [
          {
            label: 'Rifampicina (R)',
            text: 'Inhibe la ARN polimerasa bacteriana con potente acción esterilizante (tiñe secreciones de naranja y es inductor hepático CYP450).',
          },
          {
            label: 'Isoniazida (I / H)',
            text: 'Bloquea la síntesis de ácidos micólicos de la pared bacilar (se asocia a vitamina B6/piridoxina para prevenir neuropatía periférica).',
          },
          {
            label: 'Pirazinamida (P / Z) y Etambutol (E)',
            text: 'La pirazinamida actúa sobre bacilos en medio ácido intracelular; el etambutol inhibe la arabinosiltransferasa previniendo resistencias durante la fase inicial.',
          },
        ],
      },
    ],
    relatedStructureIds: ['pulmon_derecho', 'macrofago_alveolar', 'alveolo_neumocito_1'],
  },
];

export const MODULES_BY_ID: Record<number, ModuleData> = Object.fromEntries(
  MODULES.map((m) => [m.id, m])
);
