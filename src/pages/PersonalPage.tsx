import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

interface UserProfile {
  id: string;
  username: string;
  avatar: string;
  level: number;
  exp: number;
  maxExp: number;
  title: string;
  joinDate: string;
  totalMemories: number;
  totalCreations: number;
  totalFriends: number;
  isPremium: boolean;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  progress?: number;
  maxProgress?: number;
}

interface Setting {
  id: string;
  category: 'general' | 'privacy' | 'notification' | 'account';
  name: string;
  description: string;
  type: 'toggle' | 'select' | 'slider';
  value: any;
  options?: string[];
}

const PersonalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'achievements' | 'settings' | 'about'>('profile');

  // 模拟用户数据
  const userProfile: UserProfile = {
    id: '1',
    username: '小萌新',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20plush%20toy%20avatar%20kawaii%20style%20soft%20pastel%20colors&image_size=square',
    level: 12,
    exp: 2450,
    maxExp: 3000,
    title: '毛绒伙伴新手',
    joinDate: '2024-01-15',
    totalMemories: 156,
    totalCreations: 23,
    totalFriends: 8,
    isPremium: false
  };

  const achievements: Achievement[] = [
    {
      id: '1',
      name: '初次拥抱',
      description: '第一次拥抱毛绒AI伙伴',
      icon: '🤝',
      unlocked: true,
      unlockedDate: '2024-01-15'
    },
    {
      id: '2',
      name: '温暖回忆收集者',
      description: '收集100个与毛绒伙伴的美好回忆',
      icon: '📸',
      unlocked: true,
      unlockedDate: '2024-01-20',
      progress: 156,
      maxProgress: 100
    },
    {
      id: '3',
      name: '毛绒定制达人',
      description: '创建20个毛绒伙伴定制内容',
      icon: '🎨',
      unlocked: true,
      unlockedDate: '2024-01-22',
      progress: 23,
      maxProgress: 20
    },
    {
      id: '4',
      name: '毛绒伙伴圈',
      description: '添加10个毛绒伙伴好友',
      icon: '👥',
      unlocked: false,
      progress: 8,
      maxProgress: 10
    },
    {
      id: '5',
      name: '每日拥抱',
      description: '连续30天与毛绒伙伴互动',
      icon: '📅',
      unlocked: false,
      progress: 12,
      maxProgress: 30
    },
    {
      id: '6',
      name: '温暖分享',
      description: '分享毛绒伙伴内容被点赞100次',
      icon: '❤️',
      unlocked: false,
      progress: 45,
      maxProgress: 100
    }
  ];

  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const settings: Setting[] = [
    {
      id: '2',
      category: 'general',
      name: t('personal.language'),
      description: t('personal.language') === 'Language' ? 'Select app display language' : '选择应用显示语言',
      type: 'select',
      value: language,
      options: ['zh', 'en', 'ms']
    },
    {
      id: '3',
      category: 'general',
      name: '音效音量',
      description: '调节应用音效大小',
      type: 'slider',
      value: 70
    },
    {
      id: '4',
      category: 'notification',
      name: '推送通知',
      description: '接收应用推送消息',
      type: 'toggle',
      value: true
    },
    {
      id: '5',
      category: 'notification',
      name: '好友消息',
      description: '接收好友聊天消息',
      type: 'toggle',
      value: true
    },
    {
      id: '6',
      category: 'privacy',
      name: '个人资料可见性',
      description: '设置个人资料的可见范围',
      type: 'select',
      value: '好友可见',
      options: ['公开', '好友可见', '仅自己']
    },
    {
      id: '7',
      category: 'privacy',
      name: '在线状态',
      description: '显示在线状态给其他用户',
      type: 'toggle',
      value: false
    }
  ];

  const [userSettings, setUserSettings] = useState(settings);

  const handleSettingChange = (settingId: string, newValue: any) => {
    if (settingId === '2') {
      // 语言切换
      setLanguage(newValue as 'zh' | 'en' | 'ms');
    }
    
    setUserSettings(prev => 
      prev.map(setting => 
        setting.id === settingId 
          ? { ...setting, value: newValue }
          : setting
      )
    );
  };

  const renderProgressBar = (current: number, max: number) => {
    const percentage = Math.min((current / max) * 100, 100);
    return (
      <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    );
  };

  const renderSetting = (setting: Setting) => {
    switch (setting.type) {
      case 'toggle':
        return (
          <button
            onClick={() => handleSettingChange(setting.id, !setting.value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              setting.value ? 'bg-purple-500' : 'bg-gray-400 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                setting.value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        );
      case 'select':
        return (
          <select
            value={setting.value}
            onChange={(e) => handleSettingChange(setting.id, e.target.value)}
            className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 focus:border-purple-500 focus:outline-none"
          >
            {setting.id === '2' ? (
              // 语言选择特殊处理
              setting.options?.map((option) => (
                <option key={option} value={option}>
                  {option === 'zh' ? t('personal.language.zh') : 
                   option === 'en' ? t('personal.language.en') : 
                   option === 'ms' ? t('personal.language.ms') : option}
                </option>
              ))
            ) : (
              setting.options?.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))
            )}
          </select>
        );
      case 'slider':
        return (
          <div className="flex items-center space-x-3">
            <input
              type="range"
              min="0"
              max="100"
              value={setting.value}
              onChange={(e) => handleSettingChange(setting.id, parseInt(e.target.value))}
              className="flex-1 h-2 bg-gray-300 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-sm text-gray-600 dark:text-gray-400 w-8">{setting.value}</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20 transition-colors duration-300">
      {/* 头部 */}
      <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 z-40">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold text-white">{t('personal.title')}</h1>
        </div>
        
        {/* 标签页 */}
        <div className="flex items-center px-4 pb-3">
          {[
            { key: 'profile', label: '资料', icon: '👤' },
            { key: 'achievements', label: '成就', icon: '🏆' },
            { key: 'settings', label: '设置', icon: '⚙️' },
            { key: 'about', label: '关于', icon: 'ℹ️' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center px-3 py-2 rounded-full text-sm font-medium transition-all mr-3 ${
                activeTab === tab.key
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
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
        {/* 个人资料页面 */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            {/* 用户信息卡片 */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img
                    src={userProfile.avatar}
                    alt="头像"
                    className="w-16 h-16 rounded-full border-2 border-purple-500"
                  />
                  {userProfile.isPremium && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white">{userProfile.username}</h2>
                  <p className="text-purple-300">{userProfile.title}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-sm text-gray-300">Lv.{userProfile.level}</span>
                    <div className="ml-3 flex-1">
                      {renderProgressBar(userProfile.exp, userProfile.maxExp)}
                    </div>
                    <span className="ml-2 text-xs text-gray-400">{userProfile.exp}/{userProfile.maxExp}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 统计数据 */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: '温暖回忆', value: userProfile.totalMemories, icon: '🤗' },
                { label: '毛绒定制', value: userProfile.totalCreations, icon: '🧸' },
                { label: '伙伴好友', value: userProfile.totalFriends, icon: '👥' }
              ].map((stat, index) => (
                <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700/30">
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="text-xl font-bold text-purple-400">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* 账户信息 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
              <h3 className="text-lg font-semibold text-white mb-4">账户信息</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">用户ID</span>
                  <span className="text-white">{userProfile.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">注册时间</span>
                  <span className="text-white">{userProfile.joinDate}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">会员状态</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    userProfile.isPremium 
                      ? 'bg-gradient-to-r from-yellow-400/20 to-orange-500/20 text-yellow-400 border border-yellow-400/30'
                      : 'bg-gray-700 text-gray-400'
                  }`}>
                    {userProfile.isPremium ? '高级会员' : '普通用户'}
                  </span>
                </div>
              </div>
            </div>

            {/* 快捷操作 */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: '编辑资料', icon: '✏️', action: () => console.log('编辑资料') },
                { label: '更换头像', icon: '📷', action: () => console.log('更换头像') },
                { label: '隐私设置', icon: '🔒', action: () => setActiveTab('settings') },
                { label: '数据导出', icon: '📤', action: () => console.log('数据导出') }
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30 hover:border-purple-500/50 transition-all text-center"
                >
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <div className="text-sm text-white">{action.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 成就页面 */}
        {activeTab === 'achievements' && (
          <div className="space-y-4">
            {/* 成就统计 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">
                  {achievements.filter(a => a.unlocked).length}/{achievements.length}
                </div>
                <div className="text-sm text-gray-400">已解锁成就</div>
                <div className="mt-3">
                  {renderProgressBar(
                    achievements.filter(a => a.unlocked).length,
                    achievements.length
                  )}
                </div>
              </div>
            </div>

            {/* 成就列表 */}
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border transition-all ${
                    achievement.unlocked
                      ? 'border-purple-500/50 bg-purple-500/10'
                      : 'border-gray-700/30'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`text-3xl ${
                      achievement.unlocked ? 'grayscale-0' : 'grayscale opacity-50'
                    }`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-medium ${
                          achievement.unlocked ? 'text-white' : 'text-gray-400'
                        }`}>
                          {achievement.name}
                        </h4>
                        {achievement.unlocked && (
                          <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{achievement.description}</p>
                      
                      {/* 进度条 */}
                      {achievement.maxProgress && (
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-400">
                              进度: {achievement.progress}/{achievement.maxProgress}
                            </span>
                            <span className="text-purple-400">
                              {Math.round((achievement.progress! / achievement.maxProgress) * 100)}%
                            </span>
                          </div>
                          {renderProgressBar(achievement.progress!, achievement.maxProgress)}
                        </div>
                      )}
                      
                      {/* 解锁时间 */}
                      {achievement.unlocked && achievement.unlockedDate && (
                        <div className="text-xs text-green-400 mt-2">
                          解锁于 {achievement.unlockedDate}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 设置页面 */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* 按分类显示设置 */}
            {['general', 'notification', 'privacy', 'account'].map((category) => {
              const categorySettings = userSettings.filter(s => s.category === category);
              const categoryNames = {
                general: '通用设置',
                notification: '通知设置',
                privacy: '隐私设置',
                account: '账户设置'
              };
              
              if (categorySettings.length === 0) return null;
              
              return (
                <div key={category}>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {categoryNames[category as keyof typeof categoryNames]}
                  </h3>
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/30 overflow-hidden">
                    {categorySettings.map((setting, index) => (
                      <div
                        key={setting.id}
                        className={`p-4 ${index < categorySettings.length - 1 ? 'border-b border-gray-700/30' : ''}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-white">{setting.name}</h4>
                            <p className="text-sm text-gray-400">{setting.description}</p>
                          </div>
                          <div className="ml-4">
                            {renderSetting(setting)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* 危险操作 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">危险操作</h3>
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                <div className="space-y-3">
                  <button className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 py-3 rounded-lg transition-all border border-red-500/30">
                    清除所有数据
                  </button>
                  <button className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 py-3 rounded-lg transition-all border border-red-500/30">
                    注销账户
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 关于页面 */}
        {activeTab === 'about' && (
          <div className="space-y-6">
            {/* 应用信息 */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/30 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white mb-2">毛绒AI伙伴</h2>
              <p className="text-gray-400 mb-4">版本 1.0.0</p>
              <p className="text-sm text-gray-400">让毛绒AI成为你最温暖的陪伴</p>
            </div>

            {/* 功能介绍 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">主要功能</h3>
              <div className="space-y-3">
                {[
                  { icon: '🧸', title: '毛绒伙伴互动', desc: '触感反馈，温暖陪伴' },
                  { icon: '🎨', title: '毛绒定制工坊', desc: '个性化毛绒伙伴创建' },
                  { icon: '🏛️', title: '毛绒伙伴社区', desc: '分享毛绒伙伴生活点滴' },
                  { icon: '📸', title: '温暖回忆录', desc: '记录与毛绒伙伴的美好时光' },
                  { icon: '👥', title: '伙伴好友圈', desc: '结识同样喜爱毛绒伙伴的朋友' }
                ].map((feature, index) => (
                  <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center">
                      <span className="text-2xl mr-4">{feature.icon}</span>
                      <div>
                        <h4 className="font-medium text-white">{feature.title}</h4>
                        <p className="text-sm text-gray-400">{feature.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 联系我们 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">联系我们</h3>
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">官方网站</span>
                    <span className="text-purple-400">www.plushaicompanion.com</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">客服邮箱</span>
                    <span className="text-purple-400">support@plushaicompanion.com</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">用户反馈</span>
                    <span className="text-purple-400">feedback@plushaicompanion.com</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 法律信息 */}
            <div className="text-center space-y-2">
              <div className="flex justify-center space-x-4 text-sm">
                <button className="text-purple-400 hover:text-purple-300">用户协议</button>
                <button className="text-purple-400 hover:text-purple-300">隐私政策</button>
                <button className="text-purple-400 hover:text-purple-300">免责声明</button>
              </div>
              <p className="text-xs text-gray-500">
                © 2024 毛绒AI伙伴. 保留所有权利.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonalPage;