import { readFileSync, writeFileSync } from 'node:fs';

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
  'node-influx/node-influx': 'InfluxDB Node.js 클라이언트',
  'influxdata/influxdb-client-python': 'InfluxDB Python 클라이언트',
  'grafana/grafana': '모니터링·시각화 플랫폼',
  'grafana/plugin-tools': 'Grafana 플러그인 개발 도구',
  'tradingview/lightweight-charts': '금융 차트 라이브러리',
};
// Korean one-line summaries kept by hand, written from each PR's description.
// A PR missing here is listed with its original title.
const summaries = {
  'eclipse-basyx/basyx-aas-web-ui#1590': '엔드포인트가 여러 개인 AAS 디스크립터에서, 설정한 저장소와 맞는 엔드포인트를 먼저 쓰도록 수정',
  'eclipse-basyx/basyx-aas-web-ui#1589': '연결에 실패하면 어느 구성요소가 문제인지, 무엇을 점검해야 하는지 알려 주도록 안내 개선',
  'eclipse-basyx/basyx-aas-web-ui#1588': 'Company Data Portal에 은행 계좌 삭제 기능을 넣고, 삭제한 뒤 검증 오류와 저장 상태가 어긋나지 않도록 수정',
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
const ordered = [...groups.values()].sort((a, b) => mergedIn(b) - mergedIn(a) || b.prs.length - a.prs.length);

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
const md = readFileSync('README.md', 'utf8');
const next = replaceBlock(md, 'OSS', oss);
if (next !== md) writeFileSync('README.md', next);
console.log((next === md ? 'Unchanged: ' : 'Updated: ') + prs.length + ' PRs (' + merged + ' merged)');
