## 한재민 · Backend Engineer

제조 현장에서 쓰는 **설비 예지보전 시스템**을 개발하고 운영합니다. 진동 데이터 수집부터 조회 API와 대시보드까지 맡고 있습니다.

[기술 블로그](https://hello-jaemin.tistory.com/) · [개발 노트](https://github.com/HanJaemin-kr/dev-archive) · [LinkedIn](https://www.linkedin.com/in/hanjaemin-kr/) · [이메일](mailto:hanjaemin.mail@gmail.com)

### 측정값이 0일 때와 센서가 끊겼을 때

센서 연결이 끊겨도 마지막 측정값이 화면에 남아 설비가 정상처럼 보였습니다. 서버에서 수신 상태를 따로 확인하도록 바꿨습니다. 이제 진동이 0이면 `0`이, 신호가 끊기면 `—`가 표시됩니다.

NestJS로 만든 조회 API는 최신값을 Redis에서 읽고, 장기 추세를 보여 줄 때는 InfluxDB의 사전 집계값을 씁니다.

<details>
<summary>공구 이상 진단과 배포 자동화</summary>

**공구 이상 진단** · 연구팀과 함께 PLC 기록에서 실제 가공 구간을 골라 공구 이상 진단 모델을 개발했습니다. 저는 공구별 진동 신호를 비교하고 학습 데이터에 라벨을 붙이는 도구를 만들었습니다.

**배포 자동화** · Docker Compose로 실행 환경을 맞추고 GitHub Actions로 개발 서버 배포를 자동화했습니다.

</details>

### Grafana의 게이지 눈금 계산

카운터가 999,000에서 1,000,000으로 올랐을 때, 증가량은 1,000인데 게이지 눈금은 100만 근처에 머물렀습니다. 증가량이나 합계를 표시할 때는 계산 결과에 맞춰 눈금 범위를 잡도록 고쳤습니다.

<img src="assets/delta.svg" alt="공개 PR 테스트 예시. Requests는 1,000, Jobs는 2,000 증가했습니다. 자동 범위에서는 절반과 전체, 최댓값을 4,000으로 지정하면 4분의 1과 절반을 채웁니다.">

[**병합된 PR #137544**](https://github.com/grafana/grafana/pull/137544) · [수정 코드와 테스트](https://github.com/grafana/grafana/pull/137544/files)

<details>
<summary>전체 기여 내역 보기 · Grafana, Eclipse BaSyx, node-influx 등</summary>

<!-- 아래 구간은 scripts/update-oss.mjs 가 공개 PR을 읽어 자동으로 다시 씁니다. 손으로 고치지 않습니다. -->
<!-- OSS:START -->
지금까지 9개 프로젝트에 공개 PR 14건을 보냈습니다. 8건이 병합됐고 6건은 진행 중입니다.

**[eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui)** · Industry 4.0 자산관리쉘(AAS) 웹 UI
- 엔드포인트가 여러 개인 AAS 디스크립터에서, 설정한 저장소와 맞는 엔드포인트를 먼저 쓰도록 수정 [#1590](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1590)
- 연결에 실패하면 어느 구성요소가 문제인지, 무엇을 점검해야 하는지 알려 주도록 안내 개선 [#1589](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1589)
- Company Data Portal에 은행 계좌 삭제 기능을 넣고, 삭제한 뒤 검증 오류와 저장 상태가 어긋나지 않도록 수정 [#1588](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1588)

**[node-influx/node-influx](https://github.com/node-influx/node-influx)** · InfluxDB Node.js 클라이언트
- 보존 정책에 샤드 그룹 기간을 지정하는 옵션 추가 [#790](https://github.com/node-influx/node-influx/pull/790)
- 기본 경로가 설정된 호스트에서 ping 요청이 그 경로를 빠뜨리던 문제 수정 [#789](https://github.com/node-influx/node-influx/pull/789)

**[vega/vega](https://github.com/vega/vega)**
- fix(vega-label): Fix placement of rotated mark labels [#4438](https://github.com/vega/vega/pull/4438)
- fix(vega-view): initialize signal-driven SVG dimensions [#4447](https://github.com/vega/vega/pull/4447) · 초안

**[grafana/grafana](https://github.com/grafana/grafana)** · 모니터링·시각화 플랫폼
- Delta, Sum처럼 결과가 원본 범위를 벗어나는 계산에서 게이지 자동 범위가 어긋나던 문제 수정 [#137544](https://github.com/grafana/grafana/pull/137544)
- 필드 계산 변환에서, 계산에 쓰이지 않은 쿼리의 결과가 사라지던 문제 수정 [#139038](https://github.com/grafana/grafana/pull/139038) · 진행 중

**[grafana/plugin-tools](https://github.com/grafana/plugin-tools)** · Grafana 플러그인 개발 도구
- rspack 개발 빌드가 Grafana 런타임에 없는 jsxDEV를 내보내던 문제를 플러그인 템플릿에서 수정 [#3116](https://github.com/grafana/plugin-tools/pull/3116)

**[node-red/node-red](https://github.com/node-red/node-red)**
- Keep Delay node topic queues running after a rate change [#6210](https://github.com/node-red/node-red/pull/6210) · 진행 중

**[influxdata/influxdb-client-js](https://github.com/influxdata/influxdb-client-js)**
- fix(core): preserve int64 precision in Point.intField [#1286](https://github.com/influxdata/influxdb-client-js/pull/1286) · 초안

**[influxdata/influxdb-client-python](https://github.com/influxdata/influxdb-client-python)** · InfluxDB Python 클라이언트
- 클라이언트를 import하기만 해도 NumPy가 함께 로드되던 문제 수정 [#740](https://github.com/influxdata/influxdb-client-python/pull/740) · 진행 중

**[tradingview/lightweight-charts](https://github.com/tradingview/lightweight-charts)** · 금융 차트 라이브러리
- 시간축의 사용자 정의 라벨이 서로 겹쳐 그려지던 문제 수정 [#2222](https://github.com/tradingview/lightweight-charts/pull/2222) · 진행 중
<!-- OSS:END -->

</details>

### 개인 프로젝트

[**worklog**](https://jaemin-portfolio.vercel.app/projects/worklog-dashboard) · “금요일까지 견적서 보내기”라고 적으면 마감일이 잡힙니다. 메일에서 찾은 할 일은 제가 고른 것만 보드에 올라갑니다.

<details>
<summary>worklog 보드와 달력 보기</summary>

<img src="assets/worklog.png" alt="예시 일정이 담긴 worklog 화면. 프로젝트별 할 일과 월간 달력을 나란히 배치했습니다.">

</details>

[**PredicTrade**](https://jaemin-portfolio.vercel.app/projects/ai-algorithmic-trading-platform) · 매매를 복기할 때 AI의 설명을 직접 확인할 수 있도록 서버에서 계산한 차트를 답변 옆에 붙였습니다.

**In-season** · 저장한 축제와 팝업을 종료일이 가까운 순으로 보여 줍니다. 공식 일정이 나오기 전에는 ‘미정’으로 표시합니다.

<details>
<summary>연구와 경력</summary>

- 2025.03–현재 산업 AI 분야 선임연구원
- 2023.03–2025.02 울산대학교 전기전자컴퓨터공학 석사
- 2017.03–2023.02 울산대학교 IT융합학부 학사

석사 과정에서는 공작기계의 회전 속도가 달라져도 진동 신호를 비교할 수 있도록 회전 성분을 기준으로 신호를 압축하는 방법을 연구했습니다. 회전수에 따라 달라지는 진동으로 베어링 결함을 검출하는 연구에도 제1저자로 참여했습니다.

</details>
