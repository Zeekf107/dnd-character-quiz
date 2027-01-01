import { BookOpen, Music, Sparkles, Swords, VolumeX } from 'lucide-react';
import { STEP_META, SLIDE_IDS } from '../data/dndData';

export default function TopHudBar({
  currentSlide,
  maxReachedIndex,
  onJumpToSlide,
  onOpenStatsGuide,
  onOpenActionsGuide,
  isMusicPlaying,
  onToggleMusic,
}) {
  const currentIndex = STEP_META.findIndex((s) => s.id === currentSlide);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#8A6C36]/80 bg-[#101820]/92 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onJumpToSlide(SLIDE_IDS.INTRO)}
          className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
          title="Return to Title Screen"
        >
          <span className="w-8 h-8 flex items-center justify-center border-2 border-[#C9A25B] bg-[#243B4A] group-hover:border-[#E6C67E] transition-colors">
            <Sparkles className="w-4 h-4 text-[#E6C67E]" />
          </span>
          <div className="hidden sm:block leading-none">
            <div className="font-display text-sm font-bold text-[#E6C67E] tracking-wide">
              Chronicles of the Realm
            </div>
            <div className="font-pixel text-[0.46rem] text-[#9EB3C2] mt-1 tracking-wider">
              D&amp;D 5E • 2024 CREATOR
            </div>
          </div>
        </button>

        {/* Step Breadcrumbs (desktop / tablet) */}
        <nav
          aria-label="Character creation progress"
          className="hidden xl:flex items-center gap-0.5"
        >
          {STEP_META.slice(1).map((step, idx) => {
            const realIndex = idx + 1;
            const isCurrent = step.id === currentSlide;
            const isUnlocked = realIndex <= maxReachedIndex;

            return (
              <div key={step.id} className="flex items-center">
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && onJumpToSlide(step.id)}
                  className={`px-1.5 py-1 text-[0.44rem] font-pixel transition-all border ${
                    isCurrent
                      ? 'bg-[#8B5CF6]/30 border-[#E6C67E] text-[#FFF8E7] shadow-[0_0_10px_rgba(139,92,246,0.35)]'
                      : isUnlocked
                        ? 'bg-[#1B2C38] border-[#8A6C36]/70 text-[#E6C67E] hover:border-[#E6C67E] cursor-pointer'
                        : 'bg-[#141D26]/60 border-[#2C4759]/70 text-[#5C7385] cursor-not-allowed'
                  }`}
                >
                  {step.short} {step.label.toUpperCase()}
                </button>
                {idx < STEP_META.length - 2 && (
                  <span className="w-1.5 h-[2px] bg-[#8A6C36]/40 mx-0.5" />
                )}
              </div>
            );
          })}
        </nav>

        {/* Compact mobile/tablet progress badge */}
        {currentSlide !== SLIDE_IDS.INTRO && (
          <div className="xl:hidden font-pixel text-[0.52rem] text-[#E6C67E] bg-[#1B2C38] border border-[#8A6C36] px-2.5 py-1.5">
            STEP {STEP_META[currentIndex]?.short || '01'}/10
          </div>
        )}

        {/* Right HUD controls: Music Toggle + Ability Scores Guide */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="btn-toggle-music"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Mute background music' : 'Play background music'}
            title={
              isMusicPlaying
                ? 'Music: ON — Above the Kingdom Spire (click to mute)'
                : 'Music: OFF — Above the Kingdom Spire (click to play)'
            }
            className={`relative flex items-center justify-center w-9 h-9 border-2 transition-all cursor-pointer ${
              isMusicPlaying
                ? 'bg-[#243B4A] border-[#E6C67E] text-[#E6C67E] shadow-[0_0_14px_rgba(201,162,91,0.35)]'
                : 'bg-[#141D26] border-[#8A6C36]/70 text-[#7E96A7] hover:border-[#C9A25B] hover:text-[#E6C67E]'
            }`}
          >
            {isMusicPlaying ? (
              <Music className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenActionsGuide}
            id="btn-open-actions-guide"
            className="rpg-btn-secondary px-2.5 sm:px-3 py-2 text-[0.52rem] sm:text-[0.56rem] shrink-0"
          >
            <Swords className="w-3.5 h-3.5 text-[#E6C67E] shrink-0" />
            <span className="hidden sm:inline">ACTIONS</span>
          </button>

          <button
            type="button"
            onClick={onOpenStatsGuide}
            id="btn-open-stats-guide"
            className="rpg-btn-arcane px-2.5 sm:px-3 py-2 text-[0.52rem] sm:text-[0.56rem] shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">STATS GUIDE</span>
            <span className="sm:hidden">STATS</span>
          </button>
        </div>
      </div>
    </header>
  );
}
