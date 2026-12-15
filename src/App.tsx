import { useState } from 'react';
import { motion } from 'motion/react';
import { WorldCard } from './components/WorldCard';
import { KarinCharacterSelectPage } from './components/KarinCharacterSelectPage';
import {
  COVER_BACKGROUND_IMAGE,
  WORLDS,
  loadWorldProfiles,
  saveWorldProfile,
  type WorldItem,
} from './data/worlds';
import type { KarinCharacterPreset } from './data/karinCharacters';

type ActiveScreen = 'worlds' | 'karin_characters';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('worlds');
  const [selectedWorld, setSelectedWorld] = useState<WorldItem | null>(null);
  const [profiles, setProfiles] = useState(() => loadWorldProfiles());
  const [bgError, setBgError] = useState(false);

  const handleSelectWorld = (world: WorldItem) => {
    setSelectedWorld(world);
    if (world.id === 'karin') {
      setActiveScreen('karin_characters');
    }
  };

  const handleConfirmKarinCharacter = (character: KarinCharacterPreset) => {
    const updated = saveWorldProfile('karin', character.nameAr);
    setProfiles(updated);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#05070d] text-white">
      {/* Cover background: blue planet + moon with ultra-faint violet halo */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        {!bgError ? (
          <img
            src={COVER_BACKGROUND_IMAGE}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_70%_40%,#172a57_0%,#090e1d_45%,#05070d_100%)]" />
        )}

        {/* Dark semi-transparent scrim so typography remains crisp */}
        <div className="absolute inset-0 bg-[#05070d]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070d]/70 via-[#05070d]/35 to-[#05070d]/90" />
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Header: Glowing Golden KARINS Title */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center pt-2 pb-6 text-center"
        >
          <h1
            dir="ltr"
            className="font-display-karins karins-title-glow text-5xl font-extrabold tracking-[0.22em] sm:text-6xl lg:text-7xl"
          >
            KARINS
          </h1>
          <div
            className="mt-3 h-px w-40 bg-gradient-to-r from-transparent via-[#d4af37]/80 to-transparent"
            aria-hidden="true"
          />
          {activeScreen === 'worlds' && (
            <p className="mt-3 text-sm font-medium text-white/80 sm:text-base">
              اختر العالم الذي تريد دخوله
            </p>
          )}
        </motion.header>

        {/* Center Content: Worlds Grid OR Full-Page KARIN Character Selection */}
        {activeScreen === 'worlds' ? (
          <main className="my-auto py-2">
            <motion.section
              aria-label="قائمة العوالم"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {WORLDS.map((world) => (
                <WorldCard
                  key={world.id}
                  world={world}
                  characterName={profiles[world.id]}
                  isSelected={selectedWorld?.id === world.id}
                  onSelect={handleSelectWorld}
                />
              ))}
            </motion.section>

            {/* Subtle inline selection feedback on the same screen */}
            <div className="mt-5 flex min-h-7 items-center justify-center text-center text-sm">
              {selectedWorld ? (
                <p className="text-white/90">
                  <span className="text-white/65">العالم المختار: </span>
                  <span className="font-bold text-[#f5d77f]">
                    {selectedWorld.nameAr}
                    {selectedWorld.nameEn ? ` (${selectedWorld.nameEn})` : ''}
                  </span>
                  {selectedWorld.status === 'coming_soon' && (
                    <span className="text-white/65"> — قريباً</span>
                  )}
                </p>
              ) : (
                <p className="text-xs text-white/55">
                  اضغط على عالم كارين لفتح صفحة اختيار الشخصية
                </p>
              )}
            </div>
          </main>
        ) : (
          <KarinCharacterSelectPage
            currentCharacterName={profiles.karin}
            onConfirmCharacter={handleConfirmKarinCharacter}
            onBack={() => setActiveScreen('worlds')}
          />
        )}

        {/* Bottom Footer: Designers & Developers Section */}
        <footer className="mt-6 border-t border-[#d4af37]/25 pt-4 pb-1">
          <div className="flex flex-col items-center justify-center gap-1.5 text-center sm:flex-row sm:gap-4">
            <span className="text-xs font-bold tracking-wide text-[#d4af37]">
              قسم المصممين والمطورين
            </span>
            <span className="hidden text-white/35 sm:inline" aria-hidden="true">
              ·
            </span>
            <div className="flex items-center gap-3 text-sm font-medium text-white/90">
              <span>محمد عاصم</span>
              <span className="text-[#d4af37]/70" aria-hidden="true">
                ·
              </span>
              <span>عبدالرحمن محمد</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
