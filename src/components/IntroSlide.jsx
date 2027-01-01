import { ChevronRight, Compass, Dices, Shield, Sparkles, Sword } from 'lucide-react';
import { getPortraitUrl } from '../utils/portraitRegistry';

export default function IntroSlide({ onBegin, onOpenQuiz, onRandomize }) {
  const bannerUrl = getPortraitUrl('hero_banner');

  return (
    <section className="animate-rpg-in max-w-5xl mx-auto py-4 sm:py-8">
      <div className="rpg-panel overflow-hidden">
        <span className="rpg-corner rpg-corner-tl" />
        <span className="rpg-corner rpg-corner-tr" />
        <span className="rpg-corner rpg-corner-bl" />
        <span className="rpg-corner rpg-corner-br" />

        {/* Key Art Banner */}
        <div className="relative h-56 sm:h-80 md:h-[360px] overflow-hidden border-b-2 border-[#C9A25B] portrait-scanlines">
          {bannerUrl ? (
            <img
              src={bannerUrl}
              alt="Adventuring party standing before a floating citadel"
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#141D26] via-[#243B4A] to-[#1a1330]" />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(20, 29, 38, 0.18) 0%, rgba(20, 29, 38, 0.45) 55%, rgba(20, 29, 38, 0.96) 100%)',
            }}
          />

          {/* Floating Title Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-center">
            <span className="inline-flex items-center gap-2 font-pixel text-[0.55rem] sm:text-[0.6rem] px-3 py-1.5 bg-[#141D26]/88 border border-[#C9A25B] text-[#E6C67E] tracking-widest uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#A78BFA]" />
              D&amp;D 5e • 2024 Rules
            </span>
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#FFF4D6] tracking-wider drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
              Create Your Character
            </h1>
          </div>
        </div>

        {/* Lower Intro Copy & Call to Action */}
        <div className="p-6 sm:p-8 text-center space-y-6">
          <p className="text-sm sm:text-base text-[#D4E0E8] max-w-2xl mx-auto leading-relaxed">
            Welcome to the Dragon of Icespire Peak. This campaign offers the classic
            dungeon-crawling, tavern, and job-board experience, set around the frontier town of
            Phandalin on the Sword Coast, where a young white dragon named Cryovain has claimed
            Icespire Hold and sent local monsters and orc raiders into chaos. To begin this
            adventure, create your character. At the end, don&apos;t forget to email the details to
            your DM. (That&apos;s me, Zeek!)
          </p>

          {/* Compact Feature Pips */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left">
            <div className="rpg-panel-deep p-3.5 flex items-start gap-3">
              <Sword className="w-5 h-5 text-[#E6C67E] shrink-0 mt-0.5" />
              <div>
                <div className="font-pixel text-[0.54rem] text-[#E6C67E]">10 SPECIES</div>
                <p className="text-xs text-[#A9BCCB] mt-1">
                  All 2024 PHB species with dynamic lineage &amp; ancestry picks.
                </p>
              </div>
            </div>
            <div className="rpg-panel-deep p-3.5 flex items-start gap-3">
              <Shield className="w-5 h-5 text-[#A78BFA] shrink-0 mt-0.5" />
              <div>
                <div className="font-pixel text-[0.54rem] text-[#A78BFA]">12 CLASSES</div>
                <p className="text-xs text-[#A9BCCB] mt-1">
                  48 core 2024 subclasses filtered cleanly to your chosen hero.
                </p>
              </div>
            </div>
            <div className="rpg-panel-deep p-3.5 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5" />
              <div>
                <div className="font-pixel text-[0.54rem] text-[#34D399]">SEND TO DM</div>
                <p className="text-xs text-[#A9BCCB] mt-1">
                  Instant Discord copy &amp; pre-filled email sheet at the finish.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <div>
              <button
                type="button"
                id="btn-create-from-scratch"
                onClick={onBegin}
                className="rpg-btn-primary px-8 py-4 text-[0.72rem] sm:text-[0.78rem] animate-float-slow"
              >
                <span className="key-cap">A</span>
                <span>CREATE FROM SCRATCH</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                id="btn-intro-hero-quiz"
                onClick={onOpenQuiz}
                className="rpg-btn-arcane px-4 py-2.5 text-[0.56rem]"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>CLASS &amp; SUBCLASS QUIZ</span>
              </button>
              <button
                type="button"
                id="btn-intro-randomize"
                onClick={onRandomize}
                className="rpg-btn-secondary px-4 py-2.5 text-[0.56rem]"
              >
                <Dices className="w-3.5 h-3.5 text-[#E6C67E]" />
                <span>RANDOMIZE HERO</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
