/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, X, Info, Play, RotateCcw } from 'lucide-react';
import { Screen, GameState, Book, Puzzle } from './types';
import { BOOKS } from './constants';
import { ASSETS } from './assets';
import ClockDeformPuzzle from './components/puzzles/ClockDeformPuzzle';
import NarrativeOrderPuzzle from './components/puzzles/NarrativeOrderPuzzle';
import LightSequencePuzzle from './components/puzzles/LightSequencePuzzle';
import DotDensityPuzzle from './components/puzzles/DotDensityPuzzle';
import BrushTracePuzzle from './components/puzzles/BrushTracePuzzle';
import GeometryLayerPuzzle from './components/puzzles/GeometryLayerPuzzle';

export default function App() {
  const [state, setState] = useState<GameState>({
    currentScreen: 'EXHIBITION',
    selectedBookId: null,
    selectedPuzzleId: null,
    completedPuzzles: [],
  });

  const selectedBook = BOOKS.find(b => b.id === state.selectedBookId);
  const selectedPuzzle = selectedBook?.puzzles.find(p => p.id === state.selectedPuzzleId);

  const navigate = (screen: Screen, params?: Partial<GameState>) => {
    setState(prev => ({ ...prev, currentScreen: screen, ...params }));
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="game-container parchment-bg mysterious-shadow rounded-sm overflow-hidden border-8 border-neutral-800">
        <AnimatePresence mode="wait">
          {state.currentScreen === 'EXHIBITION' && (
            <motion.div key="exhibition" className="w-full h-full">
              <ExhibitionHall 
                onSelectBook={(id) => navigate('BOOK_DETAIL', { selectedBookId: id })} 
              />
            </motion.div>
          )}
          {state.currentScreen === 'BOOK_DETAIL' && selectedBook && (
            <motion.div key="book-detail" className="w-full h-full">
              <BookDetail 
                book={selectedBook}
                onBack={() => navigate('EXHIBITION')}
                onSelectPuzzle={(id) => navigate('PUZZLE', { selectedPuzzleId: id })}
              />
            </motion.div>
          )}
          {state.currentScreen === 'PUZZLE' && selectedPuzzle && (
            <motion.div key="puzzle" className="w-full h-full">
              <PuzzleInterface 
                puzzle={selectedPuzzle}
                onBack={() => navigate('BOOK_DETAIL')}
                onComplete={() => {
                  setState(prev => ({
                    ...prev,
                    completedPuzzles: [...prev.completedPuzzles, selectedPuzzle.id]
                  }));
                  navigate('ENDING');
                }}
              />
            </motion.div>
          )}
          {state.currentScreen === 'ENDING' && selectedPuzzle && (
            <motion.div key="ending" className="w-full h-full">
              <EndingScreen 
                puzzle={selectedPuzzle}
                onContinue={() => navigate('BOOK_DETAIL', { selectedPuzzleId: null })}
                onBack={() => navigate('BOOK_DETAIL', { selectedPuzzleId: null })}
              />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Overlay Vignette */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.7)]" />
      </div>
    </div>
  );
}

const BackButton = ({ onClick, light = false }: { onClick: () => void, light?: boolean }) => (
  <motion.button
    whileHover={{ scale: 1.1, x: -2 }}
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`absolute top-6 left-6 z-50 p-2 rounded-full transition-all border ${
      light 
        ? 'bg-white/5 hover:bg-white/10 text-white/40 hover:text-white border-white/10' 
        : 'bg-ink/5 hover:bg-ink/10 text-ink/60 hover:text-ink border-ink/10'
    }`}
  >
    <ChevronLeft size={24} />
  </motion.button>
);

function ExhibitionHall({ onSelectBook }: { onSelectBook: (id: string) => void }) {
  const [[index, direction], setIndex] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setIndex([ (index + newDirection + BOOKS.length) % BOOKS.length, newDirection ]);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.8,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.8,
      rotateY: direction < 0 ? 45 : -45,
    })
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${ASSETS.EXHIBITION_BG})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />
      
      <div className="relative flex items-center justify-center w-full max-w-4xl h-[500px] z-10">
        <button 
          onClick={() => paginate(-1)} 
          className="absolute left-0 z-20 p-4 hover:scale-125 transition-transform text-[#d4af37] drop-shadow-md"
        >
          <ChevronLeft size={64} />
        </button>
        
        <div className="relative w-full h-full flex items-center justify-center perspective-1000">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 },
                rotateY: { duration: 0.6 }
              }}
              className="absolute flex flex-col items-center cursor-pointer group"
              onClick={() => onSelectBook(BOOKS[index].id)}
            >
              {/* Realistic Book Cover */}
              <div className="w-64 h-80 bg-[#3d2b1f] shadow-[15px_15px_40px_rgba(0,0,0,0.6)] relative preserve-3d group-hover:rotate-y-12 transition-transform duration-500 rounded-r-sm">
                {/* Page Edges (Stacked look) */}
                <div className="absolute -right-2 top-1 bottom-1 w-2 bg-[#e8d5b5] rounded-r-sm shadow-inner flex flex-col justify-between py-1 opacity-80">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="h-[1px] w-full bg-black/10" />
                  ))}
                </div>

                {/* Leather Texture Overlay */}
                <div className="absolute inset-0 opacity-50 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/leather.png')] rounded-r-sm" />
                
                {/* Ornate Border */}
                <div className="absolute inset-4 border-2 border-[#c5a028]/50 rounded-sm pointer-events-none">
                  <div className="absolute inset-1 border border-[#c5a028]/30" />
                </div>

                {/* Corner Ornaments (More detailed) */}
                <div className="absolute top-5 left-5 w-8 h-8 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c5a028]/60" />
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-[#c5a028]/60" />
                </div>
                <div className="absolute top-5 right-5 w-8 h-8 pointer-events-none rotate-90">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c5a028]/60" />
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-[#c5a028]/60" />
                </div>
                <div className="absolute bottom-5 left-5 w-8 h-8 pointer-events-none -rotate-90">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c5a028]/60" />
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-[#c5a028]/60" />
                </div>
                <div className="absolute bottom-5 right-5 w-8 h-8 pointer-events-none rotate-180">
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-[#c5a028]/60" />
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-[#c5a028]/60" />
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-[9px] uppercase tracking-[0.4em] text-[#c5a028]/70 mb-3 font-display">Volume I</span>
                  <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#c5a028]/40 to-transparent mb-8" />
                  
                  {/* Embossed Title Effect */}
                  <h3 className="text-4xl font-display text-[#d4af37] leading-tight tracking-wide
                    [text-shadow:1px_1px_0px_rgba(255,255,255,0.1),-1px_-1px_0px_rgba(0,0,0,0.5)]">
                    {BOOKS[index].title}
                  </h3>
                  
                  <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#c5a028]/40 to-transparent mt-8" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#c5a028]/50 mt-4 font-serif italic">Art & Mystery</span>
                </div>

                {/* Book Spine Detail (Thicker and more defined) */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/60 via-black/20 to-transparent rounded-l-sm" />
                <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-black/40" />
                <div className="absolute left-5 top-0 bottom-0 w-[1px] bg-white/5" />
                
                {/* Spine Ribs */}
                <div className="absolute left-0 top-12 w-6 h-[2px] bg-black/30" />
                <div className="absolute left-0 bottom-12 w-6 h-[2px] bg-black/30" />
              </div>
              
              <p className="mt-8 text-lg italic opacity-40 group-hover:opacity-100 transition-opacity font-serif text-[#d4af37]">
                — 点击翻阅 —
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <button 
          onClick={() => paginate(1)} 
          className="absolute right-0 z-20 p-4 hover:scale-125 transition-transform text-[#d4af37] drop-shadow-md"
        >
          <ChevronRight size={64} />
        </button>
      </div>
    </motion.div>
  );
}

function BookDetail({ book, onBack, onSelectPuzzle }: { book: Book, onBack: () => void, onSelectPuzzle: (id: string) => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex items-center justify-center p-8 bg-black/20"
    >
      <BackButton onClick={onBack} />
      <motion.div 
        initial={{ rotateY: -90, scale: 0.8, x: 200 }}
        animate={{ rotateY: 0, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="w-[880px] h-[560px] book-spread flex relative overflow-hidden rounded-sm"
      >
        {/* Left Page: Intro/Cover */}
        <div className="w-1/2 h-full p-12 flex flex-col items-center justify-center border-r border-black/5 relative">
          <div className="page-edge-shadow" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <span className="text-xs tracking-[0.4em] uppercase opacity-40 mb-4 block">Chronicle of Art</span>
            <h2 className="text-6xl font-display text-ink mb-6">{book.title}</h2>
            <div className="w-16 h-[1px] bg-ink/20 mx-auto mb-6" />
            <p className="text-ink/60 italic font-serif leading-relaxed max-w-[280px] mx-auto">
              "在画布的褶皱里，藏着那些从未被说出口的真相。"
            </p>
            
            <div className="mt-12 flex gap-4 justify-center opacity-20">
              <div className="w-8 h-8 border border-ink rounded-full flex items-center justify-center text-[10px]">I</div>
              <div className="w-8 h-8 border border-ink rounded-full flex items-center justify-center text-[10px]">II</div>
              <div className="w-8 h-8 border border-ink rounded-full flex items-center justify-center text-[10px]">III</div>
            </div>
          </motion.div>
        </div>

        {/* Right Page: Puzzle List */}
        <div className="w-1/2 h-full p-12 flex flex-col relative">
          <div className="page-edge-shadow" />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="h-full flex flex-col"
          >
            <h3 className="text-3xl font-display mb-10 text-ink/80 text-center tracking-widest">目录</h3>
            
            <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-4 scrollbar-hide">
              {book.puzzles.map((puzzle, i) => (
                <motion.div
                  key={puzzle.id}
                  whileHover={{ x: 10 }}
                  onClick={() => onSelectPuzzle(puzzle.id)}
                  className="group flex items-center gap-6 cursor-pointer border-b border-ink/5 pb-4"
                >
                  <div className="w-10 h-10 border border-ink/20 flex items-center justify-center font-serif italic text-sm group-hover:bg-ink group-hover:text-parchment transition-colors">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-serif tracking-wide group-hover:text-blood transition-colors">{puzzle.name}</span>
                      <Play size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest opacity-40 mt-1">{puzzle.type.replace('_', ' ')}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-ink/10 flex justify-between items-center">
              <span className="text-[10px] font-serif italic opacity-30">Page 0{book.id === 'impressionism' ? 1 : 2}</span>
            </div>
          </motion.div>
        </div>

        {/* Spine Shadow */}
        <div className="book-spine-shadow" />
      </motion.div>
    </motion.div>
  );
}

function PuzzleInterface({ puzzle, onBack, onComplete }: { puzzle: Puzzle, onBack: () => void, onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  // 处理BrushTracePuzzle的进度变化
  const handleProgressChange = (newProgress: number) => {
    setProgress(newProgress);
  };

  // Simple puzzle logic simulation
  const handleAction = () => {
    if (progress < 100) {
      const next = progress + 25;
      setProgress(next);
      if (next >= 100) {
        setTimeout(onComplete, 1000);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex"
    >
      <BackButton onClick={onBack} light />
      {/* Left: The Painting (Dark Gallery Feel) */}
      <div className="w-3/5 h-full bg-neutral-900 flex items-center justify-center p-8 relative">
        <div className="relative group">
          <div className="relative shadow-2xl border-[12px] border-neutral-800 overflow-hidden">
            {/* 灰度层（底部） */}
            <img
              src={puzzle.paintingUrl}
              className="max-h-[480px] object-contain grayscale opacity-100"
              alt={puzzle.name + '-gray'}
              referrerPolicy="no-referrer"
            />
            {/* 彩色层（顶部，使用clip-path实现渐变展开） */}
            <motion.img
              src={puzzle.paintingUrl}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{
                clipPath: `inset(${100 - progress}% 0 0 0)`,
                filter: `brightness(${0.5 + progress/200})`
              }}
              transition={{ duration: 0.3 }}
              className="max-h-[480px] object-contain absolute top-0 left-0"
              alt={puzzle.name + '-color'}
              referrerPolicy="no-referrer"
            />
            {puzzle.type === 'HIDDEN_OBJECT' && progress < 100 && (
              <motion.div
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute top-1/4 left-1/3 w-16 h-16 border border-white/20 rounded-full cursor-pointer hover:border-white/50"
                onClick={handleAction}
              />
            )}
          </div>
          <div className="absolute -inset-2 border border-white/5 pointer-events-none" />
        </div>
      </div>

      {/* Right: Interaction Panel (Parchment Feel) */}
      <div className="w-2/5 h-full p-12 flex flex-col parchment-bg border-l-2 border-ink/20 relative">
        <div className="page-edge-shadow" />
        
        <div className="mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 block mb-2">Investigation</span>
          <h2 className="text-4xl font-display mb-4 text-ink">{puzzle.name}</h2>
          <div className="w-12 h-[1px] bg-ink/20 mb-4" />
          <p className="text-ink/70 italic font-serif text-sm leading-relaxed">{puzzle.description}</p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Puzzle Specific UI with Ink Style */}
          {puzzle.type === 'JIGSAW' && (
            <div className="grid grid-cols-2 gap-3 w-56 h-56">
              {[1, 2, 3, 4].map(i => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAction}
                  className="border border-ink/10 flex items-center justify-center cursor-pointer hover:bg-ink/5 transition-colors bg-white/20"
                >
                  <RotateCcw size={24} className="opacity-20" />
                </motion.div>
              ))}
            </div>
          )}

          {puzzle.type === 'COLOR_MATCH' && (
            <div className="flex gap-6">
              {['#8b0000', '#1a1a1a', '#d4c49c'].map(c => (
                <motion.div 
                  key={c}
                  whileHover={{ scale: 1.1 }}
                  onClick={handleAction}
                  className="w-14 h-14 rounded-full border-2 border-ink/10 cursor-pointer shadow-sm"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          )}

          {puzzle.type === 'HIDDEN_OBJECT' && (
            <div className="text-center p-8 border border-ink/10 bg-white/10 rounded-sm">
              <Info size={32} className="mx-auto mb-6 opacity-20" />
              <p className="text-xs font-serif italic leading-loose opacity-60">
                "真相往往隐藏在最显眼的地方。<br/>仔细观察画作中的每一个细节。"
              </p>
            </div>
          )}

          {puzzle.type === 'BRUSH_TRACE' && (
            <BrushTracePuzzle
              onComplete={onComplete}
              onProgressChange={handleProgressChange}
              paintingUrl={puzzle.paintingUrl}
            />
          )}

          {puzzle.type === 'GEOMETRY_LAYER' && (
            <GeometryLayerPuzzle onComplete={onComplete} />
          )}

          {puzzle.type === 'CLOCK_DEFORM' && (
            <ClockDeformPuzzle onComplete={onComplete} />
          )}

          {puzzle.type === 'NARRATIVE_ORDER' && (
            <NarrativeOrderPuzzle onComplete={onComplete} />
          )}

          {puzzle.type === 'LIGHT_SEQUENCE' && (
            <LightSequencePuzzle onComplete={onComplete} />
          )}

          {puzzle.type === 'DOT_DENSITY' && (
            <DotDensityPuzzle onComplete={onComplete} />
          )}
        </div>

        <div className="mt-auto">
          <div className="flex justify-between text-[10px] uppercase tracking-widest opacity-40 mb-3">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-ink/5 h-[2px] relative">
            <motion.div 
              className="bg-ink h-full absolute left-0 top-0" 
              animate={{ width: `${progress}%` }} 
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EndingScreen({ puzzle, onContinue, onBack }: { puzzle: Puzzle, onContinue: () => void, onBack: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex flex-col items-center justify-center p-16 text-center relative"
    >
      <BackButton onClick={onBack} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-2xl"
      >
        <div className="mb-8 inline-block p-4 border-2 border-ink">
          <img src={puzzle.paintingUrl} className="w-48 h-auto grayscale" alt="" referrerPolicy="no-referrer" />
        </div>
        <h2 className="text-4xl font-display mb-6">解密成功：{puzzle.name}</h2>
        <p className="text-xl leading-relaxed mb-12 italic text-ink/80">
          {puzzle.story}
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onContinue}
          className="px-10 py-3 bg-ink text-parchment font-display tracking-widest"
        >
          返回画册
        </motion.button>
      </motion.div>
      
      {/* Background Ink Wash */}
      <div className="absolute inset-0 -z-10 opacity-5 pointer-events-none">
        <img src={ASSETS.INK_SPLATTER} className="absolute top-0 left-0 w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
      </div>
    </motion.div>
  );
}
