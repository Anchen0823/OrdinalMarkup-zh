// Run with node tests/localization.cjs; no npm dependencies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const window = { alert(){}, confirm(){}, prompt(){} };
const document = {body:null,addEventListener(){}};
vm.runInNewContext(fs.readFileSync('script/zh.js','utf8'),{window,document});
const t = window.OrdinalMarkupZH.translate;
const cases = [
  [
    "Markup to gain 1024 Ordinal Points (I)",
    "标记重置，获得 1024 序数点（I）"
  ],
  [
    "You have 2 Dark Manifolds",
    "你拥有 2 暗黑流形"
  ],
  [
    "You have 3 successor autoclickers, clicking the successor button 6 times per second",
    "你拥有 3 个后继自动点击器，每秒点击后继按钮 6 次"
  ],
  [
    "Cost: 1e15 Incrementy",
    "花费： 1e15 增量"
  ],
  [
    "You have 100 boosters",
    "你拥有 100 增幅点"
  ],
  [
    "You're currently running Challenge 1",
    "当前正在进行挑战 1"
  ],
  [
    "There is 1 decrementy and 999 clicks left",
    "当前减量 1，剩余手动点击 999 次"
  ],
  [
    "Reach the ordinal Ψ(Ω^Ω^2)",
    "达到序数 Ψ(Ω^Ω^2)"
  ],
  [
    "10{3}1000",
    "10{3}1000"
  ],
  [
    "H<sub>ω</sub>(10)",
    "H<sub>ω</sub>(10)"
  ],
  [
    "New Achievement Unlocked: You gotta start somewhere",
    "解锁新成就： 万事开头"
  ]
];
for (const [input,expected] of cases) assert.equal(t(input),expected,input);
console.log('PASS: '+cases.length+' localization examples');
