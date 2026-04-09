/**
 * Asset Management for Painted Secrets
 * Use this file to manage all image URLs and other assets.
 */

// Import local images
import exhibitionBg from './assets/images/exhibition_bg.png';
import parchmentTexture from './assets/images/parchment_texture.png';
import monaLisa from './assets/images/mona_lisa.png';
import starryNight from './assets/images/starry_night.png';
import compositionViii from './assets/images/composition_viii.jpg';
import theScream from './assets/images/the_scream.jpg';
import memoryEternal from './assets/images/记忆的永恒.png';
import guernica from './assets/images/格尔尼卡.jpeg';
import nightWatch from './assets/images/夜巡.png';
import sundayAfternoon from './assets/images/大碗岛岛星期天下午.jpg';

export const ASSETS = {
  // Backgrounds - 使用本地图片
  EXHIBITION_BG: exhibitionBg,
  PARCHMENT_TEXTURE: parchmentTexture,
  WOOD_TEXTURE: 'https://picsum.photos/seed/wood/960/640',
  
  // UI Elements - 保持原有在线资源
  BOOK_COVER_IMPRESSIONISM: 'https://picsum.photos/seed/impressionism/300/400',
  BOOK_COVER_DECONSTRUCTIVISM: 'https://picsum.photos/seed/deconstruct/300/400',
  
  // Paintings - 使用本地图片
  PAINTINGS: {
    MONA_LISA: monaLisa,
    COMPOSITION_VIII: compositionViii,
    STARRY_NIGHT: starryNight,
    THE_SCREAM: theScream,
    MEMORY_ETERNAL: memoryEternal,
    GUERNICA: guernica,
    NIGHT_WATCH: nightWatch,
    SUNDAY_AFTERNOON: sundayAfternoon,
  },
  
  // Icons & Decor - 保持原有在线资源
  INK_SPLATTER: 'https://picsum.photos/seed/ink/100/100',
  OLD_KEY: 'https://picsum.photos/seed/key/50/50',
};
