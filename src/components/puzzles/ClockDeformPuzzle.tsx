/**
 * Clock Deform Puzzle - 记忆的永恒
 * 玩法：操控软化钟表的形态，调整时间流速至永恒状态
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Clock } from 'lucide-react';

interface ClockDeformPuzzleProps {
  onComplete: () => void;
}

export default function ClockDeformPuzzle({ onComplete }: ClockDeformPuzzleProps) {
  const [clockStates, setClockStates] = useState([
    { deformation: 0, speed: 0 },
    { deformation: 0, speed: 0 },
    { deformation: 0, speed: 0 },
    { deformation: 0, speed: 0 },
  ]);
  const [password, setPassword] = useState(['', '', '', '']);
  const [progress, setProgress] = useState(0);

  const correctPassword = ['1', '9', '3', '1']; // 达利创作年份

  const handleDeformationChange = (index: number, value: number) => {
    const newStates = [...clockStates];
    newStates[index].deformation = value;
    setClockStates(newStates);
    updateProgress(newStates, password);
  };

  const handleSpeedChange = (index: number, value: number) => {
    const newStates = [...clockStates];
    newStates[index].speed = value;
    setClockStates(newStates);
    updateProgress(newStates, password);
  };

  const handlePasswordChange = (index: number, value: string) => {
    const newPassword = [...password];
    newPassword[index] = value;
    setPassword(newPassword);
    updateProgress(clockStates, newPassword);
  };

  const updateProgress = (states: typeof clockStates, pwd: typeof password) => {
    // 检查钟表形变和速度是否匹配
    const deformationMatch = states.every(s => s.deformation >= 70);
    const speedMatch = states.every(s => s.speed >= 80);
    const passwordMatch = pwd.join('') === correctPassword.join('');

    let newProgress = 0;
    if (deformationMatch) newProgress += 30;
    if (speedMatch) newProgress += 30;
    if (passwordMatch) newProgress += 40;

    setProgress(newProgress);

    if (newProgress >= 100) {
      setTimeout(onComplete, 1000);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      {/* 钟表形变控制 */}
      <div className="mb-8">
        <h3 className="text-sm font-serif text-ink/60 mb-4 text-center">调整钟表形态</h3>
        <div className="grid grid-cols-2 gap-6">
          {clockStates.map((_, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-2 flex items-center gap-2">
                <Clock size={16} className="text-ink/40" />
                <span className="text-xs text-ink/40">钟表 {index + 1}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={clockStates[index].deformation}
                onChange={(e) => handleDeformationChange(index, Number(e.target.value))}
                className="w-32 h-2 bg-ink/10 rounded-lg appearance-none cursor-pointer"
                style={{
                  transform: `perspective(500px) rotateX(${clockStates[index].deformation * 0.5}deg) rotateY(${clockStates[index].deformation * 0.3}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 时间流速控制 */}
      <div className="mb-8">
        <h3 className="text-sm font-serif text-ink/60 mb-4 text-center">时间流速</h3>
        <div className="flex gap-4 justify-center">
          {clockStates.map((_, index) => (
            <input
              key={index}
              type="range"
              min="0"
              max="100"
              value={clockStates[index].speed}
              onChange={(e) => handleSpeedChange(index, Number(e.target.value))}
              className="w-24 h-2 bg-ink/10 rounded-lg appearance-none cursor-pointer"
            />
          ))}
        </div>
      </div>

      {/* 密码输入 */}
      <div className="border border-ink/20 p-6 bg-white/10 rounded-sm">
        <div className="flex items-center gap-2 mb-4 justify-center">
          <Lock size={16} className="text-ink/40" />
          <span className="text-xs font-serif text-ink/60">输入永恒密码</span>
        </div>
        <div className="flex gap-3 justify-center">
          {password.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePasswordChange(index, e.target.value)}
              className="w-12 h-12 text-center text-2xl font-serif border-2 border-ink/20 bg-white/30 focus:border-ink/40 focus:outline-none rounded-sm"
            />
          ))}
        </div>
      </div>

      {/* 进度提示 */}
      <div className="mt-6 text-xs text-ink/40 italic font-serif">
        提示：思考这幅画作的创作年代...
      </div>
    </div>
  );
}
