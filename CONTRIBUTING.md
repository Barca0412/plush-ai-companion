# 贡献指南

感谢您对毛绒AI伙伴应用的关注！我们欢迎所有形式的贡献。

## 🤝 如何贡献

### 报告问题

如果您发现了bug或有功能建议，请：

1. 检查 [Issues](https://github.com/your-username/plush-ai-companion/issues) 确认问题未被报告
2. 创建新的 Issue，详细描述问题或建议
3. 使用适当的标签标记您的 Issue

### 提交代码

1. **Fork 项目**
   ```bash
   git clone https://github.com/your-username/plush-ai-companion.git
   cd plush-ai-companion
   ```

2. **创建功能分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **进行开发**
   - 遵循项目的代码规范
   - 添加必要的测试
   - 确保代码通过所有检查

4. **提交更改**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **推送分支**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **创建 Pull Request**
   - 详细描述您的更改
   - 链接相关的 Issues
   - 等待代码审查

## 📝 代码规范

### TypeScript
- 使用 TypeScript 进行类型安全开发
- 为所有函数和组件添加适当的类型注解
- 避免使用 `any` 类型

### React 组件
- 使用函数组件和 Hooks
- 组件文件使用 PascalCase 命名（如 `MyComponent.tsx`）
- 保持组件小而专注，单一职责
- 使用 TypeScript 接口定义 Props

### 样式
- 使用 Tailwind CSS 进行样式设计
- 避免内联样式，除非必要
- 保持响应式设计原则
- 支持深色模式

### 文件命名
- 组件文件：`PascalCase.tsx`
- 工具函数：`camelCase.ts`
- 常量文件：`UPPER_SNAKE_CASE.ts`
- 页面文件：`PascalCasePage.tsx`

### 提交信息

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复bug
- `docs:` 文档更新
- `style:` 代码格式化
- `refactor:` 代码重构
- `test:` 添加测试
- `chore:` 构建过程或辅助工具的变动

示例：
```
feat: add dark mode toggle component
fix: resolve memory leak in AI companion console
docs: update installation instructions
```

## 🧪 测试

在提交代码前，请确保：

1. **运行类型检查**
   ```bash
   npm run check
   ```

2. **运行代码检查**
   ```bash
   npm run lint
   ```

3. **构建项目**
   ```bash
   npm run build
   ```

4. **测试功能**
   - 在不同浏览器中测试
   - 验证响应式设计
   - 测试深色/浅色模式切换

## 🎨 设计指南

### 视觉风格
- 保持可爱、温暖的设计风格
- 使用柔和的色彩和圆润的边角
- 符合 Gen Z 用户的审美偏好

### 用户体验
- 优先考虑移动端体验
- 保持界面简洁直观
- 提供流畅的动画和过渡效果

### 可访问性
- 确保足够的颜色对比度
- 支持键盘导航
- 添加适当的 ARIA 标签

## 📋 开发环境设置

1. **环境要求**
   - Node.js 18.0.0+
   - npm 或 pnpm

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **配置编辑器**
   - 推荐使用 VS Code
   - 安装 ESLint 和 Prettier 扩展
   - 启用保存时自动格式化

## 🚀 发布流程

项目维护者会处理版本发布：

1. 更新版本号
2. 生成更新日志
3. 创建 GitHub Release
4. 部署到生产环境

## 📞 联系我们

如果您有任何问题或建议，可以通过以下方式联系我们：

- GitHub Issues: [项目Issues页面](https://github.com/your-username/plush-ai-companion/issues)
- GitHub Discussions: [项目讨论页面](https://github.com/your-username/plush-ai-companion/discussions)

## 📄 许可证

通过贡献代码，您同意您的贡献将在 [MIT License](LICENSE) 下授权。

---

再次感谢您的贡献！每一个贡献都让毛绒AI伙伴应用变得更好。💝