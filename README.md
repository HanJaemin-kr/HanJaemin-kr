## 한재민 · Software Engineer

제조 현장에서 설비 상태와 이상 징후를 확인하는 소프트웨어를 만듭니다. 석사 과정에서 진동 신호를 연구했고, 지금은 센서 데이터 수집부터 관제 화면 개발, 현장 설치와 운영까지 맡고 있습니다.

I build and operate monitoring systems for manufacturing equipment. My work spans vibration analysis, backend services, operator dashboards and on-site deployment.

[포트폴리오](https://jaemin-portfolio.vercel.app/) · [경력](https://jaemin-portfolio.vercel.app/#career) · [기술 블로그](https://hello-jaemin.tistory.com/) · [LinkedIn](https://www.linkedin.com/in/hanjaemin-kr/) · [이메일](mailto:hanjaemin.mail@gmail.com)

### 대표 프로젝트

- [**제조 설비 모니터링·관제 플랫폼**](https://jaemin-portfolio.vercel.app/projects/industrial-equipment-monitoring-platform) · 센서 수집 서버와 추세 조회 API, 관제 화면을 개발하고 현장 설치와 장애 대응에 참여했습니다. [짧은 진동 변화를 놓치지 않는 조회 방식](https://jaemin-portfolio.vercel.app/projects/industrial-equipment-monitoring-platform#case-storage-tiering)
- [**공작기계 진동 기반 공구 이상 진단**](https://jaemin-portfolio.vercel.app/projects/machine-tool-ai-diagnostics#case-training-data) · 연구팀과 PLC 기록을 분석해 실제 절삭 구간을 구분했습니다. 같은 공구의 진동을 비교하고 구간에 라벨을 붙이는 도구를 만들어 팀에 배포했습니다.
- [**node-red-contrib-vibration**](https://github.com/HanJaemin-kr/node-red-contrib-vibration) · Node-RED용 진동 분석 패키지를 개발하고 유지보수합니다. [Docker Compose 예제](https://github.com/HanJaemin-kr/node-red-contrib-vibration/pull/30)로 가상 펌프의 진동을 분석하고 Grafana에서 추세를 확인할 수 있습니다. [npm](https://www.npmjs.com/package/node-red-contrib-vibration) · [다축 센서 입력 코드 리뷰](https://github.com/HanJaemin-kr/node-red-contrib-vibration/pull/76#pullrequestreview-6531093073)

### 오픈 소스 기여

- [**Eclipse BaSyx Java SDK**](https://github.com/eclipse-basyx/basyx-java-server-sdk/pull/1123) · MongoDB에서 다음 페이지를 요청하면 첫 페이지가 반복되던 커서 오류를 수정하고 회귀 테스트를 추가했습니다.
- [**node-influx**](https://github.com/node-influx/node-influx/pull/789) · 연결 확인 요청에서 서버의 기본 경로가 빠지던 문제를 수정했습니다. [v5.13.0 변경 내역](https://github.com/node-influx/node-influx/compare/v5.12.0...v5.13.0)
- [**Grafana**](https://github.com/grafana/grafana/pull/137544) · 합계 등 계산 결과가 원본 데이터의 범위를 벗어날 때 게이지의 자동 표시 범위가 어긋나는 문제를 수정했습니다.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/oss-dark.svg">
  <img src="assets/oss-light.svg" alt="오픈소스 기여 요약. 프로젝트별로 보낸 PR 번호와 병합 여부를 보여 줍니다. 자세한 내용은 아래 전체 기여 내역에 있습니다." width="100%">
</picture>

<details>
<summary>PR별 설명 보기</summary>

<!-- 아래 구간은 scripts/update-oss.mjs 가 공개 PR을 읽어 자동으로 다시 씁니다. 손으로 고치지 않습니다. -->
<!-- OSS:START -->
지금까지 10개 프로젝트에 공개 PR 17건을 보냈습니다. 10건이 병합됐고 7건은 진행 중입니다.

**[grafana/grafana](https://github.com/grafana/grafana)** · 모니터링·시각화 플랫폼
- Delta, Sum처럼 결과가 원본 범위를 벗어나는 계산에서 게이지 자동 범위가 어긋나던 문제 수정 [#137544](https://github.com/grafana/grafana/pull/137544)
- Histogram: Keep a single bucket visible on the automatic X axis [#140655](https://github.com/grafana/grafana/pull/140655) · 초안
- 필드 계산 변환에서, 계산에 쓰이지 않은 쿼리의 결과가 사라지던 문제 수정 [#139038](https://github.com/grafana/grafana/pull/139038) · 진행 중

**[vega/vega](https://github.com/vega/vega)** · 선언형 시각화 문법
- 회전시킨 라벨이 마크에서 어긋나거나 가려지던 배치 문제 수정 [#4438](https://github.com/vega/vega/pull/4438)
- 너비와 높이를 시그널로 지정한 SVG 뷰가 초기화될 때 잘못된 크기 속성을 내던 문제 수정 [#4447](https://github.com/vega/vega/pull/4447) · 초안

**[node-influx/node-influx](https://github.com/node-influx/node-influx)** · InfluxDB Node.js 클라이언트
- 보존 정책에 샤드 그룹 기간을 지정하는 옵션 추가 [#790](https://github.com/node-influx/node-influx/pull/790)
- 기본 경로가 설정된 호스트에서 ping 요청이 그 경로를 빠뜨리던 문제 수정 [#789](https://github.com/node-influx/node-influx/pull/789)

**[grafana/plugin-tools](https://github.com/grafana/plugin-tools)** · Grafana 플러그인 개발 도구
- rspack 개발 빌드가 Grafana 런타임에 없는 jsxDEV를 내보내던 문제를 플러그인 템플릿에서 수정 [#3116](https://github.com/grafana/plugin-tools/pull/3116)

**[eclipse-basyx/basyx-java-server-sdk](https://github.com/eclipse-basyx/basyx-java-server-sdk)** · Industry 4.0 자산관리쉘(AAS) 서버 SDK
- MongoDB 조회에서 specific asset ID의 이름과 값이 같은 배열 항목 안에서 일치할 때만 찾도록 수정 [#1124](https://github.com/eclipse-basyx/basyx-java-server-sdk/pull/1124)
- MongoDB에서 서브모델 참조 목록의 다음 쪽이 처음부터 다시 나오던 커서 문제 수정 [#1123](https://github.com/eclipse-basyx/basyx-java-server-sdk/pull/1123)

**[eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui)** · Industry 4.0 자산관리쉘(AAS) 웹 UI
- 엔드포인트가 여러 개인 AAS 디스크립터에서, 설정한 저장소와 맞는 엔드포인트를 먼저 쓰도록 수정 [#1590](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1590)
- 연결에 실패하면 어느 구성요소가 문제인지, 무엇을 점검해야 하는지 알려 주도록 안내 개선 [#1589](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1589)
- Company Data Portal에 은행 계좌 삭제 기능을 넣고, 삭제한 뒤 검증 오류와 저장 상태가 어긋나지 않도록 수정 [#1588](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1588)

**[node-red/node-red](https://github.com/node-red/node-red)** · 흐름 기반 IoT 개발 도구
- Delay 노드에서 전송 속도를 바꾼 뒤 토픽별 대기열이 비면 전송이 멈추던 문제 수정 [#6210](https://github.com/node-red/node-red/pull/6210) · 진행 중

**[tradingview/lightweight-charts](https://github.com/tradingview/lightweight-charts)** · 금융 차트 라이브러리
- 시간축의 사용자 정의 라벨이 서로 겹쳐 그려지던 문제 수정 [#2222](https://github.com/tradingview/lightweight-charts/pull/2222) · 진행 중

**[influxdata/influxdb-client-python](https://github.com/influxdata/influxdb-client-python)** · InfluxDB Python 클라이언트
- 클라이언트를 import하기만 해도 NumPy가 함께 로드되던 문제 수정 [#740](https://github.com/influxdata/influxdb-client-python/pull/740) · 진행 중

**[influxdata/influxdb-client-js](https://github.com/influxdata/influxdb-client-js)** · InfluxDB JavaScript 클라이언트
- Point.intField가 큰 정수를 반올림하던 문제를 고쳐 64비트 정수를 그대로 기록 [#1286](https://github.com/influxdata/influxdb-client-js/pull/1286) · 초안
<!-- OSS:END -->

</details>

### 경력과 연구

- 산업 AI 분야 선임연구원 · 2025.03–현재
- 울산대학교 전기전자컴퓨터공학 석사 · 2025
- 울산대학교 IT융합학부 학사 · 2023

석사 과정에서 회전 속도가 달라도 공작기계의 진동 신호를 비교할 수 있는 방법을 연구했습니다. 베어링 결함 검출 연구는 학술대회에서 제1저자로 발표했습니다.

[석사 논문과 학술대회 발표](https://jaemin-portfolio.vercel.app/publications) · [모델별 검증 결과](https://jaemin-portfolio.vercel.app/publications#thesis-validation) · [개발 노트](https://github.com/HanJaemin-kr/dev-archive)

<details>
<summary>사용 기술과 개발 방식</summary>

### 기술

- **백엔드** · TypeScript, NestJS, Node.js, Python
- **데이터** · InfluxDB, MySQL, Redis
- **프런트엔드** · Vue.js, ECharts
- **인프라** · Docker, Nginx, GitHub Actions, Linux
- **분석** · PyTorch, FFT·포락 스펙트럼 같은 진동 신호 분석

### 개발 방식

- 느리다는 말이 나오면 구간별로 시간을 먼저 재고, 가장 오래 걸리는 곳부터 고칩니다.
- 쓰는 오픈소스에서 버그를 만나면 원인을 재현해 원 저장소에 수정 PR을 보냅니다.
- 시스템끼리 주고받는 데이터 형식과, 방법을 고른 이유를 문서로 남깁니다.

</details>

<details>
<summary>개인 프로젝트 더 보기</summary>

- [**worklog**](https://jaemin-portfolio.vercel.app/projects/worklog-dashboard#project-demo) · 대화로 할 일과 마감을 기록하는 업무 보드입니다. 작업 기록은 [개인 위키](https://jaemin-portfolio.vercel.app/projects/ai-work-knowledge-system)로 이어집니다.
- [**PredicTrade**](https://jaemin-portfolio.vercel.app/projects/ai-algorithmic-trading-platform#project-demo) · 매매를 복기할 때 AI 모델마다 같은 차트를 어떻게 해석했는지 비교합니다.
- [**In-season**](https://jaemin-portfolio.vercel.app/projects/in-season#project-demo) · 가고 싶은 축제와 팝업을 저장해 두면 곧 끝나는 행사부터 보여 줍니다.

</details>
