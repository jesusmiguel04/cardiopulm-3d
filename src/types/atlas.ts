export type ModuleCategory = 'cardio' | 'respiratorio' | 'patologia';

export type AnatomicalModelType = 'corazon' | 'respiratorio';

export type AtlasViewMode = 'general' | 'corte' | 'flujo' | 'patologia';

export type AppMode = 'estudio' | 'quiz';

export type LayerKey = 'pulmones' | 'pericardio' | 'vasos' | 'cavidades';

export type LayerOpacities = Record<LayerKey, number>;

export type PathologyVisualId =
  | 'normal'
  | 'hta'
  | 'insuficiencia_cardiaca'
  | 'arritmia'
  | 'isquemia_iam'
  | 'asma'
  | 'epoc_bronquitis'
  | 'epoc_enfisema'
  | 'neumonia'
  | 'tuberculosis';

export type SceneScope = 'macro' | 'alveolus';

export type CameraPreset = 'anterior' | 'posterior' | 'cutaway' | 'reset' | 'alveolus';

export interface StructureNode {
  id: string;
  name: string;
  shortLabel: string;
  model: AnatomicalModelType;
  category:
    | 'capas'
    | 'tabiques'
    | 'corazon'
    | 'valvulas'
    | 'vasos'
    | 'conduccion'
    | 'via_superior'
    | 'via_inferior'
    | 'pulmon'
    | 'alveolo';
  location: string;
  functionSummary: string;
  summary: string;
  details: string[];
  clinicalPearl: string;
  // Coordinates inside the SVG viewBox for hover/selection leader anchor
  svgAnchor: { x: number; y: number; view?: AtlasViewMode };
}

export interface StudySection {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  bullets?: { label: string; text: string }[];
  metrics?: { label: string; value: string; note?: string }[];
}

export interface ModuleConfig3D {
  preset: CameraPreset;
  sceneScope: SceneScope;
  opacities: LayerOpacities;
  xrayCutaway: boolean;
  showBloodFlow: boolean;
  showAirFlow: boolean;
  showConduction: boolean;
  heartbeatBpm: number;
  breathingRpm: number;
  pathology: PathologyVisualId;
  featuredHotspots: string[];
}

export interface ModuleData {
  id: number;
  numberLabel: string;
  category: ModuleCategory;
  title: string;
  shortTitle: string;
  subtitle: string;
  isComplete: boolean;
  config3D: ModuleConfig3D;
  keyFacts: { label: string; value: string }[];
  overviewSections: StudySection[];
  physiologySections: StudySection[];
  interactiveWidget?:
    | 'cardiac_cycle'
    | 'conduction_sequence'
    | 'action_potential'
    | 'ecg_reader'
    | 'respiratory_mechanics';
  relatedStructureIds: string[];
}

export type QuizScope = 'modulo' | 'global';

export interface QuizQuestion {
  id: string;
  moduleId: number;
  type: 'clic_3d' | 'opcion_multiple';
  prompt: string;
  hint: string;
  targetStructureId?: string;
  acceptedStructureIds?: string[];
  preferredViewMode?: AtlasViewMode;
  sceneScopeRequired?: SceneScope;
  options?: string[];
  correctOptionIndex?: number;
  explanation: string;
}

export interface TelemetrySnapshot {
  cyclePhase: number; // 0..1 within cardiac beat
  breathPhase: number; // 0..1 within respiratory cycle
  activeCycleLabel: string;
  heartSoundEvent: 'S1' | 'S2' | null;
}
