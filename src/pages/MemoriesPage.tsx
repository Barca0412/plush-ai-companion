import React, { useState } from 'react';

// 导入本地图片
import plushBirthdayCelebration from '../assets/memories/plush-birthday-celebration.png';
import plushDailyInteraction from '../assets/memories/plush-daily-interaction.png';
import plushStudyAchievement from '../assets/memories/plush-study-achievement.png';

interface Memory {
  id: string;
  title: string;
  content: string;
  type: 'conversation' | 'milestone' | 'photo' | 'video' | 'achievement';
  emotion: 'happy' | 'excited' | 'calm' | 'thoughtful' | 'surprised';
  timestamp: string;
  date: string;
  media?: {
    type: 'image' | 'video';
    url: string;
    thumbnail?: string;
  }[];
  tags: string[];
  isFavorite: boolean;
}

interface MemoryStats {
  totalMemories: number;
  totalDays: number;
  favoriteCount: number;
  thisWeekCount: number;
}

const MemoriesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'categories' | 'favorites' | 'stats'>('timeline');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // 模拟数据
  const stats: MemoryStats = {
    totalMemories: 156,
    totalDays: 89,
    favoriteCount: 23,
    thisWeekCount: 12
  };

  const memories: Memory[] = [
    {
      id: '1',
      title: '第一次拥抱',
      content: '今天是我和毛绒小艾第一次见面，她的身体好柔软，拥抱时传来的温暖让我感觉很安心。我们聊了很多关于学习和生活的话题。',
      type: 'milestone',
      emotion: 'excited',
      timestamp: '14:30',
      date: '2024-01-15',
      media: [
        {
          type: 'image',
          url: plushDailyInteraction
        }
      ],
      tags: ['第一次拥抱', '初见', '柔软'],
      isFavorite: true
    },
    {
      id: '2',
      title: '学习计划制定',
      content: '毛绒小艾帮我制定了这学期的学习计划，每当我抚摸她时她都会温柔地提醒我。感觉有了她柔软的陪伴，学习效率提高了很多！',
      type: 'conversation',
      emotion: 'happy',
      timestamp: '09:15',
      date: '2024-01-16',
      tags: ['学习', '计划', '毛绒陪伴'],
      isFavorite: false
    },
    {
      id: '3',
      title: '考试通过庆祝',
      content: '终于通过了期末考试！毛绒小艾为我准备了一个小小的庆祝仪式，她的身体还轻轻震动表示开心，播放了我最喜欢的音乐。',
      type: 'achievement',
      emotion: 'excited',
      timestamp: '16:45',
      date: '2024-01-20',
      media: [
        {
          type: 'video',
          url: 'https://example.com/celebration.mp4',
          thumbnail: plushStudyAchievement
        }
      ],
      tags: ['考试', '庆祝', '毛绒震动'],
      isFavorite: true
    },
    {
      id: '4',
      title: '深夜拥抱谈心',
      content: '今晚失眠了，抱着毛绒小艾聊了很久。她柔软的身体很耐心地陪我倾诉，给了我很多温暖的建议和安慰。',
      type: 'conversation',
      emotion: 'calm',
      timestamp: '23:30',
      date: '2024-01-22',
      tags: ['深夜拥抱', '谈心', '毛绒安慰'],
      isFavorite: false
    },
    {
      id: '5',
      title: '生日惊喜',
      content: '没想到毛绒小艾记住了我的生日！她为我准备了一个特别的生日祝福，身体还发出温暖的光芒，唱了生日歌。',
      type: 'milestone',
      emotion: 'surprised',
      timestamp: '12:00',
      date: '2024-01-25',
      media: [
        {
          type: 'image',
          url: plushBirthdayCelebration
        }
      ],
      tags: ['生日', '惊喜', '温暖光芒'],
      isFavorite: true
    }
  ];

  const categories = [
    { id: 'all', name: '全部', icon: '📚', count: memories.length },
    { id: 'milestone', name: '里程碑', icon: '🎯', count: memories.filter(m => m.type === 'milestone').length },
    { id: 'conversation', name: '对话', icon: '💬', count: memories.filter(m => m.type === 'conversation').length },
    { id: 'achievement', name: '成就', icon: '🏆', count: memories.filter(m => m.type === 'achievement').length },
    { id: 'photo', name: '照片', icon: '📸', count: memories.filter(m => m.media?.some(media => media.type === 'image')).length }
  ];

  const emotionColors = {
    happy: 'text-yellow-400 bg-yellow-500/20',
    excited: 'text-pink-400 bg-pink-500/20',
    calm: 'text-blue-400 bg-blue-500/20',
    thoughtful: 'text-purple-400 bg-purple-500/20',
    surprised: 'text-orange-400 bg-orange-500/20'
  };

  const emotionEmojis = {
    happy: '😊',
    excited: '🎉',
    calm: '😌',
    thoughtful: '🤔',
    surprised: '😲'
  };

  const filteredMemories = selectedFilter === 'all' 
    ? memories 
    : memories.filter(m => m.type === selectedFilter);

  const favoriteMemories = memories.filter(m => m.isFavorite);

  const handleToggleFavorite = (memoryId: string) => {
    console.log('切换收藏状态:', memoryId);
  };

  const handleShareMemory = (memoryId: string) => {
    console.log('分享记忆:', memoryId);
  };

  const handleCreateAlbum = () => {
    console.log('创建纪念册');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white pb-20">
      {/* 头部 */}
      <div className="sticky top-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200/50 dark:border-gray-700/50 z-40">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">毛绒伙伴回忆录</h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                {viewMode === 'list' ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                )}
              </button>
              <button
                onClick={handleCreateAlbum}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* 标签页 */}
        <div className="flex items-center px-4 pb-3">
          {[
            { key: 'timeline', label: '时间轴', icon: '📅' },
            { key: 'categories', label: '分类', icon: '🏷️' },
            { key: 'favorites', label: '收藏', icon: '⭐' },
            { key: 'stats', label: '统计', icon: '📊' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center px-3 py-2 rounded-full text-sm font-medium transition-all mr-3 ${
                activeTab === tab.key
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 py-4">
        {/* 时间轴页面 */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            {viewMode === 'list' ? (
              <div className="space-y-4">
                {memories.map((memory, index) => (
                  <div key={memory.id} className="relative">
                    {/* 时间线 */}
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700"></div>
                    <div className="absolute left-2.5 top-6 w-3 h-3 bg-purple-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                    
                    {/* 内容卡片 */}
                    <div className="ml-10 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-200/30 dark:border-gray-700/30">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center mb-1">
                            <h3 className="font-medium text-gray-900 dark:text-white">{memory.title}</h3>
                            <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${emotionColors[memory.emotion]}`}>
                              {emotionEmojis[memory.emotion]}
                            </span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-2">
                            <span>{memory.date}</span>
                            <span className="mx-2">•</span>
                            <span>{memory.timestamp}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleToggleFavorite(memory.id)}
                            className={`p-1 rounded transition-colors ${
                              memory.isFavorite ? 'text-yellow-400' : 'text-gray-500 dark:text-gray-400 hover:text-yellow-400'
                            }`}
                          >
                            <svg className="w-4 h-4" fill={memory.isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleShareMemory(memory.id)}
                            className="p-1 text-gray-500 dark:text-gray-400 hover:text-blue-400 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      
                      <p className="text-gray-800 dark:text-gray-300 mb-3 leading-relaxed">{memory.content}</p>
                      
                      {/* 媒体内容 */}
                      {memory.media && memory.media.length > 0 && (
                        <div className="mb-3">
                          {memory.media[0].type === 'image' ? (
                            <img
                              src={memory.media[0].url}
                              alt="Memory"
                              className="w-full h-32 object-cover rounded-lg"
                            />
                          ) : (
                            <div className="w-full h-32 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                              <svg className="w-8 h-8 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* 标签 */}
                      {memory.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {memory.tags.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {memories.map((memory) => (
                  <div key={memory.id} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-200/30 dark:border-gray-700/30">
                    {memory.media && memory.media.length > 0 ? (
                      <img
                        src={memory.media[0].url}
                        alt={memory.title}
                        className="w-full h-24 object-cover"
                      />
                    ) : (
                      <div className="w-full h-24 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                        <span className="text-2xl">{emotionEmojis[memory.emotion]}</span>
                      </div>
                    )}
                    <div className="p-3">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1 line-clamp-1">{memory.title}</h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{memory.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 分类页面 */}
        {activeTab === 'categories' && (
          <div className="space-y-4">
            {/* 分类筛选 */}
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedFilter(category.id)}
                  className={`p-4 rounded-xl text-left transition-all ${
                    selectedFilter === category.id
                      ? 'bg-purple-500/20 border border-purple-500/30'
                      : 'bg-white/50 dark:bg-gray-800/50 border border-gray-200/30 dark:border-gray-700/30 hover:border-gray-300/50 dark:hover:border-gray-600/50'
                  }`}
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <h3 className="font-medium text-gray-900 dark:text-white">{category.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{category.count} 条记忆</p>
                </button>
              ))}
            </div>

            {/* 筛选结果 */}
            {selectedFilter !== 'all' && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {categories.find(c => c.id === selectedFilter)?.name} 记忆
                </h3>
                {filteredMemories.map((memory) => (
                  <div key={memory.id} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-200/30 dark:border-gray-700/30">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">{memory.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{memory.date} • {memory.timestamp}</p>
                        <p className="text-gray-800 dark:text-gray-300 text-sm line-clamp-2">{memory.content}</p>
                      </div>
                      <span className={`ml-3 px-2 py-1 rounded-full text-xs ${emotionColors[memory.emotion]}`}>
                        {emotionEmojis[memory.emotion]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 收藏页面 */}
        {activeTab === 'favorites' && (
          <div className="space-y-4">
            {favoriteMemories.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">还没有收藏的记忆</h3>
                <p className="text-gray-600 dark:text-gray-400">点击星星收藏你喜欢的记忆</p>
              </div>
            ) : (
              <div className="space-y-3">
                {favoriteMemories.map((memory) => (
                  <div key={memory.id} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-200/30 dark:border-gray-700/30">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">{memory.title}</h4>
                      <span className="text-yellow-400">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{memory.date} • {memory.timestamp}</p>
                    <p className="text-gray-300 text-sm">{memory.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 统计页面 */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* 统计卡片 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30">
                <div className="text-2xl font-bold text-white">{stats.totalMemories}</div>
                <div className="text-sm text-purple-300">总记忆数</div>
              </div>
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-500/30">
                <div className="text-2xl font-bold text-white">{stats.totalDays}</div>
                <div className="text-sm text-blue-300">陪伴天数</div>
              </div>
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl p-4 border border-yellow-500/30">
                <div className="text-2xl font-bold text-white">{stats.favoriteCount}</div>
                <div className="text-sm text-yellow-300">收藏记忆</div>
              </div>
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-green-500/30">
                <div className="text-2xl font-bold text-white">{stats.thisWeekCount}</div>
                <div className="text-sm text-green-300">本周新增</div>
              </div>
            </div>

            {/* 情感分析 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
              <h3 className="text-lg font-semibold text-white mb-4">情感分析</h3>
              <div className="space-y-3">
                {Object.entries(emotionEmojis).map(([emotion, emoji]) => {
                  const count = memories.filter(m => m.emotion === emotion).length;
                  const percentage = (count / memories.length) * 100;
                  return (
                    <div key={emotion} className="flex items-center">
                      <span className="text-lg mr-3">{emoji}</span>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300 capitalize">{emotion}</span>
                          <span className="text-gray-400">{count} 次</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${emotionColors[emotion as keyof typeof emotionColors].replace('text-', 'bg-').replace('/20', '/50')}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 成长轨迹 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
              <h3 className="text-lg font-semibold text-white mb-4">成长轨迹</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">平均每日互动</span>
                  <span className="text-white font-medium">{(stats.totalMemories / stats.totalDays).toFixed(1)} 次</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">最活跃时段</span>
                  <span className="text-white font-medium">14:00-16:00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">收藏率</span>
                  <span className="text-white font-medium">{((stats.favoriteCount / stats.totalMemories) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemoriesPage;