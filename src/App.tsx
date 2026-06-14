import { useState, useEffect, useRef } from 'react';
import { Heart, Play, Pause, ChevronLeft, ChevronRight, Music, Lock } from 'lucide-react';

// Floating flower decoration component
const FloatingFlowers = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="floating-flower"
          style={{
            left: `${10 + (i * 12)}%`,
            top: `${15 + (i % 3) * 25}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${3 + (i % 3)}s`,
          }}
        >
          <span className="text-2xl opacity-30">
            {['❀', '✿', '❁', '✾'][i % 4]}
          </span>
        </div>
      ))}
    </div>
  );
};

// Page transition wrapper
const PageTransition = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={`page-enter ${className}`}>
      {children}
    </div>
  );
};

// ========== PAGE 1: ENVELOPE LANDING ==========
const EnvelopePage = ({ onOpen }: { onOpen: () => void }) => {
  const [sealBroken, setSealBroken] = useState(false);
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setSealBroken(true);
    setTimeout(() => {
      onOpen();
    }, 600);
  };

  return (
    <PageTransition className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
      {/* Badge */}
      <div className="mb-8 flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
        <Heart className="w-3.5 h-3.5 text-[#d4899c]" fill="#d4899c" />
        <span className="text-xs tracking-[0.2em] uppercase text-[#8a7a6d]">A Birthday Surprise</span>
      </div>

      {/* Title */}
      <h1 className="font-display text-3xl md:text-4xl text-[#5a4d42] text-center mb-2">
        a little something for you
      </h1>
      <p className="font-script text-xl text-[#c97a8d] mb-8">
        happy birthday <span className="inline-block"><Heart className="w-4 h-4 inline text-[#d4899c]" fill="#d4899c" /></span>
      </p>

      {/* Cats illustration */}
      <div className="mb-10 animate-[float_3s_ease-in-out_infinite]">
        <img
          src="/cats.png"
          alt="Cute cats"
          className="w-28 h-28 object-contain drop-shadow-lg"
        />
      </div>

      {/* Envelope */}
      <div className="envelope-container mb-6">
        <div
          className={`envelope ${opening ? 'open' : ''}`}
          onClick={handleOpen}
          style={{ animation: opening ? 'envelopeOpen 0.5s ease' : 'pulse-soft 2s ease-in-out infinite' }}
        >
          <div className="envelope-flap" />
          <div className="envelope-body" />
          <div className={`envelope-seal ${sealBroken ? 'broken' : ''}`}>
            {!sealBroken && <Heart className="w-5 h-5 text-white" fill="white" />}
          </div>
        </div>
      </div>

      {/* Tap hint */}
      <p className="text-xs tracking-[0.15em] uppercase text-[#b8a898] mt-4">
        {opening ? 'Opening...' : 'Tap the seal to open'}
      </p>
    </PageTransition>
  );
};

