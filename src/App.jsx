import React, { useState, useEffect, useCallback, createContext, useContext, useReducer } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, User, Settings as SettingsIcon, Star, ArrowLeft, Plus, Check, Lock, Home, ChevronRight, RotateCcw, Pause, Trophy, Target, Zap, Clock, Award, Activity } from 'lucide-react';
import './index.css';

// Data Constants
const SKIN_TONES = ['#FFDCB1', '#E5B887', '#C69C6D', '#A67B5B', '#8B5E3C'];
const HAIR_STYLES = [
  { name: 'Short', color: '#4A3728' },
  { name: 'Curly', color: '#2D1B0E' },
  { name: 'Ponytail', color: '#8B4513' },
  { name: 'Spiky', color: '#FFD700' }
];
const OUTFITS = [
  { name: 'Explorer', colors: ['#4CAF50', '#8BC34A', '#CDDC39'] },
  { name: 'Safari', colors: ['#795548', '#A1887F', '#D7CCC8'] },
  { name: 'Adventure Hero', colors: ['#2196F3', '#64B5F6', '#90CAF9'] }
];
const HATS = [
  { name: 'None', icon: null },
  { name: 'Explorer Hat', icon: '🌿' },
  { name: 'Safari Hat', icon: '🎩' },
  { name: 'Adventure Cap', icon: '🧢' }
];

const JUNGLE_QUESTS = [
  { id: 'jungle-1', worldId: 'jungle', name: 'Practice Path', difficulty: 'beginner', duration: 60, movements: ['jump', 'duck'], obstacles: [{ type: 'log', timing: 8 }, { type: 'log', timing: 16 }, { type: 'branch', timing: 24 }], stars: [5, 10, 15] },
  { id: 'jungle-2', worldId: 'jungle', name: 'Log Jump Trail', difficulty: 'beginner', duration: 75, movements: ['jump', 'run'], obstacles: [{ type: 'log', timing: 10 }, { type: 'log', timing: 20 }, { type: 'log', timing: 30 }], stars: [8, 14, 20] },
  { id: 'jungle-3', worldId: 'jungle', name: 'Vine Duck Run', difficulty: 'explorer', duration: 90, movements: ['jump', 'duck', 'run', 'reach'], obstacles: [{ type: 'vine', timing: 12 }, { type: 'log', timing: 20 }, { type: 'vine', timing: 28 }], stars: [12, 18, 25] },
  { id: 'jungle-4', worldId: 'jungle', name: 'Banana Dash', difficulty: 'explorer', duration: 90, movements: ['jump', 'duck', 'run', 'leanLeft', 'leanRight', 'reach'], obstacles: [{ type: 'log', timing: 8 }, { type: 'vine', timing: 16 }, { type: 'log', timing: 24 }], stars: [15, 22, 30] },
  { id: 'jungle-5', worldId: 'jungle', name: 'Jungle Treasure Challenge', difficulty: 'champion', duration: 120, movements: ['jump', 'duck', 'run', 'leanLeft', 'leanRight', 'reach', 'freeze'], obstacles: [{ type: 'log', timing: 10 }, { type: 'vine', timing: 18 }, { type: 'monster', timing: 26 }], stars: [20, 30, 40] }
];

const WORLDS = [
  { id: 'jungle', name: 'Jungle Jump', theme: 'jungle', emoji: '🌴', color: '#4CAF50', quests: JUNGLE_QUESTS }
];

const DEFAULT_AVATAR = { skinTone: SKIN_TONES[0], hairStyle: 0, outfit: 0, hat: 0 };
const DEFAULT_SETTINGS = {
  soundEnabled: true,
  musicEnabled: true,
  difficulty: 'beginner',
  reducedMotion: false,
  lowStimulation: false,
  noJumpMode: false,
  seatedMode: false,
  slowReactionMode: false
};
const SAMPLE_PROFILE = {
  id: 'sample-1',
  nickname: 'Adventurer',
  avatar: DEFAULT_AVATAR,
  totalStars: 12,
  totalCoins: 150,
  completedQuests: ['jungle-1'],
  badges: ['First Jump', 'Explorer'],
  weeklyMinutes: 45,
  weeklySessions: 3
};

// Context
const AppContext = createContext();
function useApp() {
  const ctx = useContext(AppContext);
  return ctx || { state: { currentScreen: 'welcome', profile: SAMPLE_PROFILE, settings: DEFAULT_SETTINGS }, navigate: () => {}, dispatch: () => {} };
}

// Avatar Preview Component
function AvatarPreview({ avatar, size = 'md' }) {
  const outfit = OUTFITS[avatar.outfit];
  const hair = HAIR_STYLES[avatar.hairStyle];
  const hat = HATS[avatar.hat];

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full relative flex items-center justify-center`} style={{ backgroundColor: outfit.colors[0] }}>
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-3/4 h-3/4 rounded-full" style={{ backgroundColor: avatar.skinTone }} />
          <div className="absolute top-1/4 w-1/2 h-3" style={{ backgroundColor: hair.color, borderRadius: '50%' }} />
        </div>
      </div>
      {hat.icon && (
        <div className="absolute -top-2 text-2xl">{hat.icon}</div>
      )}
    </div>
  );
}

// Welcome Screen
function WelcomeScreen() {
  const { navigate } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden bg-gradient-to-b from-sky-400 via-sky-300 to-jungle-100"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div animate={{ y: [-10, 10, -10] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-20 left-10 text-6xl">🌴</motion.div>
        <motion.div animate={{ y: [10, -10, 10] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-32 right-12 text-5xl">🌿</motion.div>
        <motion.div animate={{ y: [-5, 15, -5] }} transition={{ duration: 7, repeat: Infinity }} className="absolute bottom-40 left-20 text-4xl">🍌</motion.div>
        <motion.div animate={{ y: [5, -15, 5] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-40 right-20 text-4xl">🦜</motion.div>
        <motion.div animate={{ y: [-8, 12, -8] }} transition={{ duration: 6.5, repeat: Infinity }} className="absolute bottom-32 right-16 text-3xl">🌺</motion.div>
      </div>

      {/* Logo and Title */}
      <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-8 z-10">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} className="text-8xl mb-4">🐒</motion.div>
        <h1 className="font-heading text-5xl text-white drop-shadow-lg">Fitness Quest</h1>
        <p className="text-xl text-white/90 mt-2 font-semibold">Move your body, save the day!</p>
      </motion.div>

      {/* Questy Speech Bubble */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        className="bg-white/90 backdrop-blur rounded-2xl p-4 mb-8 max-w-md shadow-xl z-10"
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">👋</span>
          <p className="text-jungle-800 font-semibold text-lg">Hi there, adventurer! I'm Questy!</p>
        </div>
      </motion.div>

      {/* Navigation Buttons */}
      <div className="flex flex-col gap-4 w-full max-w-xs z-10">
        <motion.button
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={() => navigate('profile')}
          className="bg-jungle-500 hover:bg-jungle-600 text-white font-bold text-xl py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-transform active:scale-95 hover:scale-102"
        >
          <Play size={28} />Start Quest
        </motion.button>
        <motion.button
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          onClick={() => navigate('avatar')}
          className="bg-adventure-500 hover:bg-adventure-600 text-white font-bold text-xl py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-transform active:scale-95 hover:scale-102"
        >
          <User size={28} />Choose Avatar
        </motion.button>
        <motion.button
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={() => navigate('dashboard')}
          className="bg-sky-500 hover:bg-sky-600 text-white font-bold text-xl py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-transform active:scale-95 hover:scale-102"
        >
          <SettingsIcon size={28} />Parent / Teacher
        </motion.button>
      </div>

      {/* Settings Button */}
      <motion.button
        onClick={() => navigate('settings')}
        className="absolute top-4 right-4 text-white/80 text-sm hover:text-white transition-colors bg-white/20 p-2 rounded-full"
      >
        ⚙️
      </motion.button>
    </motion.div>
  );
}

// Profile Screen
function ProfileScreen() {
  const { state, navigate } = useApp();
  const { profile } = state;
  const [nickname, setNickname] = useState(profile?.nickname || '');

  const profiles = [
    { ...SAMPLE_PROFILE, isNew: false },
    { id: 'new-1', nickname: '', avatar: DEFAULT_AVATAR, isNew: true }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col items-center p-6 bg-gradient-to-b from-sky-400 to-jungle-100"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-8">
        <motion.button onClick={() => navigate('welcome')} className="text-white bg-white/20 p-2 rounded-full">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-3xl text-white flex-1 text-center">Who's Playing?</h1>
        <div className="w-12" />
      </div>

      {/* Profile Cards */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
        {profiles.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            onClick={() => p.isNew ? navigate('avatar') : navigate('questMap')}
            className={`bg-white rounded-3xl p-6 w-full max-w-sm shadow-xl cursor-pointer hover:scale-102 transition-transform ${p.isNew ? 'border-4 border-dashed border-jungle-500' : ''}`}
          >
            <div className="flex items-center gap-4">
              <AvatarPreview avatar={p.avatar} size="lg" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-jungle-800">
                  {p.isNew ? 'New Adventure' : p.nickname}
                </h2>
                {!p.isNew && (
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="fill-yellow-400 text-yellow-400" size={20} />
                      <span className="font-semibold text-gray-600">{p.totalStars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xl">🪙</span>
                      <span className="font-semibold text-gray-600">{p.totalCoins}</span>
                    </div>
                  </div>
                )}
              </div>
              <ChevronRight className="text-gray-400" size={24} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Avatar Screen
function AvatarScreen() {
  const { state, navigate, dispatch } = useApp();
  const profile = state.profile || SAMPLE_PROFILE;
  const [avatar, setAvatar] = useState(profile.avatar);

  const updateAvatar = (key, value) => {
    setAvatar(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    dispatch({ type: 'SET_PROFILE', profile: { ...profile, avatar } });
    navigate('questMap');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6 bg-gradient-to-b from-jungle-100 to-jungle-200"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-6">
        <motion.button onClick={() => navigate('profile')} className="text-jungle-800 bg-white p-2 rounded-full">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-3xl text-jungle-800 flex-1 text-center">Create Your Avatar</h1>
        <div className="w-12" />
      </div>

      {/* Avatar Preview */}
      <div className="flex justify-center mb-6">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="bg-white rounded-3xl p-8 shadow-xl"
        >
          <AvatarPreview avatar={avatar} size="lg" />
        </motion.div>
      </div>

      {/* Customization Options */}
      <div className="flex-1 overflow-y-auto space-y-6">
        {/* Skin Tone */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-jungle-800 mb-3">Skin Tone</h3>
          <div className="flex gap-3 justify-center">
            {SKIN_TONES.map((tone, i) => (
              <motion.button
                key={tone}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateAvatar('skinTone', tone)}
                className={`w-12 h-12 rounded-full border-4 ${avatar.skinTone === tone ? 'border-jungle-500 ring-4 ring-adventure-500' : 'border-transparent'}`}
                style={{ backgroundColor: tone }}
              />
            ))}
          </div>
        </div>

        {/* Hair Style */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-jungle-800 mb-3">Hair Style</h3>
          <div className="flex gap-3 justify-center flex-wrap">
            {HAIR_STYLES.map((hair, i) => (
              <motion.button
                key={hair.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateAvatar('hairStyle', i)}
                className={`px-4 py-2 rounded-xl font-semibold ${avatar.hairStyle === i ? 'bg-jungle-500 text-white' : 'bg-gray-100 text-gray-700'}`}
              >
                {hair.name}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Outfit */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-jungle-800 mb-3">Outfit</h3>
          <div className="flex gap-3 justify-center flex-wrap">
            {OUTFITS.map((outfit, i) => (
              <motion.button
                key={outfit.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateAvatar('outfit', i)}
                className={`px-4 py-2 rounded-xl font-semibold ${avatar.outfit === i ? 'bg-jungle-500 text-white' : 'bg-gray-100 text-gray-700'}`}
              >
                {outfit.name}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Hat */}
        <div className="bg-white rounded-2xl p-4 shadow-lg">
          <h3 className="text-lg font-bold text-jungle-800 mb-3">Hat</h3>
          <div className="flex gap-3 justify-center flex-wrap">
            {HATS.map((hat, i) => (
              <motion.button
                key={hat.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => updateAvatar('hat', i)}
                className={`px-4 py-2 rounded-xl font-semibold ${avatar.hat === i ? 'bg-jungle-500 text-white' : 'bg-gray-100 text-gray-700'}`}
              >
                {hat.icon || 'None'}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleSave}
        className="bg-jungle-500 hover:bg-jungle-600 text-white font-bold text-xl py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-3 w-full mt-4"
      >
        <Check size={24} />Save & Play
      </motion.button>
    </motion.div>
  );
}

// Quest Map Screen
function QuestMapScreen() {
  const { state, navigate } = useApp();
  const profile = state.profile || SAMPLE_PROFILE;

  const world = WORLDS[0];
  const completedIds = profile.completedQuests || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6 bg-gradient-to-b from-jungle-100 to-jungle-200"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-6">
        <motion.button onClick={() => navigate('profile')} className="text-jungle-800 bg-white p-2 rounded-full">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-3xl text-jungle-800 flex-1 text-center">Choose Your Quest</h1>
        <div className="w-12" />
      </div>

      {/* World Title */}
      <div className="text-center mb-6">
        <span className="text-5xl">{world.emoji}</span>
        <h2 className="font-heading text-2xl text-jungle-800">{world.name}</h2>
      </div>

      {/* Quest List */}
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-4">
          {world.quests.map((quest, i) => {
            const isCompleted = completedIds.includes(quest.id);
            const isLocked = i > 0 && !completedIds.includes(world.quests[i - 1].id);

            return (
              <motion.div
                key={quest.id}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => !isLocked && navigate('cameraSetup', { questId: quest.id })}
                className={`bg-white rounded-2xl p-4 shadow-lg ${isLocked ? 'opacity-50' : 'cursor-pointer hover:scale-102'}`}
              >
                <div className="flex items-center gap-4">
                  {/* Quest Number */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${isLocked ? 'bg-gray-300 text-gray-500' : isCompleted ? 'bg-jungle-500 text-white' : 'bg-adventure-500 text-white'}`}>
                    {isLocked ? <Lock size={20} /> : isCompleted ? <Check size={24} /> : i + 1}
                  </div>

                  {/* Quest Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-jungle-800">{quest.name}</h3>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-sm text-gray-500 capitalize">{quest.difficulty}</span>
                      <span className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock size={14} /> {quest.duration}s
                      </span>
                      {isCompleted && (
                        <span className="flex items-center gap-1 text-sm text-jungle-600">
                          <Star className="fill-yellow-400 text-yellow-400" size={14} /> {quest.stars[0]}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-1 mt-2">
                      {quest.movements.slice(0, 4).map(m => (
                        <span key={m} className="bg-jungle-50 text-jungle-700 text-xs px-2 py-1 rounded-full">{m}</span>
                      ))}
                    </div>
                  </div>

                  <ChevronRight className="text-gray-400" size={24} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// Camera Setup Screen
function CameraSetupScreen() {
  const { state, navigate } = useApp();
  const questId = state.navigationParams?.questId;
  const quest = JUNGLE_QUESTS.find(q => q.id === questId) || JUNGLE_QUESTS[0];
  const [checked, setChecked] = useState({ camera: false, space: false, movement: false });

  const allChecked = checked.camera && checked.space && checked.movement;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6 bg-gradient-to-b from-sky-400 to-sky-50"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-8">
        <motion.button onClick={() => navigate('questMap')} className="text-white bg-white/20 p-2 rounded-full">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-3xl text-white flex-1 text-center">Safety First!</h1>
        <div className="w-12" />
      </div>

      {/* Checklist */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6">
        {[
          { key: 'camera', text: 'Camera is positioned to see me clearly', emoji: '📷' },
          { key: 'space', text: 'I have enough space to move around', emoji: '🧘' },
          { key: 'movement', text: 'I understand to move safely', emoji: '🏃' }
        ].map((item, i) => (
          <motion.div
            key={item.key}
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            onClick={() => setChecked(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
            className={`bg-white rounded-2xl p-5 w-full max-w-md shadow-xl cursor-pointer flex items-center gap-4 ${checked[item.key] ? 'border-4 border-jungle-500' : ''}`}
          >
            <span className="text-4xl">{item.emoji}</span>
            <p className="text-lg font-semibold text-jungle-800 flex-1">{item.text}</p>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${checked[item.key] ? 'bg-jungle-500' : 'bg-gray-200'}`}>
              {checked[item.key] && <Check className="text-white" size={20} />}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Start Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('tutorial', { questId })}
        disabled={!allChecked}
        className={`font-bold text-xl py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-3 w-full ${allChecked ? 'bg-jungle-500 hover:bg-jungle-600 text-white' : 'bg-gray-300 text-gray-500'}`}
      >
        {allChecked ? <Play size={24} /> : <Lock size={24} />}
        {allChecked ? 'Start Quest!' : 'Complete Checklist'}
      </motion.button>
    </motion.div>
  );
}

// Tutorial Screen
function TutorialScreen() {
  const { state, navigate } = useApp();
  const questId = state.navigationParams?.questId;
  const quest = JUNGLE_QUESTS.find(q => q.id === questId) || JUNGLE_QUESTS[0];

  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);

  const movements = [
    { name: 'Jump', action: 'ArrowUp', emoji: '⬆️', color: 'bg-sky-500' },
    { name: 'Duck', action: 'ArrowDown', emoji: '⬇️', color: 'bg-adventure-500' },
    { name: 'Run', action: 'Space', emoji: '🏃', color: 'bg-jungle-500' },
    { name: 'Lean Left', action: '←', emoji: '👈', color: 'bg-purple-500' },
    { name: 'Lean Right', action: '→', emoji: '👉', color: 'bg-pink-500' },
    { name: 'Reach', action: '↑↑', emoji: '🙆', color: 'bg-orange-500' },
    { name: 'Freeze', action: 'Shift', emoji: '❄️', color: 'bg-blue-500' }
  ];

  const selectedMovements = quest.movements.map(m => movements.find(mv => mv.name.toLowerCase().includes(m.toLowerCase())) || movements[0]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key === ' ' ? 'Space' : e.key;
      const expected = selectedMovements[currentStep]?.action;
      if (key === expected) {
        setScore(prev => prev + 10);
        setCurrentStep(prev => Math.min(prev + 1, selectedMovements.length - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep, selectedMovements]);

  const isComplete = currentStep >= selectedMovements.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6 bg-gradient-to-b from-jungle-100 to-jungle-200"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-4">
        <motion.button onClick={() => navigate('cameraSetup')} className="text-jungle-800 bg-white p-2 rounded-full">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-2xl text-jungle-800 flex-1 text-center">Practice Moves</h1>
        <div className="text-jungle-600 font-bold">Score: {score}</div>
      </div>

      {/* Progress */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
        <motion.div
          className="bg-jungle-500 h-3 rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${(currentStep / (selectedMovements.length - 1)) * 100}%` }}
        />
      </div>

      {/* Current Movement */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {currentStep < selectedMovements.length ? (
          <>
            <motion.div
              key={currentStep}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`w-48 h-48 rounded-full flex items-center justify-center ${selectedMovements[currentStep].color}`}
            >
              <span className="text-7xl">{selectedMovements[currentStep].emoji}</span>
            </motion.div>
            <h2 className="font-heading text-4xl text-jungle-800 mt-6">{selectedMovements[currentStep].name}</h2>
            <p className="text-2xl text-gray-500 mt-2">Press: {selectedMovements[currentStep].action}</p>
          </>
        ) : (
          <div className="text-center">
            <span className="text-6xl">🎉</span>
            <h2 className="font-heading text-3xl text-jungle-800 mt-4">Great Practice!</h2>
            <p className="text-xl text-gray-500 mt-2">You're ready for the quest!</p>
          </div>
        )}
      </div>

      {/* Start Game Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('gameplay', { questId })}
        className="bg-jungle-500 hover:bg-jungle-600 text-white font-bold text-xl py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-3 w-full"
      >
        <Play size={24} />{isComplete ? 'Start Quest!' : 'Skip to Quest'}
      </motion.button>
    </motion.div>
  );
}

// Gameplay Screen
function GameplayScreen() {
  const { state, navigate } = useApp();
  const questId = state.navigationParams?.questId;
  const quest = JUNGLE_QUESTS.find(q => q.id === questId) || JUNGLE_QUESTS[0];
  const profile = state.profile || SAMPLE_PROFILE;

  const [gameState, setGameState] = useState('playing'); // playing, paused, completed
  const [avatarY, setAvatarY] = useState(0);
  const [isDucking, setIsDucking] = useState(false);
  const [obstacles, setObstacles] = useState([]);
  const [coins, setCoins] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(quest.duration);
  const [isRunning, setIsRunning] = useState(false);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          setGameState('completed');
          return 0;
        }
        return prev - 1;
      });

      // Update obstacles position
      setObstacles(prev => prev.map(o => ({ ...o, x: o.x - 5 })).filter(o => o.x > -100));
      setCoins(prev => prev.map(c => ({ ...c, x: c.x - 5 })).filter(c => c.x > -100));
    }, 100);

    return () => clearInterval(timer);
  }, [gameState]);

  // Spawn obstacles
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnTimer = setInterval(() => {
      const obstacleTypes = ['log', 'vine', 'branch', 'monster'];
      const type = obstacleTypes[Math.floor(Math.random() * obstacleTypes.length)];
      const y = type === 'vine' ? -50 : 0;

      setObstacles(prev => [...prev, { id: Date.now(), type, x: 100, y }]);

      if (Math.random() > 0.5) {
        setCoins(prev => [...prev, { id: Date.now() + 1, x: 100 + Math.random() * 50 }]);
      }
    }, 2000);

    return () => clearInterval(spawnTimer);
  }, [gameState]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing') return;

      switch(e.key) {
        case 'ArrowUp':
          setAvatarY(prev => Math.min(prev + 20, 50));
          break;
        case 'ArrowDown':
          setIsDucking(true);
          setTimeout(() => setIsDucking(false), 500);
          break;
        case ' ':
          setIsRunning(true);
          setTimeout(() => setIsRunning(false), 300);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  // Collect coins
  useEffect(() => {
    coins.forEach(coin => {
      if (coin.x < 30 && coin.x > 10) {
        setCoins(prev => prev.filter(c => c.id !== coin.id));
        setScore(prev => prev + 5);
      }
    });
  }, [coins]);

  if (gameState === 'completed') {
    const earnedStars = Math.min(3, Math.floor(score / 20));
    const earnedCoins = score * 2;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-jungle-100 to-jungle-200"
      >
        <span className="text-8xl mb-4">🏆</span>
        <h1 className="font-heading text-4xl text-jungle-800 mb-2">Quest Complete!</h1>
        <p className="text-2xl text-gray-600 mb-8">{quest.name}</p>

        <div className="flex gap-4 mb-8">
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.2 }}
              className={`w-16 h-16 rounded-full flex items-center justify-center ${i <= earnedStars ? 'bg-yellow-400' : 'bg-gray-200'}`}
            >
              <Star className={i <= earnedStars ? 'text-yellow-600' : 'text-gray-400'} size={32} fill={i <= earnedStars ? 'currentColor' : 'none'} />
            </motion.div>
          ))}
        </div>

        <div className="flex gap-6 mb-8">
          <div className="text-center">
            <p className="text-3xl font-bold text-jungle-600">{earnedStars}</p>
            <p className="text-sm text-gray-500">Stars</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-adventure-500">🪙 {earnedCoins}</p>
            <p className="text-sm text-gray-500">Coins</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-sky-500">{score}</p>
            <p className="text-sm text-gray-500">Score</p>
          </div>
        </div>

        <div className="flex gap-4 w-full max-w-xs">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('questMap')}
            className="flex-1 bg-jungle-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2"
          >
            <Home size={20} />Quest Map
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setGameState('playing');
              setScore(0);
              setTimeLeft(quest.duration);
              setObstacles([]);
              setCoins([]);
            }}
            className="flex-1 bg-adventure-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} />Play Again
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col bg-gradient-to-b from-sky-300 to-jungle-100 relative overflow-hidden"
    >
      {/* HUD */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
        <div className="bg-white/80 backdrop-blur rounded-xl px-4 py-2 flex items-center gap-2">
          <span className="text-2xl font-bold text-jungle-600">🪙 {score}</span>
        </div>
        <div className="bg-white/80 backdrop-blur rounded-xl px-4 py-2 flex items-center gap-2">
          <Clock className="text-adventure-500" size={20} />
          <span className="text-xl font-bold text-adventure-600">{timeLeft}s</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setGameState('paused')}
          className="bg-white/80 backdrop-blur rounded-xl p-2"
        >
          <Pause className="text-gray-600" size={24} />
        </motion.button>
      </div>

      {/* Game World */}
      <div className="flex-1 relative">
        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-jungle-600 to-jungle-500">
          <div className="absolute top-0 left-0 right-0 h-4 bg-jungle-400" />
        </div>

        {/* Avatar */}
        <motion.div
          animate={{
            y: avatarY,
            scaleY: isDucking ? 0.5 : 1
          }}
          className="absolute bottom-24 left-20"
        >
          <AvatarPreview avatar={profile.avatar} size="md" />
        </motion.div>

        {/* Obstacles */}
        {obstacles.map(obs => (
          <div
            key={obs.id}
            className="absolute bottom-24"
            style={{ left: `${obs.x}%` }}
          >
            {obs.type === 'log' && <span className="text-5xl">🪵</span>}
            {obs.type === 'vine' && <span className="text-5xl" style={{ transform: `translateY(${obs.y}px)` }}>🌿</span>}
            {obs.type === 'branch' && <span className="text-5xl">🌳</span>}
            {obs.type === 'monster' && <span className="text-5xl">👹</span>}
          </div>
        ))}

        {/* Coins */}
        {coins.map(coin => (
          <div
            key={coin.id}
            className="absolute bottom-40"
            style={{ left: `${coin.x}%` }}
          >
            <span className="text-3xl">🪙</span>
          </div>
        ))}
      </div>

      {/* Controls Hint */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2">
        <div className="bg-black/50 backdrop-blur rounded-full px-4 py-2 flex gap-2">
          {['⬆️ Jump', '⬇️ Duck', '🏃 Run'].map(c => (
            <span key={c} className="text-white text-sm">{c}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Dashboard Screen
function DashboardScreen() {
  const { state, navigate } = useApp();
  const profile = state.profile || SAMPLE_PROFILE;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6 bg-gradient-to-b from-sky-400 to-sky-50"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-8">
        <motion.button onClick={() => navigate('welcome')} className="text-white bg-white/20 p-2 rounded-full">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-3xl text-white flex-1 text-center">Parent / Teacher Dashboard</h1>
        <div className="w-12" />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="text-jungle-500" size={20} />
            <span className="text-sm text-gray-500">This Week</span>
          </div>
          <p className="text-3xl font-bold text-jungle-800">{profile.weeklyMinutes} min</p>
          <p className="text-xs text-gray-400">{profile.weeklySessions} sessions</p>
        </motion.div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="text-adventure-500" size={20} />
            <span className="text-sm text-gray-500">Total Stars</span>
          </div>
          <p className="text-3xl font-bold text-adventure-600">{profile.totalStars}</p>
          <p className="text-xs text-gray-400">{profile.completedQuests?.length || 0} quests completed</p>
        </motion.div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Award className="text-sky-500" size={20} />
            <span className="text-sm text-gray-500">Badges Earned</span>
          </div>
          <p className="text-3xl font-bold text-sky-600">{profile.badges?.length || 0}</p>
          <p className="text-xs text-gray-400">{profile.badges?.join(', ') || 'None yet'}</p>
        </motion.div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl p-4 shadow-lg">
          <div className="flex items-center gap-2 mb-2">
            <Star className="text-yellow-400" size={20} />
            <span className="text-sm text-gray-500">Coins Earned</span>
          </div>
          <p className="text-3xl font-bold text-yellow-600">{profile.totalCoins}</p>
          <p className="text-xs text-gray-400">Total collected</p>
        </motion.div>
      </div>

      {/* Progress Chart Placeholder */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl p-4 shadow-lg flex-1">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Weekly Activity</h3>
        <div className="flex items-end justify-around h-32 gap-2">
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="w-8 bg-gradient-to-t from-jungle-500 to-jungle-300 rounded-t-lg"
            />
          ))}
        </div>
        <div className="flex justify-around mt-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
            <span key={d} className="text-xs text-gray-500">{d}</span>
          ))}
        </div>
      </motion.div>

      {/* Settings Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('settings')}
        className="mt-4 bg-white text-jungle-600 font-semibold py-3 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2"
      >
        <SettingsIcon size={20} />Accessibility Settings
      </motion.button>
    </motion.div>
  );
}

// Settings Screen
function SettingsScreen() {
  const { state, navigate, dispatch } = useApp();
  const settings = state.settings || DEFAULT_SETTINGS;
  const [localSettings, setLocalSettings] = useState(settings);

  const toggleSetting = (key) => {
    const newSettings = { ...localSettings, [key]: !localSettings[key] };
    setLocalSettings(newSettings);
    dispatch({ type: 'SET_SETTINGS', settings: newSettings });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col p-6 bg-gradient-to-b from-gray-100 to-gray-200"
    >
      {/* Header */}
      <div className="w-full flex items-center mb-6">
        <motion.button onClick={() => navigate('welcome')} className="text-gray-700 bg-white p-2 rounded-full shadow">
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="font-heading text-3xl text-gray-800 flex-1 text-center">Settings</h1>
        <div className="w-12" />
      </div>

      {/* Settings List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {/* Audio */}
        <div className="bg-white rounded-2xl p-4 shadow">
          <h3 className="text-lg font-bold text-gray-700 mb-3">Audio</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Sound Effects</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('soundEnabled')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.soundEnabled ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.soundEnabled ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Music</span>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('musicEnabled')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.musicEnabled ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.musicEnabled ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Accessibility */}
        <div className="bg-white rounded-2xl p-4 shadow">
          <h3 className="text-lg font-bold text-gray-700 mb-3">Accessibility</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gray-600">Reduced Motion</span>
                <p className="text-xs text-gray-400">Minimize animations</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('reducedMotion')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.reducedMotion ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.reducedMotion ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gray-600">Low Stimulation Mode</span>
                <p className="text-xs text-gray-400">Reduce visual complexity</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('lowStimulation')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.lowStimulation ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.lowStimulation ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Movement Modes */}
        <div className="bg-white rounded-2xl p-4 shadow">
          <h3 className="text-lg font-bold text-gray-700 mb-3">Movement Modes</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gray-600">No Jump Mode</span>
                <p className="text-xs text-gray-400">Alternative movements only</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('noJumpMode')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.noJumpMode ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.noJumpMode ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gray-600">Seated Mode</span>
                <p className="text-xs text-gray-400">For wheelchair users</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('seatedMode')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.seatedMode ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.seatedMode ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gray-600">Slow Reaction Mode</span>
                <p className="text-xs text-gray-400">More time to react</p>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleSetting('slowReactionMode')}
                className={`w-12 h-7 rounded-full p-1 flex items-center ${localSettings.slowReactionMode ? 'bg-jungle-500' : 'bg-gray-300'}`}
              >
                <motion.div
                  animate={{ x: localSettings.slowReactionMode ? 20 : 0 }}
                  className="w-5 h-5 bg-white rounded-full shadow"
                />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Difficulty */}
        <div className="bg-white rounded-2xl p-4 shadow">
          <h3 className="text-lg font-bold text-gray-700 mb-3">Difficulty</h3>
          <div className="flex gap-2">
            {['beginner', 'explorer', 'champion'].map(diff => (
              <motion.button
                key={diff}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const newSettings = { ...localSettings, difficulty: diff };
                  setLocalSettings(newSettings);
                  dispatch({ type: 'SET_SETTINGS', settings: newSettings });
                }}
                className={`flex-1 py-2 px-4 rounded-xl font-semibold capitalize ${localSettings.difficulty === diff ? 'bg-jungle-500 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                {diff}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Main App with Navigation
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [profile, setProfile] = useState(SAMPLE_PROFILE);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [navigationParams, setNavigationParams] = useState(null);

  const navigate = useCallback((screen, params) => {
    setCurrentScreen(screen);
    if (params) setNavigationParams(params);
  }, []);

  const dispatch = useCallback((action) => {
    switch (action.type) {
      case 'SET_PROFILE':
        setProfile(action.profile);
        break;
      case 'SET_SETTINGS':
        setSettings(action.settings);
        break;
    }
  }, []);

  const state = { currentScreen, profile, settings, navigationParams };

  const screens = {
    welcome: WelcomeScreen,
    profile: ProfileScreen,
    avatar: AvatarScreen,
    questMap: QuestMapScreen,
    cameraSetup: CameraSetupScreen,
    tutorial: TutorialScreen,
    gameplay: GameplayScreen,
    dashboard: DashboardScreen,
    settings: SettingsScreen
  };

  const ScreenComponent = screens[currentScreen] || WelcomeScreen;

  return (
    <AppContext.Provider value={{ state, navigate, dispatch }}>
      <AnimatePresence mode="wait">
        <ScreenComponent key={currentScreen} />
      </AnimatePresence>
    </AppContext.Provider>
  );
}