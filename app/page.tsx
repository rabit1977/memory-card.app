'use client'

import {
  Brain,
  Cpu,
  Gamepad2,
  Ghost,
  Music,
  Play,
  Rocket,
  RotateCcw,
  Settings2,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

// --- Types ---

type Difficulty = 'easy' | 'medium' | 'hard';
type ThemeType = 'tech' | 'space' | 'arcade';

interface Card {
  id: number;
  iconId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

interface GameState {
  status: 'menu' | 'playing' | 'won';
  difficulty: Difficulty;
  theme: ThemeType;
  moves: number;
  time: number;
  score: number;
  bestScore: number;
}

// --- Constants & Config ---

const THEMES = {
  tech: {
    name: 'Cyber Tech',
    bg: 'from-slate-900 to-slate-800',
    cardBack: 'bg-indigo-600',
    accent: 'text-indigo-400',
    icons: [Cpu, Brain, Settings2, Volume2, WifiIcon, Database, Server, Code],
  },
  space: {
    name: 'Deep Space',
    bg: 'from-violet-950 to-fuchsia-950',
    cardBack: 'bg-fuchsia-600',
    accent: 'text-fuchsia-400',
    icons: [Rocket, Star, Moon, Globe, Zap, Sun, Cloud, Umbrella],
  },
  arcade: {
    name: 'Retro Arcade',
    bg: 'from-zinc-900 to-neutral-900',
    cardBack: 'bg-emerald-600',
    accent: 'text-emerald-400',
    icons: [Gamepad2, Ghost, Trophy, Heart, Smile, Bell, Anchor, Music],
  },
};

// Helper icons for the sets above that weren't in the main import
function WifiIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M5 12.55a11 11 0 0 1 14.08 0' />
      <path d='M1.42 9a16 16 0 0 1 21.16 0' />
      <path d='M8.53 16.11a6 6 0 0 1 6.95 0' />
      <line x1='12' y1='20' x2='12.01' y2='20' />
    </svg>
  );
}
function Database(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <ellipse cx='12' cy='5' rx='9' ry='3' />
      <path d='M21 12c0 1.66-4 3-9 3s-9-1.34-9-3' />
      <path d='M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' />
    </svg>
  );
}
function Server(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <rect width='20' height='8' x='2' y='2' rx='2' ry='2' />
      <rect width='20' height='8' x='2' y='14' rx='2' ry='2' />
      <line x1='6' x2='6.01' y1='6' y2='6' />
      <line x1='6' x2='6.01' y1='18' y2='18' />
    </svg>
  );
}
function Code(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <polyline points='16 18 22 12 16 6' />
      <polyline points='8 6 2 12 8 18' />
    </svg>
  );
}
function Star(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
    </svg>
  );
}
function Moon(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' />
    </svg>
  );
}
function Globe(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <circle cx='12' cy='12' r='10' />
      <line x1='2' x2='22' y1='12' y2='12' />
      <path d='M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' />
    </svg>
  );
}
function Zap(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <polygon points='13 2 3 14 12 14 11 22 21 10 12 10 13 2' />
    </svg>
  );
}
function Sun(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2' />
      <path d='M12 20v2' />
      <path d='m4.93 4.93 1.41 1.41' />
      <path d='m17.66 17.66 1.41 1.41' />
      <path d='M2 12h2' />
      <path d='M20 12h2' />
      <path d='m6.34 17.66-1.41 1.41' />
      <path d='m19.07 4.93-1.41 1.41' />
    </svg>
  );
}
function Cloud(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M17.5 19c0-3.037-2.463-5.5-5.5-5.5S6.5 15.963 6.5 19' />
      <path d='M20 16.952c1.134.086 2 .97 2 2.048 0 1.105-.895 2-2 2H4c-1.105 0-2-.895-2-2 0-1.078.866-1.962 2-2.048' />
      <path d='M12 6a5 5 0 0 1 4.9 6H18a4 4 0 0 1 0 8' />
    </svg>
  );
}
function Umbrella(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M22 12a10.06 10.06 0 0 0-20 0Z' />
      <path d='M12 12v8a2 2 0 0 0 4 0' />
      <path d='M12 2v1' />
    </svg>
  );
}
function Heart(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z' />
    </svg>
  );
}
function Smile(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <circle cx='12' cy='12' r='10' />
      <path d='M8 14s1.5 2 4 2 4-2 4-2' />
      <line x1='9' x2='9.01' y1='9' y2='9' />
      <line x1='15' x2='15.01' y1='9' y2='9' />
    </svg>
  );
}
function Bell(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' />
      <path d='M10.3 21a1.94 1.94 0 0 0 3.4 0' />
    </svg>
  );
}
function Anchor(props: any) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <circle cx='12' cy='5' r='3' />
      <line x1='12' x2='12' y1='22' y2='8' />
      <path d='M5 12H2a10 10 0 0 0 20 0h-3' />
    </svg>
  );
}

