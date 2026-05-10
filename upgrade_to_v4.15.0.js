#!/usr/bin/env node
/**
 * 洪荒神话 v4.15.0 深度玩法增强
 *
 * 新增系统：
 * 1. 寿元消耗机制
 * 2. 业力值与心魔惩罚
 * 3. 战斗力+随机博弈系统
 * 4. 修炼-时间消耗动态平衡
 * 5. 随机游历事件
 * 6. 周目传承系统
 */

const fs = require('fs');
const path = require('path');

// 读取备份文件
const htmlPath = path.join(__dirname, 'index_final_v4.14.0_backup.html');
let html = fs.readFileSync(htmlPath, 'utf8');

console.log('╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.15.0 深度玩法增强               ║');
console.log('╚════════════════════════════════════════════════════════╝');

// ==================== 1. 新增CSS样式 ====================
console.log('\n【1】新增CSS样式 - 寿元/业力/传承UI');

const newStyles = `
    /* ========== 深度玩法增强样式 ========== */

    /* 寿元进度条 */
    .lifespan-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 10px;
      background: rgba(0,0,0,0.3);
      border-radius: 5px;
    }
    .lifespan-bar .label {
      color: #ff9500;
      font-size: 0.85em;
    }
    .lifesspan-bar .bar-container {
      width: 80px;
      height: 8px;
      background: #333;
      border-radius: 4px;
      overflow: hidden;
    }
    .lifespan-bar .bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #ff4444, #ff9500, #44ff44);
      transition: width 0.3s ease;
    }
    .lifespan-bar .value {
      color: #ff9500;
      font-size: 0.85em;
      min-width: 40px;
    }

    /* 业力值进度条 */
    .karma-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 5px 10px;
      background: rgba(0,0,0,0.3);
      border-radius: 5px;
    }
    .karma-bar .label {
      font-size: 0.85em;
    }
    .karma-bar.good .label { color: #44ff44; }
    .karma-bar.neutral .label { color: #aaaaaa; }
    .karma-bar.evil .label { color: #ff4444; }
    .karma-bar .bar-container {
      width: 80px;
      height: 8px;
      background: #333;
      border-radius: 4px;
      overflow: hidden;
    }
    .karma-bar .bar-fill {
      height: 100%;
      transition: width 0.3s ease, background 0.3s ease;
    }
    .karma-bar.good .bar-fill { background: #44ff44; }
    .karma-bar.neutral .bar-fill { background: #aaaaaa; }
    .karma-bar.evil .bar-fill { background: #ff4444; }

    /* Debuff 提示 */
    .debuff-indicator {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 8px;
      background: rgba(255, 68, 68, 0.2);
      border: 1px solid #ff4444;
      border-radius: 3px;
      font-size: 0.8em;
      color: #ff6666;
      margin-left: 5px;
    }
    .debuff-indicator.心魔反噬 { border-color: #9944ff; color: #bb66ff; background: rgba(153, 68, 255, 0.2); }
    .debuff-indicator.业火焚身 { border-color: #ff4400; color: #ff6644; background: rgba(255, 68, 0, 0.2); }

    /* 战斗结果弹窗 */
    .battle-result {
      text-align: center;
      padding: 20px;
    }
    .battle-result.victory { color: #44ff44; }
    .battle-result.defeat { color: #ff4444; }
    .battle-result .title {
      font-size: 1.5em;
      margin-bottom: 15px;
    }
    .battle-result .details {
      font-size: 0.9em;
      color: var(--text-dim);
      margin-bottom: 20px;
    }

    /* 传承选择界面 */
    #legacy-select {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      z-index: 2000;
      justify-content: center;
      align-items: center;
      flex-direction: column;
    }
    #legacy-select h2 {
      color: var(--text-gold);
      margin-bottom: 20px;
    }
    .legacy-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      max-width: 800px;
      padding: 20px;
    }
    .legacy-card {
      background: var(--bg-card);
      border: 1px solid var(--border-gold);
      border-radius: 10px;
      padding: 15px;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .legacy-card:hover {
      transform: translateY(-5px);
      border-color: var(--text-gold);
    }
    .legacy-card.selected {
      border-color: #44ff44;
      box-shadow: 0 0 15px rgba(68, 255, 68, 0.3);
    }
    .legacy-card .name {
      color: var(--text-gold);
      font-size: 1.1em;
      margin-bottom: 5px;
    }
    .legacy-card .effect {
      color: #44ff44;
      font-size: 0.9em;
    }
    .legacy-card .description {
      color: var(--text-dim);
      font-size: 0.85em;
      margin-top: 8px;
    }

    /* 随机事件弹窗 */
    .random-event-popup {
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      border: 2px solid var(--text-gold);
      animation: eventPulse 0.5s ease;
    }
    @keyframes eventPulse {
      0% { transform: scale(0.9); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .random-event-popup .event-type {
      font-size: 0.9em;
      padding: 3px 10px;
      border-radius: 3px;
      margin-bottom: 10px;
      display: inline-block;
    }
    .random-event-popup .event-type.positive { background: rgba(68, 255, 68, 0.2); color: #44ff44; }
    .random-event-popup .event-type.negative { background: rgba(255, 68, 68, 0.2); color: #ff4444; }
    .random-event-popup .event-type.neutral { background: rgba(170, 170, 170, 0.2); color: #aaaaaa; }

    /* 修炼冷却提示 */
    .cultivation-cooldown {
      color: var(--text-dim);
      font-size: 0.85em;
      margin-top: 5px;
    }

    /* 战斗力显示 */
    .combat-power {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 3px 8px;
      background: rgba(255, 215, 0, 0.1);
      border: 1px solid var(--border-gold);
      border-radius: 3px;
    }
    .combat-power .icon { color: var(--text-gold); }
    .combat-power .value { color: var(--text-cream); font-weight: bold; }
`;

// 在 </style> 前插入新样式
html = html.replace('</style>', newStyles + '\n    </style>');

// ==================== 2. 新增HTML元素 ====================
console.log('\n【2】新增HTML元素 - 传承选择界面');

const legacySelectHTML = `
    <!-- 周目传承选择界面 -->
    <div id="legacy-select">
      <h2>🌟 选择传承印记</h2>
      <p style="color: var(--text-dim); margin-bottom: 20px;">选择一项成就作为下一局的传承加成</p>
      <div class="legacy-grid" id="legacy-grid"></div>
      <div style="margin-top: 20px;">
        <button class="action-btn" onclick="startNewGameWithLegacy()">开始新周目</button>
        <button class="action-btn" onclick="skipLegacy()">跳过传承</button>
      </div>
    </div>
`;

// 在 </body> 前插入
html = html.replace('</body>', legacySelectHTML + '\n  </body>');

// ==================== 3. 增强游戏状态 ====================
console.log('\n【3】增强游戏状态 - 寿元/业力/传承');

const enhancedGameState = `
    // ==================== 游戏状态 ====================
    let gameState = {
      character: null,
      currentNodeId: 'node_phase1_start',
      attributes: {},
      items: [],
      relationships: {},
      flags: {},
      achievements: [],
      history: [],

      // ========== 深度玩法新增 ==========
      lifespan: 100,           // 寿元（年）
      maxLifespan: 100,        // 最大寿元
      karma: 0,                // 业力值
      combatPower: 0,          // 战斗力
      cultivationCount: 0,     // 连续修炼次数
      cultivationCooldown: 0,  // 修炼冷却回合
      activeDebuffs: [],       // 当前debuff
      legacyBonus: null,       // 传承加成
      unlockedLegacies: [],    // 已解锁的传承印记
      randomEventCooldown: 0,  // 随机事件冷却
      battleHistory: []        // 战斗历史
    };

    // 从localStorage加载传承数据
    function loadLegacyData() {
      try {
        const saved = localStorage.getItem('honghuang_legacies');
        if (saved) {
          const data = JSON.parse(saved);
          gameState.unlockedLegacies = data.unlockedLegacies || [];
        }
      } catch (e) {
        console.log('加载传承数据失败:', e);
      }
    }

    // 保存传承数据
    function saveLegacyData() {
      try {
        localStorage.setItem('honghuang_legacies', JSON.stringify({
          unlockedLegacies: gameState.unlockedLegacies
        }));
      } catch (e) {
        console.log('保存传承数据失败:', e);
      }
    }
`;

// 替换原有的 gameState 定义
html = html.replace(
  /\/\/ ==================== 游戏状态 ====================\s*let gameState = \{[^}]+\};/,
  enhancedGameState
);

// ==================== 4. 核心机制函数 ====================
console.log('\n【4】新增核心机制函数');

