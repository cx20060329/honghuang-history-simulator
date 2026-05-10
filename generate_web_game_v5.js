#!/usr/bin/env node
/**
 * 洪荒神话 v5.0 网页版游戏生成器
 *
 * 生成可直接部署的 index_v5.0.html 文件
 */

const fs = require('fs');
const path = require('path');

// 加载游戏数据
const dataPath = path.join(__dirname, 'game_data_full_v4.10.json');
const gameData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

console.log('[系统] 加载游戏数据...');
console.log(`  角色: ${gameData.characters.length}`);
console.log(`  节点: ${gameData.storyNodes.length}`);
console.log(`  成就: ${gameData.achievements.length}`);

// 生成HTML
const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>洪荒神话 - 文字冒险游戏</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :root {
      --bg-dark: #1a1a2e;
      --bg-card: #16213e;
      --bg-darker: #0f0f1a;
      --text-gold: #d4af37;
      --text-cream: #f5e6c8;
      --text-dim: #8b8b8b;
      --accent-red: #c41e3a;
      --accent-blue: #4a90d9;
      --border-gold: #8b7355;
    }

    body {
      font-family: "Microsoft YaHei", "SimHei", sans-serif;
      background: linear-gradient(135deg, var(--bg-dark) 0%, var(--bg-darker) 100%);
      color: var(--text-cream);
      min-height: 100vh;
      line-height: 1.6;
    }

    /* 角色选择界面 */
    #character-select {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    #character-select h1 {
      font-size: 2.5em;
      color: var(--text-gold);
      text-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
      margin-bottom: 10px;
    }

    #character-select .subtitle {
      color: var(--text-dim);
      margin-bottom: 30px;
    }

    .character-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      max-width: 900px;
      width: 100%;
    }

    .character-card {
      background: var(--bg-card);
      border: 1px solid var(--border-gold);
      border-radius: 10px;
      padding: 15px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .character-card:hover {
      transform: translateY(-5px);
      border-color: var(--text-gold);
      box-shadow: 0 10px 30px rgba(212, 175, 55, 0.2);
    }

    .character-card .name {
      font-size: 1.2em;
      color: var(--text-gold);
      margin-bottom: 5px;
    }

    .character-card .title {
      font-size: 0.9em;
      color: var(--text-dim);
      margin-bottom: 10px;
    }

    .character-card .faction {
      font-size: 0.8em;
      color: var(--accent-blue);
    }

    /* 游戏主界面 */
    #game-container {
      display: none;
      min-height: 100vh;
      flex-direction: column;
    }

    /* 顶部信息栏 */
    #info-bar {
      background: var(--bg-card);
      border-bottom: 1px solid var(--border-gold);
      padding: 10px 15px;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    #info-bar .character-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    #info-bar .name-title {
      color: var(--text-gold);
    }

    #info-bar .attributes {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    #info-bar .attr {
      font-size: 0.85em;
    }

    #info-bar .attr-label {
      color: var(--text-dim);
    }

    #info-bar .attr-value {
      color: var(--text-cream);
    }

    /* 剧情文本区 */
    #story-area {
      flex: 1;
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
      width: 100%;
    }

    #story-box {
      background: var(--bg-card);
      border: 1px solid var(--border-gold);
      border-radius: 10px;
      padding: 20px;
      min-height: 300px;
    }

    #story-title {
      color: var(--text-gold);
      font-size: 1.3em;
      margin-bottom: 15px;
      border-bottom: 1px solid var(--border-gold);
      padding-bottom: 10px;
    }

    #story-content {
      white-space: pre-wrap;
      line-height: 1.8;
    }

    /* 选项区 */
    #choices-area {
      padding: 15px;
      max-width: 800px;
      margin: 0 auto;
      width: 100%;
    }

    .choice-btn {
      display: block;
      width: 100%;
      background: var(--bg-card);
      border: 1px solid var(--border-gold);
      color: var(--text-cream);
      padding: 12px 20px;
      margin-bottom: 10px;
      border-radius: 8px;
      cursor: pointer;
      text-align: left;
      transition: all 0.3s ease;
      font-size: 1em;
    }

    .choice-btn:hover:not(:disabled) {
      background: var(--bg-darker);
      border-color: var(--text-gold);
      transform: translateX(5px);
    }

    .choice-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      color: var(--text-dim);
    }

    .choice-btn .locked-hint {
      font-size: 0.8em;
      color: var(--accent-red);
    }

    /* 底部功能栏 */
    #action-bar {
      background: var(--bg-card);
      border-top: 1px solid var(--border-gold);
      padding: 10px 15px;
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .action-btn {
      background: transparent;
      border: 1px solid var(--border-gold);
      color: var(--text-gold);
      padding: 8px 16px;
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .action-btn:hover {
      background: var(--text-gold);
      color: var(--bg-dark);
    }

    /* 模态框 */
    .modal {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: 1000;
      justify-content: center;
      align-items: center;
    }

    .modal.active {
      display: flex;
    }

    .modal-content {
      background: var(--bg-card);
      border: 1px solid var(--border-gold);
      border-radius: 10px;
      padding: 20px;
      max-width: 500px;
      width: 90%;
      max-height: 80vh;
      overflow-y: auto;
    }

    .modal-header {
      color: var(--text-gold);
      font-size: 1.3em;
      margin-bottom: 15px;
      border-bottom: 1px solid var(--border-gold);
      padding-bottom: 10px;
    }

    .modal-close {
      float: right;
      cursor: pointer;
      color: var(--text-dim);
    }

    .modal-close:hover {
      color: var(--text-gold);
    }

    /* 成就列表 */
    .achievement-item {
      padding: 10px;
      border-bottom: 1px solid var(--border-gold);
    }

    .achievement-item.unlocked {
      color: var(--text-gold);
    }

    .achievement-item.locked {
      color: var(--text-dim);
    }

    .achievement-item .name {
      font-weight: bold;
    }

    .achievement-item .desc {
      font-size: 0.9em;
    }

    /* 结局分享 */
    #ending-share {
      text-align: center;
      padding: 20px;
    }

    #ending-share h2 {
      color: var(--text-gold);
      margin-bottom: 20px;
    }

    #share-btn {
      background: var(--text-gold);
      color: var(--bg-dark);
      border: none;
      padding: 12px 30px;
      border-radius: 5px;
      cursor: pointer;
      font-size: 1.1em;
    }

    #share-btn:hover {
      opacity: 0.9;
    }

    /* 响应式 */
    @media (max-width: 600px) {
      #character-select h1 {
        font-size: 1.8em;
      }

      .character-grid {
        grid-template-columns: 1fr;
      }

      #info-bar .attributes {
        font-size: 0.8em;
      }

      #story-box {
        padding: 15px;
      }

      .choice-btn {
        padding: 10px 15px;
      }
    }

    /* 打字机光标 */
    .typing-cursor {
      animation: blink 1s infinite;
    }

    @keyframes blink {
      0%, 50% { opacity: 1; }
      51%, 100% { opacity: 0; }
    }
  </style>
