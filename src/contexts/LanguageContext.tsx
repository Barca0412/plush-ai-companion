import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'zh' | 'en' | 'ms';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// 翻译文本
const translations = {
  zh: {
    // 导航
    'nav.console': '主控台',
    'nav.community': '社区广场',
    'nav.workshop': '创作工坊',
    'nav.memories': '记忆相册',
    'nav.personal': '个人中心',
    
    // 主控台
    'console.title': 'AI伴侣控制台',
    'console.avatar.status': '状态',
    'console.avatar.online': '在线',
    'console.avatar.offline': '离线',
    'console.status.energy': '能量',
    'console.status.connection': '连接',
    'console.status.intellect': '智力',
    'console.personality.title': '个性矩阵',
    'console.personality.playful': '顽皮',
    'console.personality.curious': '好奇',
    'console.personality.friendly': '友好',
    'console.personality.voice': '语音选择',
    'console.memories.title': '最近记忆',
    'console.memories.empty': '暂无记忆',
    
    // 社区广场
    'community.title': '社区广场',
    'community.trending': '热门',
    'community.latest': '最新',
    'community.following': '关注',
    'community.like': '点赞',
    'community.comment': '评论',
    'community.share': '分享',
    
    // 创作工坊
    'workshop.title': '创作工坊',
    'workshop.create': '创建内容',
    'workshop.templates': '模板库',
    'workshop.ai_assist': 'AI辅助',
    'workshop.photo': '拍照',
    'workshop.video': '录像',
    'workshop.audio': '录音',
    'workshop.text': '文字',
    
    // 记忆相册
    'memories.title': '记忆相册',
    'memories.all': '全部',
    'memories.photos': '照片',
    'memories.videos': '视频',
    'memories.audio': '音频',
    'memories.share_to_community': '分享到社区',
    
    // 个人中心
    'personal.title': '个人中心',
    'personal.profile': '个人资料',
    'personal.settings': '设置',
    'personal.theme': '主题',
    'personal.language': '语言',
    'personal.theme.light': '浅色',
    'personal.theme.dark': '深色',
    'personal.language.zh': '中文',
    'personal.language.en': 'English',
    'personal.language.ms': 'Bahasa Melayu',
    'personal.friends': '好友',
    'personal.shop': '商店',
    'personal.achievements': '成就',
    'personal.stats': '数据统计'
  },
  en: {
    // Navigation
    'nav.console': 'Console',
    'nav.community': 'Community',
    'nav.workshop': 'Workshop',
    'nav.memories': 'Memories',
    'nav.personal': 'Personal',
    
    // Console
    'console.title': 'AI Companion Console',
    'console.avatar.status': 'Status',
    'console.avatar.online': 'Online',
    'console.avatar.offline': 'Offline',
    'console.status.energy': 'Energy',
    'console.status.connection': 'Connection',
    'console.status.intellect': 'Intellect',
    'console.personality.title': 'Personality Matrix',
    'console.personality.playful': 'Playful',
    'console.personality.curious': 'Curious',
    'console.personality.friendly': 'Friendly',
    'console.personality.voice': 'Voice Selection',
    'console.memories.title': 'Recent Memories',
    'console.memories.empty': 'No memories yet',
    
    // Community
    'community.title': 'Community Plaza',
    'community.trending': 'Trending',
    'community.latest': 'Latest',
    'community.following': 'Following',
    'community.like': 'Like',
    'community.comment': 'Comment',
    'community.share': 'Share',
    
    // Workshop
    'workshop.title': 'Creation Workshop',
    'workshop.create': 'Create Content',
    'workshop.templates': 'Templates',
    'workshop.ai_assist': 'AI Assist',
    'workshop.photo': 'Photo',
    'workshop.video': 'Video',
    'workshop.audio': 'Audio',
    'workshop.text': 'Text',
    
    // Memories
    'memories.title': 'Memory Album',
    'memories.all': 'All',
    'memories.photos': 'Photos',
    'memories.videos': 'Videos',
    'memories.audio': 'Audio',
    'memories.share_to_community': 'Share to Community',
    
    // Personal
    'personal.title': 'Personal Center',
    'personal.profile': 'Profile',
    'personal.settings': 'Settings',
    'personal.theme': 'Theme',
    'personal.language': 'Language',
    'personal.theme.light': 'Light',
    'personal.theme.dark': 'Dark',
    'personal.language.zh': '中文',
    'personal.language.en': 'English',
    'personal.language.ms': 'Bahasa Melayu',
    'personal.friends': 'Friends',
    'personal.shop': 'Shop',
    'personal.achievements': 'Achievements',
    'personal.stats': 'Statistics'
  },
  ms: {
    // Navigasi
    'nav.console': 'Konsol',
    'nav.community': 'Komuniti',
    'nav.workshop': 'Bengkel',
    'nav.memories': 'Kenangan',
    'nav.personal': 'Peribadi',
    
    // Konsol
    'console.title': 'Konsol Teman AI',
    'console.avatar.status': 'Status',
    'console.avatar.online': 'Dalam Talian',
    'console.avatar.offline': 'Luar Talian',
    'console.status.energy': 'Tenaga',
    'console.status.connection': 'Sambungan',
    'console.status.intellect': 'Intelek',
    'console.personality.title': 'Matriks Personaliti',
    'console.personality.playful': 'Suka Bermain',
    'console.personality.curious': 'Ingin Tahu',
    'console.personality.friendly': 'Mesra',
    'console.personality.voice': 'Pilihan Suara',
    'console.memories.title': 'Kenangan Terkini',
    'console.memories.empty': 'Tiada kenangan lagi',
    
    // Komuniti
    'community.title': 'Plaza Komuniti',
    'community.trending': 'Trending',
    'community.latest': 'Terkini',
    'community.following': 'Mengikuti',
    'community.like': 'Suka',
    'community.comment': 'Komen',
    'community.share': 'Kongsi',
    
    // Bengkel
    'workshop.title': 'Bengkel Kreatif',
    'workshop.create': 'Cipta Kandungan',
    'workshop.templates': 'Templat',
    'workshop.ai_assist': 'Bantuan AI',
    'workshop.photo': 'Foto',
    'workshop.video': 'Video',
    'workshop.audio': 'Audio',
    'workshop.text': 'Teks',
    
    // Kenangan
    'memories.title': 'Album Kenangan',
    'memories.all': 'Semua',
    'memories.photos': 'Foto',
    'memories.videos': 'Video',
    'memories.audio': 'Audio',
    'memories.share_to_community': 'Kongsi ke Komuniti',
    
    // Peribadi
    'personal.title': 'Pusat Peribadi',
    'personal.profile': 'Profil',
    'personal.settings': 'Tetapan',
    'personal.theme': 'Tema',
    'personal.language': 'Bahasa',
    'personal.theme.light': 'Cerah',
    'personal.theme.dark': 'Gelap',
    'personal.language.zh': '中文',
    'personal.language.en': 'English',
    'personal.language.ms': 'Bahasa Melayu',
    'personal.friends': 'Kawan',
    'personal.shop': 'Kedai',
    'personal.achievements': 'Pencapaian',
    'personal.stats': 'Statistik'
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // 从localStorage获取保存的语言，默认为中文
    const savedLanguage = localStorage.getItem('ai-companion-language') as Language;
    return savedLanguage || 'zh';
  });

  useEffect(() => {
    // 保存语言到localStorage
    localStorage.setItem('ai-companion-language', language);
  }, [language]);

  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};