# 贪吃蛇本地小游戏

一个使用 HTML5 Canvas、CSS 和原生 JavaScript 实现的本地贪吃蛇小游戏，无第三方依赖。

## 项目结构

```text
project-snakegame/
├── css/
│   └── style.css
├── js/
│   └── game.js
├── index.html
└── README.md
```

## 本地运行

直接使用现代浏览器打开 `index.html` 即可运行。也可以在项目目录启动任意静态文件服务器后访问页面。

## 操作方式

- 使用方向键或 WASD 控制移动方向。
- 在触摸屏上可以通过滑动改变方向。
- 吃到食物得 10 分并增长一格。
- 撞到边界或蛇身后游戏结束，可点击“重新开始”。
