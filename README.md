# 拆开听

在浏览器里把一首歌拆成一件件乐器来听：**https://susanli92.github.io/music-stems/**

- **本地音乐库**：选一次音乐文件夹，左边看文件夹、右边看歌曲，可以直接播放。
- **拆分**：鼓（底鼓、军鼓、通鼓、短镲、长镲）、人声（主唱、和声）、贝斯、吉他、钢琴、其他，每一轨都能单独听。
- **按角色分类**：分成鼓和打击、低音、和声、旋律、效果。几种声音混在同一轨时，用颜色标出各在哪里，分错了可以手动改。每一轨都写明类别、乐器、频段和它在歌里的作用。
- **AI 音色说明**：填一次 Gemini / OpenAI / 豆包的 API Key，AI 会听完整首歌，写出每种声音是什么、什么质感、在哪几秒出现，并标出 Intro、Verse、Chorus 等段落。
- **音色本**：收藏喜欢的音色，按类别放在一起对比，一键去 Splice 搜类似素材。

拆分全部在你自己的电脑上运行，歌曲不会上传；只有填了 AI Key，才会把歌发给你选的那家 AI。Key 只存在你的浏览器里。第一次使用要下载约 500 MB 的模型，建议用有显卡的电脑和新版 Chrome 或 Edge。

也可以从 Spicetify 插件 [AI Filter](https://github.com/susanli92/spicetify-ai-filter) 的「正在听」页直接打开。

## 开发

纯静态网页，没有构建步骤。本地运行：`python3 -m http.server`，然后打开 http://localhost:8000 。测试：`npm test`。开发笔记见 [CLAUDE.md](CLAUDE.md)。

## 许可

代码 MIT。模型由浏览器从 Hugging Face 下载，各自的许可见其页面。
