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
        description: '沿梵高的笔触轨迹绘制，重现星夜的漩涡与流动。',
        story: '梵高在圣雷米疗养院期间创作的作品，以强烈的笔触展现了他内心的情感风暴，星空的漩涡象征着他对宇宙神秘力量的感知。',
        type: 'BRUSH_TRACE',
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
        name: '构成八号',
        paintingUrl: ASSETS.PAINTINGS.COMPOSITION_VIII,
        description: '旋转几何碎片，调整层级关系，重构抽象艺术的秩序。',
        story: '康定斯基的代表作，通过几何元素的旋转、叠加和层级调整，探索纯粹精神表达的无形世界。',
        type: 'GEOMETRY_LAYER',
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
  },
  {
    id: 'classical_art',
    title: '古典艺术',
    coverUrl: ASSETS.BOOK_COVER_IMPRESSIONISM,
    puzzles: [
      {
        id: 'memory_eternal',
        name: '记忆的永恒',
        paintingUrl: ASSETS.PAINTINGS.MEMORY_ETERNAL,
        description: '操控软化钟表的形态，调整时间流速至永恒状态。',
        story: '达利1931年的超现实主义杰作，软化钟表象征着心理时间的相对性，展现了梦境中时间失去意义的奇异景象。',
        type: 'CLOCK_DEFORM',
      },
      {
        id: 'guernica',
        name: '格尔尼卡',
        paintingUrl: ASSETS.PAINTINGS.GUERNICA,
        description: '按照历史叙事的正确顺序，还原这场战争的悲剧场景。',
        story: '毕加索为1937年巴黎世博会西班牙馆创作的反战巨作，以立体主义手法控诉德军轰炸格尔尼卡小镇的暴行。',
        type: 'NARRATIVE_ORDER',
      },
      {
        id: 'night_watch',
        name: '夜巡',
        paintingUrl: ASSETS.PAINTINGS.NIGHT_WATCH,
        description: '按照正确的顺序点亮光源，揭示这幅杰作中的戏剧性明暗对比。',
        story: '伦勃朗1642年的代表作，通过革命性的明暗对比法（Chiaroscuro），将民兵队群像转变为充满戏剧性的夜景杰作。',
        type: 'LIGHT_SEQUENCE',
      },
      {
        id: 'sunday_afternoon',
        name: '大碗岛的星期天下午',
        paintingUrl: ASSETS.PAINTINGS.SUNDAY_AFTERNOON,
        description: '调整各区域的色点密度，还原点彩派的艺术魔力。',
        story: '修拉耗时两年完成的点彩派代表作，通过精确计算的色点并置，创造出前所未有的光影效果和色彩张力。',
        type: 'DOT_DENSITY',
      }
    ]
  }
];
