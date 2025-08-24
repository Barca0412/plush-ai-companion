import React, { useState } from 'react';

interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'personality' | 'appearance' | 'voice' | 'premium' | 'bundle';
  preview: string;
  isPremium?: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  rating: number;
  reviews: number;
  tags: string[];
}

interface Order {
  id: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
}

const ShopPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'shop' | 'orders' | 'premium'>('shop');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<{id: string, quantity: number}[]>([]);

  // 模拟数据
  const shopItems: ShopItem[] = [
    {
      id: '1',
      name: '温柔学姐人格包',
      description: '温暖贴心的学姐人格，擅长鼓励和学习指导，让你的AI伴侣更加体贴入微',
      price: 9.99,
      category: 'personality',
      preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=gentle%20anime%20girl%20with%20warm%20smile%20and%20encouraging%20expression&image_size=square',
      isPopular: true,
      rating: 4.8,
      reviews: 234,
      tags: ['温柔', '学习', '鼓励']
    },
    {
      id: '2',
      name: '活力少女人格包',
      description: '充满活力的开朗人格，带来满满正能量，让每一天都充满阳光',
      price: 8.99,
      originalPrice: 12.99,
      category: 'personality',
      preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=energetic%20anime%20girl%20with%20bright%20smile%20and%20cheerful%20pose&image_size=square',
      isNew: true,
      rating: 4.6,
      reviews: 156,
      tags: ['活力', '开朗', '正能量']
    },
    {
      id: '3',
      name: '校园制服套装',
      description: '经典的校园风格服装搭配，青春洋溢的设计让你的AI伴侣更加可爱',
      price: 4.99,
      category: 'appearance',
      preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20school%20uniform%20outfit%20with%20blue%20and%20white%20colors&image_size=square',
      rating: 4.7,
      reviews: 89,
      tags: ['校园', '制服', '经典']
    },
    {
      id: '4',
      name: '甜美声线包',
      description: '温柔甜美的女声配置，多种音色可选，让对话更加动听',
      price: 6.99,
      category: 'voice',
      preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=sound%20wave%20visualization%20with%20pink%20and%20purple%20colors&image_size=square',
      isPremium: true,
      rating: 4.9,
      reviews: 312,
      tags: ['甜美', '温柔', '女声']
    },
    {
      id: '5',
      name: '梦幻场景包',
      description: '多个精美场景背景，营造不同的互动氛围',
      price: 7.99,
      category: 'appearance',
      preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=dreamy%20fantasy%20scene%20with%20magical%20elements&image_size=square',
      rating: 4.5,
      reviews: 67,
      tags: ['梦幻', '场景', '背景']
    },
    {
      id: '6',
      name: '高级会员月卡',
      description: '解锁所有高级功能，无限创作次数，专属客服支持',
      price: 19.99,
      category: 'premium',
      preview: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20membership%20card%20with%20golden%20design&image_size=square',
      isPremium: true,
      isPopular: true,
      rating: 4.9,
      reviews: 1024,
      tags: ['会员', '高级', '无限']
    }
  ];

  const orders: Order[] = [
    {
      id: '1',
      items: [
        { id: '1', name: '温柔学姐人格包', price: 9.99, quantity: 1 }
      ],
      total: 9.99,
      status: 'completed',
      date: '2024-01-20'
    },
    {
      id: '2',
      items: [
        { id: '3', name: '校园制服套装', price: 4.99, quantity: 1 },
        { id: '5', name: '梦幻场景包', price: 7.99, quantity: 1 }
      ],
      total: 12.98,
      status: 'pending',
      date: '2024-01-22'
    }
  ];

  const categories = [
    { id: 'all', name: '全部', icon: '🛍️' },
    { id: 'personality', name: '人格', icon: '💭' },
    { id: 'appearance', name: '外观', icon: '👗' },
    { id: 'voice', name: '声音', icon: '🎵' },
    { id: 'premium', name: '会员', icon: '⭐' },
    { id: 'bundle', name: '套装', icon: '📦' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? shopItems 
    : shopItems.filter(item => item.category === selectedCategory);

  const cartTotal = cart.reduce((total, cartItem) => {
    const item = shopItems.find(i => i.id === cartItem.id);
    return total + (item ? item.price * cartItem.quantity : 0);
  }, 0);

  const handleAddToCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => 
          item.id === itemId 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: itemId, quantity: 1 }];
    });
  };

  const handleBuyNow = (itemId: string) => {
    console.log('立即购买:', itemId);
  };

  const handleCheckout = () => {
    console.log('结算购物车:', cart);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-600'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      {/* 头部 */}
      <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 z-40">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">商店</h1>
            {cart.length > 0 && (
              <button
                onClick={handleCheckout}
                className="relative p-2 text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5-6m0 0L4 5M7 13h10M17 21a2 2 0 100-4 2 2 0 000 4zM9 21a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </button>
            )}
          </div>
        </div>
        
        {/* 标签页 */}
        <div className="flex items-center px-4 pb-3">
          {[
            { key: 'shop', label: '商店', icon: '🛍️' },
            { key: 'orders', label: '订单', icon: '📋' },
            { key: 'premium', label: '会员', icon: '⭐' }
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
        {/* 商店页面 */}
        {activeTab === 'shop' && (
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

            {/* 商品网格 */}
            <div className="grid grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <div key={item.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700/30">
                  <div className="relative">
                    <img
                      src={item.preview}
                      alt={item.name}
                      className="w-full h-32 object-cover"
                    />
                    {/* 标签 */}
                    <div className="absolute top-2 left-2 flex flex-col space-y-1">
                      {item.isNew && (
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          新品
                        </span>
                      )}
                      {item.isPopular && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          热门
                        </span>
                      )}
                      {item.isPremium && (
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          高级
                        </span>
                      )}
                    </div>
                    {/* 折扣 */}
                    {item.originalPrice && (
                      <div className="absolute top-2 right-2 bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                        -{Math.round((1 - item.price / item.originalPrice) * 100)}%
                      </div>
                    )}
                  </div>
                  
                  <div className="p-3">
                    <h4 className="font-medium text-white mb-1 line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-gray-400 mb-2 line-clamp-2">{item.description}</p>
                    
                    {/* 评分 */}
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {renderStars(item.rating)}
                      </div>
                      <span className="ml-1 text-xs text-gray-400">({item.reviews})</span>
                    </div>
                    
                    {/* 价格 */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <span className="text-lg font-bold text-purple-400">¥{item.price}</span>
                        {item.originalPrice && (
                          <span className="ml-2 text-sm text-gray-500 line-through">¥{item.originalPrice}</span>
                        )}
                      </div>
                    </div>
                    
                    {/* 标签 */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.slice(0, 2).map((tag, index) => (
                        <span key={index} className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* 操作按钮 */}
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleAddToCart(item.id)}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white text-sm py-2 rounded-lg transition-all"
                      >
                        加入购物车
                      </button>
                      <button
                        onClick={() => handleBuyNow(item.id)}
                        className="flex-1 bg-purple-500 hover:bg-purple-600 text-white text-sm py-2 rounded-lg transition-all"
                      >
                        立即购买
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 订单页面 */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-300 mb-2">暂无订单</h3>
                <p className="text-gray-400">去商店看看有什么好东西吧</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-400">订单号: {order.id}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {order.status === 'completed' ? '已完成' :
                       order.status === 'pending' ? '处理中' : '已取消'}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-white">{item.name}</span>
                        <span className="text-gray-400">x{item.quantity}</span>
                        <span className="text-purple-400">¥{item.price}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-700/30">
                    <span className="text-sm text-gray-400">{order.date}</span>
                    <span className="text-lg font-bold text-purple-400">总计: ¥{order.total}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* 会员页面 */}
        {activeTab === 'premium' && (
          <div className="space-y-6">
            {/* 会员状态 */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-500/30">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">普通用户</h3>
                <p className="text-purple-300 mb-4">升级会员解锁更多功能</p>
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-medium hover:scale-105 transition-transform">
                  立即升级
                </button>
              </div>
            </div>

            {/* 会员特权 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">会员特权</h3>
              <div className="space-y-3">
                {[
                  { icon: '🎨', title: '无限创作', desc: '不限制创作次数，随心所欲设计' },
                  { icon: '🎵', title: '高级声音包', desc: '专属音色，更多语音选择' },
                  { icon: '👑', title: '专属标识', desc: '会员身份标识，彰显尊贵' },
                  { icon: '🚀', title: '优先体验', desc: '新功能抢先体验，优先客服' },
                  { icon: '💎', title: '专属内容', desc: '会员专享人格包和外观' },
                  { icon: '☁️', title: '云端同步', desc: '多设备数据同步，永不丢失' }
                ].map((privilege, index) => (
                  <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/30">
                    <div className="flex items-center">
                      <span className="text-2xl mr-4">{privilege.icon}</span>
                      <div>
                        <h4 className="font-medium text-white">{privilege.title}</h4>
                        <p className="text-sm text-gray-400">{privilege.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 会员套餐 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">会员套餐</h3>
              <div className="space-y-3">
                {[
                  { name: '月卡会员', price: 19.99, period: '月', desc: '适合轻度使用' },
                  { name: '季卡会员', price: 49.99, period: '季', desc: '最受欢迎，性价比高', popular: true },
                  { name: '年卡会员', price: 159.99, period: '年', desc: '长期使用，最优惠' }
                ].map((plan, index) => (
                  <div key={index} className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border ${
                    plan.popular ? 'border-purple-500/50 bg-purple-500/10' : 'border-gray-700/30'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center">
                          <h4 className="font-medium text-white">{plan.name}</h4>
                          {plan.popular && (
                            <span className="ml-2 bg-purple-500 text-white text-xs px-2 py-1 rounded-full">
                              推荐
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-400">{plan.desc}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-purple-400">¥{plan.price}</div>
                        <div className="text-sm text-gray-400">/{plan.period}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 购物车悬浮按钮 */}
      {cart.length > 0 && activeTab === 'shop' && (
        <div className="fixed bottom-24 left-4 right-4 bg-gray-800/95 backdrop-blur-md rounded-xl p-4 border border-gray-700/50 z-40">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-white font-medium">购物车 ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
              <div className="text-purple-400 font-bold">¥{cartTotal.toFixed(2)}</div>
            </div>
            <button
              onClick={handleCheckout}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-all"
            >
              去结算
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopPage;