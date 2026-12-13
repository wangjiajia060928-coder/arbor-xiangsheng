const examples = {
  primary: ['四年级 · 调整课外学习节奏','孩子对科学感兴趣，家长希望留足休息时间。','四周内试出适合孩子的科学探索方式。','对比小班实验课和周末科学活动。试听后记录孩子的参与度、主动提问和通勤负担，再决定是否报名。'],
  middle: ['初二 · 理清数学学习困难','孩子做题时间长，家长正在考虑一对一辅导。','两周内用错题找出主要困难，明确辅导重点。','整理错题并对比答疑型辅导和小班课程。试听后观察讲解是否有针对性、孩子能否独立复述解题过程。'],
  high: ['高一 · 梳理选科思路','孩子对物理和地理都有兴趣，还在探索未来想学的专业。','列出两套感兴趣的选科组合，整理需要核实的信息。','结合校内学习表现、兴趣和意向专业，查阅对应专业的选科要求，再与学校老师核对。']
};

const stageButtons = document.querySelectorAll('[data-stage]');
const sample = document.querySelector('#sample-content');
stageButtons.forEach(button => button.addEventListener('click', () => {
  stageButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  const [title, ...answers] = examples[button.dataset.stage];
  sample.querySelector('h3').textContent = title;
  sample.querySelectorAll('dd').forEach((answer, index) => {
    answer.textContent = answers[index];
  });
}));

const topics = {
  '成长与学习规划': '目前最想改善的学习习惯是什么？孩子希望先完成哪一个小目标？',
  '兴趣课程筛选': '孩子愿意主动投入的活动有哪些？每周可投入多少时间？',
  '学科辅导与机构筛选': '最需要支持的是哪一科？可以带哪些错题或练习作为参考？',
  '升学与选科方向': '孩子有哪些感兴趣的学科或专业？哪些学校要求仍待核实？'
};
const form = document.querySelector('#brief');
const result = document.querySelector('#brief-result');
const brief = document.querySelector('#brief-text');

form.addEventListener('input', () => {
  result.hidden = true;
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const stage = document.querySelector('#stage').value;
  const topic = document.querySelector('#topic').value;
  brief.textContent = ['ARBOR向生｜首次沟通提纲', '学段：' + stage, '方向：' + topic, '讨论问题：' + topics[topic], '可一并整理：当前课程安排、每周可用时间，以及孩子自己的想法。'].join('\n');
  result.hidden = false;
  brief.focus();
});

document.querySelector('#download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([brief.textContent], {type: 'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ARBOR向生-首次沟通提纲.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
