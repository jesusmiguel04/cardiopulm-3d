import { StructureNode } from '../types/atlas';

export const STRUCTURES: StructureNode[] = [
  // =========================================================================
  // MODELO 1: CORAZÓN (Capas, Tabiques, Cavidades, Válvulas, Vasos, Conducción)
  // ViewBox de referencia HeartAtlasSvg: 920 x 760
  // =========================================================================

  // --- CAPAS ---
  {
    id: 'pericardio',
    name: 'Pericardio (Fibroso y Seroso)',
    shortLabel: 'Pericardio',
    model: 'corazon',
    category: 'capas',
    location: 'Saco envolvente externo en el mediastino medio inferior (T5–T8), anclado al diafragma y esternón.',
    functionSummary: 'Protege al corazón, limita la sobredistensión aguda de las cavidades y lubrica el latido mediante líquido seroso.',
    summary:
      'Saco fibroseroso compuesto por una capa fibrosa externa resistente y un pericardio seroso de doble lámina (parietal y visceral) con cavidad pericárdica.',
    details: [
      'Pericardio fibroso externo: tejido conectivo denso inelástico unido al centro tendinoso del diafragma.',
      'Pericardio seroso parietal: tapiza la cara interna del saco fibroso.',
      'Cavidad pericárdica: espacio virtual con 15–50 mL de líquido seroso lubricante entre láminas parietal y visceral.',
      'Senos pericárdicos: seno transverso (de Theile, posterior a aorta/tronco pulmonar) y seno oblicuo (de Haller, posterior a la AI).',
    ],
    clinicalPearl:
      'Al ser inextensible el pericardio fibroso, la acumulación rápida de sangre o líquido (taponamiento cardíaco) colapsa las cavidades e impide el llenado diastólico.',
    svgAnchor: { x: 694, y: 515, view: 'corte' },
  },
  {
    id: 'epicardio',
    name: 'Epicardio (Pericardio Visceral)',
    shortLabel: 'Epicardio',
    model: 'corazon',
    category: 'capas',
    location: 'Capa más externa de la pared cardíaca adherida directamente sobre el miocardio.',
    functionSummary: 'Forma la lámina visceral del pericardio seroso, aloja vasos coronarios y tejido adiposo subepicárdico.',
    summary:
      'Mesotelio liso sustentado por tejido fibroelástico y grasa subepicárdica que recubre toda la superficie externa del corazón.',
    details: [
      'Corresponde histológicamente a la lámina visceral del pericardio seroso.',
      'Por su espesor subepicárdico discurren las arterias coronarias, venas cardíacas y nervios autónomos.',
      'Secreta líquido seroso hacia la cavidad pericárdica para reducir la fricción durante la sístole y diástole.',
    ],
    clinicalPearl:
      'La inflamación del epicardio y pericardio parietal (pericarditis) genera dolor torácico que empeora al inspirar o acostarse y produce roce pericárdico.',
    svgAnchor: { x: 672, y: 540, view: 'corte' },
  },
  {
    id: 'miocardio',
    name: 'Miocardio (Músculo Cardíaco)',
    shortLabel: 'Miocardio',
    model: 'corazon',
    category: 'capas',
    location: 'Capa media y más gruesa de la pared cardíaca, entre el epicardio y el endocardio.',
    functionSummary: 'Genera la fuerza contráctil rítmica que impulsa la sangre hacia la circulación pulmonar y sistémica.',
    summary:
      'Músculo estriado involuntario organizado en haces espirales anclados al esqueleto fibroso; ~3 veces más grueso en el VI (10–14 mm) que en el VD (3–5 mm).',
    details: [
      'Cardiomiocitos unidos por discos intercalares con desmosomas (fuerza mecánica) y uniones comunicantes gap (acoplamiento eléctrico sincitial).',
      'Organización helicoidal en capas superficial, media y profunda para producir torsión y acortamiento ventricular eficiente.',
      'Rico en mitocondrias (~35 % del volumen celular) y mioglobina para metabolismo estrictamente aeróbico.',
    ],
    clinicalPearl:
      'La hipertrofia concéntrica del miocardio izquierdo aparece en la HTA o estenosis aórtica; su isquemia prolongada origina infarto de miocardio.',
    svgAnchor: { x: 645, y: 562, view: 'corte' },
  },
  {
    id: 'endocardio',
    name: 'Endocardio',
    shortLabel: 'Endocardio',
    model: 'corazon',
    category: 'capas',
    location: 'Capa más interna que reviste las cuatro cavidades cardíacas, trabéculas y las valvas.',
    functionSummary: 'Proporciona una superficie endotelial lisa antitrombótica y aloja la red subendocárdica de Purkinje.',
    summary:
      'Epitelio plano simple (endotelio) continuo con la túnica íntima de los grandes vasos, apoyado sobre tejido subendocárdico.',
    details: [
      'Recubre por completo las cámaras cardíacas, músculos papilares y repliegues valvulares.',
      'Evita la activación plaquetaria y la coagulación intravascular en condiciones fisiológicas.',
      'En su capa subendocárdica discurren las fibras de Purkinje que activan el miocardio de dentro hacia afuera.',
    ],
    clinicalPearl:
      'La lesión endocárdica valvular predispone a endocarditis infecciosa, especialmente sobre válvulas dañadas o protésicas.',
    svgAnchor: { x: 616, y: 548, view: 'corte' },
  },

  // --- TABIQUES ---
  {
    id: 'tabique_interauricular',
    name: 'Tabique Interauricular y Fosa Oval',
    shortLabel: 'Tabique Interauricular',
    model: 'corazon',
    category: 'tabiques',
    location: 'Pared oblicua muscular y membranosa que separa la aurícula derecha de la aurícula izquierda.',
    functionSummary: 'Impide la mezcla entre sangre venosa sistémica y sangre oxigenada pulmonar tras el nacimiento.',
    summary:
      'Tabique entre ambas aurículas en cuya cara derecha se distingue la fosa oval, depresión ovalada delimitada superiormente por el limbo de la fosa oval.',
    details: [
      'Fosa oval: remanente anatómico del foramen oval fetal que cerraba el paso directo de sangre de AD a AI al nacer.',
      'Piso de la fosa oval derivado del septum primum; limbo derivado del septum secundum.',
      'En ~20–25 % de adultos persiste un foramen oval permeable funcionalmente cerrado por gradiente de presión.',
    ],
    clinicalPearl:
      'Los defectos del tabique interauricular (CIA) provocan cortocircuito izquierda-derecha con sobrecarga de volumen de cavidades derechas.',
    svgAnchor: { x: 438, y: 318, view: 'corte' },
  },
  {
    id: 'tabique_auriculoventricular',
    name: 'Tabique Auriculoventricular',
    shortLabel: 'Tabique AV',
    model: 'corazon',
    category: 'tabiques',
    location: 'Porción fibromuscular central situada entre la aurícula derecha y el tracto de salida del ventrículo izquierdo.',
    functionSummary: 'Forma parte del esqueleto fibroso central, separa aurículas de ventrículos y da paso al haz de His.',
    summary:
      'Segmento del tabique cardíaco debido a la inserción ligeramente más apical de la valva septal tricuspídea respecto a la mitral.',
    details: [
      'Aísla eléctricamente el miocardio auricular del ventricular salvo a través del nodo AV y el haz de His.',
      'Se continúa con el cuerpo fibroso central (trígono fibroso derecho) y la porción membranosa interventricular.',
    ],
    clinicalPearl:
      'Los defectos de los cojinetes endocárdicos (canal AV) alteran este tabique generando comunicación entre las cuatro cámaras.',
    svgAnchor: { x: 446, y: 382, view: 'corte' },
  },
  {
    id: 'tabique_interventricular',
    name: 'Tabique Interventricular (Porción Membranosa y Muscular)',
    shortLabel: 'Tabique Interventricular',
    model: 'corazon',
    category: 'tabiques',
    location: 'Pared sagital-oblicua entre el ventrículo derecho y el ventrículo izquierdo.',
    functionSummary: 'Separa los circuitos de baja y alta presión y conduce las ramas derecha e izquierda del haz de His.',
    summary:
      'Consta de una porción muscular gruesa inferior (2/3–3/4 del tabique) abombada hacia el VD y una pequeña porción membranosa fibrosa superior.',
    details: [
      'Porción membranosa: delgada y fibrosa, situada inmediatamente inferior a la válvula aórtica; sitio más frecuente de comunicación interventricular (CIV).',
      'Porción muscular: tan gruesa como la pared del VI; participa activamente en la contracción sistólica ventricular.',
      'Irrigado en sus 2/3 anteriores por ramas perforantes septales de la ADA y en su 1/3 posterior por la arteria descendente posterior.',
    ],
    clinicalPearl:
      'La CIV membranosa genera un soplo holosistólico intenso en el borde esternal izquierdo inferior por paso de sangre de VI a VD.',
    svgAnchor: { x: 458, y: 505, view: 'corte' },
  },

  // --- CAVIDADES Y DETALLES ---
  {
    id: 'auricula_derecha',
    name: 'Aurícula Derecha (Orejuela, Pectíneos, Cresta Terminal)',
    shortLabel: 'Aurícula Derecha',
    model: 'corazon',
    category: 'corazon',
    location: 'Borde derecho superior del corazón; recibe el retorno venoso sistémico y coronario.',
    functionSummary: 'Recibe sangre desoxigenada de VCS, VCI y seno coronario y la impulsa hacia el VD a través de la válvula tricúspide.',
    summary:
      'Cámara derecha con una porción posterior lisa (seno de las venas cavas) y una porción anterior rugosa con músculos pectíneos y orejuela derecha.',
    details: [
      'Cresta terminal: reborde muscular interno (surco terminal por fuera) que separa el seno liso posterior de la pared trabeculada anterior.',
      'Músculos pectíneos: crestas musculares paralelas en la pared anterior y dentro de la orejuela derecha.',
      'Orejuela derecha: apéndice cónico muscular que abraza la raíz de la aorta ascendente.',
      'Desembocaduras: Vena Cava Superior (superior), Vena Cava Inferior con válvula de Eustaquio (inferior) y Seno Coronario con válvula de Tebesio.',
    ],
    clinicalPearl:
      'En la parte superior de la cresta terminal, junto a la entrada de la VCS, se encuentra el nodo sinoauricular (marcapasos cardíaco).',
    svgAnchor: { x: 292, y: 315, view: 'corte' },
  },
  {
    id: 'ventriculo_derecho',
    name: 'Ventrículo Derecho (Trabéculas, Papilares y Cono Arterioso)',
    shortLabel: 'Ventrículo Derecho',
    model: 'corazon',
    category: 'corazon',
    location: 'Mayor parte de la cara esternocostal (anterior) y borde inferior del corazón.',
    functionSummary: 'Bombea sangre desoxigenada a baja presión (~25/8 mmHg) hacia el tronco pulmonar para su oxigenación.',
    summary:
      'Cámara semilunar de pared de 3–5 mm con tracto de entrada rugoso (trabéculas carnosas, 3 músculos papilares) y tracto de salida liso (cono arterioso).',
    details: [
      'Trabéculas carnosas: elevaciones musculares irregulares en la pared ventricular interna.',
      'Tres músculos papilares (anterior —el más grande—, posterior y septal) unidos por cuerdas tendinosas a las valvas tricuspídeas.',
      'Trabécula septomarginal (banda moderadora): puente muscular del tabique al músculo papilar anterior que conduce la rama derecha del haz de His.',
      'Cono arterioso (infundíbulo): embudo liso anterosuperior que dirige la sangre hacia la válvula pulmonar.',
    ],
    clinicalPearl:
      'En la hipertensión pulmonar crónica o EPOC grave, la sobrecarga de presión del VD origina hipertrofia ventricular derecha (cor pulmonale).',
    svgAnchor: { x: 356, y: 515, view: 'corte' },
  },
  {
    id: 'banda_moderadora',
    name: 'Trabécula Septomarginal (Banda Moderadora)',
    shortLabel: 'Banda Moderadora',
    model: 'corazon',
    category: 'corazon',
    location: 'Puente muscular tendido en el interior del ventrículo derecho desde el tabique interventricular hasta la base del músculo papilar anterior.',
    functionSummary: 'Conduce la rama derecha del haz de His para activar precozmente el músculo papilar anterior y evitar la sobredistensión ventricular.',
    summary:
      'Estructura característica del ventrículo derecho que conecta el tabique muscular con el aparato subvalvular anterior.',
    details: [
      'Transporta fibras de conducción de la rama derecha para coordinar la contracción papilar antes de la eyección sistólica.',
      'Ayuda a identificar morfológicamente al ventrículo derecho en estudios ecocardiográficos y cardiopatías congénitas.',
    ],
    clinicalPearl:
      'Su activación eléctrica sincronizada impide el prolapso de la valva anterior tricuspídea durante el inicio de la sístole.',
    svgAnchor: { x: 392, y: 552, view: 'corte' },
  },
  {
    id: 'cono_arterioso',
    name: 'Cono Arterioso (Infundíbulo Pulmonar)',
    shortLabel: 'Cono Arterioso',
    model: 'corazon',
    category: 'corazon',
    location: 'Tracto de salida anterosuperior liso del ventrículo derecho inmediatamente debajo de la válvula pulmonar.',
    functionSummary: 'Canaliza el flujo sanguíneo laminar desde el ventrículo derecho hacia el tronco pulmonar.',
    summary:
      'Porción cónica de paredes lisas separada del tracto de entrada trabeculado por la cresta supraventricular.',
    details: [
      'Carece de trabéculas carnosas para reducir la turbulencia previa a la válvula pulmonar.',
      'Desemboca directamente en el anillo de la válvula semilunar pulmonar.',
    ],
    clinicalPearl:
      'La estenosis infundibular del cono arterioso es un componente clásico de la tetralogía de Fallot.',
    svgAnchor: { x: 405, y: 395, view: 'corte' },
  },
  {
    id: 'auricula_izquierda',
    name: 'Aurícula Izquierda (4 Venas Pulmonares y Orejuela)',
    shortLabel: 'Aurícula Izquierda',
    model: 'corazon',
    category: 'corazon',
    location: 'Parte posterosuperior (base) del corazón, por delante del esófago y debajo de la bifurcación traqueal.',
    functionSummary: 'Recibe sangre recién oxigenada de las 4 venas pulmonares y la transfiere al VI a través de la válvula mitral.',
    summary:
      'Cavidad de pared predominantemente lisa con músculos pectíneos limitados a la orejuela izquierda y cuatro ostia venosos pulmonares.',
    details: [
      'Recibe cuatro venas pulmonares (dos derechas y dos izquierdas) sin válvulas verdaderas.',
      'Orejuela izquierda: prolongación tubular trabeculada que sobresale hacia adelante junto al tronco pulmonar.',
      'En su pared septal izquierda se observa la válvula del foramen oval.',
    ],
    clinicalPearl:
      'La dilatación auricular izquierda comprime el esófago produciendo disfagia; su orejuela es el foco principal de trombos en la fibrilación auricular.',
    svgAnchor: { x: 564, y: 295, view: 'corte' },
  },
  {
    id: 'ventriculo_izquierdo',
    name: 'Ventrículo Izquierdo (Pared Gruesa, Papilares y Ápex)',
    shortLabel: 'Ventrículo Izquierdo',
    model: 'corazon',
    category: 'corazon',
    location: 'Forma el ápex cardíaco (5.º espacio intercostal izquierdo), borde izquierdo y cara pulmonar izquierda.',
    functionSummary: 'Genera altas presiones sistémicas (~120/80 mmHg) para perfundir todo el organismo a través de la aorta.',
    summary:
      'Cavidad cónica con miocardio de 10–14 mm, dos robustos músculos papilares (anterior y posterior), cuerdas tendinosas y vestíbulo aórtico.',
    details: [
      'Trabéculas carnosas más finas y abundantes que el VD; cavidad de sección circular.',
      'Dos músculos papilares (anterolateral y posteromedial) anclan ambas valvas de la válvula mitral.',
      'Vestíbulo aórtico: tracto de salida liso anterosuperior situado entre la valva anterior mitral y el tabique membranoso.',
    ],
    clinicalPearl:
      'El músculo papilar posteromedial tiene irrigación única (generalmente de la descendente posterior), siendo más vulnerable a rotura tras infarto inferior.',
    svgAnchor: { x: 562, y: 500, view: 'corte' },
  },
  {
    id: 'vestibulo_aortico',
    name: 'Vestíbulo Aórtico',
    shortLabel: 'Vestíbulo Aórtico',
    model: 'corazon',
    category: 'corazon',
    location: 'Tracto de salida liso superomedial del ventrículo izquierdo, inmediatamente inferior a la válvula aórtica.',
    functionSummary: 'Dirige la sangre oxigenada con flujo laminar hacia los senos de Valsalva y aorta ascendente.',
    summary:
      'Región de paredes fibromusculares lisas delimitada por el tabique interventricular membranoso y la cara ventricular de la valva mitral anterior.',
    details: [
      'Alineado oblicuamente hacia arriba y a la derecha para conectarse con el anillo aórtico.',
      'Su continuidad fibrosa con la valva anterior mitral (continuidad mitroaórtica) integra la mecánica ventricular.',
    ],
    clinicalPearl:
      'En la miocardiopatía hipertrófica obstructiva, el tabique engrosado estrecha el vestíbulo aórtico provocando obstrucción dinámica al tracto de salida.',
    svgAnchor: { x: 492, y: 404, view: 'corte' },
  },

  // --- VÁLVULAS ---
  {
    id: 'valvula_tricuspide',
    name: 'Válvula Tricúspide (AV Derecha)',
    shortLabel: 'Válvula Tricúspide',
    model: 'corazon',
    category: 'valvulas',
    location: 'Orificio auriculoventricular derecho entre la aurícula derecha y el ventrículo derecho.',
    functionSummary: 'Permite el llenado del VD en diástole y evita el reflujo hacia la AD durante la sístole (contribuye a S1).',
    summary:
      'Válvula de tres valvas (anterior, posterior y septal) sujetas por cuerdas tendinosas a los tres músculos papilares derechos.',
    details: [
      'Anillo fibroso tricuspídeo unido al esqueleto cardíaco.',
      'La valva anterior es la de mayor tamaño; la septal se inserta más apicalmente que la mitral.',
      'Foco de auscultación: 4.º–5.º espacio intercostal en borde esternal inferior izquierdo.',
    ],
    clinicalPearl:
      'La insuficiencia tricuspídea funcional es frecuente cuando la hipertensión pulmonar dilata el anillo tricuspídeo.',
    svgAnchor: { x: 356, y: 392, view: 'corte' },
  },
  {
    id: 'valvula_mitral',
    name: 'Válvula Mitral (Bicúspide)',
    shortLabel: 'Válvula Mitral',
    model: 'corazon',
    category: 'valvulas',
    location: 'Orificio auriculoventricular izquierdo entre la aurícula izquierda y el ventrículo izquierdo.',
    functionSummary: 'Garantiza flujo unidireccional de AI a VI en diástole y soporta presiones sistólicas de ~120 mmHg sin regurgitación.',
    summary:
      'Válvula bicúspide formada por dos valvas (anterior/aórtica y posterior/mural) ancladas mediante cuerdas tendinosas a 2 músculos papilares.',
    details: [
      'La valva anterior es más profunda y divide el tracto de entrada mitral del vestíbulo aórtico.',
      'Su cierre brusco al comienzo de la sístole genera el componente principal del primer ruido cardíaco (S1).',
      'Foco de auscultación: ápex cardíaco (5.º espacio intercostal izquierdo, línea medioclavicular).',
    ],
    clinicalPearl:
      'La estenosis mitral (frecuentemente secuela de fiebre reumática) produce soplo diastólico con chasquido de apertura y dilatación auricular izquierda.',
    svgAnchor: { x: 540, y: 395, view: 'corte' },
  },
  {
    id: 'valvula_pulmonar',
    name: 'Válvula Pulmonar (con Nódulos de Morgagni)',
    shortLabel: 'Válvula Pulmonar',
    model: 'corazon',
    category: 'valvulas',
    location: 'Entre el cono arterioso del ventrículo derecho y el tronco de la arteria pulmonar.',
    functionSummary: 'Se abre en la eyección derecha y se cierra al inicio de la diástole generando el componente pulmonar P2 de S2.',
    summary:
      'Válvula semilunar de tres cúspides en bolsillo (anterior, derecha e izquierda) sin cuerdas tendinosas.',
    details: [
      'Cada cúspide presenta bordes delgados llamados lúnulas y un engrosamiento central denominado nódulo de Morgagni.',
      'Los nódulos de Morgagni sellan herméticamente el centro valvular durante el cierre diastólico.',
      'Foco pulmonar: 2.º espacio intercostal en borde esternal izquierdo.',
    ],
    clinicalPearl:
      'Durante la inspiración aumenta el retorno venoso al VD y retrasa el cierre P2, originando el desdoblamiento fisiológico de S2.',
    svgAnchor: { x: 432, y: 342, view: 'corte' },
  },
  {
    id: 'valvula_aortica',
    name: 'Válvula Aórtica (Nódulos de Arancio y Senos de Valsalva)',
    shortLabel: 'Válvula Aórtica',
    model: 'corazon',
    category: 'valvulas',
    location: 'Entre el vestíbulo aórtico del ventrículo izquierdo y la raíz de la aorta ascendente.',
    functionSummary: 'Impide el reflujo diastólico hacia el VI (componente A2 de S2) y permite el llenado coronario desde los senos de Valsalva.',
    summary:
      'Válvula semilunar de alta presión con tres cúspides (coronaria derecha, coronaria izquierda y no coronaria) con nódulos de Arancio.',
    details: [
      'Nódulos de Arancio: pequeños cuerpos fibrosos en el punto medio del borde libre de cada valva que aseguran coaptación perfecta.',
      'Senos aórticos (de Valsalva): tres dilataciones sobre las cúspides; de los senos derecho e izquierdo nacen las arterias coronarias.',
      'Los remolinos en los senos de Valsalva mantienen las valvas separadas de la pared aórtica para no obstruir los ostia coronarios.',
    ],
    clinicalPearl:
      'La válvula aórtica bicúspide congénita predispone a estenosis calcificada precoz con soplo sistólico eyectivo irradiado a carótidas.',
    svgAnchor: { x: 484, y: 358, view: 'corte' },
  },

  // --- GRANDES VASOS Y CORONARIAS ---
  {
    id: 'aorta',
    name: 'Aorta (Ascendente, Cayado y Descendente)',
    shortLabel: 'Aorta',
    model: 'corazon',
    category: 'vasos',
    location: 'Emerge del VI, asciende al mediastino superior, arquea hacia la izquierda sobre el pedículo pulmonar y desciende posterior al corazón.',
    functionSummary: 'Distribuye sangre oxigenada sistémica y amortigua la onda de pulso mediante elasticidad (efecto Windkessel).',
    summary:
      'Arteria elástica principal dividida en aorta ascendente (emite coronarias), cayado aórtico (3 troncos supraaórticos) y aorta descendente torácica.',
    details: [
      'Aorta ascendente: nace en los senos de Valsalva y origina las arterias coronarias derecha e izquierda.',
      'Cayado aórtico: origina tronco braquiocefálico, arteria carótida común izquierda y arteria subclavia izquierda.',
      'Aorta torácica descendente: discurre por el mediastino posterior a la izquierda de los cuerpos vertebrales T5–T12.',
    ],
    clinicalPearl:
      'El ligamento arterioso une la concavidad del cayado con la arteria pulmonar izquierda; es sitio clásico de lesión en traumatismos por desaceleración.',
    svgAnchor: { x: 486, y: 120, view: 'general' },
  },
  {
    id: 'tronco_pulmonar',
    name: 'Tronco y Arterias Pulmonares',
    shortLabel: 'Tronco Pulmonar',
    model: 'corazon',
    category: 'vasos',
    location: 'Emerge del cono arterioso del VD, asciende a la izquierda de la aorta ascendente y se bifurca bajo el cayado aórtico.',
    functionSummary: 'Conduce toda la sangre venosa (desoxigenada) del VD hacia ambos pulmones para realizar la hematosis.',
    summary:
      'Vaso arterial de paredes delgadas que se divide en arteria pulmonar derecha (cruza posterior a la aorta y VCS) y arteria pulmonar izquierda.',
    details: [
      'Únicas arterias posnatales que transportan sangre pobre en oxígeno.',
      'Opera en un circuito de baja resistencia y baja presión (~25/8 mmHg).',
    ],
    clinicalPearl:
      'Un émbolo en silla de montar en la bifurcación del tronco pulmonar provoca tromboembolia pulmonar masiva y fallo ventricular derecho agudo.',
    svgAnchor: { x: 438, y: 215, view: 'general' },
  },
  {
    id: 'vena_cava_superior',
    name: 'Vena Cava Superior (VCS)',
    shortLabel: 'Vena Cava Sup.',
    model: 'corazon',
    category: 'vasos',
    location: 'Mediastino superior derecho; desciende a la derecha de la aorta ascendente hasta la parte superior de la AD.',
    functionSummary: 'Retorna la sangre desoxigenada de cabeza, cuello, miembros superiores y pared torácica (vía vena ácigos).',
    summary:
      'Tronco venoso avalvular formado por la unión de las venas braquiocefálicas derecha e izquierda.',
    details: [
      'Desemboca sin válvula en el techo de la porción lisa (seno venoso) de la aurícula derecha.',
      'Su unión con la cresta terminal aloja al nodo sinoauricular.',
    ],
    clinicalPearl:
      'La compresión tumoral o trombosis de la VCS genera el síndrome de vena cava superior (edema en esclavina y plétora facial).',
    svgAnchor: { x: 300, y: 145, view: 'general' },
  },
  {
    id: 'vena_cava_inferior',
    name: 'Vena Cava Inferior (y Válvula de Eustaquio)',
    shortLabel: 'Vena Cava Inf.',
    model: 'corazon',
    category: 'vasos',
    location: 'Atraviesa el hiato tendinoso del diafragma (T8) para desembocar en la parte posteroinferior de la aurícula derecha.',
    functionSummary: 'Retorna toda la sangre desoxigenada del abdomen, pelvis y miembros inferiores hacia el corazón derecho.',
    summary:
      'Gran vena sistémica inferior cuyo orificio auricular presenta un pliegue semilunar denominado válvula de Eustaquio.',
    details: [
      'En la vida fetal, la válvula de Eustaquio dirigía la sangre oxigenada placentaria hacia el foramen oval.',
      'En el adulto es un repliegue rudimentario en el borde anterior del orificio de la VCI.',
    ],
    clinicalPearl:
      'El diámetro y colapsabilidad inspiratoria de la VCI por ecografía estiman de forma no invasiva la presión de la aurícula derecha.',
    svgAnchor: { x: 305, y: 465, view: 'corte' },
  },
  {
    id: 'venas_pulmonares',
    name: 'Venas Pulmonares (4)',
    shortLabel: 'Venas Pulmonares',
    model: 'corazon',
    category: 'vasos',
    location: 'Dos derechas y dos izquierdas que salen de cada hilio pulmonar hacia la pared posterior de la aurícula izquierda.',
    functionSummary: 'Transportan sangre arterializada recién oxigenada (SaO2 ~98 %) desde los capilares alveolares al corazón izquierdo.',
    summary:
      'Cuatro venas carentes de válvulas que desembocan simétricamente en el techo y pared posterior lisa de la AI.',
    details: [
      'Únicas venas posnatales del organismo que llevan sangre rica en oxígeno.',
      'Delante de su desembocadura derecha pasan detrás de la VCS y AD; delimitan lateralmente el seno oblicuo de Haller.',
    ],
    clinicalPearl:
      'Las mangas miocárdicas alrededor de los ostia de las venas pulmonares suelen desencadenar fibrilación auricular paroxística.',
    svgAnchor: { x: 640, y: 270, view: 'general' },
  },
  {
    id: 'arteria_coronaria_derecha',
    name: 'Arteria Coronaria Derecha (ACD)',
    shortLabel: 'Coronaria Derecha',
    model: 'corazon',
    category: 'vasos',
    location: 'Nace del seno aórtico derecho y desciende por el surco coronario derecho entre la orejuela derecha y el tronco pulmonar.',
    functionSummary: 'Irriga la AD, mayor parte del VD, nodo SA (~60 %), nodo AV (~85 %) y cara inferior/posterior según dominancia.',
    summary:
      'Arteria epicárdica principal derecha que emite la rama del nodo SA, la marginal derecha y habitualmente la arteria descendente posterior.',
    details: [
      'Recorre el surco auriculoventricular derecho rodeando el borde derecho hacia la cruz del corazón.',
      'En el ~85 % de las personas (dominancia derecha) origina la interventricular posterior para el 1/3 posterior del tabique y cara diafragmática.',
    ],
    clinicalPearl:
      'La oclusión proximal de la ACD produce infarto inferior asociado con frecuencia a bradicardia o bloqueo AV por isquemia nodal.',
    svgAnchor: { x: 356, y: 360, view: 'general' },
  },
  {
    id: 'arteria_coronaria_izquierda',
    name: 'Arteria Coronaria Izquierda (ADA y Circunfleja)',
    shortLabel: 'Coronaria Izquierda',
    model: 'corazon',
    category: 'vasos',
    location: 'Nace del seno aórtico izquierdo, pasa detrás del tronco pulmonar y se bifurca en Descendente Anterior y Circunfleja.',
    functionSummary: 'Irriga la AI, la mayor parte del VI, los 2/3 anteriores del tabique interventricular y el haz de His.',
    summary:
      'Tronco común corto que se divide en Arteria Descendente Anterior (ADA, surco IV anterior) y Arteria Circunfleja (Cx, surco AV izquierdo).',
    details: [
      'Descendente Anterior (ADA / IVA): emite ramas diagonales para la pared anterior del VI y perforantes septales para el tabique.',
      'Circunfleja (Cx): rodea el borde izquierdo emitiendo ramas marginales obtusas para la pared lateral del VI.',
      'Su perfusión ocurre principalmente en diástole cuando cede la compresión sistólica del miocardio izquierdo.',
    ],
    clinicalPearl:
      'La oclusión proximal de la ADA ("arteria de la viuda") compromete la cara anterior del VI, el ápex y los 2/3 anteriores del tabique.',
    svgAnchor: { x: 525, y: 458, view: 'general' },
  },
  {
    id: 'arterias_coronarias',
    name: 'Red Arterial Coronaria (ACD, ADA y Circunfleja)',
    shortLabel: 'Arterias Coronarias',
    model: 'corazon',
    category: 'vasos',
    location: 'Discurren por el tejido subepicárdico dentro de los surcos coronario e interventriculares.',
    functionSummary: 'Aportan oxígeno y nutrientes al miocardio principalmente durante la diástole ventricular.',
    summary:
      'Sistema formado por la coronaria derecha (ACD) y la coronaria izquierda (tronco común, descendente anterior y circunfleja).',
    details: [
      'Nacen inmediatamente por encima de la válvula aórtica en los senos de Valsalva derecho e izquierdo.',
      'El flujo coronario izquierdo cae durante la sístole por compresión intramiocárdica y alcanza su máximo al inicio de la diástole.',
    ],
    clinicalPearl:
      'La rotura de una placa aterosclerótica coronaria desencadena trombosis aguda e infarto agudo de miocardio.',
    svgAnchor: { x: 515, y: 440, view: 'general' },
  },
  {
    id: 'seno_coronario',
    name: 'Seno Coronario (y Válvula de Tebesio)',
    shortLabel: 'Seno Coronario',
    model: 'corazon',
    category: 'vasos',
    location: 'Surco coronario posterior entre la aurícula y el ventrículo izquierdos; desemboca en la aurícula derecha.',
    functionSummary: 'Colector venoso principal que drena casi toda la sangre venosa miocárdica hacia la aurícula derecha.',
    summary:
      'Conducto venoso dilatado que recibe las venas cardíacas magna, media y menor y abre en la AD protegido por la válvula de Tebesio.',
    details: [
      'Vena cardíaca magna: acompaña a la ADA y luego a la circunfleja hasta formar el seno coronario.',
      'Válvula de Tebesio: repliegue semilunar en el ostium del seno coronario junto al tabique interauricular y el orificio tricuspídeo.',
    ],
    clinicalPearl:
      'El seno coronario sirve de vía anatómica para implantar el electrodo ventricular izquierdo en terapia de resincronización cardíaca.',
    svgAnchor: { x: 328, y: 378, view: 'corte' },
  },

  // --- SISTEMA DE CONDUCCIÓN ---
  {
    id: 'nodo_sa',
    name: 'Nodo Sinoauricular (Keith y Flack)',
    shortLabel: 'Nodo SA',
    model: 'corazon',
    category: 'conduccion',
    location: 'Pared posterolateral superior de la aurícula derecha, en la unión de la VCS con la cresta terminal.',
    functionSummary: 'Marcapasos fisiológico del corazón (60–100 lpm) que inicia cada ciclo eléctrico generando la onda P.',
    summary:
      'Cúmulo subepicárdico de células marcapasos P con despolarización diastólica espontánea rápida (corriente funny If de Na+).',
    details: [
      'Potencial de acción de respuesta lenta (fase 0 dependiente de Ca2+, sin fase 1 ni meseta pronunciada).',
      'Inervado por el vago (disminuye frecuencia) y simpático (aumenta frecuencia).',
    ],
    clinicalPearl:
      'Irrigado por la arteria del nodo SA (rama de la ACD en ~60 % y de la circunfleja en ~40 %); su disfunción origina síndrome del seno enfermo.',
    svgAnchor: { x: 318, y: 245, view: 'flujo' },
  },
  {
    id: 'vias_internodales',
    name: 'Vías Internodales y Haz de Bachmann',
    shortLabel: 'Vías Internodales',
    model: 'corazon',
    category: 'conduccion',
    location: 'Paredes de la aurícula derecha hacia el nodo AV (haces anterior, medio y posterior) y techo biauricular hacia AI (haz de Bachmann).',
    functionSummary: 'Propagan velozmente el impulso desde el nodo SA por ambas aurículas para lograr una contracción auricular sincronizada.',
    summary:
      'Tractos preferenciales de conducción auricular (anterior de Bachmann, medio de Wenckebach y posterior de Thorel) que originan la onda P en el ECG.',
    details: [
      'Haz de Bachmann: fascículo interauricular anterior que garantiza la activación casi simultánea de la aurícula izquierda.',
      'Las tres vías convergen en la entrada del nodo auriculoventricular.',
    ],
    clinicalPearl:
      'El bloqueo del haz de Bachmann produce ondas P anchas y melladas (onda P mitrale o bloqueo interauricular avanzado).',
    svgAnchor: { x: 405, y: 270, view: 'flujo' },
  },
  {
    id: 'nodo_av',
    name: 'Nodo Auriculoventricular (Aschoff-Tawara)',
    shortLabel: 'Nodo AV',
    model: 'corazon',
    category: 'conduccion',
    location: 'Base del tabique interauricular derecho (triángulo de Koch), justo sobre el anillo septal tricuspídeo y delante del seno coronario.',
    functionSummary: 'Introduce el retraso fisiológico (~0.10 s, segmento PR) para completar el llenado ventricular antes de la sístole y filtra frecuencias auriculares excesivas.',
    summary:
      'Estación de relevo de conducción lenta mediada por canales de Ca2+ tipo L que conecta eléctricamente aurículas con el haz de His.',
    details: [
      'Su retraso permite la "patada auricular" telediastólica antes de que se contraigan los ventrículos.',
      'Marcapasos subsidiario de escape a 40–60 lpm si falla el nodo SA.',
    ],
    clinicalPearl:
      'Los bloqueos AV de 1.º, 2.º o 3.º grado alargan el intervalo PR (> 200 ms) o disocian aurículas de ventrículos.',
    svgAnchor: { x: 424, y: 365, view: 'flujo' },
  },
  {
    id: 'haz_his_purkinje',
    name: 'Haz de His y Ramas Derecha e Izquierda',
    shortLabel: 'Haz de His y Ramas',
    model: 'corazon',
    category: 'conduccion',
    location: 'Penetra el cuerpo fibroso central y desciende por la porción membranosa del tabique interventricular dividiéndose en ramas derecha e izquierda.',
    functionSummary: 'Único puente eléctrico normal entre aurículas y ventrículos; distribuye el impulso por ambos lados del tabique.',
    summary:
      'Tronco común de conducción rápida que se bifurca en la rama derecha (hacia banda moderadora) y la rama izquierda (fascículos anterior y posterior).',
    details: [
      'Rama derecha: cordón delgado que viaja por el tabique y cruza la trabécula septomarginal hacia el músculo papilar anterior.',
      'Rama izquierda: abanico amplio con fascículo anterosuperior y posteroinferior para el ventrículo izquierdo.',
    ],
    clinicalPearl:
      'El bloqueo completo de rama derecha o izquierda ensancha el complejo QRS (> 120 ms) por activación secuencial asincrónica.',
    svgAnchor: { x: 454, y: 432, view: 'flujo' },
  },
  {
    id: 'fibras_purkinje',
    name: 'Fibras Subendocárdicas de Purkinje',
    shortLabel: 'Fibras de Purkinje',
    model: 'corazon',
    category: 'conduccion',
    location: 'Red subendocárdica que asciende desde el ápex hacia la base por las paredes libres de ambos ventrículos.',
    functionSummary: 'Conducción ultrarrápida (2–4 m/s) que sincroniza la contracción ventricular de ápex a base (complejo QRS estrecho).',
    summary:
      'Miocitos especializados ricos en glucógeno y conexina-40 que activan simultáneamente todo el miocardio ventricular.',
    details: [
      'La activación de ápex a base exprime la sangre hacia las válvulas pulmonar y aórtica.',
      'Generan ritmo de escape idioventricular lento (20–40 lpm) ante bloqueo AV completo.',
    ],
    clinicalPearl:
      'Tienen el período refractario más prolongado del corazón (previenen reentradas precoces) pero pueden originar posdespolarizaciones en hipopotasemia.',
    svgAnchor: { x: 582, y: 545, view: 'flujo' },
  },

  // =========================================================================
  // MODELO 2: PULMONES Y VÍAS AÉREAS (Superiores, Inferiores, Pulmones, Alvéolo)
  // ViewBox de referencia RespiratoryAtlasSvg: 980 x 780
  // =========================================================================

  // --- VÍAS AÉREAS SUPERIORES ---
  {
    id: 'narinas_vestibulo',
    name: 'Narinas, Vibrisas y Vestíbulo Nasal',
    shortLabel: 'Narinas / Vestíbulo',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Aberturas anteriores de la nariz y porción dilatada inicial de la cavidad nasal.',
    functionSummary: 'Constituyen la puerta de entrada aérea y el primer filtro mecánico frente a polvo y partículas gruesas (> 10 µm).',
    summary:
      'Las narinas dan acceso al vestíbulo nasal, revestido por epitelio escamoso queratinizado con pelos rígidos llamados vibrisas y glándulas sebáceas.',
    details: [
      'Narinas: orificios externos delimitados por las alas nasales y el tabique membranoso.',
      'Vibrisas: folículos pilosos gruesos que retienen partículas grandes inhaladas.',
      'Vestíbulo nasal: zona de transición cutáneo-mucosa antes del limen nasi y la mucosa respiratoria.',
    ],
    clinicalPearl:
      'La resistencia nasal representa cerca de la mitad de la resistencia total de las vías aéreas en reposo, regulada por la válvula nasal vestibular.',
    svgAnchor: { x: 108, y: 120, view: 'corte' },
  },
  {
    id: 'tabique_nasal',
    name: 'Tabique Nasal',
    shortLabel: 'Tabique Nasal',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Pared medial osteocartilaginosa vertical que divide la cavidad nasal en fosas derecha e izquierda.',
    functionSummary: 'Separa ambas corrientes aéreas nasales y sirve de soporte estructural al dorso nasal.',
    summary:
      'Formado anteriormente por el cartílago septal, posterosuperiormente por la lámina perpendicular del etmoides y posteroinferiormente por el vómer.',
    details: [
      'En su porción anteroinferior se ubica el área de Kiesselbach (plexo arterial confluente).',
      'Tapizado por mucosa respiratoria vascularizada que contribuye al calentamiento aéreo.',
    ],
    clinicalPearl:
      'El plexo de Kiesselbach en el tabique anterior es el sitio más frecuente (~90 %) de epistaxis (sangrado nasal anterior).',
    svgAnchor: { x: 185, y: 108, view: 'corte' },
  },
  {
    id: 'cornetes_meatos',
    name: 'Cornetes Nasales (Sup/Med/Inf), Meatos y Mucosa Ciliada',
    shortLabel: 'Cornetes y Meatos',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Pared lateral de la cavidad nasal: tres láminas óseas curvas (superior, medio e inferior) y los espacios inferiores a cada una (meatos).',
    functionSummary: 'Crean flujo turbulento para calentar a 37 °C, humidificar al 100 % y filtrar el aire mediante la mucosa respiratoria ciliada.',
    summary:
      'Estructuras turbinales tapizadas por epitelio cilíndrico pseudoestratificado ciliado con células caliciformes y plexos cavernosos.',
    details: [
      'Cornete y meato superior: reciben el drenaje de celdillas etmoidales posteriores.',
      'Cornete y meato medio: reciben el drenaje de senos frontal, maxilar y etmoidales anteriores (hiato semilunar).',
      'Cornete y meato inferior: reciben el conducto nasolagrimal.',
      'Mucosa respiratoria ciliada: barre el moco atrapado con partículas hacia la nasofaringe (~1 cm/min).',
    ],
    clinicalPearl:
      'La congestión vascular de los cornetes inferiores explica la obstrucción nasal en rinitis alérgica o resfriado común.',
    svgAnchor: { x: 222, y: 98, view: 'corte' },
  },
  {
    id: 'senos_paranasales',
    name: 'Senos Paranasales (Frontal, Etmoidal, Esfenoidal, Maxilar)',
    shortLabel: 'Senos Paranasales',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Cavidades neumáticas excavadas en los huesos frontal, etmoides, esfenoides y maxilar comunicadas con la cavidad nasal.',
    functionSummary: 'Aligeran el peso del cráneo, actúan como cajas de resonancia vocal y producen moco protector para la cavidad nasal.',
    summary:
      'Espacios revestidos por mucosa respiratoria ciliada continua que drenan por ostia hacia los meatos nasales.',
    details: [
      'Seno frontal (arriba/adelante) y celdillas etmoidales drenan al meato medio.',
      'Seno esfenoidal (posterior a la cavidad nasal superior) drena al receso esfenoetmoidal.',
      'Seno maxilar (el más voluminoso) drena contra gravedad en la parte alta hacia el meato medio.',
    ],
    clinicalPearl:
      'La obstrucción de los ostia de drenaje en los meatos favorece la acumulación mucosa e infección bacteriana secundaria (sinusitis).',
    svgAnchor: { x: 245, y: 55, view: 'corte' },
  },
  {
    id: 'coanas',
    name: 'Coanas (Orificios Nasales Posteriores)',
    shortLabel: 'Coanas',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Aberturas ovaladas bilaterales al fondo de la cavidad nasal que comunican con la nasofaringe.',
    functionSummary: 'Marcan el límite anatómico posterior entre las fosas nasales y la nasofaringe.',
    summary:
      'Delimitadas medialmente por el borde posterior del vómer, inferiormente por el paladar duro y superiormente por el cuerpo del esfenoides.',
    details: [
      'Conducen el aire ya acondicionado y filtrado hacia la nasofaringe.',
      'Su permeabilidad bilateral es esencial en recién nacidos (respiradores nasales obligados).',
    ],
    clinicalPearl:
      'La atresia de coanas bilateral neonatal causa cianosis inmediata en reposo que paradójicamente mejora cuando el bebé llora por la boca.',
    svgAnchor: { x: 288, y: 102, view: 'corte' },
  },
  {
    id: 'faringe',
    name: 'Faringe (Nasofaringe, Orofaringe y Laringofaringe)',
    shortLabel: 'Faringe',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Tubo fibromuscular desde la base del cráneo hasta C6 (borde inferior del cricoides), posterior a cavidad nasal, boca y laringe.',
    functionSummary: 'Conduce el aire en sus tres porciones y comparte paso digestivo en orofaringe y laringofaringe.',
    summary:
      'Dividida en nasofaringe (solo respiratoria, trompa de Eustaquio y amígdala faríngea), orofaringe (paladar blando a hioides) y laringofaringe.',
    details: [
      'Nasofaringe: epitelio ciliado; contiene el orificio de la trompa auditiva para equilibrar presión del oído medio.',
      'Orofaringe: epitelio plano estratificado no queratinizado resistente al roce alimentario; aloja amígdalas palatinas.',
      'Laringofaringe (hipofaringe): se extiende desde la epiglotis hasta la entrada del esófago y laringe.',
    ],
    clinicalPearl:
      'El colapso de la musculatura faríngea durante el sueño REM produce apnea obstructiva del sueño.',
    svgAnchor: { x: 334, y: 145, view: 'corte' },
  },
  {
    id: 'laringe',
    name: 'Laringe (Tiroides, Cricoides, Epiglotis, Aritenoides, Glotis)',
    shortLabel: 'Laringe',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Cuello anterior (C3–C6), entre la laringofaringe superiormente y la tráquea inferiormente.',
    functionSummary: 'Protege la vía aérea inferior durante la deglución, mantiene permeable la vía respiratoria y genera la fonación.',
    summary:
      'Armazón de 9 cartílagos (tiroides, cricoides, epiglotis y pares aritenoides/corniculados/cuneiformes) con pliegues vocales y glotis.',
    details: [
      'Epiglotis: cartílago elástico en forma de hoja que desciende como tapa sobre el ádito laríngeo al tragar.',
      'Cartílago tiroides: el mayor, forma la prominencia laríngea; protege anteriormente a las cuerdas vocales.',
      'Cartílago cricoides: único anillo cartilaginoso completo de toda la vía aérea (referencia en C6).',
      'Cartílagos aritenoides y cuerdas vocales: rotan para abrir (abducción) o tensar/cerrar (aducción) la hendidura glótica (glotis).',
    ],
    clinicalPearl:
      'La glotis es la zona más estrecha de la vía aérea en el adulto; el edema glótico (anafilaxia) origina estridor inspiratorio agudo.',
    svgAnchor: { x: 342, y: 235, view: 'corte' },
  },
  {
    id: 'cavidad_nasal_faringe',
    name: 'Cavidad Nasal y Faringe (Tracto Superior)',
    shortLabel: 'Cavidad Nasal / Faringe',
    model: 'respiratorio',
    category: 'via_superior',
    location: 'Segmento cefálico del aparato respiratorio desde las narinas hasta la entrada laríngea.',
    functionSummary: 'Acondiciona térmicamente, humidifica y filtra el aire inspirado antes de su ingreso traqueobronquial.',
    summary:
      'Incluye narinas, vestíbulo con vibrisas, tabique, cornetes y meatos con mucosa ciliada, senos paranasales, coanas y las tres porciones faríngeas.',
    details: [
      'Calienta el aire frío a 37 °C y alcanza saturación hídrica del 100 % antes de la tráquea.',
      'El anillo linfático de Waldeyer protege inmunológicamente la encrucijada aerodigestiva.',
    ],
    clinicalPearl:
      'Al respirar por la boca durante el ejercicio intenso se pierde gran parte del filtrado y humidificación nasal.',
    svgAnchor: { x: 215, y: 120, view: 'corte' },
  },

  // --- VÍAS AÉREAS INFERIORES ---
  {
    id: 'traquea',
    name: 'Tráquea (Anillos en C y Músculo Traqueal)',
    shortLabel: 'Tráquea',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Desciende en línea media desde el cricoides (C6) hasta la carina (T4–T5), anterior al esófago.',
    functionSummary: 'Conduce el aire entre laringe y bronquios manteniendo la luz permeable y acelerando el flujo en la tos.',
    summary:
      'Conducto de 10–12 cm reforzado por 16–20 anillos cartilaginosos hialinos en forma de C abiertos posteriormente donde cierra el músculo traqueal.',
    details: [
      'Anillos en C: impiden el colapso de la tráquea ante la presión negativa inspiratoria.',
      'Músculo traqueal liso posterior: permite que el esófago se abombe al tragar y al contraerse reduce el diámetro luminal acelerando la tos.',
      'Epitelio respiratorio ciliado con células caliciformes formando la escalera mucociliar.',
    ],
    clinicalPearl:
      'En la traqueostomía de urgencia o programada se accede entre el 2.º y 4.º anillo traqueal.',
    svgAnchor: { x: 486, y: 332, view: 'corte' },
  },
  {
    id: 'carina',
    name: 'Carina Traqueal',
    shortLabel: 'Carina',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Cresta cartilaginosa sagital interna en la bifurcación traqueal a nivel del ángulo esternal (T4–T5).',
    functionSummary: 'Divide la corriente aérea hacia los bronquios principales derecho e izquierdo y dispara el reflejo tusígeno protector.',
    summary:
      'Espolón cartilaginoso terminal de la tráquea cubierto por mucosa altamente sensible a estímulos mecánicos y químicos.',
    details: [
      'Posee la mayor densidad de receptores tusígenos de toda la vía aérea inferior.',
      'Referencia anatómica clave para comprobar la posición de tubos endotraqueales (2–5 cm sobre la carina).',
    ],
    clinicalPearl:
      'El ensanchamiento o borramiento de la carina en estudios de imagen sugiere adenopatías subcarinales.',
    svgAnchor: { x: 486, y: 405, view: 'corte' },
  },
  {
    id: 'bronquio_derecho',
    name: 'Bronquio Principal Derecho',
    shortLabel: 'Bronquio Princ. Der.',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Desde la carina hasta el hilio del pulmón derecho, pasando posterior a la VCS.',
    functionSummary: 'Conduce el aire hacia los tres lóbulos pulmonares derechos.',
    summary:
      'Más ancho, más corto (~2.5 cm) y más vertical (~25° de la línea media) que el izquierdo, continuando casi en línea recta con la tráquea.',
    details: [
      'Emite primero el bronquio lobar superior derecho (eparterial) y continúa como bronquio intermediario.',
      'Contiene placas cartilaginosas y músculo liso circunferencial.',
    ],
    clinicalPearl:
      'Por su mayor diámetro y trayecto vertical, los cuerpos extraños aspirados y las neumonías por aspiración suelen alojarse en el lado derecho.',
    svgAnchor: { x: 432, y: 432, view: 'corte' },
  },
  {
    id: 'bronquio_izquierdo',
    name: 'Bronquio Principal Izquierdo',
    shortLabel: 'Bronquio Princ. Izq.',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Desde la carina hasta el hilio del pulmón izquierdo, pasando inferior al cayado aórtico y anterior al esófago.',
    functionSummary: 'Conduce el aire hacia los dos lóbulos del pulmón izquierdo (incluyendo la división lingular).',
    summary:
      'Más estrecho, más largo (~5 cm) y más horizontal (~45°) que el bronquio derecho.',
    details: [
      'Se divide dentro del hilio en bronquio lobar superior (con división superior y lingular) y bronquio lobar inferior.',
      'Cruza por debajo del cayado de la aorta y por detrás de la arteria pulmonar izquierda.',
    ],
    clinicalPearl:
      'La dilatación marcada de la aurícula izquierda puede elevar y estrechar el bronquio principal izquierdo.',
    svgAnchor: { x: 542, y: 436, view: 'corte' },
  },
  {
    id: 'bronquios_lobares',
    name: 'Bronquios Lobares (Secundarios)',
    shortLabel: 'Bronquios Lobares',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'En los hilios y porción proximal intrapulmonar; uno para cada lóbulo pulmonar.',
    functionSummary: 'Distribuyen la ventilación de forma independiente hacia cada lóbulo pulmonar.',
    summary:
      'Son 3 en el pulmón derecho (superior, medio e inferior) y 2 en el pulmón izquierdo (superior e inferior).',
    details: [
      'Presentan placas irregulares de cartílago hialino en su pared en lugar de anillos en C.',
      'El bronquio lobar superior izquierdo da un tronco superior y el tronco de la língula.',
    ],
    clinicalPearl:
      'La obstrucción de un bronquio lobar por un tapón mucoso o tumor provoca atelectasia completa de ese lóbulo.',
    svgAnchor: { x: 382, y: 448, view: 'corte' },
  },
  {
    id: 'bronquios_segmentarios',
    name: 'Bronquios Segmentarios (Terciarios)',
    shortLabel: 'Bronquios Segmentarios',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Ventilan cada segmento broncopulmonar anatómica y quirúrgicamente independiente (10 derechos, 8–10 izquierdos).',
    functionSummary: 'Reparten el aire en unidades piramidales independientes delimitadas por tabiques de tejido conectivo.',
    summary:
      'Ramas de los bronquios lobares acompañadas por una rama de la arteria pulmonar y tejido conectivo propio.',
    details: [
      'Cada segmento broncopulmonar posee su propio bronquio segmentario y rama arterial terciaria.',
      'Permiten realizar segmentectomías quirúrgicas sin comprometer segmentos adyacentes.',
    ],
    clinicalPearl:
      'Las bronquiectasias suelen localizarse en bronquios segmentarios y subsegmentarios tras infecciones graves o fibrosis quística.',
    svgAnchor: { x: 344, y: 495, view: 'corte' },
  },
  {
    id: 'bronquiolos',
    name: 'Bronquiolos (Sin Cartílago, Músculo Liso)',
    shortLabel: 'Bronquiolos',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Vías aéreas pequeñas (< 1 mm de diámetro) intralobulillares entre bronquios pequeños y bronquiolos terminales.',
    functionSummary: 'Regulan activamente la resistencia al flujo aéreo y distribuyen la ventilación regional mediante broncodilatación o broncoconstricción.',
    summary:
      'Conductos que carecen por completo de cartílago y glándulas submucosas, con una gruesa capa circunferencial de músculo liso.',
    details: [
      'Al no tener cartílago rígido, su calibre depende de la tracción elástica del parénquima y del tono muscular liso.',
      'Receptores β2 adrenérgicos relajan su músculo (broncodilatación); receptores muscarínicos M3 e histamina lo contraen.',
    ],
    clinicalPearl:
      'Son el sitio principal de aumento de resistencia y atrapamiento aéreo en el asma bronquial y la bronquiolitis.',
    svgAnchor: { x: 318, y: 545, view: 'corte' },
  },
  {
    id: 'bronquiolos_terminales',
    name: 'Bronquiolos Terminales (Fin Zona de Conducción)',
    shortLabel: 'Bronq. Terminales',
    model: 'respiratorio',
    category: 'via_inferior',
    location: 'Generación 16 del árbol bronquial, inmediatamente antes de los bronquiolos respiratorios.',
    functionSummary: 'Última generación de la zona de conducción (espacio muerto anatómico ~150 mL) previa al acino respiratorio.',
    summary:
      'Conductos estrechos revestidos por epitelio cúbico ciliado y células club (de Clara) secretoras de proteínas protectoras.',
    details: [
      'Carecen todavía de alvéolos en sus paredes, por lo que no realizan hematosis.',
      'Las células club detoxifican xenobióticos y actúan como células madre epiteliales distales.',
    ],
    clinicalPearl:
      'Marcan el límite anatómico superior del acino pulmonar (unidad funcional distal al bronquiolo terminal).',
    svgAnchor: { x: 642, y: 515, view: 'corte' },
  },

  // --- ZONA RESPIRATORIA Y ALVÉOLO AMPLIADO ---
  {
    id: 'bronquiolo_respiratorio',
    name: 'Bronquiolos Respiratorios y Conductos/Sacos Alveolares',
    shortLabel: 'Zona Respiratoria',
    model: 'respiratorio',
    category: 'alveolo',
    location: 'Generaciones 17 a 23 dentro del acino pulmonar (detalle ampliado superior derecho).',
    functionSummary: 'Inician la zona de intercambio gaseoso donde aparecen evaginaciones alveolares progresivas hasta los sacos alveolares.',
    summary:
      'Transición entre la vía aérea conductora y los racimos alveolares; el transporte de gases cambia de convección a difusión molecular.',
    details: [
      'Generaciones 17–19: bronquiolos respiratorios con alvéolos dispersos en su pared.',
      'Generaciones 20–22: conductos alveolares completamente tapizados por entradas de alvéolos.',
      'Generación 23: sacos alveolares terminales en racimo (~300–500 millones de alvéolos totales).',
    ],
    clinicalPearl:
      'El enfisema centroacinar de los fumadores destruye selectivamente las paredes de los bronquiolos respiratorios.',
    svgAnchor: { x: 742, y: 120, view: 'corte' },
  },
  {
    id: 'alveolo_neumocito_1',
    name: 'Alvéolos y Neumocitos Tipo I',
    shortLabel: 'Neumocito Tipo I',
    model: 'respiratorio',
    category: 'alveolo',
    location: 'Pared del alvéolo pulmonar (~95 % de la superficie de intercambio de 70–100 m²).',
    functionSummary: 'Forman la delgadísima lámina epitelial de la barrera alveolocapilar para permitir la rápida difusión de O2 y CO2.',
    summary:
      'Células epiteliales escamosas ultrafinas (0.1–0.2 µm) comunicadas entre alvéolos vecinos mediante poros de Kohn.',
    details: [
      'Su delgadez permite que la hematosis alcance equilibrio en apenas 0.25 s.',
      'Unidos por uniones estrechas que impiden el paso de líquido intersticial hacia la luz alveolar.',
      'No se dividen; ante daño alveolar son reemplazados por neumocitos tipo II.',
    ],
    clinicalPearl:
      'En el síndrome de distrés respiratorio agudo (SDRA) se dañan los neumocitos tipo I inundándose los alvéolos de edema rico en proteínas.',
    svgAnchor: { x: 874, y: 132, view: 'corte' },
  },
  {
    id: 'neumocito_2_surfactante',
    name: 'Neumocitos Tipo II y Surfactante Pulmonar',
    shortLabel: 'Neumocito Tipo II',
    model: 'respiratorio',
    category: 'alveolo',
    location: 'Ángulos septales de la pared alveolar (~5 % del área pero 60 % del número celular epitelial).',
    functionSummary: 'Sintetizan surfactante pulmonar para reducir la tensión superficial (Ley de Laplace) y regeneran el epitelio alveolar.',
    summary:
      'Células cúbicas con microvellosidades y cuerpos laminares cargados de fosfolípidos (DPPC) y apoproteínas surfactantes.',
    details: [
      'Reducen la tensión superficial evitando el colapso de los alvéolos pequeños (atelectasia).',
      'Aumentan la distensibilidad pulmonar y reducen el trabajo muscular inspiratorio.',
      'Actúan como células progenitoras regenerando neumocitos tipo I tras lesión.',
    ],
    clinicalPearl:
      'La falta de maduración de neumocitos tipo II en prematuros (< 32 semanas) causa enfermedad de membrana hialina neonatal.',
    svgAnchor: { x: 805, y: 204, view: 'corte' },
  },
  {
    id: 'macrofago_alveolar',
    name: 'Macrófago Alveolar (Célula del Polvo)',
    shortLabel: 'Macrófago Alveolar',
    model: 'respiratorio',
    category: 'alveolo',
    location: 'Libre sobre la película líquida de surfactante dentro de la luz alveolar.',
    functionSummary: 'Fagocita bacterias, partículas finas (< 2 µm) y surfactante envejecido en un área carente de cilios.',
    summary:
      'Célula inmunitaria residente derivada de monocitos que constituye la defensa innata terminal del pulmón.',
    details: [
      'Migra sobre la superficie hacia la escalera mucociliar bronquiolar o al drenaje linfático septal.',
      'Coordina la respuesta inflamatoria mediante citocinas cuando la carga microbiana supera la fagocitosis.',
    ],
    clinicalPearl:
      'En la tuberculosis, Mycobacterium tuberculosis sobrevive dentro del macrófago alveolar formando granulomas; en la IC izquierda se cargan de hemosiderina.',
    svgAnchor: { x: 842, y: 170, view: 'corte' },
  },
  {
    id: 'red_capilar_alveolar',
    name: 'Red Capilar Alveolar y Barrera Hemato-Gaseosa',
    shortLabel: 'Red Capilar',
    model: 'respiratorio',
    category: 'alveolo',
    location: 'Envolviendo en malla densa las paredes alveolares (~0.5 µm de grosor total de difusión).',
    functionSummary: 'Realiza la hematosis: capta O2 alveolar (PO2 40 → 100 mmHg) y elimina CO2 venoso (PCO2 45 → 40 mmHg) por Ley de Fick.',
    summary:
      'Denso plexo de capilares continuos donde los eritrocitos circulan en fila única para maximizar el intercambio gaseoso.',
    details: [
      'Capas de la barrera: surfactante → neumocito I → láminas basales fusionadas → endotelio capilar.',
      'El CO2 difunde ~20 veces más rápido que el O2 por su mayor solubilidad tisular.',
    ],
    clinicalPearl:
      'En el enfisema se destruye la red capilar junto a los tabiques alveolares (cae la DLCO); en fibrosis pulmonar se engrosa la barrera.',
    svgAnchor: { x: 882, y: 215, view: 'corte' },
  },

  // --- PULMONES, PLEURAS Y DIAFRAGMA ---
  {
    id: 'pulmon_derecho',
    name: 'Pulmón Derecho (3 Lóbulos y Fisuras Horizontal/Oblicua)',
    shortLabel: 'Pulmón Derecho',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Hemitórax derecho; ligeramente más corto y más ancho que el izquierdo por la cúpula hepática subyacente.',
    functionSummary: 'Aporta ~55 % del intercambio gaseoso total dividido en tres compartimentos lobares.',
    summary:
      'Compuesto por lóbulo superior, lóbulo medio y lóbulo inferior separados por la fisura horizontal (4.ª costilla) y la fisura oblicua.',
    details: [
      'Fisura horizontal: separa el lóbulo superior del lóbulo medio en la cara anterior.',
      'Fisura oblicua: separa el lóbulo inferior de los lóbulos superior y medio.',
      'Posee 10 segmentos broncopulmonares y doble irrigación (arterias pulmonares funcionales + bronquiales nutricias).',
    ],
    clinicalPearl:
      'Por la geometría del bronquio derecho, el lóbulo inferior derecho (y segmento superior del mismo) es sitio predilecto de neumonías aspirativas.',
    svgAnchor: { x: 300, y: 505, view: 'general' },
  },
  {
    id: 'pulmon_izquierdo',
    name: 'Pulmón Izquierdo (2 Lóbulos, Escotadura Cardíaca y Língula)',
    shortLabel: 'Pulmón Izquierdo',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Hemitórax izquierdo; su borde anterior medial está moldeado por la silueta ventricular izquierda.',
    functionSummary: 'Aporta ~45 % de la función ventilatoria y acomoda el ápex cardíaco en la escotadura cardíaca.',
    summary:
      'Dividido únicamente por la fisura oblicua en lóbulo superior e inferior; presenta la escotadura cardíaca y debajo de ella la língula.',
    details: [
      'Escotadura cardíaca: concavidad en el borde anterior del lóbulo superior izquierdo frente al pericardio.',
      'Língula: prolongación en forma de lengua debajo de la escotadura cardíaca (homóloga al lóbulo medio derecho).',
      'Dividido únicamente por la fisura oblicua en 2 lóbulos y 8–10 segmentos.',
    ],
    clinicalPearl:
      'La escotadura cardíaca deja una ventana acústica paraesternal izquierda ideal para ecocardiografía transtorácica sin interferencia aérea.',
    svgAnchor: { x: 660, y: 505, view: 'general' },
  },
  {
    id: 'pleura_visceral',
    name: 'Pleura Visceral',
    shortLabel: 'Pleura Visceral',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Lámina serosa interna íntimamente adherida a toda la superficie pulmonar y dentro de las fisuras interlobares.',
    functionSummary: 'Envuelve y contiene la retracción elástica pulmonar y secreta líquido pleural seroso.',
    summary:
      'Membrana mesotelial inervada exclusivamente por fibras autónomas (insensible al dolor somático) que se refleja en el hilio pulmonar.',
    details: [
      'Penetra en profundidad tapizando las fisuras horizontal y oblicua.',
      'Carece de inervación somática dolorosa.',
    ],
    clinicalPearl:
      'Una lesión limitada únicamente al parénquima y pleura visceral no produce dolor pleurítico agudo hasta rozar la pleura parietal.',
    svgAnchor: { x: 245, y: 472, view: 'corte' },
  },
  {
    id: 'pleura_parietal',
    name: 'Pleura Parietal',
    shortLabel: 'Pleura Parietal',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Lámina serosa externa que tapiza la cara interna de las costillas (costal), diafragma, mediastino y cúpula cervical.',
    functionSummary: 'Ancla la cavidad pleural a la caja torácica y reabsorbe el líquido pleural mediante estomas linfáticos.',
    summary:
      'Membrana muy sensible al dolor (nervios intercostales y nervio frénico) con recesos costodiafragmáticos inferiores.',
    details: [
      'Porciones: costal, diafragmática, mediastínica y cúpula pleural.',
      'Receso costodiafragmático: fondo de saco inferior donde se acumula inicialmente el derrame pleural por gravedad.',
    ],
    clinicalPearl:
      'Su rica inervación por nervios intercostales y frénico causa dolor punzante que aumenta con la inspiración profunda (dolor pleurítico).',
    svgAnchor: { x: 220, y: 535, view: 'corte' },
  },
  {
    id: 'cavidad_pleural',
    name: 'Cavidad Pleural',
    shortLabel: 'Cavidad Pleural',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Espacio virtual hermético comprendido entre la pleura visceral y la pleura parietal.',
    functionSummary: 'Mantiene presión intrapleural subatmosférica (-4 a -8 cmH2O) que acopla mecánicamente los pulmones al tórax.',
    summary:
      'Contiene una fina película (~10–20 mL) de líquido seroso lubricante que permite el deslizamiento sin fricción e impide el colapso pulmonar.',
    details: [
      'La presión negativa contrarresta la tendencia natural de retracción elástica del pulmón.',
      'Durante la inspiración la presión intrapleural desciende hasta -8 cmH2O expandiendo los alvéolos.',
    ],
    clinicalPearl:
      'La entrada de aire (neumotórax), sangre (hemotórax) o líquido (derrame pleural) rompe el vacío subatmosférico y colapsa el pulmón.',
    svgAnchor: { x: 232, y: 505, view: 'corte' },
  },
  {
    id: 'pleura',
    name: 'Pleuras (Visceral, Parietal y Cavidad Pleural)',
    shortLabel: 'Pleuras',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Doble envoltura serosa alrededor de cada pulmón dentro de la cavidad torácica.',
    functionSummary: 'Acopla la expansión torácica con los pulmones manteniendo presión negativa intrapleural.',
    summary:
      'Conjunto formado por la pleura visceral, la pleura parietal y la cavidad pleural serosa intermedia.',
    details: [
      'La pleura visceral recubre el pulmón; la parietal recubre costillas, mediastino y diafragma.',
      'Los recesos costodiafragmáticos permiten la expansión pulmonar máxima durante la inspiración profunda.',
    ],
    clinicalPearl:
      'La toracocentesis se realiza en el borde superior de la costilla en el receso costodiafragmático para evitar el paquete vasculonervioso.',
    svgAnchor: { x: 232, y: 505, view: 'corte' },
  },
  {
    id: 'diafragma',
    name: 'Diafragma',
    shortLabel: 'Diafragma',
    model: 'respiratorio',
    category: 'pulmon',
    location: 'Tabique musculotendinoso en cúpula que separa la cavidad torácica de la abdominal (cúpula derecha más alta sobre el hígado).',
    functionSummary: 'Músculo inspiratorio principal (~75 % del volumen corriente); al contraerse desciende aumentando el volumen torácico (Ley de Boyle).',
    summary:
      'Inervado por los nervios frénicos (C3–C5); posee un centro tendinoso en trébol y porciones musculares periféricas.',
    details: [
      'Desciende 1–2 cm en respiración tranquila y hasta 10 cm en inspiración forzada.',
      'Presenta tres hiatos mayores: vena cava inferior (T8), esófago (T10) y aorta (T12).',
    ],
    clinicalPearl:
      'En el enfisema grave, la hiperinsuflación aplana las cúpulas diafragmáticas disminuyendo su eficiencia contráctil.',
    svgAnchor: { x: 486, y: 662, view: 'general' },
  },
];

export const STRUCTURES_BY_ID: Record<string, StructureNode> = Object.fromEntries(
  STRUCTURES.map((s) => [s.id, s])
);
