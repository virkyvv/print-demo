import { Book } from './types';
import { ASSETS } from './assets';

export const BOOKS: Book[] = [
  {
    id: 'impressionism',
    title: '印象派',
    coverUrl: ASSETS.BOOK_COVER_IMPRESSIONISM,
    puzzles: [
      {
        id: 'mona_lisa',
        name: '蒙娜丽莎',
        paintingUrl: ASSETS.PAINTINGS.MONA_LISA,
        description: '寻找画作中隐藏的微笑碎片。',
        story: '达芬奇的杰作，其神秘的微笑几个世纪以来一直让世人着迷。',
        type: 'HIDDEN_OBJECT',
      },
      {
        id: 'starry_night',
        name: '星月夜',
        paintingUrl: ASSETS.PAINTINGS.STARRY_NIGHT,
        description: '重组混乱的星空。',
        story: '梵高在圣雷米疗养院期间创作的作品，展现了他内心波涛汹涌的情感。',
        type: 'JIGSAW',
      }
    ]
  },
  {
    id: 'deconstructivism',
    title: '解构主义',
    coverUrl: ASSETS.BOOK_COVER_DECONSTRUCTIVISM,
    puzzles: [
      {
        id: 'composition_viii',
        name: '解构八号',
        paintingUrl: ASSETS.PAINTINGS.COMPOSITION_VIII,
        description: '对齐几何图形以恢复平衡。',
        story: '康定斯基的代表作，通过点、线、面的组合探索纯粹的精神表达。',
        type: 'COLOR_MATCH',
      },
      {
        id: 'the_scream',
        name: '呐喊',
        paintingUrl: ASSETS.PAINTINGS.THE_SCREAM,
        description: '平息画中人的焦虑。',
        story: '爱德华·蒙克的传世之作，象征着现代人类在自然面前的极度焦虑。',
        type: 'HIDDEN_OBJECT',
      }
    ]
  }
];
