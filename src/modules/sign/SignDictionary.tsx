import React, { useState } from 'react';
import { 
  Search, 
  BookOpen, 
  ArrowRight, 
  Volume2, 
  HelpCircle,
  Check 
} from 'lucide-react';
import { ISL_SUPPORTED_GESTURES } from './SignGestureData';
import { SignGesture } from '../../types';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { useAccessibility } from '../../context/AccessibilityContext';
import { sound } from '../../utils/soundEffects';

export const SignDictionary: React.FC = () => {
  const { speakText } = useAccessibility();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGesture, setSelectedGesture] = useState<SignGesture | null>(ISL_SUPPORTED_GESTURES[0]);

  const categories = ['All', 'Number', 'Letter', 'Greeting', 'Response', 'Action'];

  const filtered = ISL_SUPPORTED_GESTURES.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleSelect = (g: SignGesture) => {
    setSelectedGesture(g);
    sound.playClick();
  };

  const handleReadGuide = (g: SignGesture) => {
    speakText(
      `Indian Sign Language for ${g.name}. Hand configuration: ${g.handShape}. Description: ${g.description}`
    );
  };

  return (
    <div className="space-y-4">
      {/* Header and Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#A855F7]" />
          <div>
            <h4 className="text-base font-bold text-white font-display">Indian Sign Language (ISL) Encyclopedia</h4>
            <p className="text-xs text-[#9CA3AF]">
              Clearly defined supported ISL gestures verified by kinematic invariants
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-60">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search ISL signs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl glass-input text-white"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-glow-sm'
                : 'bg-[#15172B] text-[#9CA3AF] hover:text-[#C4B5FD]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Two-Column Explorer: List on Left, Detail Viewer on Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Sign List */}
        <div className="md:col-span-6 space-y-2 max-h-96 overflow-y-auto pr-1">
          {filtered.map((g) => (
            <div
              key={g.id}
              onClick={() => handleSelect(g)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                selectedGesture?.id === g.id
                  ? 'bg-[#7C3AED]/25 border-[#C4B5FD] shadow-glow-sm'
                  : 'bg-[#0D1020] border-[#A855F7]/15 hover:border-[#A855F7]/40'
              }`}
            >
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <span>{g.name}</span>
                  <Badge variant="purple" size="sm">
                    {g.category}
                  </Badge>
                </div>
                <div className="text-[11px] text-[#9CA3AF] truncate max-w-[220px]">
                  {g.handShape}
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#C4B5FD]" />
            </div>
          ))}
        </div>

        {/* Selected Sign Detailed Card */}
        <div className="md:col-span-6">
          {selectedGesture ? (
            <div className="p-5 rounded-2xl bg-[#0D1020] border border-[#A855F7]/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#A855F7]">
                    {selectedGesture.category} &bull; {selectedGesture.islCode}
                  </span>
                  <h3 className="text-lg font-bold text-white font-display">
                    {selectedGesture.name}
                  </h3>
                </div>
                <button
                  onClick={() => handleReadGuide(selectedGesture)}
                  title="Listen to how to perform this sign"
                  className="p-2 rounded-xl bg-[#15172B] hover:bg-[#7C3AED]/30 text-[#C4B5FD] transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#15172B]/60 border border-[#A855F7]/20">
                  <span className="font-semibold text-[#C4B5FD] block mb-0.5">Hand Configuration:</span>
                  <p className="text-[#D1D5DB]">{selectedGesture.handShape}</p>
                </div>

                <div className="p-2.5 rounded-xl bg-[#15172B]/60 border border-[#A855F7]/20">
                  <span className="font-semibold text-[#C4B5FD] block mb-0.5">Required Finger States:</span>
                  <div className="grid grid-cols-5 gap-1 text-[10px] text-center pt-1">
                    <span className="bg-[#090817] p-1 rounded">T: {selectedGesture.requiredFingers.thumb}</span>
                    <span className="bg-[#090817] p-1 rounded">I: {selectedGesture.requiredFingers.index}</span>
                    <span className="bg-[#090817] p-1 rounded">M: {selectedGesture.requiredFingers.middle}</span>
                    <span className="bg-[#090817] p-1 rounded">R: {selectedGesture.requiredFingers.ring}</span>
                    <span className="bg-[#090817] p-1 rounded">P: {selectedGesture.requiredFingers.pinky}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-[#15172B]/60 border border-[#A855F7]/20">
                  <span className="font-semibold text-[#C4B5FD] block mb-0.5">Meaning & Example:</span>
                  <p className="text-[#D1D5DB] italic">"{selectedGesture.examplePhrase}"</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-[#0D1020] border border-[#A855F7]/20 text-center text-xs text-[#9CA3AF]">
              Select an ISL sign to inspect its invariant kinematic rules.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
