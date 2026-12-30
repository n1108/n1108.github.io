const mode = document.querySelector('.mode');
const draw = document.querySelector('#draw');
const idea = document.querySelector('#idea');

function setNight(night) {
  document.body.classList.toggle('dark', night);
  mode.title = night ? '切换到日间模式' : '切换到夜间模式';
  mode.setAttribute('aria-label', mode.title);
}
setNight(window.matchMedia('(prefers-color-scheme: dark)').matches);
mode.addEventListener('click', () => setNight(!document.body.classList.contains('dark')));
mode.hidden = false;

const ideas = [
  idea.textContent,
  '出门散一小段步，找三种平时没留意过的颜色。',
  '和朋友各选一首歌，拼成只有两首歌的迷你歌单。',
  '试着用一句话，讲清楚最近学会的一件小事。',
  '给今天起个电影片名，看看它更像喜剧还是冒险片。',
  '放一首节奏轻快的歌，跟着节拍随意动一动。',
  '想一个小时候特别好奇的问题，看看现在能不能回答。',
  '给很久没聊天的朋友发一句“最近有什么开心的事？”',
  '听一分钟周围的声音，找出离你最远的那一个。',
  '合上屏幕，伸个懒腰，看看窗外的天空是什么颜色。'
];
let deck = [];
draw.hidden = false;
draw.addEventListener('click', () => {
  if (!deck.length) deck = ideas.filter(item => item !== idea.textContent);
  const index = Math.floor(Math.random() * deck.length);
  idea.textContent = deck.splice(index, 1)[0];
});
