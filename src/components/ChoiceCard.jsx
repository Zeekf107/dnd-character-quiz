import { Check } from 'lucide-react';
import PortraitFrame from './PortraitFrame';
import { StatLinksGroup } from './StatLinks';

export default function ChoiceCard({
  item,
  isSelected = false,
  fallbackPortraitKey,
  showPortrait = true,
  onSelect,
  onStatClick,
  metaLine,
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className={`rpg-card group text-left p-3 sm:p-3.5 flex flex-col h-full cursor-pointer ${
        isSelected ? 'rpg-card-selected' : ''
      }`}
    >
      {/* Active selection check badge */}
      {isSelected && (
        <span className="absolute -top-2.5 -right-2.5 z-10 w-6 h-6 flex items-center justify-center bg-[#C9A25B] border-2 border-[#FFF0C2] text-[#141D26] shadow-md">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </span>
      )}

      {showPortrait && (
        <div className="mb-3">
          <PortraitFrame
            portraitKey={item.portraitKey}
            fallbackPortraitKey={fallbackPortraitKey}
            icon={item.icon}
            accent={item.accent || '#C9A25B'}
            label={item.tag || item.name}
            alt={`${item.name} portrait`}
            compact={false}
          />
        </div>
      )}

      {/* Tag strip */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        {item.tag && (
          <span
            className="font-pixel text-[0.5rem] px-1.5 py-0.5 border bg-[#101820]/85 uppercase tracking-wider truncate"
            style={{
              borderColor: `${item.accent || '#C9A25B'}aa`,
              color: item.accent || '#E6C67E',
            }}
          >
            {item.tag}
          </span>
        )}
        {item.hitDie && (
          <span className="font-pixel text-[0.5rem] text-[#A78BFA] shrink-0">{item.hitDie}</span>
        )}
      </div>

      {/* Title */}
      <h3 className="font-display text-base sm:text-lg font-bold text-[#F1ECE1] group-hover:text-[#E6C67E] transition-colors leading-snug">
        {item.name}
      </h3>

      {metaLine && (
        <div className="mt-1 font-pixel text-[0.48rem] text-[#A78BFA] uppercase tracking-wide leading-relaxed">
          {metaLine}
        </div>
      )}

      {/* Primary Stat chip right next to / above the mini-description */}
      {item.primaryStat && (
        <div className="mt-2 flex items-center gap-1.5 flex-wrap">
          <span className="font-pixel text-[0.44rem] text-[#9EB3C2] uppercase">PRIMARY:</span>
          <StatLinksGroup
            statString={item.primaryStat}
            onStatClick={onStatClick}
            compact
          />
        </div>
      )}

      {/* Short summary */}
      <p className="mt-1.5 text-xs text-[#B8C9D6] leading-relaxed flex-1">
        {item.summary}
      </p>

      {/* Bottom hover prompt */}
      <div className="mt-3 pt-2 border-t border-[#2C4759]/80 flex items-center justify-between">
        <span className="font-pixel text-[0.48rem] text-[#8FA7B8] group-hover:text-[#E6C67E] transition-colors">
          {isSelected ? 'SELECTED • INSPECT' : 'CLICK TO INSPECT'}
        </span>
        <span className="font-pixel text-[0.5rem] text-[#C9A25B] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
          ▸
        </span>
      </div>
    </div>
  );
}
