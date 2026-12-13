const answers = {
  process: '首次面谈会梳理孩子的兴趣、学习现状和家长的期待。接下来一起确定阶段目标，按需比较课程与机构，并根据实际体验做阶段复盘。',
  prepare: '可以先想一想孩子最近最感兴趣的事、遇到的困难，以及家长希望优先讨论的目标。面谈时可以从最想解决的一个问题聊起。',
  child: '家长可以单独面谈，也可以邀请孩子参加。每次由一位顾问接待一组家庭。',
  book: '线上预约暂未开放。你可以先在这里了解咨询流程和首次面谈需要准备的内容。'
};

const selections = new URLSearchParams(window.location.search);
const stage = selections.get('stage');
const topic = selections.get('topic');
const context = [
  ['小学', '初中', '高中', '其他'].includes(stage) ? '学习阶段：' + stage : '',
  ['成长规划', '课程与机构匹配', '阶段复盘'].includes(topic) ? '咨询方向：' + topic : ''
].filter(Boolean).join('　');
if (context) {
  const contextLine = document.querySelector('#consultation-context');
  contextLine.textContent = context;
  contextLine.hidden = false;
}

const log = document.querySelector('.chat-log');
document.querySelectorAll('[data-question]').forEach(button => {
  button.addEventListener('click', () => {
    const question = document.createElement('p');
    question.className = 'chat-question';
    question.textContent = button.textContent;
    const answer = document.createElement('p');
    answer.textContent = answers[button.dataset.question];
    log.append(question, answer);
    log.scrollTop = log.scrollHeight;
  });
});
