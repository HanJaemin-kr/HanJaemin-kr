import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const user = process.env.GH_USER || 'HanJaemin-kr';
if (!/^[a-z0-9-]+$/i.test(user)) throw new Error('Invalid GH_USER');
const excluded = ['Team-MeU', 'FocuStudy', 'uiai-lab', 'Ulsan-Industrial-AI-Lab'];
const query = ['is:public', 'is:pr', 'author:' + user, '-user:' + user,
  ...excluded.map(name => '-org:' + name), 'archived:false'].join(' ');
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'profile-readme-updater' };
if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;

async function get(endpoint) {
  const res = await fetch('https://api.github.com' + endpoint, { headers, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error('GitHub API returned HTTP ' + res.status);
  return res.json();
}

// Escape Markdown syntax and HTML in PR titles.
const text = value => String(value || '').replace(/\s+/g, ' ').trim()
  .replace(/[&<>\\|`*_[\]~!]/g, c => '&#' + c.codePointAt(0) + ';')
  .replace(/@(?=[a-z0-9-])/gi, '&#64;');
const validName = /^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i;
const prMap = new Map();
for (let page = 1; page <= 10; page++) {
  const data = await get('/search/issues?q=' + encodeURIComponent(query) + '&sort=created&order=desc&per_page=100&page=' + page);
  if (data.incomplete_results !== false || !Array.isArray(data.items) || data.total_count > 1000) {
    throw new Error('Incomplete PR search; README left unchanged');
  }
  for (const pr of data.items) {
    const name = pr.repository_url?.replace(/^https:\/\/api\.github\.com\/repos\//, '');
    if (!validName.test(name || '') || !Number.isSafeInteger(pr.number) || !pr.pull_request) {
      throw new Error('Unexpected PR payload; README left unchanged');
    }
    const owner = name.split('/')[0].toLowerCase();
    if ([user, ...excluded].some(n => n.toLowerCase() === owner)) continue;
    const state = pr.pull_request.merged_at ? 'Merged' : pr.state === 'open' ? (pr.draft ? 'Draft' : 'Open') : null;
    if (!state) continue;
    prMap.set(name.toLowerCase() + '#' + pr.number, { name, number: pr.number, state, title: pr.title });
  }
  if (data.items.length < 100) break;
}
const prs = [...prMap.values()];
const merged = prs.filter(pr => pr.state === 'Merged').length;
const open = prs.length - merged;

// One-line descriptions kept by hand. A repository missing here is listed without one.
const labels = {
  'eclipse-basyx/basyx-aas-web-ui': 'Industry 4.0 자산관리쉘(AAS) 웹 UI',
  'eclipse-basyx/basyx-java-server-sdk': 'Industry 4.0 자산관리쉘(AAS) 서버 SDK',
  'node-influx/node-influx': 'InfluxDB Node.js 클라이언트',
  'influxdata/influxdb-client-python': 'InfluxDB Python 클라이언트',
  'grafana/grafana': '모니터링·시각화 플랫폼',
  'grafana/plugin-tools': 'Grafana 플러그인 개발 도구',
  'tradingview/lightweight-charts': '금융 차트 라이브러리',
  'vega/vega': '선언형 시각화 문법',
  'node-red/node-red': '흐름 기반 IoT 개발 도구',
  'influxdata/influxdb-client-js': 'InfluxDB JavaScript 클라이언트',
};
// Korean one-line summaries kept by hand, written from each PR's description.
// A PR missing here is listed with its original title.
const summaries = {
  'eclipse-basyx/basyx-aas-web-ui#1590': '엔드포인트가 여러 개인 AAS 디스크립터에서, 설정한 저장소와 맞는 엔드포인트를 먼저 쓰도록 수정',
  'eclipse-basyx/basyx-aas-web-ui#1589': '연결에 실패하면 어느 구성요소가 문제인지, 무엇을 점검해야 하는지 알려 주도록 안내 개선',
  'eclipse-basyx/basyx-aas-web-ui#1588': 'Company Data Portal에 은행 계좌 삭제 기능을 넣고, 삭제한 뒤 검증 오류와 저장 상태가 어긋나지 않도록 수정',
  'eclipse-basyx/basyx-java-server-sdk#1124': 'MongoDB 조회에서 specific asset ID의 이름과 값이 같은 배열 항목 안에서 일치할 때만 찾도록 수정',
  'eclipse-basyx/basyx-java-server-sdk#1123': 'MongoDB에서 서브모델 참조 목록의 다음 쪽이 처음부터 다시 나오던 커서 문제 수정',
  'vega/vega#4438': '회전시킨 라벨이 마크에서 어긋나거나 가려지던 배치 문제 수정',
  'vega/vega#4447': '너비와 높이를 시그널로 지정한 SVG 뷰가 초기화될 때 잘못된 크기 속성을 내던 문제 수정',
  'node-red/node-red#6210': 'Delay 노드에서 전송 속도를 바꾼 뒤 토픽별 대기열이 비면 전송이 멈추던 문제 수정',
  'influxdata/influxdb-client-js#1286': 'Point.intField가 큰 정수를 반올림하던 문제를 고쳐 64비트 정수를 그대로 기록',
  'node-influx/node-influx#790': '보존 정책에 샤드 그룹 기간을 지정하는 옵션 추가',
  'node-influx/node-influx#789': '기본 경로가 설정된 호스트에서 ping 요청이 그 경로를 빠뜨리던 문제 수정',
  'grafana/plugin-tools#3116': 'rspack 개발 빌드가 Grafana 런타임에 없는 jsxDEV를 내보내던 문제를 플러그인 템플릿에서 수정',
  'grafana/grafana#139038': '필드 계산 변환에서, 계산에 쓰이지 않은 쿼리의 결과가 사라지던 문제 수정',
  'grafana/grafana#137544': 'Delta, Sum처럼 결과가 원본 범위를 벗어나는 계산에서 게이지 자동 범위가 어긋나던 문제 수정',
  'influxdata/influxdb-client-python#740': '클라이언트를 import하기만 해도 NumPy가 함께 로드되던 문제 수정',
  'tradingview/lightweight-charts#2222': '시간축의 사용자 정의 라벨이 서로 겹쳐 그려지던 문제 수정',
};
const pending = { Open: '진행 중', Draft: '초안' };

// Group by repository. Repositories with more merged PRs come first; ties keep newest-first order.
const groups = new Map();
for (const pr of prs) {
  const key = pr.name.toLowerCase();
  if (!groups.has(key)) groups.set(key, { key, name: pr.name, prs: [] });
  groups.get(key).prs.push(pr);
}
const mergedIn = group => group.prs.filter(pr => pr.state === 'Merged').length;
// Star counts decide the order, so they are read before sorting.
for (const group of groups.values()) group.stars = (await get('/repos/' + group.name)).stargazers_count;
// Repositories with a merged PR come first; within each half, the better-known project comes first.
const ordered = [...groups.values()].sort((a, b) => (mergedIn(b) > 0) - (mergedIn(a) > 0) || b.stars - a.stars);

const sent = '지금까지 ' + ordered.length + '개 프로젝트에 공개 PR ' + prs.length + '건을 보냈';
const lead = !prs.length ? '아직 표시할 공개 오픈소스 PR이 없습니다.'
  : !open ? sent + '고, 모두 병합됐습니다.'
    : !merged ? sent + '습니다. 모두 진행 중입니다.'
      : sent + '습니다. ' + merged + '건이 병합됐고 ' + open + '건은 진행 중입니다.';
const oss = [lead];
for (const group of ordered) {
  const url = 'https://github.com/' + group.name;
  oss.push('', '**[' + group.name + '](' + url + ')**' + (labels[group.key] ? ' · ' + labels[group.key] : ''));
  const sorted = [...group.prs].sort((a, b) => (b.state === 'Merged') - (a.state === 'Merged'));
  for (const pr of sorted) {
    oss.push('- ' + (summaries[group.key + '#' + pr.number] || text(pr.title)) + ' [#' + pr.number + '](' + url + '/pull/' + pr.number + ')'
      + (pending[pr.state] ? ' · ' + pending[pr.state] : ''));
  }
}

function replaceBlock(md, label, lines) {
  const start = '<!-- ' + label + ':START -->';
  const end = '<!-- ' + label + ':END -->';
  const left = md.indexOf(start);
  const right = md.indexOf(end);
  if (left < 0 || right < left || md.indexOf(start, left + start.length) >= 0 || md.indexOf(end, right + end.length) >= 0) {
    throw new Error('Expected exactly one ordered pair of ' + label + ' markers');
  }
  return md.slice(0, left + start.length) + '\n' + lines.join('\n') + '\n' + md.slice(right);
}
// ---- Contribution card (assets/oss-light.svg, assets/oss-dark.svg) ----
// Drawn with GitHub's own colors and octicons so it reads like part of the page.
const icons = {
  Merged: 'M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z',
  Open: 'M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z',
  Draft: 'M3.25 1A2.25 2.25 0 0 1 4 5.372v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.251 2.251 0 0 1 3.25 1Zm9.5 14a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5ZM2.5 3.25a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0ZM3.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm9.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM14 7.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Zm0-4.25a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z',
  star: 'M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z',
};
const themes = {
  light: { bg: '#ffffff', border: '#d1d9e0', fg: '#1f2328', muted: '#59636e', link: '#0969da', star: '#9a6700',
    Merged: ['#8250df', '#fbefff'], Open: ['#1a7f37', '#dafbe1'], Draft: ['#59636e', '#f6f8fa'] },
  dark: { bg: '#0d1117', border: '#3d444d', fg: '#f0f6fc', muted: '#9198a1', link: '#4493f8', star: '#d29922',
    Merged: ['#ab7df8', '#271052'], Open: ['#3fb950', '#04260f'], Draft: ['#9198a1', '#212830'] },
};
const xml = value => String(value).replace(/[&<>"']/g, c => '&#' + c.codePointAt(0) + ';');
const compact = n => n >= 1000 ? (n / 1000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, '') + 'k' : String(n);
// Rough text width: wide (CJK) glyphs count as a full em, the rest as about half.
const widthOf = (value, size) => [...value].reduce((w, ch) => w + (ch.codePointAt(0) > 0x2e7f ? size : size * 0.56), 0);
function fit(value, size, max) {
  if (widthOf(value, size) <= max) return value;
  let out = '';
  for (const ch of value) { if (widthOf(out + ch + '…', size) > max) break; out += ch; }
  return out.trimEnd() + '…';
}
async function avatar(owner) {
  try {
    const res = await fetch('https://github.com/' + owner + '.png?size=80', { signal: AbortSignal.timeout(20_000) });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !/^image\/(png|jpeg|gif|webp)$/.test(type)) return null;
    return 'data:' + type + ';base64,' + Buffer.from(await res.arrayBuffer()).toString('base64');
  } catch { return null; }
}
for (const group of ordered) group.avatar = await avatar(group.name.split('/')[0]);

const CARD_VERSION = 3; // bump after changing how the card is drawn
function card(t) {
  const W = 840, gap = 16, cw = (W - gap) / 2, ch = 104, pad = 16;
  const font = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  const out = [];
  const box = (x, y, w, h) => '<rect x="' + (x + .5) + '" y="' + (y + .5) + '" width="' + (w - 1) + '" height="' + (h - 1) + '" rx="6" fill="' + t.bg + '" stroke="' + t.border + '"/>';
  // Summary: its own cell when the repository count is odd, a full-width strip when even.
  const wide = ordered.length % 2 === 0;
  const stats = [[ordered.length, '프로젝트'], [prs.length, '보낸 PR'], [merged, '병합'], [open, '진행 중']];
  const sw = wide ? W : cw;
  out.push(box(0, 0, sw, ch));
  let lx = pad;
  for (const [state, label] of [['Merged', '병합'], ['Open', '진행 중'], ['Draft', '초안']]) {
    out.push('<path transform="translate(' + lx + ' 17) scale(.8125)" fill="' + t[state][0] + '" d="' + icons[state] + '"/>',
      '<text x="' + (lx + 17) + '" y="28" font-size="12" fill="' + t.muted + '">' + label + '</text>');
    lx += 17 + widthOf(label, 12) + 14;
  }
  stats.forEach(([n, label], i) => {
    const x = pad + i * ((sw - pad * 2) / stats.length);
    out.push('<text x="' + x + '" y="68" font-size="28" font-weight="600" fill="' + (i === 2 ? t.Merged[0] : t.fg) + '">' + n + '</text>',
      '<text x="' + x + '" y="88" font-size="12" fill="' + t.muted + '">' + label + '</text>');
  });
  ordered.forEach((group, i) => {
    const cell = wide ? i + 2 : i + 1;
    const x = (cell % 2) * (cw + gap), y = Math.floor(cell / 2) * (ch + gap);
    const [owner, repo] = group.name.split('/');
    const id = 'a' + i;
    out.push(box(x, y, cw, ch));
    out.push('<clipPath id="' + id + '"><rect x="' + (x + pad) + '" y="' + (y + pad) + '" width="40" height="40" rx="8"/></clipPath>');
    out.push(group.avatar
      ? '<image href="' + group.avatar + '" x="' + (x + pad) + '" y="' + (y + pad) + '" width="40" height="40" clip-path="url(#' + id + ')" preserveAspectRatio="xMidYMid slice"/>'
      : '<rect x="' + (x + pad) + '" y="' + (y + pad) + '" width="40" height="40" rx="8" fill="' + t.border + '"/>');
    const tx = x + pad + 52;
    const star = compact(group.stars);
    const starW = widthOf(star, 12) + 18;
    const nameMax = cw - pad * 2 - 52 - starW - 12;
    const ownerPart = owner + '/';
    const repoPart = fit(repo, 14, Math.max(60, nameMax - widthOf(ownerPart, 14)));
    out.push('<text x="' + tx + '" y="' + (y + 32) + '" font-size="14" fill="' + t.muted + '">' + xml(ownerPart)
      + '<tspan font-weight="600" fill="' + t.link + '">' + xml(repoPart) + '</tspan></text>');
    const sx = x + cw - pad - starW;
    out.push('<path transform="translate(' + sx + ' ' + (y + 21) + ') scale(.8125)" fill="' + t.star + '" d="' + icons.star + '"/>',
      '<text x="' + (sx + 18) + '" y="' + (y + 32) + '" font-size="12" fill="' + t.muted + '">' + star + '</text>');
    const desc = labels[group.key];
    if (desc) out.push('<text x="' + tx + '" y="' + (y + 51) + '" font-size="12" fill="' + t.muted + '">' + xml(fit(desc, 12, cw - pad * 2 - 52)) + '</text>');
    let px = tx;
    const sorted = [...group.prs].sort((a, b) => (b.state === 'Merged') - (a.state === 'Merged'));
    for (const pr of sorted) {
      const label = '#' + pr.number;
      const pw = widthOf(label, 12) + 34;
      if (px + pw > x + cw - pad) break;
      const [fg, bg] = t[pr.state];
      out.push('<rect x="' + px + '" y="' + (y + 66) + '" width="' + pw + '" height="22" rx="11" fill="' + bg + '"/>',
        '<path transform="translate(' + (px + 9) + ' ' + (y + 70.5) + ') scale(.8125)" fill="' + fg + '" d="' + icons[pr.state] + '"/>',
        '<text x="' + (px + 26) + '" y="' + (y + 81.5) + '" font-size="12" font-weight="600" fill="' + fg + '">' + label + '</text>');
      px += pw + 6;
    }
  });
  const cells = ordered.length + (wide ? 2 : 1);
  const H = Math.ceil(cells / 2) * (ch + gap) - gap;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" font-family="' + font + '" role="img">'
    + '<title>오픈소스 기여: ' + ordered.length + '개 프로젝트, PR ' + prs.length + '건, 병합 ' + merged + '건</title>\n' + out.join('\n') + '\n</svg>\n';
}
if (prs.length) {
  for (const [name, theme] of Object.entries(themes)) {
    const file = 'assets/oss-' + name + '.svg';
    // Star counts tick up all day. Redraw only when the PRs, the descriptions or this drawing code change,
    // so the card does not get a new commit for every star.
    const sig = createHash('sha256').update(JSON.stringify([CARD_VERSION, theme,
      ordered.map(g => [g.name, labels[g.key] || '', g.prs.map(pr => [pr.number, pr.state])])])).digest('hex').slice(0, 16);
    let before = '';
    try { before = readFileSync(file, 'utf8'); } catch { /* first run */ }
    if (before.includes('<!-- sig:' + sig + ' -->')) continue;
    writeFileSync(file, card(theme).replace('\n</svg>', '\n<!-- sig:' + sig + ' -->\n</svg>'));
  }
}

const md = readFileSync('README.md', 'utf8');
const next = replaceBlock(md, 'OSS', oss);
if (next !== md) writeFileSync('README.md', next);
console.log((next === md ? 'Unchanged: ' : 'Updated: ') + prs.length + ' PRs (' + merged + ' merged)');
