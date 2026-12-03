<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Noto+Sans+KR&weight=700&size=24&pause=1000&color=22C55E&center=true&vCenter=true&width=640&lines=%EC%A0%9C%EC%A1%B0+AI%C2%B7%EC%98%88%EC%A7%80%EB%B3%B4%EC%A0%84+%EA%B0%9C%EB%B0%9C%EC%9E%90;%EC%84%BC%EC%84%9C+%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%97%90%EC%84%9C+AI+%EC%A7%84%EB%8B%A8%EA%B9%8C%EC%A7%80;Industrial+AI+%C2%B7+Data+Platform" alt="제조 AI·예지보전 개발자 (데이터 플랫폼)" />

<p>
  <a href="https://jaemin-portfolio.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-065F46?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:hanjaemin.mail@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/jaemin-han-23093b305/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://hello-jaemin.tistory.com"><img src="https://img.shields.io/badge/Blog-FF5722?style=for-the-badge&logo=tistory&logoColor=white" alt="Blog" /></a>
</p>

<img src="https://img.shields.io/badge/📍-Ulsan,%20South%20Korea-065F46?style=flat-square" />
<img src="https://img.shields.io/badge/💼-Industrial%20AI%20%C2%B7%20Data%20Platform-065F46?style=flat-square" />

</div>

> I build on-premise platforms that carry industrial sensor data (vibration, AE, PLC) from collection and storage to dashboards, alarms and AI diagnosis.
> M.S. in EECS, University of Ulsan · Open-source contributions to Eclipse BaSyx, Grafana and node-influx.

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0:22C55E,100:065F46&height=2" />

## About Me

산업 현장의 센서 데이터를 수집하고 저장해, 운영 화면과 AI 진단으로 연결하는 일을 합니다.

현재 ㈜예측진단기술에서 제조 AI·데이터 플랫폼을 개발하고 있습니다. 대학원에서는 진동·AE 신호처리와 설비 결함 진단을 연구했고, 입사 후에는 연구 결과를 실제 현장에서 사용할 수 있는 시스템으로 구현해 왔습니다.

**수집 서버 → API → DB → 대시보드 → 알람 → AI 진단**으로 이어지는 플랫폼을 개발하며 **국책과제 3건과 기업 실증 3건**에 참여했습니다. 이 가운데 **6개 현장**은 요구사항 협의부터 서버 설치, 운영과 유지보수까지 직접 담당했습니다. 최근에는 외부 API를 사용하지 않는 온프레미스 RAG·Agent 시스템도 함께 개발하고 있습니다.

- 🔹 `NestJS · Vue · InfluxDB · MySQL · Redis · Docker` 기반 실시간 데이터 플랫폼 개발·운영
- 🔹 `FFT · STFT` · 회전성분 분석과 `1D-CNN · TabNet · 2D CNN`을 활용한 설비 진단
- 🔹 제조·화학·선박·유틸리티 현장의 요구사항 분석과 온프레미스 구축
- 🔹 사내 GPU 환경에서 동작하는 RAG·Tool Calling 기반 유지보수 지원 시스템 개발

```yaml
name:      "한재민 (Jaemin Han)"
role:      "제조 AI·예지보전 개발자 (데이터 플랫폼) / Industrial AI & Data Platform Engineer"
focus:     "센서 데이터 수집부터 운영 시스템과 AI 진단까지"
domain:    ["Industrial IoT", "Data Platform", "Signal Processing", "On-Prem GenAI"]
education: "M.S. in EECS, University of Ulsan (GPA 4.19 / 4.5)"
```

## Impact Highlights

<div align="center">

<img width="100%" src="https://cdn.jsdelivr.net/gh/HanJaemin-kr/HanJaemin-kr@main/assets/stats.svg" alt="Impact Highlights — 6 field sites · 392 machines / 936 sensors · 203x faster aggregation · 98.29% cache hit · 98%+ AI anomaly detection · 3 national R&D + 3 industry PoC" />

</div>

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0:22C55E,100:065F46&height=2" />

## Open Source Contributions

현업에서 쓰는 도구(Grafana, InfluxDB 클라이언트, Industry 4.0 디지털 트윈 표준 AAS/BaSyx)의 버그와 기능을 직접 고쳐 업스트림에 기여하고 있습니다.

