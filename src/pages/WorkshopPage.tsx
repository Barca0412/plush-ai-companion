import React, { useState } from 'react';

// 导入本地图片
import workshopBackground from '../assets/backgrounds/workshop-background.png';
import templateGentlePlush from '../assets/workshop/template-gentle-plush-senpai.png';
import templateEnergeticPlush from '../assets/workshop/template-energetic-plush-girl.png';
import templateSchoolUniform from '../assets/workshop/template-school-uniform.png';
import voiceVisualization from '../assets/workshop/voice-visualization.png';
import workInProgress from '../assets/workshop/work-in-progress.png';
import dreamyScene from '../assets/workshop/dreamy-scene.png';

interface Template {
  id: string;
  name: string;
  description: string;
  category: 'personality' | 'appearance' | 'voice' | 'scene';
  preview: string;
  isPremium?: boolean;
  tags: string[];
}

interface CreationProject {
  id: string;
  name: string;
  type: 'personality' | 'appearance' | 'voice' | 'scene';
  progress: number;
  lastModified: string;
  thumbnail: string;
}

const WorkshopPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'templates' | 'projects'>('create');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isCreating, setIsCreating] = useState(false);

  // 模拟数据
  const templates: Template[] = [
    {
      id: '1',
      name: '温柔毛绒学姐',
      description: '温暖贴心的毛绒学姐，柔软触感带来鼓励和指导',
      category: 'personality',
      preview: templateGentlePlush,
      tags: ['温柔', '学习', '鼓励']
    },
    {
      id: '2',
      name: '活力毛绒少女',
      description: '充满活力的毛绒伙伴，蓬松触感带来正能量',
      category: 'personality',
      preview: templateEnergeticPlush,
      tags: ['活力', '开朗', '正能量']
    },
    {
      id: '3',
      name: '校园毛绒套装',
      description: '经典校园风格的毛绒外观设计',
      category: 'appearance',
      preview: templateSchoolUniform,
      tags: ['校园', '制服', '经典']
    },
    {
      id: '4',
      name: '柔软触感',
      description: '温柔甜美的拥抱触感配置',
      category: 'voice',
      preview: voiceVisualization,
      isPremium: true,
      tags: ['甜美', '温柔', '女声']
    }
  ];

  const projects: CreationProject[] = [
    {
      id: '1',
      name: '我的专属毛绒伙伴',
      type: 'personality',
      progress: 75,
      lastModified: '2小时前',
      thumbnail: workInProgress
    },
    {
      id: '2',
      name: '梦幻毛绒场景设计',
      type: 'scene',
      progress: 45,
      lastModified: '1天前',
      thumbnail: dreamyScene
    }
  ];

  const categories = [
    { id: 'all', name: '全部', icon: '🎨' },
    { id: 'personality', name: '人格', icon: '💭' },
    { id: 'appearance', name: '外观', icon: '👗' },
    { id: 'voice', name: '声音', icon: '🎵' },
    { id: 'scene', name: '场景', icon: '🌟' }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  const handleCreateNew = (type: string) => {
    setIsCreating(true);
    // 模拟创建过程
    setTimeout(() => {
      setIsCreating(false);
      console.log('创建新项目:', type);
    }, 2000);
  };

  const handleUseTemplate = (templateId: string) => {
    console.log('使用模板:', templateId);
  };

  const handleOpenProject = (projectId: string) => {
    console.log('打开项目:', projectId);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 pb-20">
      {/* 头部 */}
      <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 z-40">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold text-center text-white">毛绒伙伴定制工坊</h1>
        </div>
        
        {/* 标签页 */}
        <div className="flex items-center px-4 pb-3">
          {[
            { key: 'create', label: '创作', icon: '✨' },
            { key: 'templates', label: '模板', icon: '📋' },
            { key: 'projects', label: '作品', icon: '💼' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all mr-3 ${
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
        {/* 创作页面 */}
        {activeTab === 'create' && (
          <div className="space-y-6">
            {/* AI助手卡片 */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-white">AI毛绒定制助手</h3>
                  <p className="text-purple-300 text-sm">让AI帮你设计独特的毛绒伙伴</p>
                </div>
              </div>
              <button className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl py-3 px-4 text-white hover:bg-white/20 transition-all">
🧸 开始AI毛绒伙伴定制
              </button>
            </div>

            {/* 快速创建选项 */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">快速创建</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { type: 'personality', name: '毛绒人格', icon: '💭', desc: '定制毛绒伙伴性格' },
                  { type: 'appearance', name: '毛绒外观', icon: '🧸', desc: '设计毛绒玩具外形' },
                  { type: 'voice', name: '触感反馈', icon: '🤗', desc: '配置拥抱触感' },
                  { type: 'scene', name: '互动场景', icon: '🌟', desc: '创建拥抱互动' }
                ].map((item) => (
                  <button
                    key={item.type}
                    onClick={() => handleCreateNew(item.type)}
                    disabled={isCreating}
                    className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30 hover:border-purple-500/50 transition-all text-left disabled:opacity-50"
                  >
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <h4 className="font-medium text-white mb-1">{item.name}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* 创作指南 */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">创作指南</h3>
              <div className="space-y-3">
                {[
                  { title: '毛绒人格设计技巧', desc: '如何创造温暖可爱的毛绒伙伴性格' },
                  { title: '毛绒外观定制指南', desc: '毛绒材质和颜色的完美搭配' },
                  { title: '触感互动教程', desc: '设计最舒适的拥抱体验' }
                ].map((guide, index) => (
                  <div key={index} className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/20">
                    <h4 className="font-medium text-white mb-1">{guide.title}</h4>
                    <p className="text-sm text-gray-400">{guide.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 模板页面 */}
        {activeTab === 'templates' && (
          <div className="space-y-4">
            {/* 分类筛选 */}
            <div className="flex items-center space-x-2 overflow-x-auto scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex-shrink-0 flex items-center px-3 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === category.id
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="mr-1">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>

            {/* 模板网格 */}
            <div className="grid grid-cols-2 gap-4">
              {filteredTemplates.map((template) => (
                <div key={template.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/30">
                  <div className="relative">
                    <img
                      src={template.preview}
                      alt={template.name}
                      className="w-full h-32 object-cover"
                    />
                    {template.isPremium && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                        ⭐ 高级
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h4 className="font-medium text-white mb-1">{template.name}</h4>
                    <p className="text-xs text-gray-400 mb-2 line-clamp-2">{template.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {template.tags.slice(0, 2).map((tag, index) => (
                        <span key={index} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => handleUseTemplate(template.id)}
                      className="w-full bg-purple-500 hover:bg-purple-600 text-white text-sm py-2 rounded-lg transition-all"
                    >
                      使用模板
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 作品页面 */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            {projects.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-300 mb-2">还没有作品</h3>
                <p className="text-gray-400 mb-4">开始你的第一个创作项目吧</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-all"
                >
                  开始创作
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center">
                      <img
                        src={project.thumbnail}
                        alt={project.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="ml-4 flex-1">
                        <h4 className="font-medium text-white">{project.name}</h4>
                        <p className="text-sm text-gray-400">{project.lastModified}</p>
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                            <span>进度</span>
                            <span>{project.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-1.5">
                            <div 
                              className="bg-purple-500 h-1.5 rounded-full transition-all"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleOpenProject(project.id)}
                        className="ml-4 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg text-sm transition-all"
                      >
                        编辑
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 加载状态 */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white font-medium">AI正在为你创建...</p>
            <p className="text-gray-400 text-sm mt-1">请稍候片刻</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkshopPage;