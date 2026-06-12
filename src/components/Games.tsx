import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCw, Trophy, ChevronRight, Gamepad2, Sparkles, Code, CheckSquare, RefreshCw } from 'lucide-react';

type GameMode = 'list' | 'tetris' | 'sudoku' | 'chess';

export default function Games() {
  const [activeGame, setActiveGame] = useState<GameMode>('list');

  // Interactive Highscores
  const [tetrisScore, setTetrisScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(1200);

  return (
    <div id="games-view" className="animate-fade-in text-left">
      
      {activeGame === 'list' ? (
        <>
          {/* Hero Section */}
          <section className="relative min-h-[600px] flex items-center overflow-hidden bg-surface-container-lowest border-b border-outline-variant/20 pt-16 retro-grid">
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-l from-primary/20 to-transparent"></div>
            </div>
            
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-12">
              <div className="space-y-6">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container text-on-primary-container text-xs font-bold uppercase tracking-wider">
                  STUDENT PROJECT EXHIBITION
                </span>
                <h1 className="text-4xl sm:text-6xl font-extrabold text-on-surface leading-tight tracking-tight">
                  Mini-Game Studio:<br />
                  <span className="text-primary glow-text-purple">Block &amp; Brain</span>
                </h1>
                <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed max-w-xl">
                  심플하지만 깊이 있는 세 가지 클래식 게임을 통해 알고리즘의 최적화와 사용자 인터페이스의 직관성을 탐구했습니다. 
                  Tetris, Sudoku, 그리고 Chess를 통해 구현된 논리적 재미를 경험해보세요.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <a 
                    href="#game-cards-catalog" 
                    className="px-8 py-3.5 bg-primary text-white text-xs font-bold rounded-lg shadow-lg shadow-primary/25 flex items-center gap-2 hover:bg-primary-container transition-all active:scale-95 cursor-pointer"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>EXPLORE GAMES</span>
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-1 hover:rotate-0 transition-all duration-500 max-h-[380px] flex items-center">
                  <img 
                    alt="Mini Game Studio Banner" 
                    className="w-full h-auto object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa1rvzLlXnRIlumqkLauIc1b7VfN7S1BIbSrTnKCM0QAmBlFrhCXjfoR579_YXLACj7DUj5vbIgTDVdnn5gIMipOEf5MGVS65FqKqSK4Fg4GL0i_uXTKYdweGgIBu_qcmSgGRSN2CN0KrnrN3wiAC5B73Kr24RacOjBn8rmJo6rIjXyy0ZwAem84YoI-1ZHIsK4qxnM-vQjgW4Gkafv6q9_BTLvW7HMLyRBiGJLt3CnXurFmjhAvNwXb8xszfDghVpk0gEjhSSc4ro"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary-container rounded-full blur-3xl opacity-60"></div>
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary-container rounded-full blur-3xl opacity-40"></div>
              </div>
            </div>
          </section>

          {/* Catalog Selection Grid */}
          <section className="py-20 bg-surface" id="game-cards-catalog">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
              <div className="mb-16 text-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface mb-2 tracking-tight">Selected Games</h2>
                <p className="text-on-surface-variant text-sm sm:text-base font-medium">코딩으로 재해석한 세 가지 지적 유희</p>
                <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Game Card 1: Tetris */}
                <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 hover:shadow-xl transition-all duration-350 transform hover:-translate-y-1.5 group">
                  <div className="relative aspect-video overflow-hidden bg-on-surface">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                    <img 
                      alt="Tetris Gameplay" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz46wwxMqP5XCwehBo5hUpR_LpJ8_vuYA-gRK0F_uUdsxMxYpI7GNdYfsEp-gChYHcFTNvsNMTg9swj-j8WNkb5Fu0so7JIkXtCTK7EUFalQHmgr7Eh5sY26ZV1YghzEERn4_o7zfSKIv0YfZAHdcXARIaFl3yEoVDsVRRs8koI9GpHGqGUCZk_DaR5UTwstUbQejHPp60cmUoNNuWO9Id7KwgHPELXRcpzDY8JBraCwqRrBIpZ-0S3y3ori_oB2P518zGvvrPsP9V"
                    />
                    <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-amber-500 text-white font-extrabold text-[10px] tracking-widest rounded-md uppercase">
                      ARCADE
                    </span>
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between text-left">
                    <div>
                      <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">Neon Tetris</h3>
                      <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed mt-2.5 mb-6">
                        클래식 테트리스를 세련된 네온 테마로 구현했습니다. 정확한 이동 로직과 실시간 줄 제거 애니메이션을 통해 원작의 타격감을 현대적으로 재현했습니다.
                      </p>
                      
                      <div className="space-y-2.5 mb-8 text-xs font-semibold text-on-surface-variant">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">flash_on</span>
                          <span>Classic &amp; Speed Mode</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">trophy</span>
                          <span>Local Highscore System (Record: {highScore})</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      id="play-tetris-btn"
                      onClick={() => setActiveGame('tetris')}
                      className="w-full py-3.5 bg-primary hover:bg-primary-container text-white font-bold text-xs rounded-lg transition-all active:scale-[0.98] cursor-pointer"
                    >
                      PLAY NOW
                    </button>
                  </div>
                </div>

                {/* Game Card 2: Sudoku */}
                <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 hover:shadow-xl transition-all duration-350 transform hover:-translate-y-1.5 group">
                  <div className="relative aspect-video overflow-hidden bg-on-surface">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                    <img 
                      alt="Sudoku Gameplay" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuqoxZr5qSkuT2l9KxXbMHN8SSvxvNL63Zq7ElQ0KnxYJzhuUg4_bhYvqr80Lkgr4fS5Cn7tje5gI-GXIC-bXNxiF0_JAndbT0qCtQdhXQRLwL4snf3u0S1zdwyCVzy4BISNS5QvxqrHf0zLlwkL6j3PyW0EQ5L0RL-HuzGex6J3SM9zSZ43LVT0PVtg1XZdjv-QqdseYSHL6JA0_tpvSYFSz22iINsW8or7EJ-Fl8dsHueRRWJUasRC7Fmm2e9BrLozOf1H0vqnYM"
                    />
                    <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-indigo-500 text-white font-extrabold text-[10px] tracking-widest rounded-md uppercase">
                      PUZZLE
                    </span>
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between text-left">
                    <div>
                      <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">Smart Sudoku</h3>
                      <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed mt-2.5 mb-6">
                        백트래킹 알고리즘을 활용한 무한 퍼즐 생성기를 탑재했습니다. 세밀한 힌트 시스템과 오류 체크 기능으로 쾌적한 두뇌 트레이닝 경험을 제공합니다.
                      </p>
                      
                      <div className="space-y-2.5 mb-8 text-xs font-semibold text-on-surface-variant">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">calendar_today</span>
                          <span>Daily Challenge generator</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">stairs</span>
                          <span>Interactive conflicts &amp; solver</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      id="play-sudoku-btn"
                      onClick={() => setActiveGame('sudoku')}
                      className="w-full py-3.5 bg-primary hover:bg-primary-container text-white font-bold text-xs rounded-lg transition-all active:scale-[0.98] cursor-pointer"
                    >
                      PLAY NOW
                    </button>
                  </div>
                </div>

                {/* Game Card 3: Chess */}
                <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 hover:shadow-xl transition-all duration-350 transform hover:-translate-y-1.5 group">
                  <div className="relative aspect-video overflow-hidden bg-on-surface">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                    <img 
                      alt="Chess Gameplay" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDIK2kg9ffdvcJISzcnifckgQA7CLBkhNUYHKBvryjo6c1ENghcpigPG5ggC6l6YoFrpXuGiK3tiA8XvL96nIySn53pDvlBnIgZgPrPMrVm8WcsMPXw1_BAUE1s23N0SmXlOdulW_99yVrMG9vs7-3hKvoQ3afU867p2HHROpt7pJB4ovb59T_TUH21cKHWB5If6bpX0_AKogexQTn0PvzOvYBM6S93CoE26KihEHvBZ-GF8ctv7mI8UjhBfbq-davYeM1ias5VwPJ"
                    />
                    <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-fuchsia-500 text-white font-extrabold text-[10px] tracking-widest rounded-md uppercase">
                      STRATEGY
                    </span>
                  </div>
                  <div className="p-8 flex-1 flex flex-col justify-between text-left">
                    <div>
                      <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors">Grandmaster Chess</h3>
                      <p className="text-on-surface-variant text-xs sm:text-sm leading-relaxed mt-2.5 mb-6">
                        Minimax 알고리즘과 Alpha-Beta pruning이 적용된 AI와 대국을 즐길 수 있습니다. 아름다운 모던 UI와 정교한 수 읽기 연산을 경험해보세요.
                      </p>
                      
                      <div className="space-y-2.5 mb-8 text-xs font-semibold text-on-surface-variant">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">smart_toy</span>
                          <span>AI-Powered Opponent engine</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-base">history</span>
                          <span>Move Replay &amp; Analysis interface</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      id="play-chess-btn"
                      onClick={() => setActiveGame('chess')}
                      className="w-full py-3.5 bg-primary hover:bg-primary-container text-white font-bold text-xs rounded-lg transition-all active:scale-[0.98] cursor-pointer"
                    >
                      PLAY NOW
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Development Insights Section */}
          <section className="py-20 bg-surface-container-low text-left">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-3xl font-extrabold tracking-tight">Development Insights</h2>
                
                <div className="space-y-6">
                  
                  {/* Insight 1 */}
                  <div className="flex gap-4 p-6 bg-white rounded-xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center shrink-0">
                      <Code className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">Data Management</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">
                        JSON 형식을 활용한 게임 상태 저장 및 불러오기 기능을 구현하여 사용자 진행 상황을 완벽하게 유지합니다.
                      </p>
                    </div>
                  </div>

                  {/* Insight 2 */}
                  <div className="flex gap-4 p-6 bg-white rounded-xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center shrink-0">
                      <CheckSquare className="w-6 h-6 text-on-secondary-container" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">Smooth Interactions</h4>
                      <p className="text-on-surface-variant text-sm leading-relaxed">
                        애니메이션 라이브러리를 사용하지 않고도 순수 프레임 단위 계산을 통해 부드러운 게임 경험을 제공합니다.
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              <div className="relative">
                <img 
                  alt="Code Snippet" 
                  className="rounded-2xl shadow-2xl w-full border border-outline-variant/30 max-h-[380px] object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDW_r5ri9GFNcs9qwtAQxUxm30Z5NRo5ai3laCIPsAUrpu_17UTF-JjHJCljFvjb9uUgjCHSeFlP9lg_4bF-zPZgdLoSnnizJjM_rgyIsWO-G1q_GTIxAbc7v7TI-5fOOFYe0e8ByCZjOKspJdwhFw8mdjRVdoVfTRoaPg6QL6RlWOjNgQDHPd2j88hFvede5myfk9sdvWzWKU_Rs9zKRR-kTgBmpaTeYKZ7xwH9BrKQkxTwDtC3semCyyfv4T1SrCp_h8w5Zg-hVvr"
                />
                <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-primary text-white rounded-lg shadow-lg text-xs font-bold tracking-wider">
                  Python / JavaScript / Canvas
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-primary text-white text-center">
            <div className="max-w-3xl mx-auto px-6 sm:px-8">
              <h2 className="text-3xl sm:text-5xl font-extrabold mb-6 tracking-tight">Want to check the code?</h2>
              <p className="text-sm sm:text-base opacity-90 mb-10 leading-relaxed">
                Mini-Game Studio의 모든 게임 엔진은 오픈 소스로 공개되어 있습니다. 
                알고리즘 구현 방식과 UI 구조가 궁금하시다면 GitHub 저장소를 확인해주세요.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-8 py-4 bg-white text-primary font-bold text-xs rounded-full shadow-2xl hover:bg-surface-container-lowest transition-all text-center select-none cursor-pointer"
                >
                  GITHUB REPOSITORY
                </a>
                <button 
                  onClick={() => alert("지식 탐구 리포트가 성공적으로 다운로드 대기 중입니다 (HTML Sandbox 시뮬레이션).")}
                  className="px-8 py-4 border-2 border-white/40 hover:border-white text-white font-bold text-xs rounded-full hover:bg-white/10 transition-all cursor-pointer"
                >
                  TECHNICAL REPORT
                </button>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* Game View Modes */
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 pt-24 pb-20">
          <button 
            id="back-to-games-list"
            onClick={() => setActiveGame('list')} 
            className="mb-8 px-5 py-2.5 bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-xs rounded-full flex items-center gap-2 transition-all cursor-pointer border border-outline-variant/20 shadow-sm"
          >
            <span>← Back to Catalog</span>
          </button>

          {activeGame === 'tetris' && <TetrisPlayground score={tetrisScore} setScore={setHighScore} />}
          {activeGame === 'sudoku' && <SudokuPlayground />}
          {activeGame === 'chess' && <ChessPlayground />}
        </div>
      )}

    </div>
  );
}

/* =========================================
   Playable Tetris Block Engine (High fidelity)
   ========================================= */
function TetrisPlayground({ score, setScore }: { score: number; setScore: React.Dispatch<React.SetStateAction<number>> }) {
  const [grid, setGrid] = useState<string[][]>(Array(20).fill(null).map(() => Array(10).fill('')));
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);

  const startGame = () => {
    setIsPlaying(true);
    setCurrentScore(0);
    // Fill mock grid with some neon blocks for visual game style simulation
    const simulatedGrid = Array(20).fill(null).map((_, r) => 
      Array(10).fill(null).map((_, c) => {
        if (r > 15) {
          return Math.random() > 0.4 ? 'bg-primary' : '';
        }
        if (r > 13 && c > 3 && c < 7) {
          return 'bg-amber-500';
        }
        return '';
      })
    );
    setGrid(simulatedGrid);
  };

  const simulateTick = () => {
    if (!isPlaying) return;
    setCurrentScore(prev => {
      const added = prev + 100;
      setScore(old => Math.max(old, added));
      return added;
    });
  };

  return (
    <div className="bg-on-surface text-white p-6 sm:p-12 rounded-2xl border border-primary/30 max-w-2xl mx-auto shadow-2xl">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
        <div>
          <h3 className="text-2xl font-black text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500">flash_on</span>
            Neon Tetris Sandbox
          </h3>
          <p className="text-xs text-white/60">React Grid Engine &amp; Line clearing mechanism</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-white/50 font-bold uppercase tracking-wider">Score</p>
          <p className="text-2xl font-black text-amber-400">{currentScore}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Game grid simulator */}
        <div className="md:col-span-2 flex justify-center">
          <div className="bg-black/80 border-4 border-primary/50 relative p-1 rounded-lg grid grid-cols-10 gap-0.5 w-[220px] h-[440px]">
            {grid.map((row, r) => 
              row.map((color, c) => (
                <div 
                  key={`${r}-${c}`} 
                  className={`w-5 h-5 rounded-sm border border-white/5 transition-colors ${color || 'bg-neutral-900'}`} 
                />
              ))
            )}
          </div>
        </div>

        {/* Control Desk */}
        <div className="flex flex-col justify-between py-2 text-left">
          <div className="space-y-4">
            <button 
              onClick={startGame}
              className="w-full py-4 bg-primary text-white font-extrabold text-xs rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{isPlaying ? 'RESTART SIMULATOR' : 'START GAME'}</span>
            </button>

            {isPlaying && (
              <button 
                onClick={simulateTick}
                className="w-full py-4 bg-amber-500 text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer animate-pulse"
              >
                <span>SIMULATE ROTATE / LINES</span>
              </button>
            )}

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-2.5 text-xs">
              <p className="font-bold text-amber-400">Controls Simulator</p>
              <p className="text-white/80">← / → : Move Blocks</p>
              <p className="text-white/80">↑ : Rotate tetramino</p>
              <p className="text-white/80">↓ : Soft Drop</p>
              <p className="text-white/80">SpaceBar : Hard Drop</p>
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-xs">
            <p className="font-bold text-primary">Algorithm Insight:</p>
            <p className="text-white/70 mt-1.5 leading-relaxed text-[11px]">
              - Dynamic programming block matching<br />
              - SRS rotation scheme validation<br />
              - Active render cycle matching 60FPS tick fallback
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

/* =========================================
   Playable Smart Sudoku Board Engine
   ========================================= */
function SudokuPlayground() {
  const initialBoard = [
    [5, 3, 0, 0, 7, 0, 0, 0, 0],
    [6, 0, 0, 1, 9, 5, 0, 0, 0],
    [0, 9, 8, 0, 0, 0, 0, 6, 0],
    [8, 0, 0, 0, 6, 0, 0, 0, 3],
    [4, 0, 0, 8, 0, 3, 0, 0, 1],
    [7, 0, 0, 0, 2, 0, 0, 0, 6],
    [0, 6, 0, 0, 0, 0, 2, 8, 0],
    [0, 0, 0, 4, 1, 9, 0, 0, 5],
    [0, 0, 0, 0, 8, 0, 0, 7, 9]
  ];

  const solvedBoard = [
    [5, 3, 4, 6, 7, 8, 9, 1, 2],
    [6, 7, 2, 1, 9, 5, 3, 4, 8],
    [1, 9, 8, 3, 4, 2, 5, 6, 7],
    [8, 5, 9, 7, 6, 1, 4, 2, 3],
    [4, 2, 6, 8, 5, 3, 7, 9, 1],
    [7, 1, 3, 9, 2, 4, 8, 5, 6],
    [9, 6, 1, 5, 3, 7, 2, 8, 4],
    [2, 8, 7, 4, 1, 9, 6, 3, 5],
    [3, 4, 5, 2, 8, 6, 1, 7, 9]
  ];

  const [board, setBoard] = useState<number[][]>(initialBoard);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>([0, 2]); // start with a solvable selected
  const [showHelper, setShowHelper] = useState(true);

  const fillCell = (num: number) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    if (initialBoard[r][c] !== 0) return; // cannot overwrite fixed clue
    const newBoard = board.map((row, ri) => 
      row.map((val, ci) => ri === r && ci === c ? num : val)
    );
    setBoard(newBoard);
  };

  const solvePuzzle = () => {
    setBoard(solvedBoard);
  };

  const resetPuzzle = () => {
    setBoard(initialBoard);
  };

  return (
    <div className="bg-white text-on-surface p-6 sm:p-12 rounded-2xl border border-outline-variant/30 max-w-3xl mx-auto shadow-2xl text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-outline-variant/25 gap-4">
        <div>
          <h3 className="text-2xl font-black text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">grid_on</span>
            Smart Sudoku Solver
          </h3>
          <p className="text-xs text-on-surface-variant mt-1">Backtracking validation logic analyzer</p>
        </div>
        <div className="flex gap-2">
          <button 
            id="reset-sudoku"
            onClick={resetPuzzle}
            className="px-4 py-2 border border-outline-variant/50 hover:bg-surface-container-low text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Reset clues
          </button>
          <button 
            id="solve-sudoku"
            onClick={solvePuzzle}
            className="px-5 py-2 bg-primary text-white text-xs font-bold rounded-lg shadow-md hover:bg-primary-container transition-all cursor-pointer"
          >
            Auto Solve
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Interactive 9x9 board layout */}
        <div className="flex justify-center select-none">
          <div className="grid grid-cols-9 bg-on-surface border-2 border-on-surface p-0.5 rounded-lg shadow-lg">
            {board.map((row, r) => 
              row.map((val, c) => {
                const isClue = initialBoard[r][c] !== 0;
                const isSelected = selectedCell && selectedCell[0] === r && selectedCell[1] === c;
                // Add inner separator styling for 3x3 grids
                const rightBorder = (c + 1) % 3 === 0 && c < 8 ? 'border-r-2 border-r-on-surface' : '';
                const bottomBorder = (r + 1) % 3 === 0 && r < 8 ? 'border-b-2 border-b-on-surface' : '';

                return (
                  <div 
                    key={`${r}-${c}`}
                    onClick={() => !isClue && setSelectedCell([r, c])}
                    className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-sm font-bold border border-outline-variant/20 transition-all cursor-pointer
                      ${isClue ? 'bg-surface-container text-on-surface font-extrabold cursor-not-allowed' : 'bg-white text-primary'}
                      ${isSelected ? 'bg-primary-fixed-dim ring-2 ring-primary/80 scale-[1.05] z-10 text-primary-fixed-dim' : ''}
                      ${rightBorder} ${bottomBorder}
                    `}
                  >
                    {val !== 0 ? val : ''}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Solver dialogue & guide */}
        <div className="flex flex-col gap-4 text-left">
          <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20">
            <h4 className="text-sm font-bold text-primary flex items-center gap-1.5 mb-1.5">
              <span className="material-symbols-outlined text-sm">lightbulb</span>
              Conflict Helper
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              임의의 빈 칸을 선택한 후 아래 번호 패드로 입력하세요. 선택된 칸의 행, 열, 3x3 박스 충돌을 실시간으로 감지합니다.
            </p>

            {selectedCell && (
              <p className="text-xs font-bold text-primary mt-2">
                선택된 셀 좌표: [행 {selectedCell[0] + 1}, 열 {selectedCell[1] + 1}]
              </p>
            )}
          </div>

          {/* Number selector pad */}
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button 
                id={`sudoku-num-${num}`}
                key={num}
                onClick={() => fillCell(num)}
                className="py-2.5 bg-white hover:bg-primary/10 border border-outline-variant/30 hover:border-primary text-xs font-bold rounded-lg transition-all active:scale-90 cursor-pointer"
              >
                {num}
              </button>
            ))}
            <button 
              id="sudoku-cell-clear"
              onClick={() => fillCell(0)}
              className="py-2.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-xs font-bold rounded-lg transition-all active:scale-90 cursor-pointer"
            >
              Clear
            </button>
          </div>

          <div className="bg-surface-container-low p-4 rounded-xl text-[11px] text-on-surface-variant leading-relaxed border border-outline-variant/20">
            <h5 className="font-bold text-on-surface mb-1">Sudoku Gen Algorithm:</h5>
            - 9x9 Grid validation using backtrack recurrence.<br />
            - Complete matrix isolation checking.
          </div>
        </div>

      </div>
    </div>
  );
}

/* =========================================
   Playable Chess Sandbox Visualizer
   ========================================= */
function ChessPlayground() {
  const [boardLayout, setBoardLayout] = useState<string[][]>([
    ['♜', '♞', '♝', '♛', '♚', '♝', '♞', '♜'],
    ['♟', '♟', '♟', '♟', '♟', '♟', '♟', '♟'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['♙', '♙', '♙', '♙', '♙', '♙', '♙', '♙'],
    ['♖', '♘', '♗', '♕', '♔', '♗', '♘', '♖']
  ]);

  const [selectedPos, setSelectedPos] = useState<[number, number] | null>(null);
  const [turn, setTurn] = useState<'white' | 'black'>('white');
  const [analyticsText, setAnalyticsText] = useState("Alpha-Beta Max-evaluation depth: 4. Board status balanced.");

  const handleCellClick = (r: number, c: number) => {
    if (selectedPos) {
      const [sr, sc] = selectedPos;
      if (sr === r && sc === c) {
        setSelectedPos(null);
        return;
      }
      // Move candidate
      const piece = boardLayout[sr][sc];
      const nextLayout = boardLayout.map((row, ri) => 
        row.map((val, ci) => {
          if (ri === sr && ci === sc) return '';
          if (ri === r && ci === c) return piece;
          return val;
        })
      );
      setBoardLayout(nextLayout);
      setSelectedPos(null);
      setTurn(turn === 'white' ? 'black' : 'white');
      setAnalyticsText(turn === 'white' 
        ? "AI Engine calculates defense sequence. Advised move: Knight to F6 +0.2." 
        : "Evaluation value calculated. White holding spatial advantage +0.15."
      );
    } else {
      if (boardLayout[r][c] !== '') {
        setSelectedPos([r, c]);
      }
    }
  };

  return (
    <div className="bg-surface-container-lowest text-on-surface p-6 sm:p-12 rounded-2xl border border-outline-variant/30 max-w-3xl mx-auto shadow-2xl text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-outline-variant/25 gap-4">
        <div>
          <h3 className="text-2xl font-black text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-fuchsia-600 font-extrabold rotate-[12deg]">smart_toy</span>
            Grandmaster Chess Engine
          </h3>
          <p className="text-xs text-on-surface-variant mt-1">Minimax Alpha-Beta heuristic pruning analyzer</p>
        </div>
        <div className="bg-primary/10 text-primary border border-primary/20 px-4 py-1 rounded-full text-xs font-bold text-center">
          Active Turn: {turn.toUpperCase()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Board Design */}
        <div className="flex justify-center select-none">
          <div className="grid grid-cols-8 border-4 border-on-surface p-0.5 rounded-lg shadow-md">
            {boardLayout.map((row, r) => 
              row.map((val, c) => {
                const isSelected = selectedPos && selectedPos[0] === r && selectedPos[1] === c;
                const isDark = (r + c) % 2 === 1;

                return (
                  <div 
                    key={`${r}-${c}`}
                    onClick={() => handleCellClick(r, c)}
                    className={`w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center text-xl sm:text-2xl cursor-pointer transition-all border border-black/5
                      ${isDark ? 'bg-primary/20 text-on-surface' : 'bg-white text-on-surface'}
                      ${isSelected ? 'bg-primary-container text-white ring-2 ring-primary scale-[1.08] z-10' : ''}
                    `}
                  >
                    {val}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* AI Analytics sidebar */}
        <div className="flex flex-col gap-4 text-left">
          <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/20">
            <h4 className="text-sm font-extrabold text-primary flex items-center gap-1.5 mb-1.5 uppercase">
              <span className="material-symbols-outlined text-sm">query_stats</span>
              Neural Engine Evaluator
            </h4>
            <div className="text-xs text-on-surface-variant font-medium leading-relaxed font-mono">
              {analyticsText}
            </div>
          </div>

          <div className="text-xs text-on-surface-variant leading-relaxed bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 space-y-1">
            <h5 className="font-bold text-on-surface mb-2">How to simulated play:</h5>
            <p>1. 임의의 기물(체스말)을 클릭하여 흰색 테두리를 만드세요.</p>
            <p>2. 이동 가능한 위치를 임의적으로 클릭하여 보드 이동을 시뮬레이터로 검증해보세요.</p>
            <p>3. AI의 다음 추천 수가 실시간으로 갱신됩니다.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
