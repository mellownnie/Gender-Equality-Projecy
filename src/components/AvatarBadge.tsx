import { AVATAR_OPTIONS } from '../data/genZFeaturesData';
import { NonGenderedAvatarId } from '../types';

interface AvatarBadgeProps {
  avatarId: NonGenderedAvatarId;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarBadge({ avatarId, size = 'md' }: AvatarBadgeProps) {
  const option = AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
  const dims =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';

  return (
    <div
      className={`${dims} rounded-2xl flex items-center justify-center shrink-0 border border-[#25212E]/15 dark:border-white/15`}
      style={{ backgroundColor: option.bg }}
      aria-label={`${option.label} avatar`}
    >
      <svg viewBox="0 0 32 32" className="w-3/5 h-3/5" fill="none" aria-hidden="true">
        {avatarId === 'prism' && (
          <polygon points="16,4 28,26 4,26" fill={option.accent} />
        )}
        {avatarId === 'sunburst' && (
          <>
            <circle cx="16" cy="16" r="7" fill={option.accent} />
            <rect x="14.5" y="2" width="3" height="5" rx="1.5" fill={option.accent} />
            <rect x="14.5" y="25" width="3" height="5" rx="1.5" fill={option.accent} />
            <rect x="2" y="14.5" width="5" height="3" rx="1.5" fill={option.accent} />
            <rect x="25" y="14.5" width="5" height="3" rx="1.5" fill={option.accent} />
          </>
        )}
        {avatarId === 'orbit' && (
          <>
            <circle cx="16" cy="16" r="5" fill={option.accent} />
            <ellipse
              cx="16"
              cy="16"
              rx="12"
              ry="5"
              transform="rotate(-25 16 16)"
              stroke={option.accent}
              strokeWidth="2.5"
            />
          </>
        )}
        {avatarId === 'sprout' && (
          <>
            <path
              d="M16 27V13M16 14C16 9 21 6 26 7C25 12 21 15 16 14ZM16 18C16 13 11 10 6 11C7 16 11 19 16 18Z"
              stroke={option.accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {avatarId === 'wave' && (
          <>
            <path
              d="M4 12C8 8 12 8 16 12C20 16 24 16 28 12M4 20C8 16 12 16 16 20C20 24 24 24 28 20"
              stroke={option.accent}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}
        {avatarId === 'spark' && (
          <path
            d="M16 3L19.5 12.5L29 16L19.5 19.5L16 29L12.5 19.5L3 16L12.5 12.5L16 3Z"
            fill={option.accent}
          />
        )}
      </svg>
    </div>
  );
}