</head>
<body>
  <!-- 角色选择界面 -->
  <div id="character-select">
    <h1>洪荒神话</h1>
    <p class="subtitle">选择你的命运</p>
    <div class="character-grid" id="character-grid"></div>
  </div>

  <!-- 游戏主界面 -->
  <div id="game-container">
    <div id="info-bar">
      <div class="character-info">
        <div class="name-title">
          <span id="char-name">角色名</span>
          <span id="char-title">称号</span>
        </div>
        <div class="attributes">
          <span class="attr"><span class="attr-label">根脚:</span> <span id="attr-genjiao" class="attr-value">0</span></span>
          <span class="attr"><span class="attr-label">气运:</span> <span id="attr-qiyun" class="attr-value">0</span></span>
          <span class="attr"><span class="attr-label">道行:</span> <span id="attr-daohang" class="attr-value">0</span></span>
          <span class="attr"><span class="attr-label">声望:</span> <span id="attr-shengwang" class="attr-value">0</span></span>
          <span class="attr"><span class="attr-label">心性:</span> <span id="attr-xinxing" class="attr-value">0</span></span>
        </div>
      </div>
    </div>

    <div id="story-area">
      <div id="story-box">
        <div id="story-title">章节标题</div>
        <div id="story-content">剧情内容</div>
      </div>
    </div>

    <div id="choices-area"></div>

    <div id="action-bar">
      <button class="action-btn" onclick="showSaveModal()">存档</button>
      <button class="action-btn" onclick="showLoadModal()">读档</button>
      <button class="action-btn" onclick="showAttributesModal()">属性</button>
      <button class="action-btn" onclick="showAchievementsModal()">成就</button>
    </div>
  </div>

  <!-- 存档模态框 -->
  <div class="modal" id="save-modal">
    <div class="modal-content">
      <div class="modal-header">
        <span class="modal-close" onclick="closeModal('save-modal')">×</span>
        存档
      </div>
      <div id="save-slots"></div>
    </div>
  </div>

  <!-- 读档模态框 -->
  <div class="modal" id="load-modal">
    <div class="modal-content">
      <div class="modal-header">
        <span class="modal-close" onclick="closeModal('load-modal')">×</span>
        读档
      </div>
      <div id="load-slots"></div>
    </div>
  </div>

  <!-- 属性模态框 -->
  <div class="modal" id="attributes-modal">
    <div class="modal-content">
      <div class="modal-header">
        <span class="modal-close" onclick="closeModal('attributes-modal')">×</span>
        角色属性
      </div>
      <div id="attributes-detail"></div>
    </div>
  </div>

  <!-- 成就模态框 -->
  <div class="modal" id="achievements-modal">
    <div class="modal-content">
      <div class="modal-header">
        <span class="modal-close" onclick="closeModal('achievements-modal')">×</span>
        成就 (<span id="achievement-count">0</span>/<span id="achievement-total">0</span>)
      </div>
      <div id="achievements-list"></div>
    </div>
  </div>

  <!-- 结局分享 -->
  <div class="modal" id="ending-modal">
    <div class="modal-content">
      <div id="ending-share">
        <h2 id="ending-title">结局标题</h2>
        <p id="ending-text"></p>
        <button id="share-btn" onclick="shareEnding()">分享你的洪荒故事</button>
      </div>
    </div>
  </div>

  <script>
    // ==================== 游戏数据 ====================
    const GAME_DATA = ${JSON.stringify(gameData)};

    // ==================== 游戏状态 ====================
    let gameState = {
      character: null,
      currentNodeId: 'node_phase1_start',
      attributes: {},
      items: [],
      relationships: {},
      flags: {},
      achievements: [],
      history: []
    };

    // ==================== 初始化 ====================
    function init() {
      renderCharacterSelect();
      loadAutoSave();
    }

    // ==================== 角色选择 ====================
    function renderCharacterSelect() {
      const grid = document.getElementById('character-grid');
      grid.innerHTML = '';

      GAME_DATA.characters.forEach(char => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.onclick = () => selectCharacter(char.id);
        card.innerHTML = \`
          <div class="name">\${char.name}</div>
          <div class="title">\${char.title}</div>
          <div class="faction">\${char.faction}</div>
        \`;
        grid.appendChild(card);
      });
    }

    function selectCharacter(charId) {
      const char = GAME_DATA.characters.find(c => c.id === charId);
      if (!char) return;

      gameState.character = char;
      gameState.currentNodeId = 'node_phase1_start';
      gameState.attributes = {};
      gameState.items = char.startingItems ? [...char.startingItems] : [];
      gameState.relationships = {};
      gameState.flags = {};
      gameState.achievements = [];
      gameState.history = [];

      // 初始化属性
      for (const [name, config] of Object.entries(char.attributes)) {
        gameState.attributes[name] = config.default;
      }

      // 初始化关系
      if (char.startingRelationships) {
        char.startingRelationships.forEach(rel => {
          gameState.relationships[rel.characterId] = rel.value;
        });
      }

      // 切换到游戏界面
      document.getElementById('character-select').style.display = 'none';
      document.getElementById('game-container').style.display = 'flex';

      updateUI();
      loadNode(gameState.currentNodeId);
    }

    // ==================== 节点加载 ====================
    function loadNode(nodeId) {
      const node = GAME_DATA.storyNodes.find(n => n.id === nodeId);
      if (!node) {
        console.error('节点不存在:', nodeId);
        return;
      }

      gameState.currentNodeId = nodeId;
      gameState.history.push(nodeId);

      // 应用节点效果
      if (node.effects) {
        applyEffects(node.effects);
      }

      // 更新UI
      updateUI();

      // 显示剧情
      displayStory(node);

      // 检查结局
      if (node.type === 'ending') {
        showEnding(node);
        return;
      }

      // 处理自动跳转
      if (node.autoNextId) {
        setTimeout(() => loadNode(node.autoNextId), 500);
        return;
      }

      // 显示选项
      displayChoices(node);
    }

    // ==================== 剧情显示 ====================
    function displayStory(node) {
      const titleEl = document.getElementById('story-title');
      const contentEl = document.getElementById('story-content');

      titleEl.textContent = node.title || '';
      contentEl.innerHTML = '';

      // 打字机效果
      const content = node.content || '';
      let index = 0;

      function typeWriter() {
        if (index < content.length) {
          contentEl.innerHTML = content.substring(0, index + 1) + '<span class="typing-cursor">|</span>';
          index++;
          setTimeout(typeWriter, 20);
        } else {
          contentEl.innerHTML = content;
        }
      }

      typeWriter();
    }

    // ==================== 选项显示 ====================
    function displayChoices(node) {
      const choicesArea = document.getElementById('choices-area');
      choicesArea.innerHTML = '';

      if (!node.choices || node.choices.length === 0) {
        return;
      }

      node.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';

        const available = checkConditions(choice.conditions);
        btn.disabled = !available;
        btn.textContent = choice.text;

        if (!available && choice.conditions) {
          const hints = choice.conditions.map(c => getConditionHint(c)).filter(h => h);
          if (hints.length > 0) {
            btn.innerHTML = \`\${choice.text} <span class="locked-hint">[\${hints.join(', ')}]</span>\`;
          }
        }

        btn.onclick = () => selectChoice(choice);
        choicesArea.appendChild(btn);
      });
    }

    function selectChoice(choice) {
      // 应用选项效果
      if (choice.effects) {
        applyEffects(choice.effects);
      }

      // 跳转到下一节点
      if (choice.nextNodeId) {
        loadNode(choice.nextNodeId);
      }
    }

    // ==================== 条件检查 ====================
    function checkConditions(conditions) {
      if (!conditions || conditions.length === 0) return true;

      for (const cond of conditions) {
        switch (cond.type) {
          case 'attribute':
            const attrValue = gameState.attributes[cond.target] || 0;
            if (!compare(attrValue, cond.operator, cond.value)) return false;
            break;
          case 'item':
            const hasItem = gameState.items.includes(cond.target);
            if (cond.operator === 'has' && !hasItem) return false;
            if (cond.operator === 'not_has' && hasItem) return false;
            break;
          case 'flag':
            const flagValue = gameState.flags[cond.target];
            if (!compare(flagValue, cond.operator, cond.value)) return false;
            break;
          case 'character':
            if (cond.target !== gameState.character.id) return false;
            break;
          case 'role_tag':
            const hasTag = gameState.character.role_tags && gameState.character.role_tags.includes(cond.target);
            if (cond.operator === 'has_tag' && !hasTag) return false;
            if (cond.operator === 'has_not_tag' && hasTag) return false;
            break;
        }
      }

      return true;
    }

    function compare(a, op, b) {
      switch (op) {
        case '>=': return (a || 0) >= b;
        case '<=': return (a || 0) <= b;
        case '==': return a == b;
        case '!=': return a != b;
        case '>': return (a || 0) > b;
        case '<': return (a || 0) < b;
        case 'has': return !!a;
        case 'not_has': return !a;
        default: return false;
      }
    }

    function getConditionHint(cond) {
      switch (cond.type) {
        case 'attribute':
          const current = gameState.attributes[cond.target] || 0;
          return \`\${cond.target}需要\${cond.value} (当前\${current})\`;
        case 'item':
          return cond.operator === 'has' ? \`需要物品: \${cond.target}\` : '';
        case 'flag':
          return \`需要条件\`;
        case 'character':
          return \`角色限制\`;
        case 'role_tag':
          return \`需要身份: \${cond.target}\`;
        default:
          return '';
      }
    }

    // ==================== 效果应用 ====================
    function applyEffects(effects) {
      if (!effects) return;

      for (const effect of effects) {
        switch (effect.type) {
          case 'attribute_change':
            const current = gameState.attributes[effect.target] || 0;
            gameState.attributes[effect.target] = Math.max(0, Math.min(100, current + effect.value));
            break;
          case 'add_item':
            if (!gameState.items.includes(effect.target)) {
              gameState.items.push(effect.target);
            }
            break;
          case 'remove_item':
            const idx = gameState.items.indexOf(effect.target);
            if (idx > -1) gameState.items.splice(idx, 1);
            break;
          case 'set_flag':
            gameState.flags[effect.target] = effect.value;
            break;
          case 'addAchievement':
            if (!gameState.achievements.includes(effect.target)) {
              gameState.achievements.push(effect.target);
            }
            break;
        }
      }

      updateUI();
      autoSave();
    }

    // ==================== UI更新 ====================
    function updateUI() {
      if (!gameState.character) return;

      document.getElementById('char-name').textContent = gameState.character.name;
      document.getElementById('char-title').textContent = gameState.character.title;

      document.getElementById('attr-genjiao').textContent = gameState.attributes.genjiao || 0;
      document.getElementById('attr-qiyun').textContent = gameState.attributes.qiyun || 0;
      document.getElementById('attr-daohang').textContent = gameState.attributes.daohang || 0;
      document.getElementById('attr-shengwang').textContent = gameState.attributes.shengwang || 0;
      document.getElementById('attr-xinxing').textContent = gameState.attributes.xinxing || 0;
    }

    // ==================== 结局 ====================
    function showEnding(node) {
      document.getElementById('ending-title').textContent = node.title;
      document.getElementById('ending-text').textContent = node.content;
      document.getElementById('ending-modal').classList.add('active');
    }

    function shareEnding() {
      const title = document.getElementById('ending-title').textContent;
      const text = \`我在《洪荒神话》中扮演\${gameState.character.name}，达成了「\${title}」结局！\\n\\n来体验你的洪荒之旅吧！\`;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          alert('结局已复制到剪贴板！');
        });
      } else {
        alert(text);
      }
    }

    // ==================== 存档系统 ====================
    function autoSave() {
      localStorage.setItem('honghuang_autosave', JSON.stringify(gameState));
    }

    function loadAutoSave() {
      const saved = localStorage.getItem('honghuang_autosave');
      if (saved) {
        try {
          const state = JSON.parse(saved);
          if (state.character) {
            // 提示是否继续
            if (confirm('检测到自动存档，是否继续游戏？')) {
              gameState = state;
              document.getElementById('character-select').style.display = 'none';
              document.getElementById('game-container').style.display = 'flex';
              updateUI();
              loadNode(gameState.currentNodeId);
            }
          }
        } catch (e) {
          console.error('加载自动存档失败:', e);
        }
      }
    }

    function showSaveModal() {
      const slots = document.getElementById('save-slots');
      slots.innerHTML = '';

      for (let i = 1; i <= 5; i++) {
        const slotData = localStorage.getItem(\`honghuang_save_\${i}\`);
        const slotDiv = document.createElement('div');
        slotDiv.style.cssText = 'padding: 10px; border-bottom: 1px solid var(--border-gold);';

        if (slotData) {
          const data = JSON.parse(slotData);
          slotDiv.innerHTML = \`
            <div>存档 \${i}: \${data.character?.name || '未知'} - \${new Date(data.timestamp).toLocaleString()}</div>
            <button onclick="saveGame(\${i})" style="margin-top: 5px;">覆盖存档</button>
          \`;
        } else {
          slotDiv.innerHTML = \`
            <div>存档 \${i}: 空</div>
            <button onclick="saveGame(\${i})" style="margin-top: 5px;">保存</button>
          \`;
        }

        slots.appendChild(slotDiv);
      }

      document.getElementById('save-modal').classList.add('active');
    }

    function saveGame(slot) {
      gameState.timestamp = Date.now();
      localStorage.setItem(\`honghuang_save_\${slot}\`, JSON.stringify(gameState));
      alert('存档成功！');
      showSaveModal();
    }

    function showLoadModal() {
      const slots = document.getElementById('load-slots');
      slots.innerHTML = '';

      for (let i = 1; i <= 5; i++) {
        const slotData = localStorage.getItem(\`honghuang_save_\${i}\`);
        const slotDiv = document.createElement('div');
        slotDiv.style.cssText = 'padding: 10px; border-bottom: 1px solid var(--border-gold);';

        if (slotData) {
          const data = JSON.parse(slotData);
          slotDiv.innerHTML = \`
            <div>存档 \${i}: \${data.character?.name || '未知'} - \${new Date(data.timestamp).toLocaleString()}</div>
            <button onclick="loadGame(\${i})" style="margin-top: 5px;">读取</button>
          \`;
        } else {
          slotDiv.innerHTML = \`<div>存档 \${i}: 空</div>\`;
        }

        slots.appendChild(slotDiv);
      }

      document.getElementById('load-modal').classList.add('active');
    }

    function loadGame(slot) {
      const slotData = localStorage.getItem(\`honghuang_save_\${slot}\`);
      if (slotData) {
        gameState = JSON.parse(slotData);
        updateUI();
        loadNode(gameState.currentNodeId);
        closeModal('load-modal');
      }
    }

    // ==================== 属性详情 ====================
    function showAttributesModal() {
      const detail = document.getElementById('attributes-detail');
      detail.innerHTML = \`
        <div style="margin-bottom: 10px;"><strong>角色:</strong> \${gameState.character?.name || '未选择'}</div>
        <div style="margin-bottom: 10px;"><strong>称号:</strong> \${gameState.character?.title || ''}</div>
        <div style="margin-bottom: 10px;"><strong>阵营:</strong> \${gameState.character?.faction || ''}</div>
        <hr style="border-color: var(--border-gold); margin: 10px 0;">
        <div style="margin-bottom: 5px;"><strong>根脚:</strong> \${gameState.attributes.genjiao || 0}</div>
        <div style="margin-bottom: 5px;"><strong>气运:</strong> \${gameState.attributes.qiyun || 0}</div>
        <div style="margin-bottom: 5px;"><strong>道行:</strong> \${gameState.attributes.daohang || 0}</div>
        <div style="margin-bottom: 5px;"><strong>声望:</strong> \${gameState.attributes.shengwang || 0}</div>
        <div style="margin-bottom: 5px;"><strong>心性:</strong> \${gameState.attributes.xinxing || 0}</div>
        <hr style="border-color: var(--border-gold); margin: 10px 0;">
        <div><strong>物品:</strong> \${gameState.items.length > 0 ? gameState.items.join(', ') : '无'}</div>
      \`;
      document.getElementById('attributes-modal').classList.add('active');
    }

    // ==================== 成就 ====================
    function showAchievementsModal() {
      const list = document.getElementById('achievements-list');
      list.innerHTML = '';

      let unlocked = 0;
      GAME_DATA.achievements.forEach(ach => {
        const isUnlocked = gameState.achievements.includes(ach.id);
        if (isUnlocked) unlocked++;

        const item = document.createElement('div');
        item.className = 'achievement-item ' + (isUnlocked ? 'unlocked' : 'locked');
        item.innerHTML = \`
          <div class="name">\${isUnlocked ? '' : '🔒 '}\${ach.name}</div>
          <div class="desc">\${ach.description}</div>
        \`;
        list.appendChild(item);
      });

      document.getElementById('achievement-count').textContent = unlocked;
      document.getElementById('achievement-total').textContent = GAME_DATA.achievements.length;
      document.getElementById('achievements-modal').classList.add('active');
    }

    // ==================== 模态框控制 ====================
    function closeModal(id) {
      document.getElementById(id).classList.remove('active');
    }

    // 点击模态框外部关闭
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('active');
        }
      });
    });

    // ==================== 启动游戏 ====================
    init();
  </script>
</body>
</html>`;

// 保存文件
const outputPath = path.join(__dirname, 'index_v5.0.html');
fs.writeFileSync(outputPath, html, 'utf8');

console.log('\n[系统] 网页版游戏生成完成!');
console.log(`[系统] 文件路径: ${outputPath}`);
console.log(`[系统] 文件大小: ${(html.length / 1024).toFixed(1)} KB`);
console.log('\n✅ 生成完成！用浏览器打开 index_v5.0.html 即可开始游戏。');
