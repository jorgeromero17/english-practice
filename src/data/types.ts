export type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

export interface Week {
  id: number;
  title: string;
  desc: string;
  /** clave del tema → nombre visible. El orden define el color de la etiqueta. */
  cats: Record<string, string>;
}

interface BaseQuestion {
  week: number;
  /** día de clase, solo informativo */
  day?: Day;
  /** clave del tema (debe existir en WEEKS[n].cats) */
  cat: string;
  /** enunciado */
  q: string;
  /** texto grande; `<span class="blank"></span>` dibuja el espacio a llenar */
  big?: string;
  /** `big` es una oración (fuente más pequeña) */
  sentence?: boolean;
  /** explicación que se muestra después de responder */
  why: string;
  /** avisa si escribió día/mes sin mayúscula */
  cap?: boolean;
  /** ignora "and" (números) */
  noAnd?: boolean;
  /** compara como pronunciación (semana 1) */
  pron?: boolean;
  /** pronunciación aproximada, con botón "Escuchar" */
  pr?: string;
  /** palabra que lee el botón "Escuchar" (por defecto a[0]) */
  say?: string;
  /** texto bajo el enunciado */
  sub?: string;
}

export interface TextQuestion extends BaseQuestion {
  type: 'text';
  /** respuestas aceptadas */
  a: string[];
}

export interface ChoiceQuestion extends BaseQuestion {
  type: 'mc';
  /** opción correcta (debe estar en opts) */
  a: string;
  opts: string[];
}

export interface ListenQuestion extends BaseQuestion {
  type: 'listen';
  /** palabra que se deletrea */
  word: string;
  a: string[];
}

export type Question = TextQuestion | ChoiceQuestion | ListenQuestion;
