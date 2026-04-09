export type Screen = 'HOME' | 'EXHIBITION' | 'BOOK_DETAIL' | 'PUZZLE' | 'ENDING';

export interface Puzzle {
  id: string;
  name: string;
  paintingUrl: string;
  description: string;
  story: string;
  type: 'JIGSAW' | 'COLOR_MATCH' | 'HIDDEN_OBJECT' | 'CLOCK_DEFORM' | 'NARRATIVE_ORDER' | 'LIGHT_SEQUENCE' | 'DOT_DENSITY' | 'BRUSH_TRACE' | 'GEOMETRY_LAYER';
}

export interface Book {
  id: string;
  title: string;
  coverUrl: string;
  puzzles: Puzzle[];
}

export interface GameState {
  currentScreen: Screen;
  selectedBookId: string | null;
  selectedPuzzleId: string | null;
  completedPuzzles: string[];
}
