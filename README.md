<div align="center">

# 한재민 · Jaemin Han

**산업 AI 엔지니어 (설비 진단·현장 구축·운영)**<br/>
Industrial AI Engineer · Ulsan, South Korea

<p>
  <a href="https://jaemin-portfolio.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-065F46?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:hanjaemin.mail@gmail.com"><img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  <a href="https://www.linkedin.com/in/jaemin-han-23093b305/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://hello-jaemin.tistory.com"><img src="https://img.shields.io/badge/Blog-FF5722?style=for-the-badge&logo=tistory&logoColor=white" alt="Blog" /></a>
</p>

</div>

설비 신호로 결함을 판단하고, 현장 조건에 맞는 AI 진단 시스템을 세워 여러 현장에서 운영합니다.

> I read machine signals such as vibration and acoustic emission to judge faults, then build and operate AI diagnosis systems that fit each site.<br/>
> M.S. in EECS, University of Ulsan · Open-source contributions to Grafana, node-influx and Eclipse BaSyx.

## 하는 일

1. **신호를 읽는다** · 알람보다 신호를 먼저 봅니다. 결함은 트렌드와 스펙트럼에서 직접 판단합니다.
2. **현장에 맞게 세운다** · 현장마다 망, 보안, 알람 기준이 다릅니다. 구축 방식은 고객과 함께 정합니다.
3. **데이터를 만들고 모델을 올린다** · 고장은 드물어 결함 데이터는 늘 부족합니다. 확보할 경로부터 찾습니다.
4. **계속 맞게 돌린다** · 설치만 되고 쓰이지 않는 시스템을 만들지 않으려고 운영 기준을 세웁니다.

회사와 현장에서 만든 시스템은 소스와 세부 내용을 공개하지 않습니다. 공개할 수 있는 범위로 정리한 내용은 [포트폴리오](https://jaemin-portfolio.vercel.app/)에 있습니다.

## Open Source Contributions

현업에서 쓰는 도구(Grafana, InfluxDB 클라이언트, Industry 4.0 디지털 트윈 표준 AAS/BaSyx)의 버그와 기능을 직접 고쳐 업스트림에 기여하고 있습니다. 아래 표는 공개 PR에서 자동으로 갱신됩니다.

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

## Experience · Education

**㈜예측진단기술** · 선임연구원 <sub>(SW개발팀)</sub> &nbsp;`2025.03 ~ 현재`<br/>
산업 설비 상태진단·예지보전 시스템의 진단 기능 개발, 현장 구축과 운영

**울산대학교 대학원 산업 인공지능 연구실** · 석사 연구원 &nbsp;`2023.03 ~ 2025.02`<br/>
진동 신호처리와 딥러닝 기반 설비 결함 진단 연구

**울산대학교 대학원** · 전기전자컴퓨터공학과 석사 &nbsp;`2023.03 ~ 2025.02` · GPA 4.19 / 4.5<br/>
**울산대학교** · IT융합학부 학사 &nbsp;`2017.03 ~ 2023.02` · 전공 GPA 3.79 / 4.5

<details>
<summary><b>학위논문 · 학술발표 · 수상 · 자격</b></summary>

<br/>

**학위논문**
- 「공작기계 설비 건전성 진단을 위한 신호처리 알고리즘 개발 및 딥러닝 기반의 상태 분류 알고리즘에 관한 연구」 (2025.02, 지도교수 김종면)

**학술발표 (제1저자)**
- 진동 스펙트럼·CNN 기반 회전수 적응형 베어링 결함 검출 · 드라이브·앤·컨트롤 2024 춘계학술대회 (2024.05)
- AutoML 기반 영상 집중도 측정 모델 효용성 분석 · 한국인공지능융합기술학회 2023 하계학술대회 (2023.08)

**수상**
- 2022 UOU 캡스톤디자인 경진대회 장려상 · 진동 센서 기반 제조설비 고장진단 시스템
- 2022 U-챌린지 페스티벌 동상 · AI 기반 제조설비 고장진단 시스템
- 소방안전 빅데이터 플랫폼 활용사례 우수상 (2022)
- 2022 RIS 해커톤 창의상

**자격·교육**
- 프로그래밍기능사 (2019)
- 정보처리기사 필기 합격 (2026.06, 실기 준비 중)
- TOEIC Speaking IM3 (2026.07)
- Microsoft Azure Data Fundamentals DP-900 (2022)
- DSAC 데이터 사이언티스트 능력인증 (2021)
- ISO 18436-2 기계설비 상태감시·진단 기술자 영역 I·II 교육 이수 (70시간)

</details>

## Tech

<div align="center">

<img src="https://skillicons.dev/icons?i=python,pytorch,nestjs,ts,vue,docker&theme=dark" alt="Python, PyTorch, NestJS, TypeScript, Vue, Docker" />
<picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.simpleicons.org/influxdb/white" /><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/influxdb/influxdb-original.svg" height="44" alt="InfluxDB" /></picture>

</div>

| 영역 | 기술 |
|---|---|
| 설비 진단·신호처리 | FFT · STFT · 포락 스펙트럼 · 회전 차수 분석 · 1D-CNN · TabNet · One-Class SVM · 의사결정트리 |
| 데이터·백엔드 | NestJS · TypeScript · Node.js · Socket.IO · InfluxDB · MySQL · Redis · Vue |
| 배포·운영 | Docker Compose · Nginx · GitHub Actions · Linux |