const coreMechanics = `

    // ==================== 深度玩法核心机制 ====================

    // 计算战斗力
    function calculateCombatPower() {
      const daohang = gameState.attributes.daohang || 50;
      const genjiao = gameState.attributes.genjiao || 50;
      gameState.combatPower = Math.floor((daohang + genjiao) / 2);
      return gameState.combatPower;
    }

    // 消耗寿元
    function consumeLifespan(years) {
      gameState.lifespan -= years;
      if (gameState.lifespan <= 0) {
        gameState.lifespan = 0;
        triggerLifespanEnd();
      }
      updateUI();
      return gameState.lifespan;
    }

    // 寿元耗尽结局
    function triggerLifespanEnd() {
      const endingNode = {
        id: 'ending_lifespan_exhausted',
        type: 'ending',
        title: '寿元耗尽',
        content: \`你的寿元已尽……

天地间的灵气再也无法滋养你的元神。你感受到生命力正在飞速流逝，元神开始消散。

「吾……寿元已尽……」

你缓缓闭上双眼，元神化作点点星光，消散在洪荒天地之间。

或许，这就是修行的终点。不是所有生灵都能证道长生……

【结局：寿元耗尽】
你的修行之路因寿元耗尽而终结。在洪荒的漫长岁月中，你只是一个匆匆过客。\`
      };
      showEnding(endingNode);
    }

    // 修改业力值
    function modifyKarma(value) {
      gameState.karma += value;
      checkKarmaDebuffs();
      updateUI();
      return gameState.karma;
    }

    // 检查业力debuff
    function checkKarmaDebuffs() {
      // 清除旧的业力debuff
      gameState.activeDebuffs = gameState.activeDebuffs.filter(d =>
        d !== '心魔反噬' && d !== '业火焚身'
      );

      if (gameState.karma >= 30) {
        gameState.activeDebuffs.push('业火焚身');
        // 应用业火焚身效果
        gameState.attributes.daohang = Math.max(0, (gameState.attributes.daohang || 50) - 25);
        gameState.attributes.qiyun = Math.max(0, (gameState.attributes.qiyun || 50) - 20);
        gameState.attributes.genjiao = Math.max(0, (gameState.attributes.genjiao || 50) - 10);
      } else if (gameState.karma >= 15) {
        gameState.activeDebuffs.push('心魔反噬');
        // 应用心魔反噬效果
        gameState.attributes.daohang = Math.max(0, (gameState.attributes.daohang || 50) - 15);
        gameState.attributes.qiyun = Math.max(0, (gameState.attributes.qiyun || 50) - 10);
      }
    }

    // 战斗判定
    function resolveBattle(node) {
      const threshold = node.combatThreshold || 60;
      const power = calculateCombatPower();

      let winChance = 0.70; // 基础胜率70%
      if (power >= threshold) {
        winChance += Math.min(0.25, (power - threshold) / 10 * 0.05); // 每10点+5%，最高95%
      }
      winChance = Math.min(0.95, winChance);

      const roll = Math.random();
      const victory = roll < winChance;

      return {
        victory,
        power,
        threshold,
        winChance: Math.floor(winChance * 100),
        roll: Math.floor(roll * 100)
      };
    }

    // 处理战斗节点
    async function handleBattleNode(node) {
      const result = resolveBattle(node);

      // 显示战斗结果弹窗
      await showBattleResult(result);

      if (result.victory) {
        // 战斗胜利奖励
        gameState.attributes.daohang = (gameState.attributes.daohang || 50) + 5;
        gameState.attributes.shengwang = (gameState.attributes.shengwang || 50) + 10;
        consumeLifespan(3);

        // 添加战斗胜利buff
        addBuff('buff_battle_victory', 3);
      } else {
        // 战斗失败
        gameState.attributes.daohang = Math.max(0, (gameState.attributes.daohang || 50) - 10);
        gameState.attributes.qiyun = Math.max(0, (gameState.attributes.qiyun || 50) - 15);
        consumeLifespan(5);

        // 触发命悬一线
        await triggerNearDeath(node);
      }

      updateUI();
    }

    // 显示战斗结果
    function showBattleResult(result) {
      return new Promise(resolve => {
        const modal = document.getElementById('battle-modal');
        const content = document.getElementById('battle-modal-content');

        content.innerHTML = \`
          <div class="battle-result \${result.victory ? 'victory' : 'defeat'}">
            <div class="title">\${result.victory ? '⚔️ 战斗胜利！' : '💀 战败负伤'}</div>
            <div class="details">
              战力: \${result.power} | 阈值: \${result.threshold} | 胜率: \${result.winChance}%
              <br>骰点: \${result.roll}%
            </div>
            <p>\${result.victory ?
              '你击败了敌人，获得了战利品和声望！' :
              '你被敌人击败，身受重伤……'}</p>
          </div>
          <button class="action-btn" onclick="closeBattleModal()">继续</button>
        \`;

        modal.classList.add('active');

        window.closeBattleModal = () => {
          modal.classList.remove('active');
          resolve();
        };
      });
    }

    // 命悬一线事件
    async function triggerNearDeath(node) {
      const choices = [
        { text: '向大能求救', action: 'callHelp' },
        { text: '拼死一搏', action: 'lastStand' },
        { text: '狼狈逃窜', action: 'flee' }
      ];

      const choice = await showNearDeathChoices(choices);

      if (choice === 'callHelp') {
        // 向大能求救 - 成功率与关系值挂钩
        const relations = Object.values(gameState.relationships || {});
        const maxRelation = relations.length > 0 ? Math.max(...relations) : 0;
        const successChance = Math.min(0.8, 0.3 + maxRelation / 100);

        if (Math.random() < successChance) {
          await showDialog('一位大能感应到你的求救，出手相助！你侥幸逃脱。');
          modifyKarma(5); // 求救增加业力
        } else {
          await showDialog('无人回应你的求救……你只能独自面对危机。');
          gameState.attributes.qiyun = Math.max(0, (gameState.attributes.qiyun || 50) - 10);
        }
      } else if (choice === 'lastStand') {
        // 拼死一搏 - 50%几率
        if (Math.random() < 0.5) {
          await showDialog('你在绝境中爆发潜力，勉强击退敌人！');
          modifyKarma(3);
        } else {
          await showDialog('你的拼死反抗失败了……身受重伤。');
          gameState.lifespan -= 10;
        }
      } else {
        // 狼狈逃窜
        await showDialog('你狼狈逃窜，虽然保住了性命，但损失惨重。');
        gameState.attributes.shengwang = Math.max(0, (gameState.attributes.shengwang || 50) - 15);
      }
    }

    // 显示命悬一线选择
    function showNearDeathChoices(choices) {
      return new Promise(resolve => {
        const modal = document.getElementById('choice-modal');
        const content = document.getElementById('choice-modal-content');

        let html = '<div class="modal-header">💀 命悬一线</div>';
        html += '<p style="margin-bottom: 15px;">你陷入绝境，必须做出抉择：</p>';

        choices.forEach((c, i) => {
          html += \`<button class="choice-btn" onclick="selectNearDeathChoice('\${c.action}')">\${c.text}</button>\`;
        });

        content.innerHTML = html;
        modal.classList.add('active');

        window.selectNearDeathChoice = (action) => {
          modal.classList.remove('active');
          resolve(action);
        };
      });
    }

    // 修炼系统
    function canCultivate() {
      if (gameState.cultivationCooldown > 0) return false;
      if (gameState.lifespan < 3) return false;
      return true;
    }

    async function doCultivation(type) {
      if (!canCultivate()) {
        await showDialog('修炼需要冷却或寿元不足！');
        return;
      }

      gameState.cultivationCount++;
      consumeLifespan(type === '悟道' ? 3 : 2);

      if (type === '悟道') {
        // 悟道 - 有失败风险
        const genjiao = gameState.attributes.genjiao || 50;
        const successChance = Math.max(0.2, (genjiao - 20) / 100);

        if (Math.random() < successChance) {
          gameState.attributes.daohang = (gameState.attributes.daohang || 50) + 8;
          await showDialog('悟道成功！你的道行大幅提升！');
        } else {
          gameState.attributes.daohang = Math.max(0, (gameState.attributes.daohang || 50) - 2);
          await showDialog('悟道失败，道行略有损耗……');
        }
      } else {
        // 闭关 - 无风险，收益低
        gameState.attributes.daohang = (gameState.attributes.daohang || 50) + 3;
        await showDialog('闭关修炼完成，道行稳步提升。');
      }

      // 检查是否需要冷却
      if (gameState.cultivationCount >= 3) {
        gameState.cultivationCooldown = 5;
        gameState.cultivationCount = 0;
        await showDialog('连续修炼过多，需要休息5回合。');
      }

      updateUI();
    }

    // 随机事件系统
    const RANDOM_EVENTS = [
      {
        id: 'event_ancient_relic',
        type: 'positive',
        title: '发现上古遗迹',
        content: '你在游历中发现了一处上古遗迹，其中蕴含着远古大能的传承！',
        effects: { daohang: 10, genjiao: 5 },
        karmaChange: 0
      },
      {
        id: 'event_sage_encounter',
        type: 'positive',
        title: '偶遇大能赐宝',
        content: '一位隐世大能路过，见你根脚不凡，赐下一件法宝。',
        effects: { qiyun: 10 },
        itemReward: 'random_treasure',
        karmaChange: 0
      },
      {
        id: 'event_beast_attack',
        type: 'negative',
        title: '遭遇凶兽',
        content: '一只上古凶兽突然出现，对你发起攻击！',
        effects: { daohang: -5, qiyun: -5 },
        karmaChange: 0,
        combat: true
      },
      {
        id: 'event_trap',
        type: 'negative',
        title: '误入杀阵',
        content: '你不慎踏入一座上古杀阵，阵法启动！',
        effects: { daohang: -8, lifespan: -5 },
        karmaChange: 0
      },
      {
        id: 'event_fellow_cultivator',
        type: 'neutral',
        title: '偶遇散修论道',
        content: '你遇到一位散修，两人相谈甚欢，论道一番。',
        effects: { daohang: 3 },
        relationshipChange: { target: 'random', value: 10 },
        karmaChange: -2
      }
    ];

    function tryTriggerRandomEvent() {
      if (gameState.randomEventCooldown > 0) {
        gameState.randomEventCooldown--;
        return null;
      }

      if (Math.random() > 0.30) return null; // 30%触发率

      // 根据角色标签筛选事件
      const tags = gameState.character?.role_tags || [];
      let events = [...RANDOM_EVENTS];

      // 特殊角色专属事件
      if (tags.includes('龙族始祖')) {
        events.push({
          id: 'event_dragon_heritage',
          type: 'positive',
          title: '龙族血脉觉醒',
          content: '你的龙族血脉突然觉醒，感受到祖龙的召唤！',
          effects: { genjiao: 15, daohang: 5 },
          karmaChange: 0
        });
      }

      if (tags.includes('凤凰始祖')) {
        events.push({
          id: 'event_phoenix_rebirth',
          type: 'positive',
          title: '涅槃之火',
          content: '不死火山中传来涅槃之火的召唤，你的凤族血脉沸腾！',
          effects: { genjiao: 10, qiyun: 10 },
          karmaChange: 0
        });
      }

      const event = events[Math.floor(Math.random() * events.length)];
      gameState.randomEventCooldown = 3; // 3回合冷却

      return event;
    }

    async function handleRandomEvent(event) {
      await showRandomEventPopup(event);

      // 应用效果
      for (const [attr, value] of Object.entries(event.effects || {})) {
        if (attr === 'lifespan') {
          consumeLifespan(-value);
        } else {
          gameState.attributes[attr] = (gameState.attributes[attr] || 50) + value;
        }
      }

      if (event.karmaChange) {
        modifyKarma(event.karmaChange);
      }

      updateUI();
    }

    function showRandomEventPopup(event) {
      return new Promise(resolve => {
        const modal = document.getElementById('event-modal');
        const content = document.getElementById('event-modal-content');

        content.innerHTML = \`
          <div class="random-event-popup">
            <div class="modal-header">
              <span class="event-type \${event.type}">\${event.type === 'positive' ? '✨ 好运' : event.type === 'negative' ? '⚠️ 凶险' : '📜 机缘'}</span>
            </div>
            <h3 style="color: var(--text-gold); margin: 15px 0;">\${event.title}</h3>
            <p style="margin-bottom: 15px;">\${event.content}</p>
            <div style="font-size: 0.9em; color: var(--text-dim);">
              \${Object.entries(event.effects || {}).map(([k, v]) =>
                \`\${k}: \${v > 0 ? '+' : ''}\${v}\`
              ).join(' | ')}
            </div>
            <button class="action-btn" style="margin-top: 15px;" onclick="closeEventPopup()">确定</button>
          </div>
        \`;

        modal.classList.add('active');

        window.closeEventPopup = () => {
          modal.classList.remove('active');
          resolve();
        };
      });
    }

    // 周目传承系统
    const LEGACY_MARKS = [
      { id: 'legacy_qiyun', name: '气运加护', effect: 'qiyun+5', description: '开局气运+5' },
      { id: 'legacy_genjiao', name: '根脚深厚', effect: 'genjiao+3', description: '开局根脚+3' },
      { id: 'legacy_daohang', name: '道行初成', effect: 'daohang+5', description: '开局道行+5' },
      { id: 'legacy_lifespan', name: '寿元绵长', effect: 'lifespan+20', description: '开局寿元+20' },
      { id: 'legacy_karma', name: '因果清净', effect: 'karma-5', description: '开局业力-5' },
      { id: 'legacy_demon', name: '魔道遗孤', effect: 'special_demon', description: '解锁隐藏魔道剧情' },
      { id: 'legacy_sage', name: '圣人眷顾', effect: 'special_sage', description: '解锁隐藏圣人剧情' }
    ];

    function showLegacySelect() {
      const legacySelect = document.getElementById('legacy-select');
      const grid = document.getElementById('legacy-grid');

      grid.innerHTML = '';

      // 显示已解锁的传承
      gameState.unlockedLegacies.forEach(legacyId => {
        const legacy = LEGACY_MARKS.find(l => l.id === legacyId);
        if (!legacy) return;

        const card = document.createElement('div');
        card.className = 'legacy-card';
        card.onclick = () => {
          document.querySelectorAll('.legacy-card').forEach(c => c.classList.remove('selected'));
          card.classList.add('selected');
          gameState.legacyBonus = legacy;
        };
        card.innerHTML = \`
          <div class="name">\${legacy.name}</div>
          <div class="effect">\${legacy.effect}</div>
          <div class="description">\${legacy.description}</div>
        \`;
        grid.appendChild(card);
      });

      // 如果没有解锁的传承，显示默认选项
      if (gameState.unlockedLegacies.length === 0) {
        LEGACY_MARKS.slice(0, 3).forEach(legacy => {
          const card = document.createElement('div');
          card.className = 'legacy-card';
          card.onclick = () => {
            document.querySelectorAll('.legacy-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            gameState.legacyBonus = legacy;
          };
          card.innerHTML = \`
            <div class="name">\${legacy.name}</div>
            <div class="effect">\${legacy.effect}</div>
            <div class="description">\${legacy.description}</div>
          \`;
          grid.appendChild(card);
        });
      }

      legacySelect.style.display = 'flex';
    }

    function startNewGameWithLegacy() {
      if (gameState.legacyBonus) {
        // 应用传承效果
        const effect = gameState.legacyBonus.effect;
        if (effect.includes('+')) {
          const [attr, value] = effect.split('+');
          if (attr === 'lifespan') {
            gameState.lifespan += parseInt(value);
            gameState.maxLifespan += parseInt(value);
          } else {
            gameState.attributes[attr] = (gameState.attributes[attr] || 50) + parseInt(value);
          }
        } else if (effect.includes('-')) {
          const [attr, value] = effect.split('-');
          gameState.karma -= parseInt(value);
        }
      }

      document.getElementById('legacy-select').style.display = 'none';
      document.getElementById('character-select').style.display = 'flex';
    }

    function skipLegacy() {
      gameState.legacyBonus = null;
      document.getElementById('legacy-select').style.display = 'none';
      document.getElementById('character-select').style.display = 'flex';
    }

    // 解锁传承印记
    function unlockLegacy(achievementId) {
      const legacyMap = {
        'ach_ending_fall': 'legacy_qiyun',
        'ach_ending_seclusion': 'legacy_genjiao',
        'ach_ending_dominate': 'legacy_daohang',
        'ach_hidden_ending': 'legacy_sage',
        'ach_demon_path': 'legacy_demon'
      };

      const legacyId = legacyMap[achievementId];
      if (legacyId && !gameState.unlockedLegacies.includes(legacyId)) {
        gameState.unlockedLegacies.push(legacyId);
        saveLegacyData();
      }
    }
`;

// 在 init 函数之前插入核心机制
html = html.replace(
  'function init() {',
  coreMechanics + '\n\n    function init() {'
);

// ==================== 5. 增强UI更新函数 ====================
console.log('\n【5】增强UI更新函数');

const enhancedUpdateUI = `
    function updateUI() {
      if (!gameState.character) return;

      const infoBar = document.getElementById('info-bar');
      const attr = gameState.attributes;

      // 计算战斗力
      calculateCombatPower();

      // 获取当前debuff显示
      let debuffHtml = '';
      gameState.activeDebuffs.forEach(d => {
        debuffHtml += \`<span class="debuff-indicator \${d}">⚠️ \${d}</span>\`;
      });

      // 寿元百分比
      const lifespanPercent = Math.floor((gameState.lifespan / gameState.maxLifespan) * 100);
      const lifespanColor = lifespanPercent > 50 ? '#44ff44' : lifespanPercent > 25 ? '#ff9500' : '#ff4444';

      // 业力值显示
      const karmaClass = gameState.karma >= 15 ? (gameState.karma >= 30 ? 'evil' : 'neutral') : 'good';

      infoBar.innerHTML = \`
        <div class="character-info">
          <div class="name-title">
            <span class="name">\${gameState.character.name}</span>
            <span class="title">·\${gameState.character.title}</span>
            \${debuffHtml}
          </div>
          <div class="attributes">
            <div class="attr"><span class="attr-label">道行:</span> <span class="attr-value">\${attr.daohang || 50}</span></div>
            <div class="attr"><span class="attr-label">根脚:</span> <span class="attr-value">\${attr.genjiao || 50}</span></div>
            <div class="attr"><span class="attr-label">气运:</span> <span class="attr-value">\${attr.qiyun || 50}</span></div>
            <div class="attr"><span class="attr-label">声望:</span> <span class="attr-value">\${attr.shengwang || 50}</span></div>
            <div class="attr"><span class="attr-label">心性:</span> <span class="attr-value">\${attr.xinxing || 50}</span></div>
            <div class="combat-power"><span class="icon">⚔️</span><span class="value">\${gameState.combatPower}</span></div>
          </div>
        </div>
        <div class="character-info" style="margin-top: 8px;">
          <div class="lifespan-bar">
            <span class="label">🕐 寿元:</span>
            <div class="bar-container">
              <div class="bar-fill" style="width: \${lifespanPercent}%; background: \${lifespanColor};"></div>
            </div>
            <span class="value">\${gameState.lifespan}/\${gameState.maxLifespan}年</span>
          </div>
          <div class="karma-bar \${karmaClass}">
            <span class="label">☯️ 业力:</span>
            <div class="bar-container">
              <div class="bar-fill" style="width: \${Math.min(100, gameState.karma * 3)}%;"></div>
            </div>
            <span class="value">\${gameState.karma}</span>
          </div>
        </div>
      \`;

      // 更新修炼冷却显示
      if (gameState.cultivationCooldown > 0) {
        const cooldownHint = document.querySelector('.cultivation-cooldown');
        if (cooldownHint) {
          cooldownHint.textContent = \`修炼冷却: \${gameState.cultivationCooldown}回合\`;
        }
      }
    }
`;

// 替换原有的 updateUI 函数
html = html.replace(
  /function updateUI\(\) \{[\s\S]*?^\s*\}/m,
  enhancedUpdateUI
);

// ==================== 6. 增强节点加载 ====================
console.log('\n【6】增强节点加载 - 战斗/随机事件');

// 找到 loadNode 函数并增强
const loadNodeEnhancement = `
    async function loadNode(nodeId) {
      const node = GAME_DATA.storyNodes.find(n => n.id === nodeId);
      if (!node) {
        console.error('节点不存在:', nodeId);
        return;
      }

      gameState.currentNodeId = nodeId;
      gameState.history.push(nodeId);

      // 减少修炼冷却
      if (gameState.cultivationCooldown > 0) {
        gameState.cultivationCooldown--;
      }

      // 根据节点类型消耗寿元
      if (node.type === 'milestone') {
        consumeLifespan(5);
      } else if (node.type === 'battle') {
        consumeLifespan(3);
      }

      // 应用节点效果
      if (node.effects) {
        applyEffects(node.effects);
      }

      // 更新UI
      updateUI();

      // 显示剧情 - 等待打字完成
      await displayStory(node);

      // 检查寿元
      if (gameState.lifespan <= 0) {
        return;
      }

      // 处理战斗节点
      if (node.type === 'battle') {
        await handleBattleNode(node);
      }

      // 检查结局
      if (node.type === 'ending') {
        showEnding(node);
        return;
      }

      // 处理自动跳转
      if (node.autoNextId) {
        const content = node.content || '';
        const bufferTime = Math.min(2000, Math.max(500, content.length * 8));
        setTimeout(() => loadNode(node.autoNextId), bufferTime);
        return;
      }

      // 尝试触发随机事件（在游历类选项后）
      if (nodeId.includes('travel') || nodeId.includes('wander') || nodeId.includes('neutral')) {
        const event = tryTriggerRandomEvent();
        if (event) {
          await handleRandomEvent(event);
        }
      }

      // 显示选项
      displayChoices(node);
    }
`;

html = html.replace(
  /\/\/ ==================== 节点加载 ====================\s*async function loadNode\(nodeId\) \{[\s\S]*?displayChoices\(node\);\s*\}/,
  loadNodeEnhancement
);

// ==================== 7. 增强选项显示 ====================
console.log('\n【7】增强选项显示 - 业力/寿元消耗提示');

// 找到 displayChoices 函数并增强
const displayChoicesEnhancement = `
    function displayChoices(node) {
      const choicesArea = document.getElementById('choices-area');
      choicesArea.innerHTML = '';

      if (!node.choices || node.choices.length === 0) {
        // 如果没有选项，显示继续按钮
        const continueBtn = document.createElement('button');
        continueBtn.className = 'choice-btn';
        continueBtn.textContent = '继续...';
        continueBtn.onclick = () => {
          // 默认跳转到下一个节点或结束
          if (node.type === 'ending') {
            showEnding(node);
          }
        };
        choicesArea.appendChild(continueBtn);
        return;
      }

      node.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';

        // 检查条件
        let locked = false;
        let lockReason = '';

        if (choice.conditions) {
          for (const cond of choice.conditions) {
            if (cond.type === 'attribute') {
              const attrValue = gameState.attributes[cond.target] || 0;
              if (cond.operator === '>=' && attrValue < cond.value) {
                locked = true;
                lockReason = \`需要\${cond.target}≥\${cond.value}\`;
                break;
              }
            } else if (cond.type === 'flag') {
              const flagValue = gameState.flags[cond.target];
              if (cond.operator === '==' && flagValue !== cond.value) {
                locked = true;
                lockReason = '条件未满足';
                break;
              }
            } else if (cond.type === 'role_tag') {
              const tags = gameState.character?.role_tags || [];
              if (!tags.includes(cond.target)) {
                locked = true;
                lockReason = '角色限制';
                break;
              }
            }
          }
        }

        // 计算选项的寿元/业力消耗
        let costInfo = '';
        if (choice.karmaChange) {
          costInfo += \`业力\${choice.karmaChange > 0 ? '+' : ''}\${choice.karmaChange} \`;
        }
        if (choice.lifespanCost) {
          costInfo += \`寿元-\${choice.lifespanCost} \`;
        }

        // 根据选项文本推断业力变化
        const choiceText = choice.text || '';
        if (choiceText.includes('杀') || choiceText.includes('灭') || choiceText.includes('斩')) {
          if (!choice.karmaChange) choice.karmaChange = 3;
        } else if (choiceText.includes('救') || choiceText.includes('助') || choiceText.includes('护')) {
          if (!choice.karmaChange) choice.karmaChange = -2;
        }

        btn.innerHTML = \`
          <span class="choice-text">\${choice.text}</span>
          \${costInfo ? \`<span style="color: var(--text-dim); font-size: 0.85em;">(\${costInfo.trim()})</span>\` : ''}
          \${locked ? \`<span class="locked-hint">🔒 \${lockReason}</span>\` : ''}
        \`;

        btn.disabled = locked;

        if (!locked) {
          btn.onclick = async () => {
            // 应用选项效果
            if (choice.effects) {
              applyEffects(choice.effects);
            }

            // 应用业力变化
            if (choice.karmaChange) {
              modifyKarma(choice.karmaChange);
            }

            // 应用寿元消耗
            if (choice.lifespanCost) {
              consumeLifespan(choice.lifespanCost);
            }

            // 跳转到下一个节点
            if (choice.nextNodeId) {
              await loadNode(choice.nextNodeId);
            }
          };
        }

        choicesArea.appendChild(btn);
      });

      // 添加修炼选项（如果可以修炼）
      if (canCultivate()) {
        const cultBtn = document.createElement('button');
        cultBtn.className = 'choice-btn';
        cultBtn.style.borderLeft = '3px solid #44ff44';
        cultBtn.innerHTML = \`
          <span class="choice-text">🧘 修炼（消耗寿元）</span>
          <span style="color: var(--text-dim); font-size: 0.85em;">(悟道-3年/闭关-2年)</span>
        \`;
        cultBtn.onclick = async () => {
          await showCultivationChoices();
        };
        choicesArea.appendChild(cultBtn);
      } else if (gameState.cultivationCooldown > 0) {
        const cultBtn = document.createElement('button');
        cultBtn.className = 'choice-btn';
        cultBtn.disabled = true;
        cultBtn.innerHTML = \`
          <span class="choice-text">🧘 修炼（冷却中）</span>
          <span class="cultivation-cooldown">剩余\${gameState.cultivationCooldown}回合</span>
        \`;
        choicesArea.appendChild(cultBtn);
      }

      // 添加行善积德选项（业力高时）
      if (gameState.karma >= 10) {
        const virtueBtn = document.createElement('button');
        virtueBtn.className = 'choice-btn';
        virtueBtn.style.borderLeft = '3px solid #4488ff';
        virtueBtn.innerHTML = \`
          <span class="choice-text">🙏 行善积德</span>
          <span style="color: #44ff44; font-size: 0.85em;">(业力-5)</span>
        \`;
        virtueBtn.onclick = async () => {
          modifyKarma(-5);
          consumeLifespan(1);
          await showDialog('你行善积德，业力有所减轻。');
          updateUI();
          displayChoices(node);
        };
        choicesArea.appendChild(virtueBtn);
      }
    }

    // 显示修炼选择
    async function showCultivationChoices() {
      const modal = document.getElementById('choice-modal');
      const content = document.getElementById('choice-modal-content');

      content.innerHTML = \`
        <div class="modal-header">🧘 修炼</div>
        <p style="margin-bottom: 15px;">选择修炼方式：</p>
        <button class="choice-btn" onclick="selectCultivation('悟道')">
          悟道（消耗3年寿元，高收益有风险）
        </button>
        <button class="choice-btn" onclick="selectCultivation('闭关')">
          闭关（消耗2年寿元，低收益无风险）
        </button>
        <button class="choice-btn" onclick="closeChoiceModal()">
          取消
        </button>
      \`;

      modal.classList.add('active');

      window.selectCultivation = async (type) => {
        modal.classList.remove('active');
        await doCultivation(type);
        // 重新加载当前节点选项
        const currentNode = GAME_DATA.storyNodes.find(n => n.id === gameState.currentNodeId);
        if (currentNode) displayChoices(currentNode);
      };
    }
`;

html = html.replace(
  /function displayChoices\(node\) \{[\s\S]*?choicesArea\.appendChild\(btn\);\s*\}\s*\}/,
  displayChoicesEnhancement
);

// ==================== 8. 增强结局显示 ====================
console.log('\n【8】增强结局显示 - 传承解锁');

const showEndingEnhancement = `
    function showEnding(node) {
      const modal = document.getElementById('ending-modal');
      const content = document.getElementById('ending-modal-content');

      // 解锁成就
      if (node.endingId) {
        const achievement = GAME_DATA.achievements.find(a => a.id === node.endingId);
        if (achievement && !gameState.achievements.includes(node.endingId)) {
          gameState.achievements.push(node.endingId);
          unlockLegacy(node.endingId);
        }
      }

      // 统计游戏数据
      const stats = {
        turns: gameState.history.length,
        lifespan: gameState.maxLifespan - gameState.lifespan,
        karma: gameState.karma,
        achievements: gameState.achievements.length
      };

      content.innerHTML = \`
        <div class="modal-header">🏁 \${node.title}</div>
        <div class="ending-content">
          \${node.content}
        </div>
        <div style="margin-top: 20px; padding: 15px; background: rgba(0,0,0,0.3); border-radius: 8px;">
          <h4 style="color: var(--text-gold); margin-bottom: 10px;">📊 本局统计</h4>
          <p>经过回合: \${stats.turns}</p>
          <p>消耗寿元: \${stats.lifespan}年</p>
          <p>最终业力: \${stats.karma}</p>
          <p>解锁成就: \${stats.achievements}个</p>
        </div>
        <div style="margin-top: 20px;">
          <button class="action-btn" onclick="showLegacySelect()">🌟 传承新周目</button>
          <button class="action-btn" onclick="restartGame()">重新开始</button>
        </div>
      \`;

      modal.classList.add('active');
      autoSave();
      saveLegacyData();
    }
`;

html = html.replace(
  /function showEnding\(node\) \{[\s\S]*?modal\.classList\.add\('active'\);\s*\}/,
  showEndingEnhancement
);

// ==================== 9. 添加必要的弹窗HTML ====================
console.log('\n【9】添加战斗/事件弹窗HTML');

const modalsHTML = `
    <!-- 战斗结果弹窗 -->
    <div class="modal" id="battle-modal">
      <div class="modal-content" id="battle-modal-content"></div>
    </div>

    <!-- 随机事件弹窗 -->
    <div class="modal" id="event-modal">
      <div class="modal-content" id="event-modal-content"></div>
    </div>

    <!-- 对话弹窗 -->
    <div class="modal" id="dialog-modal">
      <div class="modal-content" id="dialog-modal-content">
        <p id="dialog-text"></p>
        <button class="action-btn" onclick="closeDialogModal()">确定</button>
      </div>
    </div>
`;

html = html.replace('</body>', modalsHTML + '\n  </body>');

// ==================== 10. 添加辅助函数 ====================
console.log('\n【10】添加辅助函数');

const helperFunctions = `
    // 显示对话框
    function showDialog(text) {
      return new Promise(resolve => {
        const modal = document.getElementById('dialog-modal');
        const textEl = document.getElementById('dialog-text');
        textEl.textContent = text;
        modal.classList.add('active');

        window.closeDialogModal = () => {
          modal.classList.remove('active');
          resolve();
        };
      });
    }

    // 添加buff
    function addBuff(buffId, duration) {
      const buff = GAME_DATA.buffs?.[buffId];
      if (!buff) return;

      if (buff.attribute && buff.value) {
        gameState.attributes[buff.attribute] = (gameState.attributes[buff.attribute] || 50) + buff.value;
      }

      // 记录buff持续时间
      if (!gameState.activeBuffs) gameState.activeBuffs = [];
      gameState.activeBuffs.push({
        id: buffId,
        name: buff.name,
        remainingTurns: duration
      });
    }

    // 重启游戏
    function restartGame() {
      document.getElementById('ending-modal').classList.remove('active');
      document.getElementById('game-container').style.display = 'none';
      document.getElementById('character-select').style.display = 'flex';

      // 重置游戏状态
      gameState = {
        character: null,
        currentNodeId: 'node_phase1_start',
        attributes: {},
        items: [],
        relationships: {},
        flags: {},
        achievements: [],
        history: [],
        lifespan: 100,
        maxLifespan: 100,
        karma: 0,
        combatPower: 0,
        cultivationCount: 0,
        cultivationCooldown: 0,
        activeDebuffs: [],
        legacyBonus: null,
        unlockedLegacies: gameState.unlockedLegacies,
        randomEventCooldown: 0,
        battleHistory: []
      };
    }

    // 关闭选择弹窗
    function closeChoiceModal() {
      document.getElementById('choice-modal').classList.remove('active');
    }
`;

html = html.replace('// ==================== 初始化 ====================', helperFunctions + '\n\n    // ==================== 初始化 ====================');

// ==================== 11. 更新版本信息 ====================
console.log('\n【11】更新版本信息');

html = html.replace('"version": "4.14.0"', '"version": "4.15.0"');
html = html.replace('洪荒神话 - 文字冒险游戏</title>', '洪荒神话 v4.15.0 - 深度玩法增强版</title>');

// ==================== 保存 ====================
const outputPath = path.join(__dirname, 'index_final.html');
fs.writeFileSync(outputPath, html, 'utf8');

console.log('\n[系统] 保存完成: ' + outputPath);

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║           洪荒神话 v4.15.0 深度玩法增强完成！         ║');
console.log('╚════════════════════════════════════════════════════════╝');
console.log('\n新增系统：');
console.log('  ✅ 寿元消耗机制（每次选择有成本）');
console.log('  ✅ 业力值与心魔惩罚（决定有后果）');
console.log('  ✅ 战斗力+随机博弈系统（战斗不再看戏）');
console.log('  ✅ 修炼-时间消耗动态平衡（策略深度）');
console.log('  ✅ 随机游历事件（打破线性感）');
console.log('  ✅ 周目传承系统（重玩价值）');
