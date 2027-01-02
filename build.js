// 작품 목록으로 index.html을 만든다. node build.js
const fs = require('fs'), path = require('path');
const groups = [
  ['한글을 들여다보면', [
    ['upside-down-hangul', '뒤집는 한글', '논문을 거꾸로 들면 곰국이 됩니다. 뒤집으면 다른 말이 되는 낱말을 모두 찾았습니다.'],
    ['braille-flip', '점자를 뒤집으면', '점자로 적은 거인을 종이 뒷면에서 보면 영역이 됩니다. 뒤집고 돌리며 찾아보세요.'],
    ['unused-hangul-map', '안 쓰는 글자 지도', '한글 11,172자 가운데 8,879자는 위키백과와 낱말사전 제목 163만 개에 한 번도 나오지 않습니다.'],
    ['smallest-hangul-clock', '가장 작은 한글 시계', '글자를 켜서 시각을 읽는 시계입니다. 1분까지 보여 주는 데 글자 29개면 됩니다.'],
    ['new-year-to-go', '새해를 영어로 치면 to go', '한영 전환을 잊고 쳤는데 진짜 낱말이 되는 것들을 모았습니다.'],
    ['left-hand-hangul', '왼손 혼자 치는 말', '왼손만으로 칠 수 있는 낱말은 68,254개 가운데 27개뿐입니다. 두 손이 어떻게 번갈아 치는지 봅니다.'],
    ['chosung-guess', '초성만 보고 알 수 있을까', '자주 쓰는 두 글자 낱말 가운데 초성만으로 하나로 정해지는 것은 2%뿐입니다.'],
    ['word-stepping-stones', '낱말 징검다리', '자모를 하나씩만 바꿔 건너갑니다. 과거에서 미래까지 열한 걸음입니다.'],
    ['hangul-perfect-pangram', '스물네 자모를 한 번씩만', 'ㄱ부터 ㅣ까지 꼭 한 번씩만 써서 말을 만들어 보세요.'],
    ['self-counting-hangul', '스스로 세는 문장', '자기 안의 ㄱ부터 ㅣ까지를 정확히 세는 문장을, 내가 정한 말로 만듭니다.'],
    ['korean-magic-number', '이와 삼은 마법의 수', '수의 이름에서 자모를 세고 또 세면 언제나 같은 곳에서 멈춥니다.'],
    ['numbers-in-ganada-order', '수를 가나다순으로', '1부터 100까지를 가나다순으로 세우면 제자리에 남는 수는 하나뿐입니다.'],
    ['hangul-morse-speed', '한글 모스 부호는 왜 느릴까', '내 이름을 모스 부호로 들어 보고, 부호를 다시 나누면 얼마나 빨라지는지 봅니다.'],
    ['name-match-math', '이름 궁합 풀기', '공책에 하던 이름 궁합은 앞에 쓴 이름만으로 십의 자리의 홀짝이 정해집니다.'],
  ]],
  ['이기는 법과 뽑는 법', [
    ['muk-jji-ppa-reader', '묵찌빠 읽는 기계', '같은 손을 피하는 버릇을 읽는 기계와 겨루어 보세요.'],
    ['yut-advisor', '윷놀이 훈수', '말 두 개 윷놀이를 끝까지 풀어, 어떤 수가 유리한지 알려 줍니다.'],
    ['well-gonu-map', '우물고누의 지도', '모든 국면이 지도 한 장에 들어갑니다. 지지 않으려면 외울 것은 하나뿐입니다.'],
    ['three-six-nine-seats', '삼육구, 몇 번 자리에 앉을까', '사람 수에 따라 손뼉만 치는 자리가 정해집니다.'],
    ['rps-with-ten', '열 명이 가위바위보', '한꺼번에 하면 왜 안 끝날까요. 평균 세 번이면 끝나는 방법이 있습니다.'],
    ['ladder-lottery-fairness', '사다리 타기는 공평할까', '여섯 명이 가로줄 18개로 하면 당첨 바로 위는 29%, 반대쪽 끝은 6%입니다.'],
    ['station-word-chain', '역 이름 끝말잇기', '전국 도시철도와 광역철도 역 이름으로 최대 227역까지 이어집니다.'],
  ]],
  ['손으로 해 보는 것', [
    ['one-strip-tangerine', '귤껍질 한 줄로', '끊지 않고 깎아 펴면 S자 소용돌이가 됩니다. 오려서 말면 공이 되는 본도 있습니다.'],
    ['one-cut-star', '한 번 싹둑 별', '종이를 접고 가위질을 딱 한 번 하면 별이 나옵니다. 도안을 인쇄할 수 있습니다.'],
    ['jogakbo-scraps', '자투리 조각보', '가진 천의 크기를 적으면 버리는 것이 적은 조각보를 짜 줍니다.'],
    ['shoelace-shortcut', '신발끈의 지름길', '가장 짧게 꿰는 길은 우리가 아는 엇갈려 꿰기가 아닙니다.'],
    ['rice-cake-slices', '떡국 떡, 어슷하게 썰면 국물에 더 닿을까', '두께가 같으면 떡 한 줄이 국물에 닿는 넓이는 그대로입니다.'],
    ['taegeuk-cut', '태극 나누기', '태극의 곡선을 옮겨 보세요. 넓이는 바뀌어도 둘레는 바뀌지 않습니다.'],
    ['lattice-door-light', '문살을 밀면', '세로 살만 옆으로 밀면 무늬가 세모에서 육각별로 바뀌고 방이 밝아집니다.'],
  ]],
  ['귀로 듣는 것', [
    ['clapping-together', '박수가 맞는 순간', '제각각이던 객석 백 명의 박수가 한 박자로 맞는 까닭을 소리로 듣습니다.'],
    ['bell-beat-walk', '맥놀이 듣기', '성덕대왕신종의 소리는 3초쯤마다 커졌다 작아집니다. 그것이 사라지는 자리를 찾아보세요.'],
    ['uneven-jangdan', '기우뚱한 장단', '3박과 2박을 섞은 우리 장단을 둥근 그림으로 보고 듣고, 직접 짜 봅니다.'],
  ]],
  ['날과 돈과 날씨', [
    ['lunar-birthday-return', '음력 생일이 돌아오는 해', '양력 생일과 음력 생일이 다시 같은 날이 되는 해를 찾아 줍니다.'],
    ['prime-year-prime-age', '해도 나이도 소수', '2027년은 소수입니다. 해와 내 나이가 함께 소수인 때는 언제일까요.'],
    ['reuse-korean-calendar', '달력 다시 쓰기', '요일은 맞아도 설과 추석까지 맞는 해는 229년 동안 한 번도 없습니다.'],
    ['first-sunrise-korea', '해는 어디서 먼저 뜰까', '육지에서 해가 가장 먼저 뜨는 바닷가는 날마다 바뀝니다.'],
    ['follow-the-green', '빨간불에 덜 걸리는 길', '길을 미리 정하면 열 번, 초록불만 따라가면 두 번도 안 걸립니다.'],
    ['shorter-than-me', '내 그림자가 나보다 짧을 때', '서울에서는 10월 중순부터 3월 1일까지 그림자가 하루 종일 나보다 깁니다.'],
    ['last-four-digits', '뒤 네 자리 불러 주세요', '번호는 만 가지인데 손님이 119명이면 겹치는 둘이 있을 확률이 절반을 넘습니다.'],
    ['elevator-waiting-floor', '쉬는 엘리베이터는 몇 층에서', '두 대라면 하나는 1층, 다른 하나는 3분의 2 높이에 두면 가장 빨리 옵니다.'],
    ['two-umbrellas', '우산 몇 개면 안 젖을까', '집과 회사에 두 개, 그리고 규칙 하나면 됩니다. 여덟 도시의 10년 날씨로 셌습니다.'],
    ['one-more-coin', '동전을 하나 새로 만든다면', '거스름 100가지를 모두 세어 보았습니다. 답은 220원입니다.'],
  ]],
];
const size = f => { const b = fs.readFileSync(f); const k = b.toString('latin1', 12, 16); // webp의 너비와 높이
  if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 16383), 1 + (n >> 14 & 16383)]; }
  return [b.readUInt16LE(26) & 16383, b.readUInt16LE(28) & 16383]; };
const n = groups.reduce((a, g) => a + g[1].length, 0), U = 'https://iamtalker.github.io/';
const body = groups.map(([h, w]) => `<section>\n<h2>${h}</h2>\n<ul>\n${w.map(([id, t, d]) => { const [x, y] = size(path.join(__dirname, 'img', id + '.webp')); return `<li><a href="${U}${id}/"><span class="pic${x / y > 1.6 && !['muk-jji-ppa-reader', 'chosung-guess'].includes(id) ? (id === 'name-match-math' ? ' wide mid' : ' wide') : ''}"><img src="img/${id}.webp" width="${x}" height="${y}" alt="" loading="lazy"></span><b>${t}</b></a><p>${d}</p></li>`; }).join('\n')}\n</ul>\n</section>`).join('\n');
const html = fs.readFileSync(path.join(__dirname, 'template.txt'), 'utf8').replace('<!--목록-->', () => body).replaceAll('{{수}}', n);
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
module.exports = { groups, n };
console.log(n + '가지');
