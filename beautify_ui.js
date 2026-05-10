#!/usr/bin/env node
/**
 * 洪荒神话 index_v5.0.html 界面美化脚本
 */

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index_v5.0.html');
let html = fs.readFileSync(filePath, 'utf8');

console.log('[系统] 读取文件: ' + filePath);
console.log('[系统] 文件大小: ' + html.length + ' 字符');

// 1. 添加新的CSS样式（在 </style> 之前）
const newCSS = `
    /* ===== 美化新增样式 ===== */

    /* 节点类型边框样式 */
    #story-box.milestone {
      border: 2px solid var(--text-gold);
      box-shadow: 0 0 15px rgba(212, 175, 55, 0.3);
    }

    #story-box.battle {
      border: 2px solid var(--accent-red);
      box-shadow: 0 0 15px rgba(196, 30, 58, 0.3);
    }

    #story-box.ending {
      border: 2px solid #9b59b6;
      box-shadow: 0 0 15px rgba(155, 89, 182, 0.3);
    }

    /* 属性变化闪烁动画 */
    @keyframes flash-green {
      0% { background-color: rgba(46, 204, 113, 0.5); }
      100% { background-color: transparent; }
    }

    @keyframes flash-red {
      0% { background-color: rgba(231, 76, 60, 0.5); }
      100% { background-color: transparent; }
    }

    .attr-value.flash-green {
      animation: flash-green 0.5s ease-out;
      color: #2ecc71 !important;
    }

    .attr-value.flash-red {
      animation: flash-red 0.5s ease-out;
      color: #e74c3c !important;
    }

    /* 章节进度灯 */
    #chapter-progress {
      display: flex;
      justify-content: center;
      gap: 15px;
      padding: 10px;
      background: var(--bg-darker);
      border-bottom: 1px solid var(--border-gold);
    }

    .chapter-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #444;
      transition: all 0.3s ease;
      position: relative;
    }

    .chapter-dot::after {
      content: attr(data-chapter);
      position: absolute;
      top: 18px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 0.7em;
      color: var(--text-dim);
      white-space: nowrap;
    }

    .chapter-dot.passed {
      background: #2ecc71;
      box-shadow: 0 0 8px rgba(46, 204, 113, 0.5);
    }

    .chapter-dot.current {
      background: var(--text-gold);
      box-shadow: 0 0 10px rgba(212, 175, 55, 0.7);
      transform: scale(1.2);
    }

    /* 结局面板美化 */
    .ending-frame {
      font-family: monospace;
      color: var(--text-gold);
      white-space: pre;
      text-align: center;
      margin: 20px 0;
      font-size: 0.9em;
      line-height: 1.4;
    }

    #ending-text {
      white-space: pre-wrap;
      line-height: 1.8;
      text-align: left;
    }

    /* 移动端优化 */
    @media (max-width: 600px) {
      .choice-btn, .action-btn {
        min-height: 44px;
        font-size: 16px;
      }

      #story-content {
        line-height: 1.8;
        font-size: 16px;
      }

      .chapter-dot::after {
        display: none;
      }

      #chapter-progress {
        gap: 20px;
      }

      .chapter-dot {
        width: 14px;
        height: 14px;
      }
    }
`;

// 在 </style> 之前插入新CSS
html = html.replace('</style>', newCSS + '\n  </style>');
console.log('[修改] 添加新CSS样式');

// 2. 添加章节进度灯HTML（在 info-bar 之前）
const chapterProgressHTML = `
    <!-- 章节进度灯 -->
    <div id="chapter-progress">
      <div class="chapter-dot" data-chapter="龙汉初劫" data-phase="dragon_phoenix_war"></div>
      <div class="chapter-dot" data-chapter="道魔之战" data-phase="dao_demon_war"></div>
      <div class="chapter-dot" data-chapter="紫霄宫讲道" data-phase="hongjun_lecture"></div>
      <div class="chapter-dot" data-chapter="巫妖崛起" data-phase="wu_yao_rise"></div>
      <div class="chapter-dot" data-chapter="巫妖决战" data-phase="wu_yao_final"></div>
    </div>
`;