// ========== PAGE 2: BIRTHDAY CARD ==========
const BirthdayCardPage = ({ onNext }: { onNext: () => void }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('0:00');
  const [duration, setDuration] = useState('0:00');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const audio = new Audio('/birthday.mp3');
    audioRef.current = audio;

    audio.addEventListener('loadedmetadata', () => {
      setDuration(formatTime(audio.duration));
    });

    audio.addEventListener('timeupdate', () => {
      setCurrentTime(formatTime(audio.currentTime));
      setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
    });

    audio.addEventListener('ended', () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime('0:00');
    });

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;
    audio.currentTime = ratio * audio.duration;
  };

  return (
    <PageTransition className="min-h-screen flex flex-col items-center relative z-10 px-4 py-12">
      {/* Top Badge */}
      <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm mb-6">
        <Heart className="w-3 h-3 text-[#d4899c]" fill="#d4899c" />
        <span className="text-xs tracking-[0.15em] uppercase text-[#8a7a6d]">Only For You</span>
      </div>

      {/* Avatar */}
      <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
        <img src="/avatar.png" alt="Avatar" className="w-full h-full object-cover" />
      </div>

      {/* Title */}
      <h1 className="font-display text-4xl text-[#5a4d42] text-center mb-1">
        Happy Birthday
      </h1>
      <p className="font-script text-2xl text-[#c97a8d] mb-6">
        Madam Jii <Heart className="w-4 h-4 inline text-[#d4899c]" fill="#d4899c" />
      </p>

      {/* Message Card */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 max-w-sm w-full shadow-sm mb-6">
        <p className="text-center text-[#6d5f52] text-sm leading-relaxed">
          Today is yours. A whole little garden of wishes — for every laugh we've shared, every silly moment, and every reason you make the world brighter. Pause for a beat, and let me say it properly.
        </p>
      </div>

      {/* Music Player */}
      <div className="music-player p-4 max-w-sm w-full mb-6">
        <div className="flex items-center gap-4">
          {/* Animated music icon */}
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-[#f0b4c1] to-[#e8a0b0] flex items-center justify-center shadow-md transition-transform ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
            <Music className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-[#5a4d42]">Happy Birthday 🎂</p>
            <p className="text-xs text-[#a89888]">WITH LOVE</p>
            {/* Progress bar — clickable to seek */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-[#a89888] w-8">{currentTime}</span>
              <div
                className="flex-1 progress-bar cursor-pointer"
                onClick={handleSeek}
              >
                <div className="progress-fill transition-all duration-200" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs text-[#a89888] w-8">{duration}</span>
            </div>
          </div>
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f0b4c1] to-[#e8a0b0] flex items-center justify-center shadow-md hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white ml-0.5" />}
          </button>
        </div>
        <p className="text-center font-script text-sm text-[#a89888] mt-3">
          press play — i picked this one because it always reminds me of you.
        </p>
      </div>

      {/* CTA Button */}
      <button onClick={onNext} className="btn-pink">
        See Our Album
      </button>
    </PageTransition>
  );
};

// ========== PAGE 3: ALBUM CAROUSEL ==========
const AlbumPage = ({ onNext }: { onNext: () => void }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const memories = [
    {
      image: '/album1.jpg',
      caption: 'the way you smile in every photo — i hope you know it lights up the room.',
    },
    {
      image: '/album2.jpeg',
      caption: 'ordinary days with you have always been my favourite ones.',
    },
    {
      image: '/album3.jpg',
      caption: 'thank you for showing up — for everything, every time.',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % memories.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + memories.length) % memories.length);
  };

  return (
    <PageTransition className="min-h-screen flex flex-col items-center relative z-10 px-4 py-12">
      {/* Badge */}
      <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm mb-6">
        <Heart className="w-3 h-3 text-[#d4899c]" fill="#d4899c" />
        <span className="text-xs tracking-[0.15em] uppercase text-[#8a7a6d]">Your Album</span>
      </div>

      <h1 className="font-display text-3xl text-[#5a4d42] text-center mb-1">
        our little album
      </h1>
      <p className="font-script text-lg text-[#a89888] mb-8">
        a few of my favourite moments with you
      </p>

      {/* Carousel */}
      <div className="relative w-full max-w-sm mb-8">
        <div className="album-card rounded-2xl overflow-hidden bg-white/80">
          <div className="relative aspect-square overflow-hidden">
            <img
              src={memories[currentSlide].image}
              alt={`Memory ${currentSlide + 1}`}
              className="w-full h-full object-cover transition-transform duration-500"
            />
          </div>
          <div className="p-5 text-center">
            <p className="text-xs tracking-[0.15em] uppercase text-[#b8a898] mb-2">
              Memory {currentSlide + 1} / {memories.length}
            </p>
            <p className="font-script text-lg text-[#6d5f52]">
              {memories[currentSlide].caption}
            </p>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-0 top-1/3 -translate-x-4 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:scale-105 transition-transform"
        >
          <ChevronLeft className="w-5 h-5 text-[#8a7a6d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-0 top-1/3 translate-x-4 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:scale-105 transition-transform"
        >
          <ChevronRight className="w-5 h-5 text-[#8a7a6d]" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mb-8">
        {memories.map((_, i) => (
          <div
            key={i}
            className={`dot-indicator ${i === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(i)}
            style={{ cursor: 'pointer' }}
          />
        ))}
      </div>

      {/* CTA Button */}
      <button onClick={onNext} className="btn-pink">
        Continue
      </button>
    </PageTransition>
  );
};

// ========== PAGE 4: FLOWER WISHES ==========
const WishesPage = ({ onNext }: { onNext: () => void }) => {
  const [revealedCards, setRevealedCards] = useState<number[]>([]);

  const wishes = [
    {
      id: 0,
      title: 'The Way You Laugh',
      flower: '/flower1.png',
      message: 'your laugh is one of those sounds that just makes a room feel warmer. wishing you a year full of the kind of moments that bring it out again and again.',
      color: '#f5e6e8',
    },
    {
      id: 1,
      title: 'The Way You Show Up',
      flower: '/flower2.png',
      message: 'you remember the small things — the worry from a Tuesday, the random text on a hard day. it always feels like being seen, not just heard. wishing you the same softness back this year.',
      color: '#f5ebe6',
    },
    {
      id: 2,
      title: 'The Year Ahead',
      flower: '/flower3.png',
      message: 'may this year be kinder than the last. may every new chapter bring you good food, better naps, and people who love you the way you deserve.',
      color: '#f0e6f5',
    },
  ];

  const revealCard = (id: number) => {
    if (!revealedCards.includes(id)) {
      setRevealedCards([...revealedCards, id]);
    }
  };

  return (
    <PageTransition className="min-h-screen flex flex-col items-center relative z-10 px-4 py-12">
      {/* Badge */}
      <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm mb-6">
        <Heart className="w-3 h-3 text-[#d4899c]" fill="#d4899c" />
        <span className="text-xs tracking-[0.15em] uppercase text-[#8a7a6d]">Three Wishes</span>
      </div>

      <h1 className="font-display text-2xl md:text-3xl text-[#5a4d42] text-center mb-1 px-4">
        a tiny bouquet of birthday wishes
      </h1>
      <p className="font-script text-base text-[#a89888] mb-8 text-center">
        pick each flower — there's a little wish inside
      </p>

      {/* Flower Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl w-full mb-8">
        {wishes.map((wish) => {
          const isRevealed = revealedCards.includes(wish.id);
          return (
            <div
              key={wish.id}
              className={`flower-card p-5 ${isRevealed ? 'revealed' : ''}`}
              onClick={() => revealCard(wish.id)}
              style={{ animationDelay: `${wish.id * 0.1}s` }}
            >
              {!isRevealed ? (
                <div className="flex flex-col items-center py-4">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: wish.color }}>
                    <img src={wish.flower} alt="flower" className="w-14 h-14 object-contain" />
                  </div>
                  <p className="text-xs tracking-[0.1em] uppercase text-[#b8a898] flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Pick Me
                  </p>
                </div>
              ) : (
                <div className="animate-[slideUp_0.4s_ease-out]">
                  <p className="text-xs tracking-[0.1em] uppercase text-[#c97a8d] mb-2 flex items-center gap-1">
                    <Heart className="w-3 h-3" fill="#c97a8d" /> {wish.title}
                  </p>
                  <p className="font-script text-base text-[#6d5f52] leading-relaxed">
                    {wish.message}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Flower Pot Decoration */}
      <div className="mb-8">
        <div className="w-24 h-16 bg-gradient-to-b from-[#e8ddd0] to-[#d4c4b0] rounded-b-3xl mx-auto relative">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#d4c4b0] rounded-full" />
        </div>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mb-8">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`dot-indicator ${revealedCards.includes(i) ? 'active' : ''}`} />
        ))}
      </div>

      {/* CTA Button */}
      <button onClick={onNext} className="btn-pink">
        Open Your Letter
      </button>
    </PageTransition>
  );
};

// ========== PAGE 5: LETTER PREVIEW ==========
const LetterPreviewPage = ({ onNext }: { onNext: () => void }) => {
  return (
    <PageTransition className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
      {/* Card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 max-w-sm w-full shadow-lg text-center">
        {/* Cats icon */}
        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#f0d4c4] mx-auto mb-4">
          <img src="/cats.png" alt="Cats" className="w-full h-full object-cover" />
        </div>

        <h2 className="font-display text-2xl text-[#5a4d42] mb-1">
          happy birthday <Heart className="w-4 h-4 inline text-[#d4899c]" fill="#d4899c" />
        </h2>

        <p className="text-sm text-[#8a7a6d] leading-relaxed mb-6 mt-4">
          thank you for being you — for the patience, the late-night talks, the silly inside jokes. i hope today feels as gentle and special as you've always made my days feel.
        </p>

        <button onClick={onNext} className="btn-pink w-full">
          Read My Letter
        </button>
      </div>
    </PageTransition>
  );
};

// ========== PAGE 6: FULL LETTER ==========
const LetterPage = () => {
  return (
    <PageTransition className="min-h-screen flex flex-col items-center relative z-10 px-4 py-12">
      {/* Badge */}
      <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm mb-6">
        <Heart className="w-3 h-3 text-[#d4899c]" fill="#d4899c" />
        <span className="text-xs tracking-[0.15em] uppercase text-[#8a7a6d]">A Letter, Just For You</span>
      </div>

      {/* Letter Paper */}
      <div className="letter-paper rounded-3xl p-8 max-w-lg w-full relative">
        {/* Avatar */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-white shadow-md">
            <img src="/avatar.png" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>

        <h2 className="font-script text-3xl text-[#5a4d42] text-center mb-6">
          My Madam Jii,
        </h2>

        <div className="border-t border-dashed border-[#e8ddd0] pt-6 mb-6" />

        <div className="space-y-4 text-sm text-[#6d5f52] leading-[1.8]">
          <p>
            there's no card big enough for everything i'd like to say, so i made you a little garden — with a song, our pictures, and a few of my favourite wishes for the year ahead.
          </p>
          <p>
            thank you for the small and unseen things — the way you check in, the jokes only we get, the quiet patience when i'm being too much. i noticed. i still notice.
          </p>
          <p>
            i hope today you feel celebrated. i hope you eat something delicious that you didn't have to make, and someone tells you you're loved (you are). most of all, i hope this year ahead feels — for one whole trip around the sun — exactly the way you've always made me feel: completely, completely loved.
          </p>
        </div>

        <div className="border-t border-dashed border-[#e8ddd0] pt-6 mt-6">
          <div className="text-center">
            <Heart className="w-5 h-5 text-[#d4899c] mx-auto mb-2" fill="#d4899c" />
            <p className="font-script text-xl text-[#c97a8d] mb-1">with all my love,</p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#a89888]">— Your Friend</p>
          </div>
        </div>
      </div>

      {/* Bottom message */}
      <p className="font-script text-lg text-[#c97a8d] mt-8 text-center">
        Happy Birthday! 
      </p>
      <div className="flex items-center gap-2 mt-2 mb-8">
        <Heart className="w-4 h-4 text-[#d4899c]" fill="#d4899c" />
        <Heart className="w-5 h-5 text-[#d4899c]" fill="#d4899c" />
        <Heart className="w-4 h-4 text-[#d4899c]" fill="#d4899c" />
      </div>
    </PageTransition>
  );
};

// ========== MAIN APP ==========
function App() {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    <EnvelopePage key="envelope" onOpen={() => setCurrentPage(1)} />,
    <BirthdayCardPage key="card" onNext={() => setCurrentPage(2)} />,
    <AlbumPage key="album" onNext={() => setCurrentPage(3)} />,
    <WishesPage key="wishes" onNext={() => setCurrentPage(4)} />,
    <LetterPreviewPage key="preview" onNext={() => setCurrentPage(5)} />,
    <LetterPage key="letter" />,
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <FloatingFlowers />
      {pages[currentPage]}
    </div>
  );
}

export default App;
