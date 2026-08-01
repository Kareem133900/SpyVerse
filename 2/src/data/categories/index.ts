/**
 * سجل التصنيفات — يجمع ملفات الكلمات (JSON) مع أيقوناتها وألوانها
 * كل تصنيف يحتوي 100 كلمة على الأقل مخزنة في ملف JSON مستقل
 */
import type { LucideIcon } from 'lucide-react';
import {
  Cat, Pizza, Globe2, Building2, Car, Swords, Clapperboard,
  Dumbbell, Trophy, Cpu, FlaskConical, Landmark, Star, Gamepad2, Shuffle,
} from 'lucide-react';

import animals from './animals.json';
import food from './food.json';
import countries from './countries.json';
import cities from './cities.json';
import cars from './cars.json';
import anime from './anime.json';
import movies from './movies.json';
import sports from './sports.json';
import football from './football.json';
import technology from './technology.json';
import science from './science.json';
import history from './history.json';
import celebrities from './celebrities.json';
import games from './games.json';
import random from './random.json';

/** وصف تصنيف واحد */
export interface Category {
  id: string;
  label: string;
  icon: LucideIcon;
  /** تدرج لوني خاص بالتصنيف (فئات Tailwind كاملة ليتم اكتشافها) */
  gradient: string;
  words: string[];
}

/** كل التصنيفات المتاحة في اللعبة */
export const CATEGORIES: Category[] = [
  { id: 'animals', label: animals.name, icon: Cat, gradient: 'from-emerald-400 to-teal-600', words: animals.words },
  { id: 'food', label: food.name, icon: Pizza, gradient: 'from-orange-400 to-red-500', words: food.words },
  { id: 'countries', label: countries.name, icon: Globe2, gradient: 'from-sky-400 to-blue-600', words: countries.words },
  { id: 'cities', label: cities.name, icon: Building2, gradient: 'from-indigo-400 to-violet-600', words: cities.words },
  { id: 'cars', label: cars.name, icon: Car, gradient: 'from-rose-400 to-red-600', words: cars.words },
  { id: 'anime', label: anime.name, icon: Swords, gradient: 'from-fuchsia-400 to-purple-600', words: anime.words },
  { id: 'movies', label: movies.name, icon: Clapperboard, gradient: 'from-amber-400 to-orange-600', words: movies.words },
  { id: 'sports', label: sports.name, icon: Dumbbell, gradient: 'from-lime-400 to-green-600', words: sports.words },
  { id: 'football', label: football.name, icon: Trophy, gradient: 'from-yellow-400 to-amber-600', words: football.words },
  { id: 'technology', label: technology.name, icon: Cpu, gradient: 'from-cyan-400 to-sky-600', words: technology.words },
  { id: 'science', label: science.name, icon: FlaskConical, gradient: 'from-teal-300 to-emerald-600', words: science.words },
  { id: 'history', label: history.name, icon: Landmark, gradient: 'from-stone-300 to-amber-700', words: history.words },
  { id: 'celebrities', label: celebrities.name, icon: Star, gradient: 'from-pink-400 to-rose-600', words: celebrities.words },
  { id: 'games', label: games.name, icon: Gamepad2, gradient: 'from-violet-400 to-indigo-600', words: games.words },
  { id: 'random', label: random.name, icon: Shuffle, gradient: 'from-purple-400 via-pink-400 to-amber-400', words: random.words },
];

/** إيجاد تصنيف بالمعرّف */
export function getCategory(id: string): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}

/**
 * مخزن الكلمات لتصنيف معين.
 * عند اختيار "عشوائي" نأخذ كلمات من كل التصنيفات مجتمعة (أكثر من 1500 كلمة)
 */
export function getWordPool(id: string): string[] {
  if (id === 'random') {
    return CATEGORIES.flatMap((c) => c.words);
  }
  return getCategory(id).words;
}

/** اختيار كلمة عشوائية من مخزن معين مع إمكانية استبعاد الكلمة الحالية */
export function pickWord(pool: string[], exclude?: string): string {
  const filtered = exclude && pool.length > 1 ? pool.filter((w) => w !== exclude) : pool;
  return filtered[Math.floor(Math.random() * filtered.length)];
}
