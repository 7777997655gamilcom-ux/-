/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Calculator, 
  History, 
  Settings, 
  Trash2, 
  ChevronLeft, 
  RotateCcw, 
  Sigma, 
  Binary, 
  FunctionSquare, 
  Hash,
  Activity,
  Maximize2,
  X,
  Languages
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import * as math from './lib/mathUtils';

type Mode = 'standard' | 'scientific' | 'tools';

interface HistoryItem {
  expression: string;
  result: string;
  timestamp: Date;
}

export default function App() {
  const [input, setInput] = useState('0');
  const [mode, setMode] = useState<Mode>('standard');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isArabic, setIsArabic] = useState(true);
  
  // Special Tool States
  const [fibN, setFibN] = useState('10');
  const [fibResult, setFibResult] = useState<number[]>([]);
  const [quadA, setQuadA] = useState('1');
  const [quadB, setQuadB] = useState('-5');
  const [quadC, setQuadC] = useState('6');
  const [quadResult, setQuadResult] = useState<{ x1: number; x2: number } | string | null>(null);

  const displayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (displayRef.current) {
      displayRef.current.scrollLeft = displayRef.current.scrollWidth;
    }
  }, [input]);

  const handleNumber = (n: string) => {
    setInput(prev => (prev === '0' ? n : prev + n));
  };

  const handleOperator = (op: string) => {
    setInput(prev => prev + ' ' + op + ' ');
  };

  const handleClear = () => {
    setInput('0');
  };

  const handleBackspace = () => {
    setInput(prev => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  const calculateResult = () => {
    try {
      // Very basic evaluation for standard math
      // In a real app, use a robust parser like mathjs
      const sanitized = input.replace(/×/g, '*').replace(/÷/g, '/');
      // Use Function as a safer alternative to eval
      const result = new Function(`return ${sanitized}`)();
      const formattedResult = result.toString();
      
      setHistory(prev => [{
        expression: input,
        result: formattedResult,
        timestamp: new Date()
      }, ...prev]);
      
      setInput(formattedResult);
    } catch (error) {
      setInput('Error');
    }
  };

  const applyMathFunc = (funcName: keyof typeof math, label: string) => {
    try {
      const val = parseFloat(input);
      if (isNaN(val)) return;
      
      // @ts-ignore
      const result = math[funcName](val);
      const formattedResult = typeof result === 'number' ? result.toFixed(8).replace(/\.?0+$/, "") : result.toString();
      
      setHistory(prev => [{
        expression: `${label}(${val})`,
        result: formattedResult,
        timestamp: new Date()
      }, ...prev]);
      
      setInput(formattedResult);
    } catch (error) {
      setInput('Error');
    }
  };

  const runFibonacci = () => {
    const n = parseInt(fibN);
    if (!isNaN(n)) {
      setFibResult(math.getFibonacci(n));
    }
  };

  const solveQuadratic = () => {
    const a = parseFloat(quadA);
    const b = parseFloat(quadB);
    const c = parseFloat(quadC);
    if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {
      setQuadResult(math.solveQuadratic(a, b, c));
    }
  };

  const t = (ar: string, en: string) => (isArabic ? ar : en);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 selection:bg-orange-500/30 overflow-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg aspect-[3/4] glass-panel rounded-[2rem] shadow-2xl flex flex-col relative overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
              <Calculator size={18} />
            </div>
            <div>
              <h1 className="text-sm font-display font-bold tracking-tight">
                {t("المحاسب العالمي", "AL-MOHASIB")}
              </h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">
                {t("حسابات برمجية دقيقة", "Scientific System V2.1")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setIsArabic(!isArabic)}
              className="p-2 text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-[10px] uppercase font-bold"
            >
              <Languages size={14} />
              {isArabic ? "EN" : "عربي"}
            </button>
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 transition-colors ${showHistory ? 'text-orange-400' : 'text-gray-400 hover:text-white'}`}
            >
              <History size={20} />
            </button>
          </div>
        </div>

        {/* Display Area */}
        <div className="px-8 flex-1 flex flex-col justify-end py-8 gap-1">
          <div className="flex flex-col items-end overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div 
                key={input}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                ref={displayRef}
                className="text-5xl md:text-6xl font-mono font-medium tracking-tighter text-white whitespace-nowrap overflow-x-auto scrollbar-hide w-full text-right"
              >
                {input}
              </motion.div>
            </AnimatePresence>
            {history.length > 0 && (
              <div className="text-xs text-gray-500 font-mono mt-2 flex items-center gap-1">
                <RotateCcw size={10} />
                {history[0].expression}
              </div>
            )}
          </div>
        </div>

        {/* Mode Selector */}
        <div className="px-6 pb-4 flex gap-1">
          {(['standard', 'scientific', 'tools'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${
                mode === m 
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' 
                : 'text-gray-500 hover:bg-white/5'
              }`}
            >
              {t(
                m === 'standard' ? "أساسي" : m === 'scientific' ? "علمي" : "أدوات",
                m.toUpperCase()
              )}
            </button>
          ))}
        </div>

        {/* Keypad or Tool Panel */}
        <div className="p-6 pt-0 flex-1 grid grid-cols-4 gap-3 bg-black/20 rounded-t-[2.5rem] border-t border-white/5">
          {mode === 'standard' && (
            <>
              <button onClick={() => handleClear()} className="calc-btn calc-btn-util text-white font-bold">{t("مسح", "AC")}</button>
              <button onClick={handleBackspace} className="calc-btn calc-btn-util"><ChevronLeft size={20} /></button>
              <button onClick={() => handleOperator('%')} className="calc-btn calc-btn-util font-mono">%</button>
              <button onClick={() => handleOperator('/')} className="calc-btn calc-btn-op font-mono">÷</button>

              <button onClick={() => handleNumber('7')} className="calc-btn calc-btn-number">7</button>
              <button onClick={() => handleNumber('8')} className="calc-btn calc-btn-number">8</button>
              <button onClick={() => handleNumber('9')} className="calc-btn calc-btn-number">9</button>
              <button onClick={() => handleOperator('*')} className="calc-btn calc-btn-op font-mono">×</button>

              <button onClick={() => handleNumber('4')} className="calc-btn calc-btn-number">4</button>
              <button onClick={() => handleNumber('5')} className="calc-btn calc-btn-number">5</button>
              <button onClick={() => handleNumber('6')} className="calc-btn calc-btn-number">6</button>
              <button onClick={() => handleOperator('-')} className="calc-btn calc-btn-op font-mono">-</button>

              <button onClick={() => handleNumber('1')} className="calc-btn calc-btn-number">1</button>
              <button onClick={() => handleNumber('2')} className="calc-btn calc-btn-number">2</button>
              <button onClick={() => handleNumber('3')} className="calc-btn calc-btn-number">3</button>
              <button onClick={() => handleOperator('+')} className="calc-btn calc-btn-op font-mono">+</button>

              <button onClick={() => handleOperator('<')} className="calc-btn calc-btn-util font-mono">{'<'}</button>
              <button onClick={() => handleNumber('0')} className="calc-btn calc-btn-number">0</button>
              <button onClick={() => handleOperator('>')} className="calc-btn calc-btn-util font-mono">{'>'}</button>
              <button onClick={() => handleNumber('.')} className="calc-btn calc-btn-number">.</button>
              <button onClick={calculateResult} className="calc-btn bg-orange-500 text-white col-span-4 shadow-lg shadow-orange-500/20 border-b-2 border-orange-600/50">=</button>
            </>
          )}

          {mode === 'scientific' && (
            <>
              {/* Scientific Functions */}
              <button onClick={() => applyMathFunc('sinDeg', 'sin')} className="calc-btn calc-btn-util">sin</button>
              <button onClick={() => applyMathFunc('cosDeg', 'cos')} className="calc-btn calc-btn-util">cos</button>
              <button onClick={() => applyMathFunc('tanDeg', 'tan')} className="calc-btn calc-btn-util">tan</button>
              <button onClick={() => applyMathFunc('squareRoot', '√')} className="calc-btn calc-btn-op">√</button>

              <button onClick={() => applyMathFunc('log10Calc', 'log')} className="calc-btn calc-btn-util">log₁₀</button>
              <button onClick={() => applyMathFunc('naturalLog', 'ln')} className="calc-btn calc-btn-util">ln</button>
              <button onClick={() => applyMathFunc('factorial', '!')} className="calc-btn calc-btn-util">n!</button>
              <button onClick={() => handleOperator('**')} className="calc-btn calc-btn-op">xʸ</button>

              <button onClick={() => applyMathFunc('square', 'x²')} className="calc-btn calc-btn-util">x²</button>
              <button onClick={() => applyMathFunc('cube', 'x³')} className="calc-btn calc-btn-util">x³</button>
              <button onClick={() => applyMathFunc('absoluteValue', 'abs')} className="calc-btn calc-btn-util">|x|</button>
              <button onClick={() => setInput(Math.PI.toFixed(6))} className="calc-btn calc-btn-op">π</button>

              {/* Standard subset for easy access */}
              <button onClick={() => handleNumber('(')} className="calc-btn calc-btn-number">(</button>
              <button onClick={() => handleNumber(')')} className="calc-btn calc-btn-number">)</button>
              <button onClick={() => applyMathFunc('isPrime', 'isPrime')} className="calc-btn calc-btn-number text-[10px]">{t("أولي؟", "Prime?")}</button>
              <button onClick={() => handleClear()} className="calc-btn calc-btn-op">{t("مسح", "AC")}</button>
              
              <button onClick={calculateResult} className="calc-btn bg-orange-500 text-white col-span-4 shadow-lg shadow-orange-500/20">=</button>
            </>
          )}

          {mode === 'tools' && (
            <div className="col-span-4 flex flex-col gap-4 overflow-y-auto scrollbar-hide pb-4">
              {/* Fibonacci Generator */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5 space-y-3">
                <div className="flex items-center gap-2 text-orange-400">
                  <Binary size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">{t("سلسلة فيبوناتشي", "Fibonacci Series")}</span>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    value={fibN}
                    onChange={(e) => setFibN(e.target.value)}
                    className="flex-1 bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-orange-500/50"
                    placeholder="N items"
                  />
                  <button onClick={runFibonacci} className="bg-orange-500 text-white text-[10px] font-bold px-4 py-2 rounded-lg">{t("توليد", "GENERATE")}</button>
                </div>
                {fibResult.length > 0 && (
                  <div className="text-[10px] font-mono text-gray-400 break-all p-2 bg-black/20 rounded-lg">
                    {fibResult.join(', ')}
                  </div>
                )}
              </div>

              {/* Quadratic Solver */}
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5 space-y-3">
                <div className="flex items-center gap-2 text-blue-400">
                  <FunctionSquare size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">{t("المعادلة التربيعية", "Quadratic Solver")}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <span className="text-[8px] text-gray-500">A</span>
                    <input value={quadA} onChange={e => setQuadA(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-lg px-2 py-1 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] text-gray-500">B</span>
                    <input value={quadB} onChange={e => setQuadB(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-lg px-2 py-1 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[8px] text-gray-500">C</span>
                    <input value={quadC} onChange={e => setQuadC(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-lg px-2 py-1 text-xs" />
                  </div>
                </div>
                <button onClick={solveQuadratic} className="w-full bg-blue-500 text-white text-[10px] font-bold py-2 rounded-lg shadow-lg shadow-blue-500/20">{t("حل المعادلة", "SOLVE")}</button>
                {quadResult && (
                  <div className="text-[10px] font-mono text-blue-400 p-2 bg-black/20 rounded-lg text-center">
                    {typeof quadResult === 'string' ? quadResult : `x₁ = ${quadResult.x1}, x₂ = ${quadResult.x2}`}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* History Overlay */}
        <AnimatePresence>
          {showHistory && (
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="absolute inset-0 bg-[#0c0d10] z-20 flex flex-col"
            >
              <div className="px-6 py-4 flex items-center justify-between border-b border-white/5">
                <h2 className="text-sm font-bold uppercase tracking-widest text-orange-400">{t("سجل العمليات", "History Log")}</h2>
                <button onClick={() => setShowHistory(false)} className="p-2 text-gray-500 hover:text-white"><X size={20} /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-600 gap-3">
                    <Activity size={40} className="opacity-20" />
                    <p className="text-xs uppercase tracking-widest font-medium">{t("السجل فارغ", "No History Yet")}</p>
                  </div>
                ) : (
                  history.map((item, i) => (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={i}
                      className="border-b border-white/5 pb-4 last:border-0"
                    >
                      <p className="text-[10px] text-gray-500 font-mono mb-1">{item.expression}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-mono text-white">{item.result}</p>
                        <button 
                          onClick={() => { setInput(item.result); setShowHistory(false); }}
                          className="text-[8px] bg-white/5 px-2 py-1 rounded text-gray-400 hover:text-white"
                        >
                          {t("استخدام", "USE")}
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
              {history.length > 0 && (
                <div className="p-6 pt-0">
                  <button 
                    onClick={() => setHistory([])}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all text-xs font-bold uppercase"
                  >
                    <Trash2 size={14} />
                    {t("مسح السجل", "Clear All")}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Credit */}
        <div className="absolute bottom-2 left-0 right-0 text-center opacity-20 pointer-events-none">
          <span className="text-[8px] uppercase tracking-[0.3em] font-bold">Powered by Antigravity</span>
        </div>
      </motion.div>
    </div>
  );
}