html = html.replace('<div id="info-bar">', chapterProgressHTML + '\n    <div id="info-bar">');
console.log('[修改] 添加章节进度灯HTML');

// 3. 修改 displayStory 函数，添加节点类型样式
const oldDisplayStory = `    // ==================== 剧情显示 ====================
    function displayStory(node) {
      const titleEl = document.getElementById('story-title');
      const contentEl = document.getElementById('story-content');

      titleEl.textContent = node.title || '';
      contentEl.innerHTML = '';

      // 打字机效果
      const content = node.content || '';
      let index = 0;

      // 清除之前的内心独白
      currentInnerMonologue = null;

      function typeWriter() {
        if (index < content.length) {
          contentEl.innerHTML = content.substring(0, index + 1) + '<span class="typing-cursor">|</span>';
          index++;
          setTimeout(typeWriter, 20);
        } else {
          contentEl.innerHTML = content;

          // 打字机效果结束后，显示内心独白
          if (currentInnerMonologue) {
            const monologueHtml = \`
              <div class="inner-monologue">
                <div class="inner-monologue-title">💭 内心独白</div>
                \${currentInnerMonologue}
              </div>
            \`;
            contentEl.innerHTML = content + monologueHtml;
          }
        }
      }

      typeWriter();
    }`;

const newDisplayStory = `    // ==================== 剧情显示 ====================
    function displayStory(node) {
      const titleEl = document.getElementById('story-title');
      const contentEl = document.getElementById('story-content');
      const storyBox = document.getElementById('story-box');

      // 根据节点类型设置样式和标题前缀
      storyBox.classList.remove('milestone', 'battle', 'ending');
      let titlePrefix = '';

      switch (node.type) {
        case 'milestone':
          storyBox.classList.add('milestone');
          titlePrefix = '⭐ ';
          break;
        case 'battle':
          storyBox.classList.add('battle');
          titlePrefix = '⚔️ ';
          break;
        case 'ending':
          storyBox.classList.add('ending');
          titlePrefix = '🏁 ';
          break;
      }

      titleEl.textContent = titlePrefix + (node.title || '');
      contentEl.innerHTML = '';

      // 更新章节进度灯
      updateChapterProgress(node.phase);

      // 打字机效果
      const content = node.content || '';
      let index = 0;

      // 清除之前的内心独白
      currentInnerMonologue = null;

      function typeWriter() {
        if (index < content.length) {
          contentEl.innerHTML = content.substring(0, index + 1) + '<span class="typing-cursor">|</span>';
          index++;
          setTimeout(typeWriter, 20);
        } else {
          contentEl.innerHTML = content;

          // 打字机效果结束后，显示内心独白
          if (currentInnerMonologue) {
            const monologueHtml = \`
              <div class="inner-monologue">
                <div class="inner-monologue-title">💭 内心独白</div>
                \${currentInnerMonologue}
              </div>
            \`;
            contentEl.innerHTML = content + monologueHtml;
          }
        }
      }

      typeWriter();
    }

    // 更新章节进度灯
    function updateChapterProgress(currentPhase) {
      const phases = ['dragon_phoenix_war', 'dao_demon_war', 'hongjun_lecture', 'wu_yao_rise', 'wu_yao_final'];
      const currentIndex = phases.indexOf(currentPhase);

      document.querySelectorAll('.chapter-dot').forEach((dot, index) => {
        dot.classList.remove('passed', 'current');
        if (index < currentIndex) {
          dot.classList.add('passed');
        } else if (index === currentIndex) {
          dot.classList.add('current');
        }
      });
    }`;

html = html.replace(oldDisplayStory, newDisplayStory);
console.log('[修改] 更新 displayStory 函数');

// 4. 修改 updateUI 函数，添加属性变化闪烁
const oldUpdateUI = `    // ==================== UI更新 ====================
    function updateUI() {
      if (!gameState.character) return;

      document.getElementById('char-name').textContent = gameState.character.name;
      document.getElementById('char-title').textContent = gameState.character.title;

      document.getElementById('attr-genjiao').textContent = gameState.attributes.genjiao || 0;
      document.getElementById('attr-qiyun').textContent = gameState.attributes.qiyun || 0;
      document.getElementById('attr-daohang').textContent = gameState.attributes.daohang || 0;
      document.getElementById('attr-shengwang').textContent = gameState.attributes.shengwang || 0;
      document.getElementById('attr-xinxing').textContent = gameState.attributes.xinxing || 0;
    }`;

const newUpdateUI = `    // ==================== UI更新 ====================
    // 存储旧属性值用于比较
    let oldAttributes = {};

    function updateUI() {
      if (!gameState.character) return;

      document.getElementById('char-name').textContent = gameState.character.name;
      document.getElementById('char-title').textContent = gameState.character.title;

      // 更新属性并添加闪烁效果
      const attrMap = {
        genjiao: 'attr-genjiao',
        qiyun: 'attr-qiyun',
        daohang: 'attr-daohang',
        shengwang: 'attr-shengwang',
        xinxing: 'attr-xinxing'
      };

      for (const [attr, elementId] of Object.entries(attrMap)) {
        const el = document.getElementById(elementId);
        const newValue = gameState.attributes[attr] || 0;
        const oldValue = oldAttributes[attr] || 0;

        // 移除旧的闪烁类
        el.classList.remove('flash-green', 'flash-red');

        // 如果值变化了，添加闪烁效果
        if (newValue > oldValue) {
          el.classList.add('flash-green');
        } else if (newValue < oldValue) {
          el.classList.add('flash-red');
        }

        el.textContent = newValue;
      }

      // 更新旧属性值
      oldAttributes = { ...gameState.attributes };
    }`;

html = html.replace(oldUpdateUI, newUpdateUI);
console.log('[修改] 更新 updateUI 函数');

// 5. 修改 showEnding 函数，添加ASCII艺术边框
const oldShowEnding = `    // ==================== 结局 ====================
    function showEnding(node) {
      document.getElementById('ending-title').textContent = node.title;
      document.getElementById('ending-text').textContent = node.content;
      document.getElementById('ending-modal').classList.add('active');
    }`;

const newShowEnding = `    // ==================== 结局 ====================
    function showEnding(node) {
      const title = node.title || '结局';
      const content = node.content || '';

      // 创建ASCII艺术边框
      const border = \`
╔══════════════════════════════════════╗
║                                      ║
║         🏁 \${title} 🏁               ║
║                                      ║
╚══════════════════════════════════════╝
\`;

      document.getElementById('ending-title').innerHTML = \`<div class="ending-frame">\${border}</div>\`;
      document.getElementById('ending-text').textContent = content;
      document.getElementById('ending-modal').classList.add('active');
    }`;

html = html.replace(oldShowEnding, newShowEnding);
console.log('[修改] 更新 showEnding 函数');

// 保存修改后的文件
fs.writeFileSync(filePath, html, 'utf8');

console.log('\n[系统] 保存完成: ' + filePath);
console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           界面美化完成！                                ║');
console.log('╚════════════════════════════════════════════════════════╝');

console.log('\n【修改内容汇总】');
console.log('1. ✅ 节点类型区分：milestone金色边框⭐、battle红色边框⚔️、ending紫色边框🏁');
console.log('2. ✅ 属性变化闪烁：增加绿色闪烁、减少红色闪烁');
console.log('3. ✅ 章节进度灯：5个圆点显示当前进度');
console.log('4. ✅ 结局面板美化：ASCII艺术边框');
console.log('5. ✅ 移动端优化：按钮最小高度44px，行高1.8');
