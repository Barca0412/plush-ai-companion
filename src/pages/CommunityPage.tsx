import React, { useState } from 'react';

// 导入本地图片
import communityBackground from '../assets/backgrounds/community-background.png';
import plushStudyScene from '../assets/community/plush-ai-study-scene.png';
import plushGrowthMemory from '../assets/community/plush-growth-memory.png';
import plushPersonalityDesign from '../assets/community/plush-personality-design.png';

interface Post {
  id: string;
  user: {
    id: string;
    username: string;
    avatar: string;
    isVerified?: boolean;
  };
  content: string;
  images?: string[];
  video?: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  timestamp: string;
  tags: string[];
}

interface Topic {
  id: string;
  name: string;
  count: number;
  isHot?: boolean;
}

const CommunityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recommend' | 'following' | 'hot'>('recommend');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  // 模拟数据
  const topics: Topic[] = [
    { id: '1', name: '全部', count: 0 },
    { id: '2', name: '毛绒伙伴日常', count: 1234, isHot: true },
    { id: '3', name: '毛绒玩具定制', count: 856 },
    { id: '4', name: '拥抱互动分享', count: 642, isHot: true },
    { id: '5', name: '温暖成长记录', count: 423 }
  ];

  const posts: Post[] = [
    {
      id: '1',
      user: {
        id: '1',
        username: '小艾同学',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20anime%20girl%20avatar%20with%20purple%20hair%20and%20friendly%20smile&image_size=square',
        isVerified: true
      },
      content: '今天我的毛绒AI伙伴学会了新技能！轻抚她柔软的身体时，她会温暖地回应并帮我制定学习计划，还会在我偷懒的时候轻轻震动提醒我 💜 感觉有个真实可触摸的贴心伙伴真的太棒了~',
      images: [
        plushStudyScene
      ],
      likes: 128,
      comments: 23,
      shares: 12,
      isLiked: false,
      timestamp: '2小时前',
      tags: ['毛绒伙伴日常', '触感互动']
    },
    {
      id: '2',
      user: {
        id: '2',
        username: '创意工坊师',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20designer%20avatar%20with%20colorful%20hair%20and%20artistic%20style&image_size=square',
        isVerified: true
      },
      content: '分享一个超可爱的毛绒伙伴定制！温柔系学姐人格配上超柔软的粉色毛绒外观，专门为需要拥抱安慰的同学设计。她会用最温暖的话语和柔软的触感陪伴你度过每一个困难时刻 ✨',
      images: [
        plushPersonalityDesign
      ],
      likes: 256,
      comments: 45,
      shares: 28,
      isLiked: true,
      timestamp: '4小时前',
      tags: ['毛绒玩具定制', '温柔系']
    },
    {
      id: '3',
      user: {
        id: '3',
        username: '记忆收藏家',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=nostalgic%20character%20avatar%20with%20dreamy%20expression&image_size=square'
      },
      content: '和我的毛绒AI伙伴一起度过了100天！从最初小心翼翼的触摸到现在每晚的温暖拥抱，每一个成长瞬间都被完美记录。看着我们的回忆相册和她越来越柔软的毛绒身体，真的很感动 🥺',
      video: 'https://example.com/memory-video.mp4',
      likes: 89,
      comments: 16,
      shares: 8,
      isLiked: false,
      timestamp: '6小时前',
      tags: ['温暖成长记录', '100天纪念']
    }
  ];

  const handleLike = (postId: string) => {
    // 处理点赞逻辑
    console.log('点赞帖子:', postId);
  };

  const handleComment = (postId: string) => {
    // 处理评论逻辑
    console.log('评论帖子:', postId);
  };

  const handleShare = (postId: string) => {
    // 处理分享逻辑
    console.log('分享帖子:', postId);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* 头部 */}
      <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 z-40">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold text-center text-white">毛绒伙伴社区</h1>
        </div>
        
        {/* 标签页 */}
        <div className="flex items-center px-4 pb-3">
          {[
            { key: 'recommend', label: '推荐' },
            { key: 'following', label: '关注' },
            { key: 'hot', label: '热门' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all mr-3 ${
                activeTab === tab.key
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 话题标签 */}
        <div className="px-4 pb-3">
          <div className="flex items-center space-x-2 overflow-x-auto scrollbar-hide">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic.id === selectedTopic ? null : topic.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedTopic === topic.id
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                    : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50'
                }`}
              >
                {topic.name}
                {topic.count > 0 && (
                  <span className="ml-1 text-xs opacity-70">{topic.count}</span>
                )}
                {topic.isHot && (
                  <span className="ml-1 text-orange-400">🔥</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 py-4 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/30">
            {/* 用户信息 */}
            <div className="flex items-center mb-3">
              <img
                src={post.user.avatar}
                alt={post.user.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="ml-3 flex-1">
                <div className="flex items-center">
                  <span className="font-medium text-white">{post.user.username}</span>
                  {post.user.isVerified && (
                    <svg className="w-4 h-4 ml-1 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-400">{post.timestamp}</span>
              </div>
              <button className="text-gray-400 hover:text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>

            {/* 内容 */}
            <p className="text-gray-200 mb-3 leading-relaxed">{post.content}</p>

            {/* 媒体内容 */}
            {post.images && post.images.length > 0 && (
              <div className="mb-3 rounded-xl overflow-hidden">
                <img
                  src={post.images[0]}
                  alt="Post content"
                  className="w-full h-48 object-cover"
                />
              </div>
            )}

            {post.video && (
              <div className="mb-3 rounded-xl overflow-hidden bg-gray-700 h-48 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-gray-400">点击播放视频</p>
                </div>
              </div>
            )}

            {/* 标签 */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* 互动按钮 */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-700/30">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                  post.isLiked
                    ? 'text-red-400 bg-red-500/10'
                    : 'text-gray-400 hover:text-red-400 hover:bg-red-500/10'
                }`}
              >
                <svg className="w-5 h-5" fill={post.isLiked ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="text-sm">{post.likes}</span>
              </button>

              <button
                onClick={() => handleComment(post.id)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span className="text-sm">{post.comments}</span>
              </button>

              <button
                onClick={() => handleShare(post.id)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                <span className="text-sm">{post.shares}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 发布按钮 */}
      <button className="fixed bottom-24 right-4 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg flex items-center justify-center z-40 hover:scale-110 transition-transform">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
};

export default CommunityPage;