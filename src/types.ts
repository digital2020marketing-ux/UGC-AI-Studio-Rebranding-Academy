export interface TutorialVideo {
  id: string;
  number: number;
  title: string;
  youtubeId: string;
  timestamp?: number;
  duration?: string;
  category: 'usage' | 'rebranding';
  description: string;
  keyPoints: string[];
  checklist: string[];
  toolsUsed: string[];
}

export interface UGCGeneratedPlan {
  hooks: string[];
  scenes: {
    sceneNumber: number;
    visualDescription: string;
    audioVoiceover: string;
    onScreenText: string;
    aiPromptImageOrVideo: string;
  }[];
  aiPrompts: {
    referenceBoardPrompt: string;
    avatarPrompt: string;
    videoMotionPrompt: string;
    voiceoverTone: string;
  };
  mechanics: string;
  captionAndHashtags: string;
}

export interface ErrorDiagnosticResult {
  rootCause: string;
  quickFixChecklist: string[];
  fileToUpload: string[];
  envSettings: {
    name: string;
    value: string;
    description: string;
  }[];
  htaccessSnippet: string;
  proTip: string;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  provider: string;
  url: string;
  iconColor: string;
  videoTutorialId: string;
  steps: string[];
  costInfo: string;
  envKey: string;
}
