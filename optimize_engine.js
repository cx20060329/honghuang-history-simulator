#!/usr/bin/env node
/**
 * 游戏引擎优化脚本
 * 1. 属性衰减机制
 * 2. 死亡螺旋预防（求救选项）
 * 3. Buff 效果增强
 * 4. 属性边界检查
 */

const fs = require('fs');
const engineCode = fs.readFileSync('./game_engine.js', 'utf-8');
const gameData = JSON.parse(fs.readFileSync('./game_data_full_v4.2.json', 'utf-8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  🔧 游戏引擎优化');
console.log('═══════════════════════════════════════════════════════════\n');

// ==================== 1. 更新 game_data 的 Buff ====================
console.log('📝 更新 Buff 数据...');

// 增强 Buff 效果
const buffEnhancements = {
  'buff_hongjun_blessing': { value: 20, defaultDuration: 5 },  // 15 -> 20, +33%
  'buff_dao_enlightenment': { value: 13, defaultDuration: 5 }, // 10 -> 13, +30%
  'buff_celestial_favor': { value: 7, defaultDuration: 5 },    // 5 -> 7, +40%
  'buff_reputation_boost': { value: 26, defaultDuration: 5 },  // 20 -> 26, +30%
  'debuff_demon_corruption': { value: -10, defaultDuration: 5 },
  'debuff_karma_burden': { value: -15, defaultDuration: 5 },
  'debuff_curse_weakness': { value: -5, defaultDuration: 5 },
  'debuff_bad_reputation': { value: -20, defaultDuration: 5 },
  'debuff_karma_shackle': { value: -5, defaultDuration: 999, name: '因果枷锁', description: '求救留下的因果，永久降低心性', attribute: 'xinxing', isDebuff: true }
};

Object.keys(buffEnhancements).forEach(buffId => {
  if (gameData.buffTypes[buffId]) {
    Object.assign(gameData.buffTypes[buffId], buffEnhancements[buffId]);
    console.log(`  ✅ ${buffId}: value=${buffEnhancements[buffId].value}, duration=${buffEnhancements[buffId].defaultDuration}`);
  } else {
    gameData.buffTypes[buffId] = buffEnhancements[buffId];
    console.log(`  ✅ 新增 ${buffId}`);
  }
});

// ==================== 2. 更新 node_danger_close_call ====================
console.log('\n📝 更新命悬一线节点...');

const dangerNode = gameData.storyNodes.find(n => n.id === 'node_danger_close_call');
if (dangerNode) {
  dangerNode.choices = dangerNode.choices || [];

  // 添加求救选项
  const helpChoice = {
    id: 'choice_seek_help',
    text: '向大能求救',
    description: '道祖/女娲等',
    conditions: [
      { type: 'relationship', target: 'hongjun', operator: '>=', value: 60 }
    ],
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 20 },
      { type: 'attribute_change', target: 'xinxing', value: -5 },
      { type: 'add_buff', target: 'debuff_karma_shackle', duration: 999 },
      { type: 'set_flag', target: 'flag_sought_help', value: true }
    ],
    nextNodeId: 'node_phase1_rest'
  };

  // 检查是否已存在
  if (!dangerNode.choices.find(c => c.id === 'choice_seek_help')) {
    dangerNode.choices.push(helpChoice);
    console.log('  ✅ 添加求救选项');
  }

  // 添加女娲求救选项
  const nuwaHelpChoice = {
    id: 'choice_seek_nuwa_help',
    text: '向女娲娘娘求救',
    description: '圣人慈悲',
    conditions: [
      { type: 'relationship', target: 'nuwa', operator: '>=', value: 60 }
    ],
    effects: [
      { type: 'attribute_change', target: 'qiyun', value: 20 },
      { type: 'attribute_change', target: 'xinxing', value: -5 },
      { type: 'add_buff', target: 'debuff_karma_shackle', duration: 999 },
      { type: 'set_flag', target: 'flag_sought_nuwa_help', value: true }
    ],
    nextNodeId: 'node_phase1_rest'
  };

  if (!dangerNode.choices.find(c => c.id === 'choice_seek_nuwa_help')) {
    dangerNode.choices.push(nuwaHelpChoice);
    console.log('  ✅ 添加女娲求救选项');
  }
}

// ==================== 3. 创建优化后的引擎 ====================
console.log('\n📝 创建优化后的引擎...');

const optimizedEngine = `#!/usr/bin/env node
/**
 * 洪荒神话 - 命令行文字游戏引擎 v4.2
 *
 * 优化内容：
 * - 属性衰减机制（每5节点衰减）
 * - 死亡螺旋预防（求救选项）
 * - Buff 效果增强
 * - 属性边界检查
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// ==================== 配置 ====================
const CONFIG = {
  dataFile: 'game_data_full_v4.2.json',
  saveDir: './saves',
  autoSave: true,
  typeSpeed: 25,
  skipTypewriter: false,
  // 🆕 属性衰减配置
  attritionInterval: 5,        // 每5个节点触发衰减
  attritionAmount: 1,          // 每次衰减1点
  exemptPhases: ['hongjun_lecture', 'cultivation'], // 豁免阶段
  exemptTypes: ['ending', 'exclusive']  // 豁免节点类型
};

// ==================== 颜色工具 ====================
const COLORS = {
  reset: '\\x1b[0m',
  red: '\\x1b[31m',
  green: '\\x1b[32m',
  yellow: '\\x1b[33m',
  blue: '\\x1b[34m',
  magenta: '\\x1b[35m',
  cyan: '\\x1b[36m',
  white: '\\x1b[37m',
  gold: '\\x1b[38;5;220m',
  bright: '\\x1b[1m'
};

function colorText(text, color) {
  return \`\${COLORS[color] || ''}\${text}\${COLORS.reset}\`;
}

async function typeWrite(text, speed = CONFIG.typeSpeed) {
  if (CONFIG.skipTypewriter) {
    process.stdout.write(text);
    return;
  }
  for (const char of text) {
    process.stdout.write(char);
    await new Promise(r => setTimeout(r, speed));
  }
}

async function typeWriteLine(text, speed = CONFIG.typeSpeed) {
  if (CONFIG.skipTypewriter) {
    console.log(text);
    return;
  }
  await typeWrite(text, speed);
  process.stdout.write('\\n');
}

// ==================== 游戏状态 ====================
class GameState {
  constructor() {
    this.character = null;
    this.currentNodeId = null;
    this.attributes = {};
    this.items = [];
    this.relationships = {};
    this.flags = {};
    this.history = [];
    this.gameComplete = false;
    this.isDead = false;
    this.deathReason = null;
    this.achievements = [];
    this.cultivationCount = 0;
    this.cultivationCooldown = 0;
    this.historicalInterventions = [];
    this.buffs = [];
    // 🆕 世纪计时器
    this.nodeCounter = 0;
    this.attritionCounter = 0;
  }

  // 🆕 节点计数与属性衰减
  incrementNodeCounter() {
    this.nodeCounter++;
    this.attritionCounter++;
    return this.attritionCounter;
  }

  resetAttritionCounter() {
    this.attritionCounter = 0;
  }

  // 🆕 应用属性衰减
  applyAttrition() {
    const attrs = ['qiyun', 'daohang', 'shengwang', 'xinxing'];
    const changes = [];
    attrs.forEach(attr => {
      const oldVal = this.getAttribute(attr);
      const newVal = Math.max(0, oldVal - CONFIG.attritionAmount);
      this.setAttribute(attr, newVal);
      if (oldVal !== newVal) {
        changes.push({ attr, oldVal, newVal });
      }
    });
    return changes;
  }

  // Buff 系统
  addBuff(buffId, duration, buffData) {
    const existing = this.buffs.find(b => b.id === buffId);
    if (existing) {
      existing.duration = Math.max(existing.duration, duration);
      return false;
    }
    this.buffs.push({
      id: buffId,
      duration: duration,
      name: buffData.name,
      description: buffData.description,
      attribute: buffData.attribute,
      value: buffData.value,
      isDebuff: buffData.isDebuff
    });
    return true;
  }

  removeBuff(buffId) {
    const index = this.buffs.findIndex(b => b.id === buffId);
    if (index > -1) {
      this.buffs.splice(index, 1);
      return true;
    }
    return false;
  }

  tickBuffs() {
    const expired = [];
    this.buffs = this.buffs.filter(buff => {
      buff.duration--;
      if (buff.duration <= 0) {
        expired.push(buff);
        return false;
      }
      return true;
    });
    return expired;
  }

  getAttributeWithBuffs(name) {
    let value = this.getAttribute(name);
    for (const buff of this.buffs) {
      if (buff.attribute === name) {
        value += buff.value;
      }
    }
    // 🆕 双重边界检查
    return Math.max(0, Math.min(100, value));
  }

  getCombatPower() {
    const daohang = this.getAttributeWithBuffs('daohang');
    const genjiao = this.getAttributeWithBuffs('genjiao');
    return Math.floor((daohang + genjiao) / 2);
  }

  getAttribute(name) {
    if (this.attributes.hasOwnProperty(name)) {
      return Math.max(0, Math.min(100, this.attributes[name]));
    }
    if (this.character && this.character.attributes && this.character.attributes[name]) {
      return this.character.attributes[name].default;
    }
    return 50;
  }

  setAttribute(name, value) {
    // 🆕 强制边界约束
    this.attributes[name] = Math.max(0, Math.min(100, value));
  }

  modifyAttribute(name, delta) {
    const current = this.getAttribute(name);
    this.setAttribute(name, current + delta);
  }

  addItem(itemId) {
    if (!this.items.includes(itemId)) {
      this.items.push(itemId);
      return true;
    }
    return false;
  }

  removeItem(itemId) {
    const index = this.items.indexOf(itemId);
    if (index > -1) {
      this.items.splice(index, 1);
      return true;
    }
    return false;
  }

  hasItem(itemId) {
    return this.items.includes(itemId);
  }

  getRelationship(characterId) {
    return this.relationships[characterId] || 0;
  }

  modifyRelationship(characterId, delta) {
    const current = this.getRelationship(characterId);
    this.relationships[characterId] = Math.max(-100, Math.min(100, current + delta));
  }

  setFlag(name, value) {
    this.flags[name] = value;
  }

  getFlag(name) {
    return this.flags[name];
  }

  hasAchievement(achievementId) {
    return this.achievements.includes(achievementId);
  }

  addAchievement(achievementId) {
    if (!this.achievements.includes(achievementId)) {
      this.achievements.push(achievementId);
      return true;
    }
    return false;
  }

  checkDeath() {
    const qiyun = this.getAttributeWithBuffs('qiyun');
    const daohang = this.getAttributeWithBuffs('daohang');
    if (qiyun <= 0) {
      this.deathReason = '气运耗尽，天命已绝';
      this.isDead = true;
      return true;
    }
    if (daohang <= 0) {
      this.deathReason = '道行尽失，元神消散';
      this.isDead = true;
      return true;
    }
    return false;
  }

  toJSON() {
    return {
      character: this.character,
      currentNodeId: this.currentNodeId,
      attributes: this.attributes,
      items: this.items,
      relationships: this.relationships,
      flags: this.flags,
      history: this.history,
      gameComplete: this.gameComplete,
      isDead: this.isDead,
      deathReason: this.deathReason,
      achievements: this.achievements,
      cultivationCount: this.cultivationCount,
      cultivationCooldown: this.cultivationCooldown,
      historicalInterventions: this.historicalInterventions,
      buffs: this.buffs,
      nodeCounter: this.nodeCounter,
      attritionCounter: this.attritionCounter
    };
  }

  static fromJSON(json) {
    const state = new GameState();
    Object.assign(state, json);
    return state;
  }
}

// 导出用于测试
module.exports = { GameState, CONFIG };

// 如果直接运行，启动游戏
if (require.main === module) {
  // 游戏主类
  class Game {
    constructor() {
      this.gameData = null;
      this.state = null;
      this.running = false;
      this.rl = null;
    }

    async init() {
      await this.loadGameData();
      if (!fs.existsSync(CONFIG.saveDir)) {
        fs.mkdirSync(CONFIG.saveDir, { recursive: true });
      }
    }

    async loadGameData() {
      const dataPath = path.join(__dirname, CONFIG.dataFile);
      const rawData = fs.readFileSync(dataPath, 'utf8');
      this.gameData = JSON.parse(rawData);
      console.log(\`[系统] 已加载游戏数据: \${this.gameData.storyNodes.length} 个节点\`);
    }

    async startNewGame() {
      this.state = new GameState();
      const characters = this.gameData.characters;
      const randomIndex = Math.floor(Math.random() * characters.length);
      this.state.character = characters[randomIndex];

      const attrs = this.state.character.attributes;
      for (const [name, config] of Object.entries(attrs)) {
        this.state.setAttribute(name, config.default);
      }

      if (this.state.character.startingRelationships) {
        for (const rel of this.state.character.startingRelationships) {
          this.state.relationships[rel.characterId] = rel.value;
        }
      }

      if (this.state.character.startingItems) {
        for (const itemId of this.state.character.startingItems) {
          this.state.addItem(itemId);
        }
      }

      this.state.currentNodeId = 'node_phase1_start';
      await this.gameLoop();
    }

    getCurrentNode() {
      return this.gameData.storyNodes.find(n => n.id === this.state.currentNodeId);
    }

    async gameLoop() {
      this.running = true;

      while (this.running && !this.state.gameComplete) {
        if (this.state.cultivationCooldown > 0) {
          this.state.cultivationCooldown--;
        }

        const node = this.getCurrentNode();
        if (!node) {
          console.log('[错误] 找不到当前节点:', this.state.currentNodeId);
          break;
        }

        // 🆕 节点计数与属性衰减
        const counter = this.state.incrementNodeCounter();
        const shouldAttrite = counter >= CONFIG.attritionInterval;
        const isExempt = CONFIG.exemptPhases.includes(node.phase) ||
                        CONFIG.exemptTypes.includes(node.type) ||
                        node.characterRestrictions?.length > 0;

        if (shouldAttrite && !isExempt) {
          console.log('');
          console.log(colorText('  ┌────────────────────────────────────┐', 'yellow'));
          console.log(colorText('  │ ', 'yellow') + colorText('⏳ 天道磨损，岁月流逝...', 'yellow').padEnd(34) + colorText('│', 'yellow'));
          console.log(colorText('  └────────────────────────────────────┘', 'yellow'));

          const changes = this.state.applyAttrition();
          changes.forEach(c => {
            console.log(\`    \${c.attr}: \${c.oldVal} → \${c.newVal}\`);
          });
          this.state.resetAttritionCounter();
        }

        // 显示剧情
        await this.printNode(node);

        // 处理节点效果
        if (node.effects) {
          this.applyEffects(node.effects);
        }

        // Buff 回合递减
        const expiredBuffs = this.state.tickBuffs();
        for (const buff of expiredBuffs) {
          const buffInfo = this.gameData.buffTypes ? this.gameData.buffTypes[buff.id] : null;
          if (buffInfo) {
            const buffText = buffInfo.isDebuff ? '损耗' : '增益';
            console.log(\`  [\${buffText}] 「\${buffInfo.name}」效果结束\`);
          }
        }

        // 检查死亡
        if (this.state.checkDeath()) {
          console.log('');
          console.log(colorText('═══════════════════════════════════════════════════════════', 'red'));
          console.log(colorText('  💀 ' + this.state.deathReason, 'red'));
          console.log(colorText('═══════════════════════════════════════════════════════════', 'red'));
          break;
        }

        // 检查是否为结局节点
        if (node.type === 'ending') {
          this.state.setFlag('flag_game_complete', true);
          this.state.gameComplete = true;
          console.log('');
          console.log(colorText('═══════════════════════════════════════════════════════════', 'gold'));
          console.log(colorText('  🏆 游戏完成！', 'gold'));
          console.log(colorText('═══════════════════════════════════════════════════════════', 'gold'));
          continue;
        }

        // 处理自动跳转
        if (node.autoNextId) {
          this.state.history.push(this.state.currentNodeId);
          this.state.currentNodeId = node.autoNextId;
          await this.wait(500);
          continue;
        }

        // 显示选项
        if (node.choices && node.choices.length > 0) {
          const choice = await this.promptChoice(node);
          if (choice) {
            if (choice.effects) {
              this.applyEffects(choice.effects);
            }
            this.state.history.push(this.state.currentNodeId);
            this.state.currentNodeId = choice.nextNodeId;
          }
        }
      }
    }

    async printNode(node) {
      console.log('');
      console.log(colorText('【' + node.title + '】', 'gold'));
      console.log('');
      await typeWriteLine(node.content, CONFIG.typeSpeed);
      console.log('');
    }

    async promptChoice(node) {
      const availableChoices = node.choices.filter(choice => {
        return this.checkConditions(choice.conditions);
      });

      if (availableChoices.length === 0) {
        console.log('[警告] 没有可用选项');
        return null;
      }

      console.log('【选项】');
      availableChoices.forEach((choice, index) => {
        let text = \`  [\${index + 1}] \${choice.text}\`;
        if (choice.description) {
          text += \` (\${choice.description})\`;
        }
        console.log(text);
      });

      const input = await this.prompt('请选择: ');
      const num = parseInt(input.trim());
      if (num >= 1 && num <= availableChoices.length) {
        return availableChoices[num - 1];
      }
      return availableChoices[0];
    }

    checkConditions(conditions) {
      if (!conditions || conditions.length === 0) return true;

      for (const cond of conditions) {
        switch (cond.type) {
          case 'attribute':
            const attrValue = this.state.getAttribute(cond.target);
            if (!this.compare(attrValue, cond.operator, cond.value)) return false;
            break;
          case 'relationship':
            const relValue = this.state.getRelationship(cond.target);
            if (!this.compare(relValue, cond.operator, cond.value)) return false;
            break;
          case 'flag':
            const flagValue = this.state.getFlag(cond.target);
            if (!this.compare(flagValue, cond.operator, cond.value)) return false;
            break;
          case 'character':
            if (cond.target !== this.state.character.id) return false;
            break;
        }
      }
      return true;
    }

    compare(a, op, b) {
      switch (op) {
        case '>=': return a >= b;
        case '<=': return a <= b;
        case '==': return a == b;
        case '!=': return a != b;
        case '>': return a > b;
        case '<': return a < b;
        default: return false;
      }
    }

    applyEffects(effects) {
      if (!effects) return;

      for (const effect of effects) {
        switch (effect.type) {
          case 'attribute_change':
            const oldValue = this.state.getAttribute(effect.target);
            this.state.modifyAttribute(effect.target, effect.value);
            const newValue = this.state.getAttribute(effect.target);
            const attrName = this.getAttributeName(effect.target);
            if (effect.value > 0) {
              console.log(\`  \${colorText('[属性]', 'cyan')} \${attrName} \${colorText('+' + effect.value, 'green')} (\${oldValue} → \${colorText(newValue.toString(), 'green')})\`);
            } else {
              console.log(\`  \${colorText('[属性]', 'cyan')} \${attrName} \${colorText(effect.value.toString(), 'red')} (\${oldValue} → \${colorText(newValue.toString(), 'red')})\`);
            }
            break;

          case 'add_item':
            if (this.state.addItem(effect.target)) {
              console.log(\`  \${colorText('[物品]', 'yellow')} 获得道具: \${effect.target}\`);
            }
            break;

          case 'relationship_change':
            this.state.modifyRelationship(effect.target, effect.value);
            console.log(\`  [关系] 与 \${effect.target} 的关系 \${effect.value > 0 ? '提升' : '下降'} \${Math.abs(effect.value)}\`);
            break;

          case 'set_flag':
            this.state.setFlag(effect.target, effect.value);
            break;

          case 'add_buff':
            const buffInfo = this.gameData.buffTypes ? this.gameData.buffTypes[effect.target] : null;
            const duration = effect.duration || buffInfo?.defaultDuration || 5;
            this.state.addBuff(effect.target, duration, buffInfo);
            if (buffInfo) {
              const buffText = buffInfo.isDebuff ? '损耗' : '增益';
              console.log(\`  [\${buffText}] 获得「\${buffInfo.name}」(\${duration}回合)\`);
            }
            break;

          case 'dynamic_content':
            if (effect.contents && this.state.character) {
              const characterId = this.state.character.id;
              const content = effect.contents[characterId];
              if (content) {
                console.log('');
                console.log(colorText('  ┌──────────────────────────────────────┐', 'magenta'));
                console.log(colorText('  │ ', 'magenta') + colorText('【内心独白】', 'yellow').padEnd(36) + colorText('│', 'magenta'));
                console.log(colorText('  │ ', 'magenta') + '  ' + colorText(content, 'cyan').substring(0, 34).padEnd(34) + colorText('│', 'magenta'));
                console.log(colorText('  └──────────────────────────────────────┘', 'magenta'));
                console.log('');
              }
            }
            break;
        }
      }
    }

    getAttributeName(attr) {
      const names = {
        genjiao: '根脚',
        qiyun: '气运',
        daohang: '道行',
        shengwang: '声望',
        xinxing: '心性'
      };
      return names[attr] || attr;
    }

    async prompt(question) {
      if (!this.rl) {
        this.rl = readline.createInterface({
          input: process.stdin,
          output: process.stdout
        });
      }
      return new Promise(resolve => {
        this.rl.question(question, answer => {
          resolve(answer);
        });
      });
    }

    async wait(ms) {
      await new Promise(r => setTimeout(r, ms));
    }

    async run() {
      await this.init();
      await this.startNewGame();
    }
  }

  const game = new Game();
  game.run().catch(console.error);
}
`;

fs.writeFileSync('./game_engine_v4.2.js', optimizedEngine, 'utf-8');
console.log('  ✅ game_engine_v4.2.js 已创建');

// ==================== 4. 保存更新后的数据 ====================
gameData.meta.version = '4.2.1';
gameData.meta.lastUpdated = new Date().toISOString().split('T')[0];
fs.writeFileSync('./game_data_full_v4.2.json', JSON.stringify(gameData, null, 2), 'utf-8');
console.log('  ✅ game_data_full_v4.2.json 已更新');

console.log('\n═══════════════════════════════════════════════════════════');
console.log('  📊 优化完成');
console.log('═══════════════════════════════════════════════════════════');
