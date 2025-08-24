# 🧸 毛绒AI伙伴应用

一个温暖可爱的AI伙伴应用，为用户提供陪伴、学习支持和情感交流的数字化毛绒玩具体验。

## ✨ 功能特性

###  主控台 (AI Companion Console)
- **智能对话系统**: 与毛绒AI伙伴进行自然语言交流
- **情感状态监控**: 实时显示AI伙伴的情绪和能量状态
- **个性化交互**: 根据用户偏好调整AI伙伴的行为模式
- **学习进度追踪**: 记录和展示学习成果

###  社区广场 (Community Plaza)
- **用户分享**: 展示用户与AI伙伴的互动故事
- **创作展示**: 分享个性化的AI伙伴设计和场景
- **社交互动**: 点赞、评论和关注其他用户
- **热门内容**: 发现社区中的精彩内容

###  创作工坊 (Creation Workshop)
- **AI伙伴定制**: 设计独特的毛绒AI伙伴外观和性格
- **场景创建**: 构建专属的互动场景和环境
- **模板库**: 提供丰富的预设模板供选择
- **实时预览**: 即时查看创作效果

###  记忆相册 (Memory Album)
- **互动记录**: 保存与AI伙伴的珍贵时刻
- **成长轨迹**: 记录AI伙伴的学习和成长过程
- **分类管理**: 按时间、事件、情感等维度整理记忆
- **分享功能**: 将美好回忆分享到社区

###  好友系统 (Friends)
- **好友列表**: 管理和查看好友的AI伙伴
- **互动交流**: 与好友进行AI伙伴相关的交流
- **状态更新**: 查看好友的最新动态

###  商店 (Shop)
- **外观道具**: 购买AI伙伴的服装和配饰
- **功能升级**: 解锁新的交互功能和能力
- **会员服务**: 享受高级功能和专属内容
- **个性化定制**: 定制独特的AI伙伴元素

###  个人中心 (Personal Center)
- **用户资料**: 管理个人信息和偏好设置
- **成就系统**: 查看获得的徽章和成就
- **设置中心**: 调整应用的各项设置
- **数据统计**: 查看使用统计和互动数据

## 🛠️ 技术栈

### 前端框架
- **React 18.3.1**: 现代化的用户界面框架
- **TypeScript**: 类型安全的JavaScript超集
- **Vite 6.3.5**: 快速的构建工具和开发服务器

### 路由和状态管理
- **React Router DOM 7.3.0**: 单页应用路由管理
- **Zustand 5.0.3**: 轻量级状态管理库

### 样式和UI
- **Tailwind CSS 3.4.17**: 实用优先的CSS框架
- **Lucide React 0.511.0**: 现代化图标库
- **PostCSS**: CSS后处理器

### 开发工具
- **ESLint**: 代码质量检查
- **TypeScript ESLint**: TypeScript代码规范
- **Autoprefixer**: CSS自动前缀

### 特色功能
- **深色模式**: 完整的主题切换系统
- **多语言支持**: 国际化语言切换
- **响应式设计**: 适配移动端和桌面端
- **玻璃拟态UI**: 现代化的视觉效果

## 🚀 快速开始

### 环境要求
- Node.js 18.0.0 或更高版本
- npm 或 pnpm 包管理器

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/your-username/plush-ai-companion.git
cd plush-ai-companion
```

2. **安装依赖**
```bash
npm install
# 或者使用 pnpm
pnpm install
```

3. **启动开发服务器**
```bash
npm run dev
# 或者使用 pnpm
pnpm dev
```

4. **打开浏览器**
访问 `http://localhost:5173` 查看应用

### 可用脚本

- `npm run dev`: 启动开发服务器
- `npm run build`: 构建生产版本
- `npm run preview`: 预览生产构建
- `npm run lint`: 运行代码检查
- `npm run check`: 运行TypeScript类型检查

## 📁 项目结构

```
front_AI_hardware/
├── public/                 # 静态资源
│   ├── favicon.svg        # 网站图标
│   └── images/            # 公共图片
├── src/                   # 源代码
│   ├── assets/            # 静态资源
│   │   ├── avatars/       # 用户和AI伙伴头像
│   │   ├── backgrounds/   # 背景图片
│   │   ├── community/     # 社区内容图片
│   │   ├── icons/         # 图标和装饰元素
│   │   ├── memories/      # 记忆相册图片
│   │   ├── shop/          # 商店商品图片
│   │   └── workshop/      # 创作工坊图片
│   ├── components/        # 可复用组件
│   │   ├── AICompanionConsole.tsx  # AI伙伴主控台
│   │   ├── BottomNavigation.tsx    # 底部导航
│   │   ├── TopNavigation.tsx       # 顶部导航
│   │   ├── ThemeToggle.tsx         # 主题切换
│   │   └── Empty.tsx               # 空状态组件
│   ├── contexts/          # React上下文
│   │   ├── ThemeContext.tsx        # 主题上下文
│   │   └── LanguageContext.tsx     # 语言上下文
│   ├── hooks/             # 自定义Hook
│   │   └── useTheme.ts             # 主题Hook
│   ├── lib/               # 工具库
│   │   └── utils.ts                # 通用工具函数
│   ├── pages/             # 页面组件
│   │   ├── CommunityPage.tsx       # 社区广场
│   │   ├── WorkshopPage.tsx        # 创作工坊
│   │   ├── MemoriesPage.tsx        # 记忆相册
│   │   ├── FriendsPage.tsx         # 好友系统
│   │   ├── ShopPage.tsx            # 商店
│   │   └── PersonalPage.tsx        # 个人中心
│   ├── App.tsx            # 应用主组件
│   ├── main.tsx           # 应用入口
│   └── index.css          # 全局样式
├── .gitignore             # Git忽略文件
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript配置
├── tailwind.config.js     # Tailwind配置
├── vite.config.ts         # Vite配置
└── README.md              # 项目说明
```

## 🎨 设计理念

### 视觉风格
- **可爱温暖**: 采用柔和的色彩和圆润的设计元素
- **现代简洁**: 遵循现代UI设计原则，保持界面清爽
- **Gen Z美学**: 符合年轻用户群体的审美偏好

### 色彩方案
- **主色调**: 紫色到粉色渐变 (#8B5CF6 → #EC4899)
- **辅助色**: 蓝色 (#3B82F6)、金色 (#F59E0B)
- **深色模式**: 深灰色背景 (#111827, #1F2937)

### 交互体验
- **流畅动画**: 使用CSS过渡和动画提升用户体验
- **响应式设计**: 适配各种屏幕尺寸
- **触觉反馈**: 模拟真实毛绒玩具的触感体验

## 📱 功能截图

### 主控台界面
- AI伙伴状态显示和实时交互
- 能量、情绪、学习进度等数据可视化
- 智能对话和语音交互功能

### 社区广场
- 用户创作内容展示
- 社交互动和内容发现
- 热门话题和推荐内容

### 创作工坊
- 可视化AI伙伴定制界面
- 丰富的模板和素材库
- 实时预览和调整功能

### 记忆相册
- 时间轴式的记忆展示
- 多维度的内容分类
- 情感标签和回忆搜索

## 🔮 未来扩展 TODO

### 🚀 核心功能增强
- [ ] **AI语音交互**: 集成语音识别和语音合成
- [ ] **AR互动体验**: 增强现实中的AI伙伴投影
- [ ] **情感AI升级**: 更智能的情感理解和回应
- [ ] **学习助手功能**: 个性化学习计划和进度跟踪
- [ ] **多模态交互**: 支持图像、语音、文字多种交互方式

### 🌐 社交和社区
- [ ] **实时聊天系统**: 用户间的即时通讯功能
- [ ] **群组和社团**: 创建兴趣小组和主题社团
- [ ] **活动系统**: 定期举办社区活动和挑战
- [ ] **内容创作工具**: 更丰富的内容创作和编辑功能
- [ ] **用户等级系统**: 基于活跃度的用户成长体系

### 🎮 游戏化元素
- [ ] **成就系统**: 完善的徽章和成就机制
- [ ] **每日任务**: 增加用户粘性的任务系统
- [ ] **AI伙伴养成**: 更深入的养成游戏机制
- [ ] **迷你游戏**: 与AI伙伴一起玩的小游戏
- [ ] **竞技排行榜**: 各种维度的用户排名

### 🛍️ 商业化功能
- [ ] **虚拟商品交易**: 用户间的道具交易市场
- [ ] **NFT集成**: 独特AI伙伴的NFT化
- [ ] **订阅服务**: 高级功能的订阅模式
- [ ] **品牌合作**: 与知名IP的联名合作
- [ ] **实体商品**: 定制毛绒玩具的线下销售

### 🔧 技术优化
- [ ] **PWA支持**: 渐进式Web应用功能
- [ ] **离线模式**: 基础功能的离线使用
- [ ] **性能优化**: 代码分割和懒加载
- [ ] **国际化**: 多语言本地化支持
- [ ] **无障碍访问**: 提升应用的可访问性

### 📊 数据和分析
- [ ] **用户行为分析**: 深入的用户使用数据分析
- [ ] **AI推荐系统**: 个性化内容推荐
- [ ] **情感分析**: 用户情感状态的智能分析
- [ ] **使用报告**: 个人使用习惯和统计报告
- [ ] **A/B测试框架**: 功能优化的测试平台

### 🌟 创新功能
- [ ] **AI伙伴克隆**: 基于真实宠物或人物的AI伙伴
- [ ] **跨平台同步**: 多设备间的数据同步
- [ ] **智能家居集成**: 与IoT设备的联动
- [ ] **健康监测**: 结合可穿戴设备的健康提醒
- [ ] **教育合作**: 与教育机构的学习内容合作

## 🤝 贡献指南

我们欢迎社区贡献！请遵循以下步骤：

1. Fork 项目仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 代码规范
- 使用 TypeScript 进行类型安全开发
- 遵循 ESLint 配置的代码规范
- 组件文件使用 PascalCase 命名
- 工具函数使用 camelCase 命名
- 提交信息使用英文，遵循 Conventional Commits 规范

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系我们

- 项目主页: [GitHub Repository](https://github.com/your-username/plush-ai-companion)
- 问题反馈: [Issues](https://github.com/your-username/plush-ai-companion/issues)
- 功能建议: [Discussions](https://github.com/your-username/plush-ai-companion/discussions)

---

💝 **感谢使用毛绒AI伙伴应用！希望它能为您带来温暖和快乐的数字陪伴体验。**

*Made with ❤️ for Gen Z users who love cute and warm digital companions.*