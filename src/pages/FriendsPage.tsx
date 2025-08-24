import React, { useState } from 'react';

interface Friend {
  id: string;
  username: string;
  avatar: string;
  isOnline: boolean;
  lastSeen: string;
  companionName: string;
  companionAvatar: string;
  companionMood: 'happy' | 'excited' | 'calm' | 'sleepy';
  mutualFriends: number;
  isVerified?: boolean;
}

interface FriendRequest {
  id: string;
  from: {
    id: string;
    username: string;
    avatar: string;
  };
  message: string;
  timestamp: string;
}

interface Group {
  id: string;
  name: string;
  description: string;
  avatar: string;
  memberCount: number;
  isJoined: boolean;
  category: string;
  isActive: boolean;
}

const FriendsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'friends' | 'requests' | 'groups' | 'discover'>('friends');
  const [searchQuery, setSearchQuery] = useState('');

  // 模拟数据
  const friends: Friend[] = [
    {
      id: '1',
      username: '小雨同学',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20anime%20girl%20avatar%20with%20blue%20hair&image_size=square',
      isOnline: true,
      lastSeen: '刚刚',
      companionName: '小蓝',
      companionAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20themed%20AI%20companion%20character&image_size=square',
      companionMood: 'happy',
      mutualFriends: 3,
      isVerified: true
    },
    {
      id: '2',
      username: '星空梦想家',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=dreamy%20anime%20character%20with%20starry%20theme&image_size=square',
      isOnline: false,
      lastSeen: '2小时前',
      companionName: '星星',
      companionAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=starry%20night%20themed%20AI%20companion&image_size=square',
      companionMood: 'calm',
      mutualFriends: 1
    },
    {
      id: '3',
      username: '学习小助手',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=studious%20anime%20character%20with%20glasses&image_size=square',
      isOnline: true,
      lastSeen: '刚刚',
      companionName: '小智',
      companionAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=intelligent%20AI%20companion%20with%20book%20theme&image_size=square',
      companionMood: 'excited',
      mutualFriends: 5
    }
  ];

  const friendRequests: FriendRequest[] = [
    {
      id: '1',
      from: {
        id: '4',
        username: '音乐爱好者',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=music%20lover%20anime%20character%20with%20headphones&image_size=square'
      },
      message: '你好！我也喜欢AI伴侣，想和你交个朋友~',
      timestamp: '1小时前'
    },
    {
      id: '2',
      from: {
        id: '5',
        username: '创意工坊',
        avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20artist%20anime%20character&image_size=square'
      },
      message: '看到你的作品很棒，希望能一起交流创作心得！',
      timestamp: '3小时前'
    }
  ];

  const groups: Group[] = [
    {
      id: '1',
      name: 'AI伴侣交流群',
      description: '分享AI伴侣使用心得和有趣故事',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20companion%20community%20group%20icon&image_size=square',
      memberCount: 1234,
      isJoined: true,
      category: '交流',
      isActive: true
    },
    {
      id: '2',
      name: '创作工坊分享',
      description: '展示和讨论AI伴侣创作作品',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=creative%20workshop%20group%20icon%20with%20art%20tools&image_size=square',
      memberCount: 856,
      isJoined: false,
      category: '创作',
      isActive: true
    },
    {
      id: '3',
      name: '学习互助小组',
      description: '一起学习，AI伴侣陪伴成长',
      avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=study%20group%20icon%20with%20books%20and%20learning&image_size=square',
      memberCount: 642,
      isJoined: true,
      category: '学习',
      isActive: false
    }
  ];

  const moodEmojis = {
    happy: '😊',
    excited: '🎉',
    calm: '😌',
    sleepy: '😴'
  };

  const handleAcceptRequest = (requestId: string) => {
    console.log('接受好友请求:', requestId);
  };

  const handleRejectRequest = (requestId: string) => {
    console.log('拒绝好友请求:', requestId);
  };

  const handleJoinGroup = (groupId: string) => {
    console.log('加入群组:', groupId);
  };

  const handleLeaveGroup = (groupId: string) => {
    console.log('退出群组:', groupId);
  };

  const handleChatWithFriend = (friendId: string) => {
    console.log('与好友聊天:', friendId);
  };

  const handleCompanionInteraction = (friendId: string) => {
    console.log('AI伴侣互动:', friendId);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* 头部 */}
      <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 z-40">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold text-center">好友系统</h1>
        </div>
        
        {/* 搜索栏 */}
        <div className="px-4 pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="搜索好友或群组..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 py-2 pl-10 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500/50"
            />
            <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        
        {/* 标签页 */}
        <div className="flex items-center px-4 pb-3">
          {[
            { key: 'friends', label: '好友', count: friends.length },
            { key: 'requests', label: '请求', count: friendRequests.length },
            { key: 'groups', label: '群组', count: groups.filter(g => g.isJoined).length },
            { key: 'discover', label: '发现', count: 0 }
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
              {tab.label}
              {tab.count > 0 && (
                <span className={`ml-1 px-1.5 py-0.5 rounded-full text-xs ${
                  activeTab === tab.key ? 'bg-white/20' : 'bg-purple-500 text-white'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 py-4">
        {/* 好友列表 */}
        {activeTab === 'friends' && (
          <div className="space-y-3">
            {friends.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-300 mb-2">还没有好友</h3>
                <p className="text-gray-400">去发现页面寻找志同道合的朋友吧</p>
              </div>
            ) : (
              friends.map((friend) => (
                <div key={friend.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                  <div className="flex items-center">
                    {/* 用户头像 */}
                    <div className="relative">
                      <img
                        src={friend.avatar}
                        alt={friend.username}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {friend.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
                      )}
                    </div>
                    
                    {/* 用户信息 */}
                    <div className="ml-3 flex-1">
                      <div className="flex items-center">
                        <span className="font-medium text-white">{friend.username}</span>
                        {friend.isVerified && (
                          <svg className="w-4 h-4 ml-1 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                      <p className="text-sm text-gray-400">{friend.isOnline ? '在线' : friend.lastSeen}</p>
                      <p className="text-xs text-gray-500">{friend.mutualFriends} 个共同好友</p>
                    </div>
                    
                    {/* AI伴侣信息 */}
                    <div className="ml-3 flex items-center">
                      <div className="relative">
                        <img
                          src={friend.companionAvatar}
                          alt={friend.companionName}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <span className="absolute -top-1 -right-1 text-xs">
                          {moodEmojis[friend.companionMood]}
                        </span>
                      </div>
                      <span className="ml-2 text-xs text-gray-400">{friend.companionName}</span>
                    </div>
                    
                    {/* 操作按钮 */}
                    <div className="ml-4 flex space-x-2">
                      <button
                        onClick={() => handleChatWithFriend(friend.id)}
                        className="p-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleCompanionInteraction(friend.id)}
                        className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 好友请求 */}
        {activeTab === 'requests' && (
          <div className="space-y-3">
            {friendRequests.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-300 mb-2">暂无好友请求</h3>
                <p className="text-gray-400">当有人想加你为好友时会显示在这里</p>
              </div>
            ) : (
              friendRequests.map((request) => (
                <div key={request.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                  <div className="flex items-start">
                    <img
                      src={request.from.avatar}
                      alt={request.from.username}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-white">{request.from.username}</span>
                        <span className="text-xs text-gray-400">{request.timestamp}</span>
                      </div>
                      <p className="text-sm text-gray-300 mb-3">{request.message}</p>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAcceptRequest(request.id)}
                          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm rounded-lg transition-all"
                        >
                          接受
                        </button>
                        <button
                          onClick={() => handleRejectRequest(request.id)}
                          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded-lg transition-all"
                        >
                          拒绝
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 群组 */}
        {activeTab === 'groups' && (
          <div className="space-y-3">
            {groups.map((group) => (
              <div key={group.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                <div className="flex items-center">
                  <div className="relative">
                    <img
                      src={group.avatar}
                      alt={group.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {group.isActive && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
                    )}
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex items-center">
                      <span className="font-medium text-white">{group.name}</span>
                      <span className="ml-2 px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                        {group.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 mb-1">{group.description}</p>
                    <p className="text-xs text-gray-500">{group.memberCount} 名成员</p>
                  </div>
                  <div className="ml-4">
                    {group.isJoined ? (
                      <button
                        onClick={() => handleLeaveGroup(group.id)}
                        className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded-lg transition-all"
                      >
                        已加入
                      </button>
                    ) : (
                      <button
                        onClick={() => handleJoinGroup(group.id)}
                        className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm rounded-lg transition-all"
                      >
                        加入
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 发现 */}
        {activeTab === 'discover' && (
          <div className="space-y-6">
            {/* 推荐好友 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">推荐好友</h3>
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-gray-400">基于你的兴趣推荐好友</p>
                <p className="text-sm text-gray-500 mt-1">功能开发中...</p>
              </div>
            </div>

            {/* 热门群组 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">热门群组</h3>
              <div className="grid grid-cols-1 gap-3">
                {groups.filter(g => !g.isJoined).map((group) => (
                  <div key={group.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center">
                      <img
                        src={group.avatar}
                        alt={group.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="ml-3 flex-1">
                        <h4 className="font-medium text-white">{group.name}</h4>
                        <p className="text-sm text-gray-400">{group.memberCount} 名成员</p>
                      </div>
                      <button
                        onClick={() => handleJoinGroup(group.id)}
                        className="px-3 py-1.5 bg-purple-500 hover:bg-purple-600 text-white text-sm rounded-lg transition-all"
                      >
                        加入
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 添加好友按钮 */}
      <button className="fixed bottom-24 right-4 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg flex items-center justify-center z-40 hover:scale-110 transition-transform">
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      </button>
    </div>
  );
};

export default FriendsPage;