#!/usr/bin/env node
/**
 * 生成完整网页版游戏 index_v4.html
 * 将 game_data_full_v4.2.json 和 game_engine_v4.2.js 内嵌到单个 HTML 文件
 */

const fs = require('fs');
const path = require('path');

// 读取数据
const gameData = JSON.parse(fs.readFileSync('./game_data_full_v4.2.json', 'utf-8'));

console.log('═══════════════════════════════════════════════════════════');
console.log('  🌐 生成网页版游戏');
console.log('═══════════════════════════════════════════════════════════\n');

console.log('📊 数据统计:');
console.log(`  - 节点数: ${gameData.storyNodes.length}`);
console.log(`  - 角色数: ${gameData.characters.length}`);
console.log(`  - 成就数: ${gameData.achievements.length}`);
console.log('');

// 生成 HTML
const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>洪荒：量劫之路</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --bg-dark: #0a0a0f;
            --bg-card: #151520;
            --bg-panel: #1a1a28;
            --text-primary: #e8e6e3;
            --text-secondary: #9a9a9a;
            --accent-gold: #d4af37;
            --accent-red: #8b0000;
            --accent-green: #2e8b57;
            --accent-purple: #6b4c9a;
            --border-light: #2a2a3a;
            --milestone-border: linear-gradient(135deg, #d4af37, #f0c850, #d4af37);
            --battle-border: linear-gradient(135deg, #8b0000, #b22222, #8b0000);
            --ending-bg: linear-gradient(135deg, #1a1a28, #2a2a3a, #1a1a28);
        }

        body {
            font-family: 'Noto Serif SC', 'SimSun', 'Microsoft YaHei', serif;
            background: var(--bg-dark);
            color: var(--text-primary);
            min-height: 100vh;
            line-height: 1.8;
            overflow-x: hidden;
        }

        /* 祥云背景 */
        body::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background:
                radial-gradient(ellipse at 20% 20%, rgba(107, 76, 154, 0.1) 0%, transparent 50%),
                radial-gradient(ellipse at 80% 80%, rgba(212, 175, 55, 0.05) 0%, transparent 50%),
                url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23ffffff' fill-opacity='0.02' d='M30 50c0-11 9-20 20-20s20 9 20 20-9 20-20 20-20-9-20-20zm30 0c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10z'/%3E%3C/svg%3E");
            background-size: 100% 100%, 100% 100%, 200px 200px;
            pointer-events: none;
            z-index: -1;
        }

        #game-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            min-height: 100vh;
        }

        /* 主菜单 */
        #main-menu {
            text-align: center;
            padding: 60px 20px;
        }

        #main-menu h1 {
            font-size: clamp(2rem, 6vw, 3.5rem);
            color: var(--accent-gold);
            text-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
            margin-bottom: 20px;
            letter-spacing: 0.2em;
        }

        #main-menu .subtitle {
            color: var(--text-secondary);
            font-size: 1.1rem;
            margin-bottom: 40px;
        }

        .menu-btn {
            display: block;
            width: 100%;
            max-width: 300px;
            margin: 15px auto;
            padding: 15px 30px;
            background: linear-gradient(135deg, var(--bg-card), var(--bg-panel));
            border: 1px solid var(--accent-gold);
            color: var(--accent-gold);
            font-size: 1.1rem;
            cursor: pointer;
            transition: all 0.3s;
            border-radius: 4px;
        }

        .menu-btn:hover {
            background: var(--accent-gold);
            color: var(--bg-dark);
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
        }

        /* 游戏界面 */
        #game-screen {
            display: none;
        }

        /* 顶部信息栏 */
        #top-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 15px;
            background: var(--bg-card);
            border-radius: 8px;
            margin-bottom: 20px;
            flex-wrap: wrap;
            gap: 10px;
        }

        #character-info {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        #character-name {
            color: var(--accent-gold);
            font-size: 1.1rem;
        }

        #phase-indicator {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }

        #top-buttons {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .icon-btn {
            background: var(--bg-panel);
            border: 1px solid var(--border-light);
            color: var(--text-primary);
            padding: 8px 12px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s;
        }

        .icon-btn:hover {
            border-color: var(--accent-gold);
            color: var(--accent-gold);
        }

        /* 属性面板 */
        #attributes-panel {
            background: var(--bg-card);
            border-radius: 8px;
            padding: 15px;
            margin-bottom: 20px;
            border: 1px solid var(--border-light);
        }

        .attr-row {
            display: flex;
            align-items: center;
            margin: 8px 0;
        }

        .attr-name {
            width: 60px;
            color: var(--text-secondary);
        }

        .attr-bar-container {
            flex: 1;
            height: 20px;
            background: var(--bg-dark);
            border-radius: 10px;
            overflow: hidden;
            margin: 0 10px;
        }

        .attr-bar {
            height: 100%;
            border-radius: 10px;
            transition: width 0.5s ease;
        }

        .attr-bar.genjiao { background: linear-gradient(90deg, #8b4513, #cd853f); }
        .attr-bar.qiyun { background: linear-gradient(90deg, #4169e1, #87ceeb); }
        .attr-bar.daohang { background: linear-gradient(90deg, #9932cc, #da70d6); }
        .attr-bar.shengwang { background: linear-gradient(90deg, #2e8b57, #98fb98); }
        .attr-bar.xinxing { background: linear-gradient(90deg, #4682b4, #87cefa); }

        .attr-value {
            width: 40px;
            text-align: right;
            font-weight: bold;
        }

        /* Buff 显示 */
        #buffs-container {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 15px;
        }

        .buff-tag {
            padding: 4px 10px;
            border-radius: 12px;
            font-size: 0.85rem;
        }

        .buff-tag.buff {
            background: rgba(46, 139, 87, 0.2);
            border: 1px solid var(--accent-green);
            color: var(--accent-green);
        }

        .buff-tag.debuff {
            background: rgba(139, 0, 0, 0.2);
            border: 1px solid var(--accent-red);
            color: #ff6b6b;
        }

        /* 剧情内容区 */
        #story-container {
            background: var(--bg-card);
            border-radius: 8px;
            padding: 25px;
            margin-bottom: 20px;
            min-height: 300px;
        }

        #story-container.milestone {
            border: 2px solid;
            border-image: var(--milestone-border) 1;
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.2);
        }

        #story-container.battle {
            border: 2px solid;
            border-image: var(--battle-border) 1;
            box-shadow: 0 0 20px rgba(139, 0, 0, 0.3);
        }

        #story-container.ending {
            background: var(--ending-bg);
            border: 2px solid var(--accent-gold);
            box-shadow: 0 0 30px rgba(212, 175, 55, 0.3);
        }

        #node-title {
            color: var(--accent-gold);
            font-size: 1.4rem;
            margin-bottom: 15px;
            text-align: center;
        }

        #story-content {
            line-height: 2;
            white-space: pre-wrap;
        }

        /* 内心独白 */
        #inner-voice {
            display: none;
            background: rgba(107, 76, 154, 0.15);
            border-left: 3px solid var(--accent-purple);
            padding: 10px 15px;
            margin: 15px 0;
            font-style: italic;
            color: #b8a9d4;
        }

        /* 属性变化提示 */
        .attr-change {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            padding: 10px 20px;
            border-radius: 8px;
            font-size: 1.2rem;
            font-weight: bold;
            animation: fadeInOut 1.5s ease;
            z-index: 1000;
        }

        .attr-change.positive {
            background: rgba(46, 139, 87, 0.9);
            color: white;
        }

        .attr-change.negative {
            background: rgba(139, 0, 0, 0.9);
            color: white;
        }

        @keyframes fadeInOut {
            0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            20% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
            80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
        }

        /* 选项区 */
        #choices-container {
            margin-top: 20px;
        }

        .choice-btn {
            display: block;
            width: 100%;
            padding: 15px 20px;
            margin: 10px 0;
            background: var(--bg-panel);
            border: 1px solid var(--border-light);
            color: var(--text-primary);
            text-align: left;
            cursor: pointer;
            border-radius: 4px;
            transition: all 0.3s;
            font-size: 1rem;
        }

        .choice-btn:hover:not(:disabled) {
            border-color: var(--accent-gold);
            background: rgba(212, 175, 55, 0.1);
            transform: translateX(5px);
        }

        .choice-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .choice-desc {
            display: block;
            font-size: 0.85rem;
            color: var(--text-secondary);
            margin-top: 5px;
        }

        /* 模态框 */
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            z-index: 2000;
            overflow-y: auto;
        }

        .modal.active {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }

        .modal-content {
            background: var(--bg-card);
            border-radius: 8px;
            padding: 25px;
            max-width: 500px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
        }

        .modal-title {
            color: var(--accent-gold);
            font-size: 1.3rem;
            margin-bottom: 20px;
            text-align: center;
        }

        .modal-close {
            float: right;
            background: none;
            border: none;
            color: var(--text-secondary);
            font-size: 1.5rem;
            cursor: pointer;
        }

        /* 成就列表 */
        .achievement-item {
            padding: 10px;
            margin: 8px 0;
            background: var(--bg-panel);
            border-radius: 4px;
            border-left: 3px solid var(--border-light);
        }

        .achievement-item.unlocked {
            border-left-color: var(--accent-gold);
        }

        .achievement-item.locked {
            opacity: 0.5;
        }

        .achievement-name {
            font-weight: bold;
            color: var(--accent-gold);
        }

        .achievement-desc {
            font-size: 0.9rem;
            color: var(--text-secondary);
        }

        /* 存档列表 */
        .save-item {
            padding: 10px;
            margin: 8px 0;
            background: var(--bg-panel);
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s;
        }

        .save-item:hover {
            background: rgba(212, 175, 55, 0.1);
        }

        /* 角色选择 */
        #character-select {
            display: none;
        }

        .character-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 15px;
            margin-top: 20px;
        }

        .character-card {
            background: var(--bg-card);
            border: 1px solid var(--border-light);
            border-radius: 8px;
            padding: 15px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s;
        }

        .character-card:hover {
            border-color: var(--accent-gold);
            transform: translateY(-3px);
        }

        .character-card .name {
            color: var(--accent-gold);
            font-size: 1.1rem;
            margin-bottom: 5px;
        }

        .character-card .title {
            color: var(--text-secondary);
            font-size: 0.85rem;
        }

        /* 响应式 */
        @media (max-width: 600px) {
            #game-container {
                padding: 10px;
            }

            #top-bar {
                flex-direction: column;
                align-items: stretch;
            }

            #top-buttons {
                justify-content: center;
            }

            #story-container {
                padding: 15px;
            }

            .attr-row {
                font-size: 0.9rem;
            }

            .attr-name {
                width: 50px;
            }
        }

        /* 打字机光标 */
        .typing-cursor::after {
            content: '▎';
            animation: blink 1s infinite;
        }

        @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
        }

        /* 战斗阈值提示 */
        #combat-warning {
            display: none;
            background: rgba(139, 0, 0, 0.2);
            border: 1px solid var(--accent-red);
            border-radius: 8px;
            padding: 15px;
            margin: 15px 0;
            text-align: center;
        }

        #combat-warning.danger {
            color: #ff6b6b;
        }

        #combat-warning.safe {
            background: rgba(46, 139, 87, 0.2);
            border-color: var(--accent-green);
            color: #98fb98;
        }

        /* 天道磨损提示 */
        #attrition-warning {
            display: none;
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--accent-gold);
            border-radius: 8px;
            padding: 10px;
            margin: 10px 0;
            text-align: center;
            color: var(--accent-gold);
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div id="game-container">
        <!-- 主菜单 -->
        <div id="main-menu">
            <h1>洪荒：量劫之路</h1>
            <p class="subtitle">从龙汉初劫到巫妖决战，书写你的洪荒传奇</p>
            <button class="menu-btn" onclick="game.showCharacterSelect()">开始新游戏</button>
            <button class="menu-btn" onclick="game.loadGame()">读取存档</button>
            <button class="menu-btn" onclick="game.showAbout()">关于游戏</button>
        </div>

        <!-- 角色选择 -->
        <div id="character-select">
            <h2 style="text-align:center;color:var(--accent-gold);margin-bottom:20px;">选择你的命运</h2>
            <div id="character-grid" class="character-grid"></div>
            <button class="menu-btn" style="margin-top:30px;" onclick="game.backToMenu()">返回</button>
        </div>

        <!-- 游戏界面 -->
        <div id="game-screen">
            <div id="top-bar">
                <div id="character-info">
                    <span id="character-name"></span>
                    <span id="phase-indicator"></span>
                </div>
                <div id="top-buttons">
                    <button class="icon-btn" onclick="game.showAttributes()">属性</button>
                    <button class="icon-btn" onclick="game.showAchievements()">成就</button>
                    <button class="icon-btn" onclick="game.saveGame()">存档</button>
                    <button class="icon-btn" onclick="game.showMenu()">菜单</button>
                </div>
            </div>

            <div id="buffs-container"></div>

            <div id="attributes-panel">
                <div class="attr-row">
                    <span class="attr-name">根脚</span>
                    <div class="attr-bar-container">
                        <div id="bar-genjiao" class="attr-bar genjiao" style="width:50%"></div>
                    </div>
                    <span id="val-genjiao" class="attr-value">50</span>
                </div>
                <div class="attr-row">
                    <span class="attr-name">气运</span>
                    <div class="attr-bar-container">
                        <div id="bar-qiyun" class="attr-bar qiyun" style="width:50%"></div>
                    </div>
                    <span id="val-qiyun" class="attr-value">50</span>
                </div>
                <div class="attr-row">
                    <span class="attr-name">道行</span>
                    <div class="attr-bar-container">
                        <div id="bar-daohang" class="attr-bar daohang" style="width:50%"></div>
                    </div>
                    <span id="val-daohang" class="attr-value">50</span>
                </div>
                <div class="attr-row">
                    <span class="attr-name">声望</span>
                    <div class="attr-bar-container">
                        <div id="bar-shengwang" class="attr-bar shengwang" style="width:50%"></div>
                    </div>
                    <span id="val-shengwang" class="attr-value">50</span>
                </div>
                <div class="attr-row">
                    <span class="attr-name">心性</span>
                    <div class="attr-bar-container">
                        <div id="bar-xinxing" class="attr-bar xinxing" style="width:50%"></div>
                    </div>
                    <span id="val-xinxing" class="attr-value">50</span>
                </div>
            </div>

            <div id="attrition-warning">⏳ 天道磨损，岁月流逝...</div>

            <div id="combat-warning"></div>

            <div id="story-container">
                <h2 id="node-title"></h2>
                <div id="story-content"></div>
                <div id="inner-voice"></div>
                <div id="choices-container"></div>
            </div>
        </div>
    </div>

    <!-- 属性详情模态框 -->
    <div id="attributes-modal" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="game.closeModal('attributes-modal')">×</button>
            <h3 class="modal-title">属性详情</h3>
            <div id="attributes-detail"></div>
        </div>
    </div>

    <!-- 成就模态框 -->
    <div id="achievements-modal" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="game.closeModal('achievements-modal')">×</button>
            <h3 class="modal-title">成就</h3>
            <div id="achievements-list"></div>
        </div>
    </div>

    <!-- 存档模态框 -->
    <div id="save-modal" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="game.closeModal('save-modal')">×</button>
            <h3 class="modal-title">存档管理</h3>
            <div id="save-list"></div>
            <button class="menu-btn" onclick="game.createNewSave()">新建存档</button>
        </div>
    </div>

    <!-- 关于模态框 -->
    <div id="about-modal" class="modal">
        <div class="modal-content">
            <button class="modal-close" onclick="game.closeModal('about-modal')">×</button>
            <h3 class="modal-title">关于游戏</h3>
            <p style="line-height:2;text-align:center;">
                《洪荒：量劫之路》<br><br>
                一款基于中国上古神话的文字冒险游戏<br>
                从龙汉初劫到巫妖决战<br>
                15位可玩角色，多结局设计<br><br>
                版本：4.2.1<br>
                开发：洪荒神话开发组
            </p>
        </div>
    </div>

    <!-- 游戏数据 -->
    <script id="game-data" type="application/json">
${JSON.stringify(gameData, null, 2)}
    </script>

    <!-- 游戏引擎 -->
    <script>
// ==================== 配置 ====================
const CONFIG = {
    typeSpeed: 25,
    attritionInterval: 5,
    attritionAmount: 1,
    exemptPhases: ['hongjun_lecture', 'cultivation'],
    exemptTypes: ['ending', 'exclusive'],
    shareNodes: [
        'node_phase3_cushion_success',
        'node_phase4_kill_dongwang',
        'node_phase1_luohuo_fall',
        'node_phase5_final_end'
    ]
};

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
        this.nodeCounter = 0;
        this.attritionCounter = 0;
    }

    incrementNodeCounter() {
        this.nodeCounter++;
        this.attritionCounter++;
        return this.attritionCounter;
    }

    resetAttritionCounter() {
        this.attritionCounter = 0;
    }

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

    addBuff(buffId, duration, buffData) {
        const existing = this.buffs.find(b => b.id === buffId);
        if (existing) {
            existing.duration = Math.max(existing.duration, duration);
            return false;
        }
        this.buffs.push({
            id: buffId,
            duration: duration,
            name: buffData?.name || buffId,
            description: buffData?.description || '',
            attribute: buffData?.attribute,
            value: buffData?.value || 0,
            isDebuff: buffData?.isDebuff || false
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
        if (this.character?.attributes?.[name]) {
            return this.character.attributes[name].default;
        }
        return 50;
    }

    setAttribute(name, value) {
        this.attributes[name] = Math.max(0, Math.min(100, value));
    }

    modifyAttribute(name, delta) {
        const current = this.getAttribute(name);
        this.setAttribute(name, current + delta);
    }

    getRelationship(characterId) {
        return this.relationships[characterId] || 0;
    }

    modifyRelationship(characterId, delta) {
        const current = this.getRelationship(characterId);
        this.relationships[characterId] = Math.max(-100, Math.min(100, current + delta));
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

// ==================== 游戏引擎 ====================
class Game {
    constructor() {
        this.gameData = null;
        this.state = null;
        this.typingInterval = null;
        this.loadGameData();
    }

    loadGameData() {
        const dataScript = document.getElementById('game-data');
        this.gameData = JSON.parse(dataScript.textContent);
        console.log('[系统] 已加载游戏数据:', this.gameData.storyNodes.length, '个节点');
    }

    // 显示角色选择
    showCharacterSelect() {
        document.getElementById('main-menu').style.display = 'none';
        document.getElementById('character-select').style.display = 'block';
        this.renderCharacterGrid();
    }

    renderCharacterGrid() {
        const grid = document.getElementById('character-grid');
        grid.innerHTML = '';
        this.gameData.characters.forEach(char => {
            const card = document.createElement('div');
            card.className = 'character-card';
            card.innerHTML = \`
                <div class="name">\${char.name}</div>
                <div class="title">\${char.title}</div>
            \`;
            card.onclick = () => this.selectCharacter(char);
            grid.appendChild(card);
        });
    }

    selectCharacter(character) {
        this.state = new GameState();
        this.state.character = character;

        // 初始化属性
        for (const [name, config] of Object.entries(character.attributes)) {
            this.state.setAttribute(name, config.default);
        }

        // 初始化关系
        if (character.startingRelationships) {
            for (const rel of character.startingRelationships) {
                this.state.relationships[rel.characterId] = rel.value;
            }
        }

        // 初始化物品
        if (character.startingItems) {
            for (const itemId of character.startingItems) {
                this.state.addItem(itemId);
            }
        }

        this.state.currentNodeId = 'node_phase1_start';

        document.getElementById('character-select').style.display = 'none';
        document.getElementById('game-screen').style.display = 'block';

        this.updateUI();
        this.processNode();
    }

    backToMenu() {
        document.getElementById('character-select').style.display = 'none';
        document.getElementById('main-menu').style.display = 'block';
    }

    showMenu() {
        if (confirm('确定返回主菜单？当前进度将丢失。')) {
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('main-menu').style.display = 'block';
            this.state = null;
        }
    }

    getCurrentNode() {
        return this.gameData.storyNodes.find(n => n.id === this.state.currentNodeId);
    }

    async processNode() {
        const node = this.getCurrentNode();
        if (!node) {
            console.error('[错误] 找不到当前节点:', this.state.currentNodeId);
            return;
        }

        // 节点计数与属性衰减
        const counter = this.state.incrementNodeCounter();
        const shouldAttrite = counter >= CONFIG.attritionInterval;
        const isExempt = CONFIG.exemptPhases.includes(node.phase) ||
                        CONFIG.exemptTypes.includes(node.type) ||
                        node.characterRestrictions?.length > 0;

        if (shouldAttrite && !isExempt) {
            this.showAttritionWarning();
            this.state.applyAttrition();
            this.state.resetAttritionCounter();
            this.updateAttributes();
        }

        // 更新UI样式
        this.updateStoryContainerStyle(node);

        // 显示标题
        document.getElementById('node-title').textContent = node.title;

        // 打字机效果显示内容
        await this.typeWriteContent(node.content);

        // 处理节点效果
        if (node.effects) {
            this.applyEffects(node.effects);
        }

        // 战斗阈值检查
        if (node.combatThreshold && node.combatThreshold > 0) {
            this.checkCombatThreshold(node);
        }

        // Buff 回合递减
        const expiredBuffs = this.state.tickBuffs();
        this.updateBuffsDisplay();

        // 检查死亡
        if (this.state.checkDeath()) {
            this.handleDeath();
            return;
        }

        // 检查成就
        this.checkAchievements();

        // 检查分享节点
        if (CONFIG.shareNodes.includes(node.id)) {
            this.triggerShare(node);
        }

        // 检查结局
        if (node.type === 'ending') {
            this.state.setFlag('flag_game_complete', true);
            this.state.gameComplete = true;
            this.handleEnding(node);
            return;
        }

        // 自动跳转
        if (node.autoNextId) {
            this.state.history.push(this.state.currentNodeId);
            this.state.currentNodeId = node.autoNextId;
            await this.delay(500);
            this.processNode();
            return;
        }

        // 显示选项
        if (node.choices && node.choices.length > 0) {
            this.renderChoices(node);
        }

        this.updateUI();
    }

    updateStoryContainerStyle(node) {
        const container = document.getElementById('story-container');
        container.className = 'story-container';
        if (node.type === 'milestone') {
            container.classList.add('milestone');
        } else if (node.type === 'battle') {
            container.classList.add('battle');
        } else if (node.type === 'ending') {
            container.classList.add('ending');
        }
    }

    async typeWriteContent(content) {
        const container = document.getElementById('story-content');
        container.innerHTML = '';
        container.classList.add('typing-cursor');

        return new Promise(resolve => {
            let i = 0;
            this.typingInterval = setInterval(() => {
                if (i < content.length) {
                    container.textContent += content[i];
                    i++;
                } else {
                    clearInterval(this.typingInterval);
                    container.classList.remove('typing-cursor');
                    resolve();
                }
            }, CONFIG.typeSpeed);
        });
    }

    renderChoices(node) {
        const container = document.getElementById('choices-container');
        container.innerHTML = '';

        const availableChoices = node.choices.filter(choice => {
            return this.checkConditions(choice.conditions);
        });

        availableChoices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.innerHTML = \`<span>\${choice.text}</span>\`;
            if (choice.description) {
                btn.innerHTML += \`<span class="choice-desc">\${choice.description}</span>\`;
            }
            btn.onclick = () => this.selectChoice(choice);
            container.appendChild(btn);
        });
    }

    selectChoice(choice) {
        if (choice.effects) {
            this.applyEffects(choice.effects);
        }
        this.state.history.push(this.state.currentNodeId);
        this.state.currentNodeId = choice.nextNodeId;
        this.processNode();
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
                case 'item':
                    if (cond.operator === 'has' && !this.state.items.includes(cond.target)) return false;
                    if (cond.operator === 'not_has' && this.state.items.includes(cond.target)) return false;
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
                    this.showAttributeChange(effect.target, effect.value);
                    this.updateAttributes();
                    break;

                case 'add_item':
                    if (!this.state.items.includes(effect.target)) {
                        this.state.items.push(effect.target);
                    }
                    break;

                case 'relationship_change':
                    this.state.modifyRelationship(effect.target, effect.value);
                    break;

                case 'set_flag':
                    this.state.setFlag(effect.target, effect.value);
                    break;

                case 'add_buff':
                    const buffInfo = this.gameData.buffTypes?.[effect.target] || {};
                    const duration = effect.duration || buffInfo.defaultDuration || 5;
                    this.state.addBuff(effect.target, duration, buffInfo);
                    this.updateBuffsDisplay();
                    break;

                case 'dynamic_content':
                    if (effect.contents && this.state.character) {
                        const characterId = this.state.character.id;
                        const content = effect.contents[characterId];
                        if (content) {
                            const voiceDiv = document.getElementById('inner-voice');
                            voiceDiv.textContent = '【内心独白】' + content;
                            voiceDiv.style.display = 'block';
                        }
                    }
                    break;

                case 'share_event':
                    this.triggerShare({ title: effect.title || '重要时刻' });
                    break;
            }
        }
    }

    showAttributeChange(attr, value) {
        const changeDiv = document.createElement('div');
        changeDiv.className = 'attr-change ' + (value > 0 ? 'positive' : 'negative');
        const attrNames = { genjiao: '根脚', qiyun: '气运', daohang: '道行', shengwang: '声望', xinxing: '心性' };
        changeDiv.textContent = attrNames[attr] + ' ' + (value > 0 ? '+' : '') + value;
        document.body.appendChild(changeDiv);
        setTimeout(() => changeDiv.remove(), 1500);
    }

    showAttritionWarning() {
        const warning = document.getElementById('attrition-warning');
        warning.style.display = 'block';
        setTimeout(() => warning.style.display = 'none', 2000);
    }

    checkCombatThreshold(node) {
        const combatPower = this.state.getCombatPower();
        const warning = document.getElementById('combat-warning');
        warning.style.display = 'block';

        if (combatPower < node.combatThreshold) {
            warning.className = 'danger';
            warning.innerHTML = \`
                ⚔️ 战力评估<br>
                当前战力: \${combatPower} | 需要: \${node.combatThreshold}<br>
                ⚠️ 战力不足！命悬一线...
            \`;
        } else {
            warning.className = 'safe';
            warning.innerHTML = \`
                ⚔️ 战力评估<br>
                当前战力: \${combatPower} | 需要: \${node.combatThreshold}<br>
                ✅ 战力充足，可以一战！
            \`;
        }
    }

    checkAchievements() {
        if (!this.gameData.achievements) return;

        for (const achievement of this.gameData.achievements) {
            if (this.state.hasAchievement(achievement.id)) continue;

            const cond = achievement.condition;
            let unlocked = false;

            switch (cond.type) {
                case 'flag':
                    if (this.state.getFlag(cond.target) === cond.value) {
                        unlocked = true;
                    }
                    break;
                case 'attribute':
                    if (this.compare(this.state.getAttribute(cond.target), cond.operator, cond.value)) {
                        unlocked = true;
                    }
                    break;
            }

            if (unlocked) {
                this.state.addAchievement(achievement.id);
                this.showAchievementUnlock(achievement);
            }
        }
    }

    showAchievementUnlock(achievement) {
        alert('🏆 成就解锁：' + achievement.name + '\\n' + achievement.description);
    }

    triggerShare(node) {
        const shareText = \`我在《洪荒：量劫之路》中，选择了\${this.state.character.name}，见证了【\${node.title || node.id}】。如果是你，会如何抉择？ #洪荒量劫 #TapTap\`;

        // 复制到剪贴板
        navigator.clipboard.writeText(shareText).then(() => {
            alert('🎉 分享文案已复制到剪贴板！\\n\\n' + shareText);
        }).catch(() => {
            alert('🎉 分享时刻！\\n\\n' + shareText);
        });
    }

    handleDeath() {
        alert('💀 ' + this.state.deathReason + '\\n\\n你的洪荒之旅到此结束...');
        document.getElementById('game-screen').style.display = 'none';
        document.getElementById('main-menu').style.display = 'block';
    }

    handleEnding(node) {
        const endingNames = {
            'ending_ascend': '飞升成圣',
            'ending_saint': '圣人之位',
            'ending_ruler': '称霸洪荒',
            'ending_retire': '隐退洪荒',
            'ending_fall': '陨落轮回',
            'ending_sacrifice': '舍身取义'
        };

        const endingName = endingNames[node.endingId] || '结局';
        alert('🏆 恭喜达成结局：' + endingName + '\\n\\n感谢游玩《洪荒：量劫之路》！');

        setTimeout(() => {
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('main-menu').style.display = 'block';
        }, 1000);
    }

    updateUI() {
        if (!this.state) return;

        document.getElementById('character-name').textContent = this.state.character.name;

        const phaseNames = {
            'dragon_phoenix_war': '龙汉初劫',
            'dao_demon_war': '道魔之战',
            'hongjun_lecture': '紫霄宫讲道',
            'wu_yao_rise': '巫妖崛起',
            'wu_yao_final': '巫妖决战'
        };

        const node = this.getCurrentNode();
        if (node) {
            document.getElementById('phase-indicator').textContent = phaseNames[node.phase] || '';
        }

        this.updateAttributes();
        this.updateBuffsDisplay();
    }

    updateAttributes() {
        if (!this.state) return;

        const attrs = ['genjiao', 'qiyun', 'daohang', 'shengwang', 'xinxing'];
        attrs.forEach(attr => {
            const value = this.state.getAttribute(attr);
            document.getElementById('bar-' + attr).style.width = value + '%';
            document.getElementById('val-' + attr).textContent = value;
        });
    }

    updateBuffsDisplay() {
        const container = document.getElementById('buffs-container');
        container.innerHTML = '';

        if (!this.state) return;

        this.state.buffs.forEach(buff => {
            const tag = document.createElement('span');
            tag.className = 'buff-tag ' + (buff.isDebuff ? 'debuff' : 'buff');
            tag.textContent = buff.name + ' (' + buff.duration + ')';
            container.appendChild(tag);
        });
    }

    // 模态框管理
    showAttributes() {
        const detail = document.getElementById('attributes-detail');
        detail.innerHTML = \`
            <p><strong>根脚：</strong>\${this.state.getAttribute('genjiao')} - 先天根基</p>
            <p><strong>气运：</strong>\${this.state.getAttribute('qiyun')} - 天命气数</p>
            <p><strong>道行：</strong>\${this.state.getAttribute('daohang')} - 修行境界</p>
            <p><strong>声望：</strong>\${this.state.getAttribute('shengwang')} - 名望地位</p>
            <p><strong>心性：</strong>\${this.state.getAttribute('xinxing')} - 心境修养</p>
            <hr style="margin:15px 0;border-color:var(--border-light)">
            <p><strong>战力：</strong>\${this.state.getCombatPower()}</p>
        \`;
        document.getElementById('attributes-modal').classList.add('active');
    }

    showAchievements() {
        const list = document.getElementById('achievements-list');
        list.innerHTML = '';

        this.gameData.achievements.forEach(ach => {
            const unlocked = this.state.hasAchievement(ach.id);
            const item = document.createElement('div');
            item.className = 'achievement-item ' + (unlocked ? 'unlocked' : 'locked');
            item.innerHTML = \`
                <div class="achievement-name">\${unlocked ? '🏆 ' : '🔒 '}\${ach.name}</div>
                <div class="achievement-desc">\${ach.description}</div>
            \`;
            list.appendChild(item);
        });

        document.getElementById('achievements-modal').classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    // 存档管理
    saveGame() {
        if (!this.state) {
            alert('没有进行中的游戏');
            return;
        }

        const saves = JSON.parse(localStorage.getItem('honghuang_saves') || '[]');
        const saveData = {
            id: Date.now(),
            character: this.state.character.name,
            nodeId: this.state.currentNodeId,
            date: new Date().toLocaleString(),
            data: this.state.toJSON()
        };

        saves.unshift(saveData);
        if (saves.length > 10) saves.pop();

        localStorage.setItem('honghuang_saves', JSON.stringify(saves));
        alert('存档成功！');
    }

    loadGame() {
        const saves = JSON.parse(localStorage.getItem('honghuang_saves') || '[]');

        if (saves.length === 0) {
            alert('没有找到存档');
            return;
        }

        const list = document.getElementById('save-list');
        list.innerHTML = '';

        saves.forEach((save, index) => {
            const item = document.createElement('div');
            item.className = 'save-item';
            item.innerHTML = \`
                <strong>\${save.character}</strong> - \${save.date}<br>
                <small>节点: \${save.nodeId}</small>
            \`;
            item.onclick = () => this.loadSave(save);
            list.appendChild(item);
        });

        document.getElementById('save-modal').classList.add('active');
    }

    loadSave(save) {
        this.state = GameState.fromJSON(save.data);

        document.getElementById('save-modal').classList.remove('active');
        document.getElementById('main-menu').style.display = 'none';
        document.getElementById('game-screen').style.display = 'block';

        this.updateUI();
        this.processNode();
    }

    createNewSave() {
        this.saveGame();
        this.closeModal('save-modal');
    }

    showAbout() {
        document.getElementById('about-modal').classList.add('active');
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// 初始化游戏
const game = new Game();
    </script>
</body>
</html>`;

fs.writeFileSync('./index_v4.html', html, 'utf-8');
console.log('✅ index_v4.html 已生成');