<!-- OSS:START -->
![PRs](https://img.shields.io/badge/PRs-10-22C55E?style=flat-square) ![Merged](https://img.shields.io/badge/Merged-6-16A34A?style=flat-square) ![Repos](https://img.shields.io/badge/Repos-6-065F46?style=flat-square)

| Project | Pull Request | Status |
|---|---|---|
| [influxdata/influxdb-client-python](https://github.com/influxdata/influxdb-client-python) | [#740](https://github.com/influxdata/influxdb-client-python/pull/740) fix(write): avoid loading NumPy on client import | Open |
| [grafana/grafana](https://github.com/grafana/grafana) | [#139038](https://github.com/grafana/grafana/pull/139038) Transformations: Keep frames that a field calculation cannot use | Open |
| [tradingview/lightweight-charts](https://github.com/tradingview/lightweight-charts) | [#2222](https://github.com/tradingview/lightweight-charts/pull/2222) Fix overlapping primitive time-axis labels | Open |
| [grafana/plugin-tools](https://github.com/grafana/plugin-tools) | [#3116](https://github.com/grafana/plugin-tools/pull/3116) fix(create-plugin): use production React transform in rspack dev builds | Merged |
| [eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui) | [#1590](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1590) Prefer configured endpoint in multi-endpoint AAS descriptors | Merged |
| [eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui) | [#1589](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1589) Improve guidance for BaSyx connection failures | Merged |
| [eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui) | [#1588](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1588) Fix bank account deletion in Company Data Portal | Merged |
| [node-influx/node-influx](https://github.com/node-influx/node-influx) | [#790](https://github.com/node-influx/node-influx/pull/790) Support shard group duration in retention policies | Merged |
| [node-influx/node-influx](https://github.com/node-influx/node-influx) | [#789](https://github.com/node-influx/node-influx/pull/789) Fix ping requests with configured base paths | Merged |
| [grafana/grafana](https://github.com/grafana/grafana) | [#137544](https://github.com/grafana/grafana/pull/137544) Data: Use reduced values for automatic display ranges | Open |

[GitHub에서 최신 공개 PR 보기](https://github.com/search?type=pullrequests&s=created&o=desc&q=is%3Apublic%20is%3Apr%20author%3AHanJaemin-kr%20-user%3AHanJaemin-kr%20-org%3ATeam-MeU%20-org%3AFocuStudy%20-org%3Auiai-lab%20-org%3AUlsan-Industrial-AI-Lab%20archived%3Afalse)
<!-- OSS:END -->

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0:22C55E,100:065F46&height=2" />

## Public Projects

<!-- PUBLIC-REPOS:START -->
개인 계정에서 공개한 원본 저장소를 생성일 순으로 표시합니다. 포크와 아카이브는 제외합니다.

| Project | Description |
|---|---|
| [dev-archive](https://github.com/HanJaemin-kr/dev-archive) | HTML |
| [Industrial-AI](https://github.com/HanJaemin-kr/Industrial-AI) | Industrial-AI |
| [Study_Projects](https://github.com/HanJaemin-kr/Study_Projects) | Study&#95;Projects |
| [StylishCode](https://github.com/HanJaemin-kr/StylishCode) | Storage created to master coding |

[GitHub에서 최신 공개 저장소 보기](https://github.com/HanJaemin-kr?tab=repositories&type=source&sort=created)
<!-- PUBLIC-REPOS:END -->

## Featured Projects

> 아래 프로젝트는 대부분 사내 또는 현장에서 운영 중이어서 소스코드를 공개하기 어렵습니다. 대신 맡은 역할과 확인 가능한 결과를 정리했습니다. 자세한 내용은 [포트폴리오](https://jaemin-portfolio.vercel.app/projects)에 있습니다.

<details open>
<summary><b>Project 01 · 실시간 산업 모니터링 데이터 플랫폼</b></summary>

<br/>

제조·화학·선박·유틸리티 현장의 설비 데이터를 수집하고, 대시보드와 알람, AI 진단까지 제공하는 온프레미스 플랫폼입니다. 플랫폼 전체 기준 **설비 392대와 센서 936개**를 관리하며, 지하배관 관제를 포함하면 총 1,023개 센서의 데이터를 다룹니다. 이 가운데 **6개 현장**의 구축과 운영을 직접 맡았습니다.

![](https://img.shields.io/badge/Machines-392-22C55E?style=flat-square) ![](https://img.shields.io/badge/Sensors-936-22C55E?style=flat-square) ![](https://img.shields.io/badge/Aggregation-13.4s%20→%2066ms-16A34A?style=flat-square) ![](https://img.shields.io/badge/Setup-2d%20→%2030min-16A34A?style=flat-square)

- **담당 업무** · 수집 API와 DB 구조 설계, 대시보드·알람 개발, 현장 서버 구축 및 운영
- **활용 기술** · `NestJS` `Node.js` `TypeScript` `Vue` `WebSocket` `InfluxDB` `MySQL 8.0` `Redis` `Docker` `Nginx`
- **주요 개선** · 데이터의 쓰임에 따라 Redis·InfluxDB·MySQL로 저장 구조를 분리해 1년치 집계 조회를 **13.4초 → 66ms**로 단축
- **주요 개선** · 평균 9개 서비스를 Docker Compose로 표준화해 신규 구축 시간을 **2일 → 30분**으로 단축하고 전체 서비스 재시작 시간을 20초 이내로 관리
- **문제 해결** · 소켓 게이트웨이를 **43개 → 1개**로 통합해 재연결 과정에서 중복 리스너가 쌓이던 문제를 해결

</details>

<details>
<summary><b>Project 02 · 울산 국가산업단지 지하배관 관제 시스템</b></summary>

<br/>

울산 국가산업단지의 지하배관에 설치된 진동·AE 센서 데이터를 P-LTE망으로 수집해 누출과 이상 징후를 확인하는 시스템입니다. 1차 구축부터 2차 고도화까지 참여했으며, 담당 범위는 센서 87개와 배관 25개였습니다.

![](https://img.shields.io/badge/Sensors-87-22C55E?style=flat-square) ![](https://img.shields.io/badge/Pipelines-25-22C55E?style=flat-square) ![](https://img.shields.io/badge/Payload-82%25%20smaller-16A34A?style=flat-square) ![](https://img.shields.io/badge/Throughput-10.5x-16A34A?style=flat-square)

- **담당 업무** · 배관·맨홀·센서 포인트 데이터 구조와 관제 API 설계, 연계 업체 간 규격 협의, 실시간 수집 프로토콜 개발
- **활용 기술** · `Node.js` `Socket` `Binary Protocol` `P-LTE` `InfluxDB` `Vue` `CI/CD`
- **문제 해결** · 외부 관제 API에 장애가 생겨도 센서 데이터가 유실되지 않도록 로컬 수집·저장과 외부 전송 경로를 분리
- **주요 개선** · REST/JSON 전송을 고정폭 바이너리 소켓 방식으로 바꿔 페이로드를 82% 줄이고 전송 효율을 10.5배 높여 일 대역폭 약 4.7GB 절감
- **운영 결과** · 센서 87개(진동 44·AE 43), 배관 25개(운영 11·구축 14)를 연계했으며 AE 기반 누수 위치 추정은 평균 오차 2.37%(최저 1.27%)를 기록

</details>

<details>
<summary><b>Project 03 · 제조 AI 신호처리 및 결함 진단</b> <sup>(석사학위 논문 연계)</sup></summary>

<br/>

공작기계와 회전설비의 진동 신호를 분석해 정상·베어링·기어·공구 상태를 분류하는 진단 파이프라인입니다. 대학원에서 개발한 신호처리와 분류 모델을 바탕으로, 입사 후에는 스펙트로그램 기반 이상탐지와 화학반응기 상태 분류 등 현장별 데이터 환경에 맞게 확장했습니다.

![](https://img.shields.io/badge/TabNet-0.99-22C55E?style=flat-square) ![](https://img.shields.io/badge/Storage-3.77TB%20→%20469.6GB-16A34A?style=flat-square) ![](https://img.shields.io/badge/Field%20Catches-9-16A34A?style=flat-square) ![](https://img.shields.io/badge/Tool%20Life-%2B29%25-16A34A?style=flat-square)

- **담당 업무** · 진동 신호 취득과 전처리, 회전성분 압축, 딥러닝 분류, XAI 분석, 진단 화면과 보고서 연계
- **활용 기술** · `Python` `PyTorch` `MATLAB` `FFT/STFT` `2D Spectrogram` `1D-CNN` `TabNet` `Decision Tree` `SciChart`
- **연구 결과** · 회전성분 기반 압축으로 특징 데이터를 7,000개 → 100개 구간, 파일 크기를 73.4MB → 3.28MB로 줄였고, 5개 공개 데이터셋에서 TabNet 정확도 0.99를 확인
- **현장 적용** · 스펙트로그램 저장량을 3.77TB → 469.6GB로 줄이고, 공정별 2D CNN 이상탐지와 화학반응기 의사결정트리 다중분류(정확도 92%)를 운영 시스템에 연계
- **운영 결과** · 연삭기 4건과 MCT 5건의 불량 징후를 사전에 감지했으며, 공구 교체 시점을 데이터로 관리해 공구 수명을 29% 늘림

</details>

<details>
<summary><b>Project 04 · 온프레미스 RAG·Agent 시스템</b></summary>

<br/>

설비 매뉴얼과 유지보수 문서를 사내 GPU 서버에서 검색하고 답변할 수 있도록 만든 시스템입니다. 외부 API를 사용하지 않으며, 문서 검색부터 Tool Calling과 응답 스트리밍까지 내부 환경에서 처리합니다.

- **구현 내용** · Vector·BM25 하이브리드 검색과 RRF 재정렬, Tool Calling Agent, 입출력 가드레일, SSE 토큰 스트리밍
- **활용 기술** · `Python` `FastAPI` `Ollama` `Qwen` `Chroma` `BGE-M3` `BM25` `Cross-Encoder` `SSE`

</details>

<details>
<summary><b>Project 05 · PredicTrade — LLM 결합 알고리즘 트레이딩</b> <sup>(개인 프로젝트)</sup></summary>

<br/>

거래소 데이터 수집, 전략 앙상블, 리스크 관리, LLM 기반 손실 분석을 9개 서비스로 나눠 구현한 개인 프로젝트입니다.

- **활용 기술** · `Python` `FastAPI` `asyncio` `LightGBM` `HMM` `VectorBT` `Redis` `InfluxDB` `Qdrant` `Ollama` `Docker`

</details>

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0:22C55E,100:065F46&height=2" />

## Experience

**㈜예측진단기술** · 선임연구원 / 제조 AI·데이터 플랫폼 개발 <sub>(SW 개발팀)</sub> &nbsp;`2025.03 ~ 현재`

- 진동·AE·온도·가스·PLC 데이터를 수집해 운영 화면, 알람, AI 진단으로 전달하는 예지보전 플랫폼을 개발·운영하고 있습니다. 플랫폼에서는 하루 약 310만 건의 센서 데이터를 처리합니다.
- 최근값은 Redis, 시계열 원본은 InfluxDB, 설비·센서 정보는 MySQL에 저장하도록 구조를 나눴습니다. 그 결과 1년치 집계 조회 시간이 **13.4초 → 66ms**로 줄었고, 캐시 적중률은 98.29%를 기록했습니다.
- 현장마다 달랐던 실행 환경과 배포 절차를 Docker Compose와 Nginx 중심으로 표준화했습니다. 신규 현장 구축 시간은 평균 **2일 → 30분**으로 줄었으며, 서버 이전과 백업·복원 절차도 함께 정리했습니다.
- 43개 도메인 모듈에서 각각 생성하던 소켓 게이트웨이를 하나로 통합해 중복 리스너 문제를 해결했습니다. AI 추론은 비동기로 분리해 추론 중에도 조회와 화면 응답이 멈추지 않도록 개선했습니다.

**울산대학교 대학원 산업 인공지능 연구실** · 석사 연구원 <sub>(지도교수 김종면)</sub> &nbsp;`2023.03 ~ 2025.02`

- 진동·AE·온도 센서 신호를 분석해 정상, 베어링, 기어, 공구 상태를 분류하는 연구를 수행했습니다.
- FFT·STFT와 회전성분 기반 신호 압축을 설계하고, 1D-CNN·TabNet·XAI를 이용해 분류 성능과 판단 근거를 검증했습니다.
- 국책과제 3건과 기업 실증 3건에 참여해 연구용 분석 코드를 현장 시스템의 진단 기능으로 확장했습니다.

## How I Work

- 기능을 구현하기 전에 현장의 데이터 환경과 운영 방식을 먼저 확인합니다. 같은 문제라도 데이터의 양과 품질, 서버 환경에 따라 필요한 방법이 달라지기 때문입니다.
- AI 모델만 따로 보지 않고 수집, 저장, 조회, 화면, 알람까지 이어지는 전체 흐름 안에서 성능을 점검합니다.
- 배포와 장애 대응도 개발의 일부로 생각합니다. 새 현장에서도 같은 방식으로 설치하고 복구할 수 있도록 설정과 절차를 정리해 둡니다.
- 협력사와 현장 담당자가 같은 기준으로 데이터를 이해할 수 있도록 API 규격과 용어, 위치·시간 정보를 맞추는 데 시간을 들입니다.

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0:22C55E,100:065F46&height=2" />

## Tech Stack

<div align="center">

**Backend & Frontend**

<img src="https://skillicons.dev/icons?i=nestjs,nodejs,ts,fastapi,vue,nuxtjs,react&theme=dark" alt="backend-frontend" />
<picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/socketdotio/white" /><img src="https://cdn.simpleicons.org/socketdotio/010101" height="44" alt="Socket.IO" /></picture>

**Data · DevOps · Infra**

<img src="https://skillicons.dev/icons?i=mysql,redis,sqlite,docker,nginx,linux,githubactions&theme=dark" alt="data-devops" />
<picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/influxdb/white" /><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/influxdb/influxdb-original.svg" height="44" alt="InfluxDB" /></picture>

**AI · Signal Processing**

<img src="https://skillicons.dev/icons?i=python,pytorch,matlab&theme=dark" alt="ai" />

<br/>

<img src="https://img.shields.io/badge/Ollama-000000?style=for-the-badge&logo=ollama&logoColor=white" />
<img src="https://img.shields.io/badge/ECharts-AA344D?style=for-the-badge&logo=apacheecharts&logoColor=white" />
<img src="https://img.shields.io/badge/SciChart-2E7D32?style=for-the-badge" />

<code>FFT</code> · <code>STFT</code> · <code>2D Spectrogram</code> · <code>회전성분 압축</code> · <code>DTW</code> · <code>1D-CNN</code> · <code>TabNet</code> · <code>Decision Tree</code> · <code>XAI</code> · <code>Anomaly Detection</code> · <code>RAG</code>

</div>

<img width="100%" src="https://capsule-render.vercel.app/api?type=rect&color=0:22C55E,100:065F46&height=2" />

## Education · Research · Awards

**울산대학교 대학원** · 전기전자컴퓨터공학과 석사 &nbsp;`2023.03 ~ 2025.02` · GPA 4.19 / 4.5 · 산업 인공지능 연구실<br/>
**울산대학교** · IT융합학부 학사 &nbsp;`2017.03 ~ 2023.02` · 전공 GPA 3.79 / 전체 GPA 3.69 / 4.5

<details>
<summary><b>학위논문 · 연구 실적 · 수상 · 자격 펼쳐보기</b></summary>

<br/>

**학위논문** · 「공작기계 설비 건전성 진단을 위한 신호처리 알고리즘 개발 및 딥러닝 기반 상태 분류 알고리즘 연구」 (지도교수 김종면)

**연구 실적**
- 석사학위논문 (2025) · 신호처리와 1D-CNN·TabNet·XAI를 이용한 정상/베어링/기어/공구 4종 상태 분류
- 제1저자 · 진동 스펙트럼·CNN 기반 회전수 적응형 베어링 결함 검출 · 드라이브·앤·컨트롤 2024 춘계학술대회 (2024.05)
- 제1저자 · AutoML 기반 영상 집중도 측정 모델 효용성 분석 · 한국인공지능융합기술학회 2023 하계학술대회 (2023.08)
- 학부 · 산업 인공지능 연구실 학부연구생으로 진동·AI 기반 제조설비 고장 진단 연구 수행

**수상**
- 2022 UOU 캡스톤디자인 경진대회 장려상 (울산대학교 총장상) · 진동 센서 기반 제조설비 고장 진단 시스템
- 2022 U-챌린지 페스티벌 동상 (울산대학교 총장상) · AI 기반 제조설비 고장 진단 시스템
- 소방안전 빅데이터 플랫폼 활용사례 우수상
- 2022 RIS 해커톤 창의상

**자격 및 교육**
- TOEIC Speaking IM3 (2026)
- Microsoft Azure Data Fundamentals DP-900 (2022)
- DSAC 데이터 사이언티스트 (2021)
- 프로그래밍기능사 (2019)
- ISO 18436-2 기계설비 상태감시·진단 기술자 I·II 과정 이수 (70시간)
- OPC-UA Fundamental 과정 이수

</details>

<img width="100%" src="https://cdn.jsdelivr.net/gh/HanJaemin-kr/HanJaemin-kr@main/assets/footer.svg" alt="footer" />

<div align="center">
<sub>센서 데이터를 수집하는 단계부터 현장에서 활용할 수 있는 진단 시스템까지 연결합니다.</sub>
</div>
