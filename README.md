### 안녕하세요, 한재민입니다.

㈜예측진단기술에서 산업 설비 상태진단·예지보전 시스템을 만드는 소프트웨어 엔지니어입니다. 진동 센서 데이터를 받아 저장하는 서버, 결함을 찾아내는 진단 모델, 설비 상태를 보여 주는 대시보드를 개발하고 현장 서버에 배포해 운영합니다.

I'm a software engineer based in Ulsan, South Korea. I build predictive-maintenance software for industrial equipment: sensor data ingestion, time-series storage, diagnosis models and dashboards.

#### 회사에서 만든 것

- **[제조 설비 예지보전 모니터링 플랫폼](https://jaemin-portfolio.vercel.app/projects/industrial-equipment-monitoring-platform)** · `NestJS` `Vue` `InfluxDB` `MySQL` `Redis` `Docker Compose`<br>
  진동, AE, 온도, 가스, PLC 데이터를 받아 운영 화면과 알람, AI 진단으로 잇는 플랫폼입니다. 센서 데이터 수집 서버와 대시보드를 만들었고, 저장 구조를 Redis, InfluxDB, MySQL 3계층으로 다시 설계해 약 한 달 이중 기록을 거쳐 운영 중에 교체했습니다. 서비스들을 Docker Compose로 표준화해, 같은 뼈대를 현장마다 맞춰 구축하고 운영합니다.<br>
  집계 쿼리 약 80배(전환 테스트 기준), 배포 업무 약 2일 → 30분
- **[공작기계 공구 진단 시스템](https://jaemin-portfolio.vercel.app/projects/machine-tool-ai-diagnostics)** · `Python` `PyTorch` `Vue`<br>
  작업자의 소리와 경험으로 공구 상태를 판단하던 공작기계 현장에 진동 기반 공구 진단 시스템을 만들었습니다. PLC 기록으로 공구 사용 구간을 나누고 테스트베드 실험으로 결함 데이터를 쌓아, 연구팀과 진단 모델을 만들었습니다. 라벨링 도구와 스펙트럼 진단 화면을 개발하고, AI 결과를 알람에 연결했습니다.<br>
  현장 운용 중 실제 결함 9건 감지, 이상탐지 98%(협력기업 결함 데이터셋, 연구팀 공동 모델)
- **[지하배관 관제 시스템](https://jaemin-portfolio.vercel.app/projects/smart-pipeline-control-system)** · `NestJS` `Vue` `InfluxDB` `MySQL`<br>
  지하배관의 진동, AE 센서 데이터를 P-LTE로 실시간 수집해 모니터링과 규칙 기반 진단을 돌리는 관제 시스템입니다. 배관·맨홀·포인트 계층과 센서 위치 데이터, 특징값 API, 관제센터 연동, 관제 화면을 맡았습니다.

#### 개인 프로젝트

- **[PredicTrade](https://jaemin-portfolio.vercel.app/projects/ai-algorithmic-trading-platform)** · `Python` `FastAPI` `React` `Redis` `InfluxDB` `SQLite` `Ollama` `Docker Compose`<br>
  암호화폐 무기한 선물 자동매매 시스템입니다. 시세, 온체인, 뉴스 수집부터 전략 신호, 리스크 검사, 주문, 거래 회고까지 서비스로 나눠 Docker Compose로 돌립니다. 룰 기반 전략 여러 개를 앙상블로 쓰고, 새 전략은 Shadow로 기록만 하며 검증한 뒤에 실거래에 올립니다. 로컬 LLM은 매매를 결정하지 않고 조언과 회고에만 씁니다. 2026년 6월부터 실계좌로 운영하고 있습니다.
- **In-season** · `Nuxt 3` `NestJS` `Prisma` `PostgreSQL` `Redis`<br>
  계절 관광지나 팝업처럼 지금 아니면 늦는 장소를 지도에 보여 주는 웹앱(PWA)입니다. 장소마다 남은 기간을 두고, 날씨와 계절 적합도, 트렌드, 마감 임박도를 합친 제철 점수로 순서를 매깁니다. 공유 링크로 장소를 저장하고 웹 푸시로 알려 줍니다.
- **CareFeed** · `Next.js` `Spring Boot` `PostgreSQL`<br>
  질환별로 환자에게 필요한 뉴스와 커뮤니티를 모은 서비스입니다. RSS, PubMed, YouTube에서 글을 수집해 LLM으로 가공해 보여 주고, 웹 푸시로 알림을 보냅니다. 화면은 Next.js가, API와 수집, DB는 Spring Boot가 맡습니다.
- **[worklog](https://jaemin-portfolio.vercel.app/projects/worklog-dashboard)** · `FastAPI` `SQLite` `React` `MCP`<br>
  Claude Code와 대화하다 나온 할 일과 마감을 바로 기록하는 개인 업무 대시보드입니다. MCP 서버와 한국어 날짜 해석기를 만들어 "금요일까지"처럼 말한 그대로 기록합니다. 메일과 캘린더에서 놓친 일을 찾아 주고, 마감 알림을 메일로 보냅니다.
- **[PredicStock](https://jaemin-portfolio.vercel.app/projects/predicstock)** · `React` `FastAPI` `SQLite` `Ollama`<br>
  미국과 국내 주식의 시세, 기업 정보, 보유종목, 차트 기반 LLM 상담을 한곳에 모은 리서치 도구입니다. LLM이 답할 때 근거로 삼은 차트를 그 시점 그대로 남겨 둡니다.
- **cert-tube** · `Python` `Ollama` `FFmpeg`<br>
  자격증 핵심 요약과 기출 풀이 영상을 자동으로 만드는 파이프라인입니다. 참고 자료를 모아 로컬 LLM이 대본을 쓰면 사람이 검수하고, 나레이션과 자막, 슬라이드를 합성해 영상으로 만듭니다.
- **Time Travel Trader** · `Nuxt 3` `NestJS` `Socket.IO`<br>
  과거 시세를 한 봉씩 재생하며 진입과 청산, 리스크 판단을 연습하는 트레이딩 시뮬레이터입니다.

#### 오픈소스 기여

<!-- 아래 구간은 scripts/update-oss.mjs 가 공개 PR을 읽어 자동으로 다시 씁니다. 손으로 고치지 않습니다. -->
<!-- OSS:START -->
지금까지 8개 프로젝트에 공개 PR 13건을 보냈습니다. 7건이 병합됐고 6건은 진행 중입니다.

**[eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui)** · Industry 4.0 자산관리쉘(AAS) 웹 UI
- 엔드포인트가 여러 개인 AAS 디스크립터에서, 설정한 저장소와 맞는 엔드포인트를 먼저 쓰도록 수정 [#1590](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1590)
- 연결에 실패하면 어느 구성요소가 문제인지, 무엇을 점검해야 하는지 알려 주도록 안내 개선 [#1589](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1589)
- Company Data Portal에 은행 계좌 삭제 기능을 넣고, 삭제한 뒤 검증 오류와 저장 상태가 어긋나지 않도록 수정 [#1588](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1588)

**[node-influx/node-influx](https://github.com/node-influx/node-influx)** · InfluxDB Node.js 클라이언트
- 보존 정책에 샤드 그룹 기간을 지정하는 옵션 추가 [#790](https://github.com/node-influx/node-influx/pull/790)
- 기본 경로가 설정된 호스트에서 ping 요청이 그 경로를 빠뜨리던 문제 수정 [#789](https://github.com/node-influx/node-influx/pull/789)

**[grafana/grafana](https://github.com/grafana/grafana)** · 모니터링·시각화 플랫폼
- Delta, Sum처럼 결과가 원본 범위를 벗어나는 계산에서 게이지 자동 범위가 어긋나던 문제 수정 [#137544](https://github.com/grafana/grafana/pull/137544)
- 필드 계산 변환에서, 계산에 쓰이지 않은 쿼리의 결과가 사라지던 문제 수정 [#139038](https://github.com/grafana/grafana/pull/139038) · 진행 중

**[grafana/plugin-tools](https://github.com/grafana/plugin-tools)** · Grafana 플러그인 개발 도구
- rspack 개발 빌드가 Grafana 런타임에 없는 jsxDEV를 내보내던 문제를 플러그인 템플릿에서 수정 [#3116](https://github.com/grafana/plugin-tools/pull/3116)

**[vega/vega](https://github.com/vega/vega)**
- fix(vega-view): initialize signal-driven SVG dimensions [#4447](https://github.com/vega/vega/pull/4447) · 초안
- fix(vega-label): Fix placement of rotated mark labels [#4438](https://github.com/vega/vega/pull/4438) · 진행 중

**[influxdata/influxdb-client-js](https://github.com/influxdata/influxdb-client-js)**
- fix(core): preserve int64 precision in Point.intField [#1286](https://github.com/influxdata/influxdb-client-js/pull/1286) · 초안

**[influxdata/influxdb-client-python](https://github.com/influxdata/influxdb-client-python)** · InfluxDB Python 클라이언트
- 클라이언트를 import하기만 해도 NumPy가 함께 로드되던 문제 수정 [#740](https://github.com/influxdata/influxdb-client-python/pull/740) · 진행 중

**[tradingview/lightweight-charts](https://github.com/tradingview/lightweight-charts)** · 금융 차트 라이브러리
- 시간축의 사용자 정의 라벨이 서로 겹쳐 그려지던 문제 수정 [#2222](https://github.com/tradingview/lightweight-charts/pull/2222) · 진행 중
<!-- OSS:END -->

#### 경력과 학력

- 2025.03 ~ 현재 · ㈜예측진단기술 SW개발팀 선임연구원
- 2023.03 ~ 2025.02 · 울산대학교 대학원 산업 인공지능 연구실 석사 연구원 (전기전자컴퓨터공학 석사)
- 2017.03 ~ 2023.02 · 울산대학교 IT융합학부 학사

석사 학위논문은 「공작기계 설비 건전성 진단을 위한 신호처리 알고리즘 개발 및 딥러닝 기반의 상태 분류 알고리즘에 관한 연구」(2025.02)이고, 학술대회에서 제1저자로 두 편을 발표했습니다.

- 진동 스펙트럼·CNN 기반 회전수 적응형 베어링 결함 검출, 드라이브·앤·컨트롤 2024 춘계학술대회 (2024.05)
- AutoML 기반 영상 집중도 측정 모델 효용성 분석, 한국인공지능융합기술학회 2023 하계학술대회 (2023.08)

<details>
<summary>수상과 자격</summary>

<br/>

수상

- 2022 UOU 캡스톤디자인 경진대회 장려상, 진동 센서 기반 제조설비 고장진단 시스템
- 2022 U-챌린지 페스티벌 동상, AI 기반 제조설비 고장진단 시스템
- 소방안전 빅데이터 플랫폼 활용사례 우수상 (2022)
- 2022 RIS 해커톤 창의상

자격과 교육

- 프로그래밍기능사 (2019)
- 정보처리기사 필기 합격 (2026.06, 실기 준비 중)
- TOEIC Speaking IM3 (2026.07)
- Microsoft Azure Data Fundamentals DP-900 (2022)
- DSAC 데이터 사이언티스트 능력인증 (2021)
- ISO 18436-2 기계설비 상태감시·진단 기술자 영역 I·II 교육 이수 (70시간)

</details>

#### 링크

- 포트폴리오: [jaemin-portfolio.vercel.app](https://jaemin-portfolio.vercel.app/)
- 블로그: [hello-jaemin.tistory.com](https://hello-jaemin.tistory.com)
- LinkedIn: [in/hanjaemin-kr](https://www.linkedin.com/in/hanjaemin-kr/)
- 메일: [hanjaemin.mail@gmail.com](mailto:hanjaemin.mail@gmail.com)
