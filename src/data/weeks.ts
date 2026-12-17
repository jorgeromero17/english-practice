import type { Week } from './types';

export const WEEKS: Week[] = [
  { id:1, title:'Semana 1', desc:'Alfabeto y deletreo, puntuación, números y lugares',
    cats:{ num:'Números', place:'Lugares', punct:'Puntuación', spell:'Deletreo' } },
  { id:2, title:'Semana 2', desc:'Días, meses, pronombres, will, Wh- questions, daily routine, artículos y transition words',
    cats:{ days:'Días', months:'Meses', pron:'Pronombres', will:'Will', wh:'Wh- questions', routine:'Daily routine', art:'A / An / The', trans:'Transition words' } },
  { id:3, title:'Semana 3', desc:'Estaciones y clima, preposiciones (in, on, at), frutas, vegetales, transition words, see / look / watch y say / tell',
    cats:{ weather:'Seasons & weather', pplace:'Prepositions of place', ptime:'Prepositions of time', fruits:'Fruits', veggies:'Vegetables', trans3:'Transition words', seelook:'See / Look / Watch', saytell:'Say / Tell' } },
  { id:4, title:'Semana 4', desc:'Verbo to be (am, is, are), futuro con going to, Wh- questions con going to, singulares y plurales y vocabulario de Navidad',
    cats:{ tobe:'Verb to be', goingto:'Going to', whgoing:'Wh- questions con going to', plurals:'Singulars & plurals', xmas:'Christmas vocabulary' } },
  { id:5, title:'Semana 5', desc:'Fechas con números ordinales, transition words (instead, therefore, in fact…) y professions & occupations',
    cats:{ dates:'Dates & ordinal numbers', trans5:'Transition words', jobs:'Professions & occupations' } },
  { id:6, title:'Semana 6', desc:'Emotions and feelings, simple present y la third person rule',
    cats:{ feelings:'Emotions & feelings', present:'Simple present', third:'Third person rule' } },
];
