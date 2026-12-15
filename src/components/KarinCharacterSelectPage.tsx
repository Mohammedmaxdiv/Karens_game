import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Sparkles, User, UserCog } from 'lucide-react';
import {
  KARIN_CHARACTER_PRESETS,
  type KarinCharacterPreset,
} from '../data/karinCharacters';

interface KarinCharacterSelectPageProps {
  currentCharacterName?: string;
  onConfirmCharacter: (character: KarinCharacterPreset) => void;
  onBack: () => void;
}

export function KarinCharacterSelectPage({
  currentCharacterName,
  onConfirmCharacter,
  onBack,
}: KarinCharacterSelectPageProps) {
  const initialSelected =
    KARIN_CHARACTER_PRESETS.find((c) => c.nameAr === currentCharacterName) ??
    KARIN_CHARACTER_PRESETS[0];

  const [selectedCharacter, setSelectedCharacter] =
    useState<KarinCharacterPreset>(initialSelected);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showCustomizeSoon, setShowCustomizeSoon] = useState(false);

  const handleSelectCard = (character: KarinCharacterPreset) => {
    setSelectedCharacter(character);
    setShowCustomizeSoon(false);
    setStatusMessage(null);
  };

  const handleConfirm = () => {
    setShowCustomizeSoon(false);
    onConfirmCharacter(selectedCharacter);
    setStatusMessage(`تم اختيار واعتماد الشخصية: ${selectedCharacter.nameAr}`);
  };

  const handleCustomizeClick = () => {
    setStatusMessage(null);
    setShowCustomizeSoon(true);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="my-auto flex flex-col gap-6 py-2"
    >
      {/* Top action bar inside KARIN character selection page */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4af37]/25 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-[#d4af37]">
            <span>عالم كارين</span>
            <span aria-hidden="true">·</span>
            <span className="font-display-karins tracking-[0.16em]">KARIN</span>
          </div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            اختر تصميم شخصيتك أو خصّصها
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/45 bg-[#070912]/80 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:border-[#f5d77f] hover:text-[#f5d77f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d77f] whitespace-nowrap shrink-0"
        >
          <ArrowRight className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
          <span>رجوع إلى العوالم</span>
        </button>
      </div>

      {/* Character Presets Grid - Focused purely on Character Design */}
      <section
        aria-label="تصاميم الشخصيات في عالم كارين"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {KARIN_CHARACTER_PRESETS.map((character) => {
          const isSelected = selectedCharacter.id === character.id;
          const isSavedActive = currentCharacterName === character.nameAr;
          const hasImageError = Boolean(imageErrors[character.id]);

          return (
            <button
              key={character.id}
              type="button"
              onClick={() => handleSelectCard(character)}
              aria-pressed={isSelected}
              className={`group flex flex-col overflow-hidden rounded-xl border text-right transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d77f] ${
                isSelected
                  ? 'border-[#f5d77f] bg-[#0a0d17]/92 shadow-[0_0_28px_rgba(212,175,55,0.28)] -translate-y-0.5'
                  : 'border-[#d4af37]/30 bg-[#070912]/80 hover:border-[#f5d77f]/70 hover:bg-[#0a0d17]/88 hover:-translate-y-0.5'
              }`}
            >
              {/* Full Character Art Portrait */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-[#d4af37]/20 bg-[#090c17]">
                {!hasImageError ? (
                  <img
                    src={character.imageSrc}
                    alt={character.nameAr}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrors((prev) => ({
                        ...prev,
                        [character.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0b0f1d] text-white/60">
                    <User className="h-10 w-10 text-[#d4af37]/70" aria-hidden="true" />
                    <span className="text-sm font-medium">{character.nameAr}</span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070912] via-[#070912]/20 to-transparent"
                  aria-hidden="true"
                />

                {isSavedActive && (
                  <div className="pointer-events-none absolute top-3 left-3 border-b border-[#f5d77f]/75 bg-[#05070d]/85 px-2.5 py-0.5 text-xs font-bold text-[#f5d77f]">
                    الشخصية المسجلة
                  </div>
                )}
              </div>

              {/* Character Info */}
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-white transition-colors group-hover:text-[#f5d77f]">
                      {character.nameAr}
                    </h3>
                    {character.roleAr && (
                      <span className="text-xs font-medium text-[#d4af37]">
                        {character.roleAr}
                      </span>
                    )}
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-white/75">
                    {character.description}
                  </p>
                </div>

                {/* Subtle indicator for selection status */}
                <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                  <span className="text-white/50 text-[11px]">تصميم متاح</span>
                  {isSelected ? (
                    <span className="font-semibold text-[#f5d77f] flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-[#d4af37]" aria-hidden="true" />
                      مُختارة
                    </span>
                  ) : (
                    <span className="text-white/40 group-hover:text-white/70">اضغط للاختيار</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Bottom Action Bar: Confirm Character OR Customize Character ("قريباً") */}
      <section className="flex flex-col items-center justify-between gap-4 rounded-xl border border-[#d4af37]/30 bg-[#070912]/85 p-4 sm:flex-row">
        <div className="text-center sm:text-right">
          <p className="text-sm font-medium text-white">
            الشخصية المحددة:{' '}
            <span className="font-bold text-[#f5d77f]">
              {selectedCharacter.nameAr}
            </span>
            {selectedCharacter.roleAr && (
              <>
                <span className="text-white/55"> · </span>
                <span className="text-xs text-white/75">{selectedCharacter.roleAr}</span>
              </>
            )}
          </p>

          {showCustomizeSoon ? (
            <p className="mt-1 text-sm font-bold text-[#f5d77f]">
              قريباً — محرر تخصيص الشخصية قيد التجهيز للدمج.
            </p>
          ) : statusMessage ? (
            <p className="mt-1 text-xs font-medium text-[#f5d77f]">
              {statusMessage}
            </p>
          ) : (
            <p className="mt-1 text-xs text-white/60">
              يمكنك اعتماد إحدى الشخصيات الجاهزة أو الانتظار لتخصيص شخصيتك بالكامل.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCustomizeClick}
            className="inline-flex items-center gap-2 rounded-lg border border-[#d4af37]/60 bg-transparent px-5 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:border-[#f5d77f] hover:bg-[#d4af37]/10 hover:text-[#f5d77f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5d77f] whitespace-nowrap shrink-0"
          >
            <UserCog className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
            <span>تخصيص شخصية</span>
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#f5d77f] to-[#c99b26] px-5 py-2.5 text-sm font-bold text-[#05070d] shadow-[0_0_20px_rgba(212,175,55,0.28)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>اختيار الشخصية</span>
          </button>
        </div>
      </section>
    </motion.main>
  );
}
