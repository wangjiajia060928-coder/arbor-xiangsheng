const form = document.querySelector('form');
const questions = {
  '成长规划': '孩子近期最投入的事情是什么？接下来希望优先实现哪个目标？',
  '课程与机构匹配': '希望课程解决什么问题？可接受的预算、上课时间和通勤范围是什么？',
  '阶段复盘': '哪些计划已尝试？孩子的体验如何？下一阶段需要调整什么？'
};
const requestedTopic = new URLSearchParams(window.location.search).get('topic');
if (Object.hasOwn(questions, requestedTopic)) form.elements.topic.value = requestedTopic;


const stages = {
  小学: ['记录孩子愿意主动投入的活动，梳理兴趣和日常学习习惯。','结合孩子的接受程度和家庭时间，比较兴趣课、阅读或学习支持。','约定短周期观察重点，回顾孩子对新安排的真实感受。'],
  初中: ['梳理学科优势、学习节奏和阶段目标，讨论接下来的优先事项。','比较选项的难度、授课方式和每周投入，给校内学习留出时间。','根据学习反馈和孩子的压力感受，调整阶段目标和资源。'],
  高中: ['结合兴趣、优势和升学意向，理清选科及未来探索的重点。','按目标筛选准备资源，核对时间、费用与现有安排是否匹配。','回顾阶段成果并对照目标，更新时间表和下一阶段重点。']
};
const filters = [...document.querySelectorAll('[data-stage]')];
const results = document.querySelector('#stage-results');
function showStage(stage) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === stage)));
  results.replaceChildren(...Object.keys(questions).map((topic, index) => {
    const card = document.createElement('article');
    const title = document.createElement('h3');
    const description = document.createElement('p');
    const action = document.createElement('a');
    title.textContent = topic;
    description.textContent = stages[stage][index];
    action.href = '#booking';
    action.className = 'topic';
    action.dataset.topic = topic;
    action.dataset.selectedStage = stage;
    action.textContent = '准备这项咨询';
    card.append(title, description, action);
    return card;
  }));
}
filters.forEach(button => button.addEventListener('click', () => showStage(button.dataset.stage)));
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-topic]');
  if (!link) return;
  form.elements.topic.value = link.dataset.topic;
  if (link.dataset.selectedStage) form.elements.stage.value = link.dataset.selectedStage;
});
showStage('小学');

const slides = [
  ['给孩子一份成长规划','与顾问一起梳理学习现状、兴趣方向和下一步行动。','planning.jpg','#services','查看服务','家庭规划室设计示意'],
  ['为孩子匹配合适的资源','一起比较课程目标、学习安排、通勤与费用。','reception.jpg','#stages','按学段浏览','教育资源区设计示意'],
  ['到独立咨询室聊一聊','一位顾问接待一组家庭，给家长和孩子充分的讨论时间。','planning.jpg','#space','查看咨询空间','独立咨询室设计示意']
];
const slideButtons = document.querySelectorAll('[data-slide]');
slideButtons.forEach(button => button.addEventListener('click', () => {
  const [title, copy, image, href, label, alt] = slides[Number(button.dataset.slide)];
  document.querySelector('#banner-title').textContent = title;
  document.querySelector('#banner-copy').textContent = copy;
  const photo = document.querySelector('#banner-image');
  photo.src = image;
  photo.alt = alt;
  const action = document.querySelector('#banner-action');
  action.href = href;
  action.textContent = label;
  slideButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));

const search = document.querySelector('#service-search');
const dialog = document.querySelector('#service-dialog');
const detailAction = document.querySelector('#detail-action');
function filterServices() {
  const query = search.value.trim().toLowerCase();
  results.querySelector('[data-empty]')?.remove();
  const cards = [...results.querySelectorAll('article')];
  cards.forEach(card => { card.hidden = !card.textContent.toLowerCase().includes(query); });
  if (cards.every(card => card.hidden)) {
    const empty = document.createElement('p');
    empty.dataset.empty = '';
    empty.textContent = '没有找到相关服务，可尝试「规划」「课程」或「复盘」。';
    results.append(empty);
  }
}
search.addEventListener('input', filterServices);
filters.forEach(button => button.addEventListener('click', filterServices));
document.addEventListener('click', (event) => {
  const link = event.target.closest('article a[data-topic]');
  if (!link) return;
  event.preventDefault();
  document.querySelector('#detail-title').textContent = link.dataset.topic;
  document.querySelector('#detail-copy').textContent = link.closest('article').querySelector('p').textContent + ' ' + questions[link.dataset.topic];
  dialog.showModal();
});
detailAction.addEventListener('click', () => dialog.close());

const directoryDialog = document.querySelector('#directory-dialog');
const directoryTitle = document.querySelector('#directory-title');
const directoryContent = document.querySelector('#directory-content');

document.querySelector('#service-directory').addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const stage = link.dataset.navStage;
  const isChat = link.hasAttribute('data-directory-chat');
  directoryDialog.classList.toggle('chat-dialog', isChat);
  directoryContent.replaceChildren();

  if (isChat) {
    directoryTitle.textContent = '向生咨询助手';
    const frame = document.createElement('iframe');
    frame.title = '向生咨询助手';
    frame.src = link.href;
    frame.addEventListener('load', () => {
      const chatDocument = frame.contentDocument;
      chatDocument?.addEventListener('keydown', (keyEvent) => {
        if (keyEvent.key === 'Escape') directoryDialog.close();
      });
      chatDocument?.querySelector('a[target="_top"]')?.addEventListener('click', (clickEvent) => {
        clickEvent.preventDefault();
        directoryDialog.close();
      });
    });
    directoryContent.append(frame);
  } else if (stage) {
    directoryTitle.textContent = stage + '阶段';
    const items = document.createElement('dl');
    Object.keys(questions).forEach((topic, index) => {
      const term = document.createElement('dt');
      term.textContent = topic;
      const description = document.createElement('dd');
      description.textContent = stages[stage][index];
      items.append(term, description);
    });
    const action = document.createElement('a');
    action.className = 'button';
    action.href = link.href;
    action.textContent = '浏览' + stage + '阶段服务';
    action.addEventListener('click', () => {
      search.value = '';
      showStage(stage);
      directoryDialog.close();
    });
    directoryContent.append(items, action);
  } else {
    directoryTitle.textContent = '家庭成长规划';
    const intro = document.createElement('p');
    intro.textContent = '从孩子的兴趣、学习现状和家庭期待出发，选择想进一步了解的服务。';
    const list = document.createElement('ul');
    document.querySelectorAll('#services article').forEach((card) => {
      const item = document.createElement('li');
      const service = document.createElement('a');
      service.className = 'topic';
      service.href = card.querySelector('a').href;
      service.textContent = card.querySelector('h3').textContent;
      item.append(service);
      list.append(item);
    });
    directoryContent.append(intro, list);
  }

  directoryDialog.showModal();
});

directoryDialog.addEventListener('close', () => directoryContent.replaceChildren());
