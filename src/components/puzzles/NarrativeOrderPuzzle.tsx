/**
 * Narrative Order Puzzle - 格尔尼卡
 * 玩法：按照历史叙事的正确顺序，还原这场战争的悲剧场景
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GripVertical, Info } from 'lucide-react';

interface NarrativeOrderPuzzleProps {
  onComplete: () => void;
}

const narrativeElements = [
  { id: 1, title: '灯的眼睛', description: '理性的见证者', order: 1 },
  { id: 2, title: '哭泣的女人', description: '战争的受害者', order: 2 },
  { id: 3, title: '坠落的战士', description: '死亡的悲剧', order: 3 },
  { id: 4, title: '着火的房子', description: '毁灭的象征', order: 4 },
  { id: 5, title: '受伤的马', description: '无辜的牺牲', order: 5 },
  { id: 6, title: '举灯的女人', description: '希望与自由', order: 6 },
];

export default function NarrativeOrderPuzzle({ onComplete }: NarrativeOrderPuzzleProps) {
  const [elements, setElements] = useState(narrativeElements.sort(() => Math.random() - 0.5));
  const [selectedElement, setSelectedElement] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const handleElementClick = (index: number) => {
    if (selectedElement === null) {
      setSelectedElement(index);
    } else {
      // 交换元素位置
      const newElements = [...elements];
      [newElements[selectedElement], newElements[index]] = [newElements[index], newElements[selectedElement]];
      setElements(newElements);
      setSelectedElement(null);
      checkProgress(newElements);
    }
  };

  const checkProgress = (currentElements: typeof elements) => {
    const correctCount = currentElements.filter((el, index) => el.order === index + 1).length;
    const newProgress = (correctCount / 6) * 100;
    setProgress(newProgress);

    if (newProgress >= 100) {
      setTimeout(onComplete, 1000);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* 提示信息 */}
      <div className="mb-6 text-center">
        <h3 className="text-lg font-serif text-ink mb-2">按叙事顺序排列元素</h3>
        <p className="text-xs text-ink/50 italic">点击两个元素以交换位置</p>
      </div>

      {/* 时间线 */}
      <div className="w-full max-w-md mb-6">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4, 5, 6].map(num => (
            <div key={num} className="w-8 h-8 rounded-full border border-ink/20 flex items-center justify-center text-xs text-ink/40">
              {num}
            </div>
          ))}
        </div>
        <div className="w-full h-[2px] bg-ink/10 relative">
          <motion.div 
            className="h-full bg-ink absolute left-0 top-0"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 元素列表 */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
        {elements.map((element, index) => (
          <motion.div
            key={element.id}
            onClick={() => handleElementClick(index)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`
              border-2 p-3 cursor-pointer transition-all flex items-center gap-2
              ${selectedElement === index 
                ? 'border-ink/40 bg-ink/10' 
                : 'border-ink/10 bg-white/20 hover:border-ink/20'}
            `}
          >
            <GripVertical size={16} className="text-ink/30" />
            <div className="flex-1">
              <div className="text-sm font-serif text-ink">{element.title}</div>
              <div className="text-[10px] text-ink/50">{element.description}</div>
            </div>
            <div className="text-[10px] text-ink/20">#{index + 1}</div>
          </motion.div>
        ))}
      </div>

      {/* 帮助按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        onClick={() => setShowHint(!showHint)}
        className="mt-6 flex items-center gap-2 text-xs text-ink/40 hover:text-ink/60"
      >
        <Info size={14} />
        <span>{showHint ? '隐藏提示' : '显示提示'}</span>
      </motion.button>

      {showHint && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 border border-ink/10 bg-white/10 rounded-sm text-xs text-ink/60 italic max-w-md text-center"
        >
          从左到右：理性见证→受害者→死亡→毁灭→牺牲→希望
        </motion.div>
      )}
    </div>
  );
}