const DIFFICULTY_SETTINGS = {
  easy: { pairs: 6, cols: 'grid-cols-3 sm:grid-cols-4', name: 'Easy' }, // 12 cards
  medium: { pairs: 10, cols: 'grid-cols-4 sm:grid-cols-5', name: 'Medium' }, // 20 cards
  hard: { pairs: 18, cols: 'grid-cols-6 sm:grid-cols-6', name: 'Expert' }, // 36 cards
};

// --- Components ---

const Confetti = () => {
  return (
    <div className='absolute inset-0 overflow-hidden pointer-events-none z-50'>
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className='absolute w-2 h-2 bg-white rounded-full opacity-0 animate-confetti'
          style={{
            left: `${Math.random() * 100}%`,
            top: `-10px`,
            backgroundColor: [
              '#ff0000',
              '#00ff00',
              '#0000ff',
              '#ffff00',
              '#ff00ff',
            ][Math.floor(Math.random() * 5)],
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
};

const CardComponent = ({
  card,
  onClick,
  themeName,
}: {
  card: Card;
  onClick: (card: Card) => void;
  themeName: ThemeType;
}) => {
  const ThemeIcon =
    THEMES[themeName].icons[card.iconId % THEMES[themeName].icons.length];

  return (
    <div
      className={`relative group cursor-pointer perspective-1000`}
      onClick={() => !card.isFlipped && !card.isMatched && onClick(card)}
      style={{ aspectRatio: '1' }}
    >
      <div
        className={`w-full h-full duration-500 preserve-3d transition-all ${
          card.isFlipped || card.isMatched ? 'rotate-y-180' : ''
        }`}
      >
        {/* Back of Card (Hidden) */}
        <div
          className={`
          absolute inset-0 w-full h-full rounded-xl shadow-xl backface-hidden
          flex items-center justify-center
          ${THEMES[themeName].cardBack}
          border-2 border-white/10 group-hover:border-white/30 transition-colors
        `}
        >
          <Brain className='w-6 h-6 text-white/20' />
        </div>

        {/* Front of Card (Revealed) */}
        <div
          className={`
          absolute inset-0 w-full h-full rounded-xl shadow-xl backface-hidden rotate-y-180
          bg-slate-800 border-2 border-slate-700
          flex items-center justify-center
          ${card.isMatched ? 'ring-4 ring-green-500/50 scale-95' : ''}
        `}
        >
          <ThemeIcon
            className={`w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-500 ${
              card.isMatched
                ? 'scale-125 text-green-400'
                : THEMES[themeName].accent
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // State
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [matches, setMatches] = useState(0);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [gameStatus, setGameStatus] = useState<'menu' | 'playing' | 'won'>(
    'menu'
  );
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Settings State
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('tech');

  // Initialize Game
  const initializeGame = useCallback(() => {
    const settings = DIFFICULTY_SETTINGS[difficulty];
    const pairCount = settings.pairs;

    // Create pairs
    const gameCards: Card[] = [];
    for (let i = 0; i < pairCount; i++) {
      // Two cards per pair
      gameCards.push({
        id: i * 2,
        iconId: i,
        isFlipped: false,
        isMatched: false,
      });
      gameCards.push({
        id: i * 2 + 1,
        iconId: i,
        isFlipped: false,
        isMatched: false,
      });
    }

    // Shuffle
    for (let i = gameCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [gameCards[i], gameCards[j]] = [gameCards[j], gameCards[i]];
    }

    setCards(gameCards);
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setTime(0);
    setGameStatus('playing');
    setIsPlaying(true);
    setIsProcessing(false);
  }, [difficulty]);

  // Timer
  useEffect(() => {
    let interval: any;
    if (isPlaying && gameStatus === 'playing') {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, gameStatus]);

  // Card Click Handler
  const handleCardClick = (clickedCard: Card) => {
    if (
      isProcessing ||
      flippedCards.length >= 2 ||
      clickedCard.isFlipped ||
      clickedCard.isMatched
    )
      return;

    // Flip the card
    const newCards = cards.map((c) =>
      c.id === clickedCard.id ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    const newFlipped = [...flippedCards, clickedCard];
    setFlippedCards(newFlipped);

    // Check Match
    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      setIsProcessing(true);

      const [first, second] = newFlipped;

      if (first.iconId === second.iconId) {
        // Match found
        setTimeout(() => {
          setCards((curr) =>
            curr.map((c) =>
              c.id === first.id || c.id === second.id
                ? { ...c, isMatched: true }
                : c
            )
          );
          setMatches((prev) => {
            const newMatches = prev + 1;
            if (newMatches === DIFFICULTY_SETTINGS[difficulty].pairs) {
              setGameStatus('won');
              setIsPlaying(false);
            }
            return newMatches;
          });
          setFlippedCards([]);
          setIsProcessing(false);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards((curr) =>
            curr.map((c) =>
              c.id === first.id || c.id === second.id
                ? { ...c, isFlipped: false }
                : c
            )
          );
          setFlippedCards([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  // Format Time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // --- Render Methods ---

  if (gameStatus === 'menu') {
    return (
      <div
        className={`min-h-screen w-full bg-gradient-to-br ${THEMES[currentTheme].bg} text-white flex items-center justify-center p-4 font-sans`}
      >
        <div className='max-w-md w-full bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/10'>
          <div className='flex items-center justify-center mb-8'>
            <div className='bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-2xl shadow-lg'>
              <Brain className='w-12 h-12 text-white' />
            </div>
          </div>

          <h1 className='text-4xl font-bold text-center mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300'>
            MindMatch Pro
          </h1>
          <p className='text-center text-white/60 mb-8'>
            Exercise your memory in style
          </p>

          <div className='space-y-6'>
            {/* Theme Selection */}
            <div>
              <label className='text-xs font-bold uppercase tracking-wider text-white/40 mb-3 block'>
                Theme
              </label>
              <div className='grid grid-cols-3 gap-3'>
                {(Object.keys(THEMES) as ThemeType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setCurrentTheme(t)}
                    className={`p-3 rounded-xl border transition-all ${
                      currentTheme === t
                        ? 'bg-white/20 border-white/40 shadow-inner'
                        : 'bg-black/20 border-transparent hover:bg-white/5'
                    }`}
                  >
                    <div className='text-sm font-medium capitalize mb-1'>
                      {t}
                    </div>
                    <div
                      className={`h-2 w-full rounded-full bg-gradient-to-r ${THEMES[t].bg}`}
                    ></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Selection */}
            <div>
              <label className='text-xs font-bold uppercase tracking-wider text-white/40 mb-3 block'>
                Difficulty
              </label>
              <div className='grid grid-cols-3 gap-3'>
                {(Object.keys(DIFFICULTY_SETTINGS) as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`p-3 rounded-xl border transition-all text-center ${
                      difficulty === d
                        ? 'bg-white/20 border-white/40 shadow-inner text-white'
                        : 'bg-black/20 border-transparent hover:bg-white/5 text-white/60'
                    }`}
                  >
                    <span className='capitalize font-medium'>{d}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={initializeGame}
              className='w-full py-4 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-2'
            >
              <Play className='w-5 h-5 fill-current' />
              Start Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen w-full bg-gradient-to-br ${THEMES[currentTheme].bg} text-white flex flex-col font-sans transition-colors duration-700`}
    >
      {/* Header */}
      <header className='w-full p-4 sm:p-6 flex justify-between items-center backdrop-blur-sm bg-black/10 sticky top-0 z-10 border-b border-white/5'>
        <div className='flex items-center gap-3'>
          <div
            className='bg-white/10 p-2 rounded-lg cursor-pointer hover:bg-white/20 transition'
            onClick={() => setGameStatus('menu')}
          >
            <RotateCcw className='w-5 h-5' />
          </div>
          <h2 className='font-bold text-lg sm:text-xl hidden sm:block'>
            {THEMES[currentTheme].name}
          </h2>
        </div>

        <div className='flex items-center gap-4 sm:gap-8'>
          <div className='flex flex-col items-center'>
            <span className='text-xs uppercase tracking-wider text-white/40 font-bold'>
              Moves
            </span>
            <span className='text-xl font-mono font-bold'>{moves}</span>
          </div>
          <div className='flex flex-col items-center'>
            <span className='text-xs uppercase tracking-wider text-white/40 font-bold'>
              Time
            </span>
            <div className='flex items-center gap-1'>
              <Timer className='w-4 h-4 text-white/60' />
              <span className='text-xl font-mono font-bold w-14 text-center'>
                {formatTime(time)}
              </span>
            </div>
          </div>
        </div>

        <div className='flex gap-2'>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className='p-2 rounded-lg hover:bg-white/10 transition'
          >
            {soundEnabled ? (
              <Volume2 className='w-5 h-5' />
            ) : (
              <VolumeX className='w-5 h-5 text-white/40' />
            )}
          </button>
        </div>
      </header>

      {/* Game Board */}
      <main className='flex-1 flex items-center justify-center p-4 overflow-y-auto'>
        <div
          className={`
          grid gap-3 sm:gap-4 w-full max-w-4xl mx-auto
          ${DIFFICULTY_SETTINGS[difficulty].cols}
        `}
        >
          {cards.map((card) => (
            <CardComponent
              key={card.id}
              card={card}
              onClick={handleCardClick}
              themeName={currentTheme}
            />
          ))}
        </div>
      </main>

      {/* Victory Modal */}
      {gameStatus === 'won' && (
        <>
          <Confetti />
          <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300'>
            <div className='bg-white text-slate-900 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center transform transition-all scale-100'>
              <div className='w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                <Trophy className='w-10 h-10 text-yellow-600' />
              </div>

              <h2 className='text-3xl font-bold mb-2'>Level Complete!</h2>
              <p className='text-slate-500 mb-8'>
                You mastered the {difficulty} difficulty.
              </p>

              <div className='grid grid-cols-2 gap-4 mb-8'>
                <div className='bg-slate-50 p-4 rounded-2xl'>
                  <div className='text-slate-400 text-xs uppercase font-bold mb-1'>
                    Final Time
                  </div>
                  <div className='text-2xl font-mono font-bold text-slate-800'>
                    {formatTime(time)}
                  </div>
                </div>
                <div className='bg-slate-50 p-4 rounded-2xl'>
                  <div className='text-slate-400 text-xs uppercase font-bold mb-1'>
                    Total Moves
                  </div>
                  <div className='text-2xl font-mono font-bold text-slate-800'>
                    {moves}
                  </div>
                </div>
              </div>

              <div className='space-y-3'>
                <button
                  onClick={initializeGame}
                  className='w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2'
                >
                  <RotateCcw className='w-5 h-5' />
                  Play Again
                </button>
                <button
                  onClick={() => setGameStatus('menu')}
                  className='w-full py-3.5 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors'
                >
                  Back to Menu
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* CSS Styles for 3D Flip & Animations */}
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        
        @keyframes confetti {
          0% { transform: translateY(0) rotateZ(0); opacity: 1; }
          100% { transform: translateY(100vh) rotateZ(720deg); opacity: 0; }
        }
        .animate-confetti {
          animation: confetti 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
