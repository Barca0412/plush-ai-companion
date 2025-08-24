import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './slider.css';

// 导入本地图片
import mainBackground from '../assets/backgrounds/main-background.png';

const AICompanionConsole: React.FC = () => {
  const { t } = useLanguage();
  
  // State management for interactive elements
  const [humorStyle, setHumorStyle] = useState(50); // 0-100 scale
  const [chattiness, setChatiness] = useState(70);
  const [selectedVoice, setSelectedVoice] = useState('Gentle');

  // Voice options
  const voiceOptions = ['Gentle', 'Energetic', 'Calm', 'Playful'];

  // Recent memories data
  const recentMemories = [
    { title: '和毛绒伙伴聊量子物理', timestamp: '2小时前' },
    { title: '毛绒伙伴分享了个笑话', timestamp: '5小时前' },
    { title: '和小伙伴讨论最爱的电影', timestamp: '1天前' },
    { title: '教毛绒伙伴新词汇', timestamp: '2天前' },
  ];

  return (
    <div className="h-screen w-full bg-gray-900 text-white overflow-y-auto transition-colors duration-300">
      <div className="px-6 py-4 space-y-6">
        
        {/* Header Section */}
        <div className="flex justify-between items-center pt-2">
          <h1 className="text-xl font-semibold text-white">{t('console.title')}</h1>
          <button className="p-2 rounded-lg bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:bg-gray-700/50 transition-colors">
            {/* Settings Icon */}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>

        {/* Avatar Display Card */}
        <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-6 shadow-2xl">
          {/* Online Status Indicator */}
          <div className="absolute top-4 right-4 flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-green-400 font-medium">{t('console.avatar.online')}</span>
          </div>
          
          {/* Avatar Placeholder */}
          <div className="flex flex-col items-center space-y-4">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 shadow-lg ring-4 ring-amber-400/20 flex items-center justify-center">
              {/* Lion Emoji as placeholder */}
              <span className="text-4xl">🦁</span>
            </div>
            <div className="text-center">
              <p className="text-lg font-medium text-white">毛绒伙伴很好奇 🤔</p>
              <p className="text-sm text-gray-300 mt-1">轻抚我的毛绒身体来互动吧</p>
            </div>
          </div>
        </div>

        {/* Status Dashboard */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">{t('console.status.energy')} & {t('console.status.connection')}</h2>
          <div className="grid grid-cols-3 gap-3">
            {/* Energy Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 text-center">
              <div className="flex justify-center mb-2">
                {/* Battery Icon */}
                <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.67 4H14V2c0-1.1-.9-2-2-2s-2 .9-2 2v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/>
                </svg>
              </div>
              <p className="text-xs text-gray-400 mb-1">{t('console.status.energy')}</p>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
                <div className="bg-green-400 h-2 rounded-full" style={{width: '92%'}}></div>
              </div>
              <p className="text-sm font-semibold text-green-400">92%</p>
            </div>

            {/* Connection Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 text-center">
              <div className="flex justify-center mb-2">
                {/* WiFi Icon */}
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.07 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
                </svg>
              </div>
              <p className="text-xs text-gray-400 mb-1">毛绒连接</p>
              <p className="text-sm font-semibold text-purple-400">紧密拥抱</p>
            </div>

            {/* Intellect Card */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 text-center">
              <div className="flex justify-center mb-2">
                {/* Brain Icon */}
                <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21.33 12.91c.09-.09.15-.2.15-.33s-.06-.24-.15-.33L15.66 6.58c-.09-.09-.2-.15-.33-.15s-.24.06-.33.15l-5.67 5.67c-.09.09-.15.2-.15.33s.06.24.15.33l5.67 5.67c.09.09.2.15.33.15s.24-.06.33-.15l5.67-5.67z"/>
                </svg>
              </div>
              <p className="text-xs text-gray-400 mb-1">智慧成长</p>
              <p className="text-sm font-semibold text-purple-400">Lv. 5</p>
            </div>
          </div>
        </div>

        {/* Personality Matrix */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">{t('console.personality.title')}</h2>
          
          {/* Trait Sliders */}
          <div className="space-y-4">
            {/* Humor Style Slider */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-300">{t('console.personality.playful')}</span>
                <span className="text-sm font-medium text-white">{t('console.personality.curious')}</span>
                <span className="text-sm text-gray-300">{t('console.personality.friendly')}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={humorStyle}
                onChange={(e) => setHumorStyle(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{
                  background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${humorStyle}%, #374151 ${humorStyle}%, #374151 100%)`
                }}
              />
            </div>

            {/* Chattiness Slider */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-300">Quiet</span>
                <span className="text-sm font-medium text-white">Chattiness</span>
                <span className="text-sm text-gray-300">Talkative</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={chattiness}
                onChange={(e) => setChatiness(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
                style={{
                  background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${chattiness}%, #374151 ${chattiness}%, #374151 100%)`
                }}
              />
            </div>
          </div>

          {/* Voice Engine */}
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4">
            <h3 className="text-sm font-medium text-white mb-3">{t('console.personality.voice')}</h3>
            <div className="flex flex-wrap gap-2">
              {voiceOptions.map((voice) => (
                <button
                  key={voice}
                  onClick={() => setSelectedVoice(voice)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedVoice === voice
                      ? 'bg-purple-500 text-white shadow-lg'
                      : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                  }`}
                >
                  {voice}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Memories */}
        <div className="space-y-3 pb-6">
          <h2 className="text-lg font-semibold text-white">{t('console.memories.title')}</h2>
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {recentMemories.map((memory, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-48 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 cursor-pointer hover:bg-gray-700/50 transition-colors"
              >
                <h4 className="text-sm font-medium text-white mb-2 line-clamp-2">
                  {memory.title}
                </h4>
                <p className="text-xs text-gray-400">{memory.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>


    </div>
  );
};

export default AICompanionConsole;