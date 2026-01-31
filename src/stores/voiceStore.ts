import { create } from 'zustand';
import { VoiceStatus, Intent, Section } from '@/types';

interface VoiceStore {
  // Voice state
  status: VoiceStatus;
  isVoiceEnabled: boolean;
  isMuted: boolean;
  transcript: string;
  editableTranscript: string;
  lastIntent: Intent | null;
  error: string | null;

  // Navigation state
  currentSection: Section;
  selectedCaseId: string | null;
  filteredCategory: string | null;

  // Actions
  setStatus: (status: VoiceStatus) => void;
  setVoiceEnabled: (enabled: boolean) => void;
  setMuted: (muted: boolean) => void;
  setTranscript: (transcript: string) => void;
  setEditableTranscript: (transcript: string) => void;
  setIntent: (intent: Intent | null) => void;
  setError: (error: string | null) => void;
  setCurrentSection: (section: Section) => void;
  setSelectedCase: (caseId: string | null) => void;
  setFilteredCategory: (category: string | null) => void;
  reset: () => void;
}

const initialState = {
  status: 'idle' as VoiceStatus,
  isVoiceEnabled: true,
  isMuted: false,
  transcript: '',
  editableTranscript: '',
  lastIntent: null as Intent | null,
  error: null as string | null,
  currentSection: 'hero' as Section,
  selectedCaseId: null as string | null,
  filteredCategory: null as string | null,
};

export const useVoiceStore = create<VoiceStore>((set) => ({
  ...initialState,

  setStatus: (status) => set({ status }),
  setVoiceEnabled: (enabled) => set({ isVoiceEnabled: enabled }),
  setMuted: (muted) => set({ isMuted: muted }),
  setTranscript: (transcript) => set({ transcript, editableTranscript: transcript }),
  setEditableTranscript: (editableTranscript) => set({ editableTranscript }),
  setIntent: (lastIntent) => set({ lastIntent }),
  setError: (error) => set({ error }),
  setCurrentSection: (currentSection) => set({ currentSection }),
  setSelectedCase: (selectedCaseId) => set({ selectedCaseId }),
  setFilteredCategory: (filteredCategory) => set({ filteredCategory }),
  reset: () => set(initialState),
}));
