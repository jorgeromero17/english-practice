import type { Question } from '../types';
import week1 from './week1';
import week2 from './week2';
import week3 from './week3';
import week4 from './week4';
import week5 from './week5';
import week6 from './week6';

/** Todas las preguntas. Para una semana nueva: crea weekN.ts y agrégalo aquí. */
export const BANK: Question[] = [...week1, ...week2, ...week3, ...week4, ...week5, ...week6];
