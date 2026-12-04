<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/HanJaemin-kr/HanJaemin-kr@main/assets/profile-banner-dark.png" />
  <img src="https://cdn.jsdelivr.net/gh/HanJaemin-kr/HanJaemin-kr@main/assets/profile-banner-light.png" width="100%" alt="한재민. 산업 AI 엔지니어 (설비 진단·현장 구축·운영). Jaemin Han, Ulsan, South Korea." />
</picture>
</p>

설비 신호로 결함을 판단하고, 현장 조건에 맞는 AI 진단 시스템을 세워 여러 현장에서 운영합니다. 2025년 3월부터 ㈜예측진단기술 SW개발팀에서 선임연구원으로 일하고 있고, 그 전에는 울산대학교 대학원 산업 인공지능 연구실에서 진동 신호처리와 딥러닝 기반 설비 결함 진단을 연구했습니다.

회사와 현장에서 만든 시스템은 소스와 세부 내용을 공개하지 않습니다. 공개할 수 있는 범위로 정리한 내용은 [포트폴리오](https://jaemin-portfolio.vercel.app/)에 있습니다.

연락은 [hanjaemin.mail@gmail.com](mailto:hanjaemin.mail@gmail.com)이나 [LinkedIn](https://www.linkedin.com/in/jaemin-han-23093b305/)으로 주시면 됩니다. 글은 [블로그](https://hello-jaemin.tistory.com)에 남깁니다.

I'm an industrial AI engineer based in Ulsan, South Korea. I read machine signals such as vibration and acoustic emission to judge faults, then build and operate diagnosis systems that fit each site.

### 일하는 방식

<p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/HanJaemin-kr/HanJaemin-kr@main/assets/profile-approach-dark.png" />
  <img src="https://cdn.jsdelivr.net/gh/HanJaemin-kr/HanJaemin-kr@main/assets/profile-approach-light.png" width="100%" alt="1. 신호를 읽는다: 알람보다 신호를 먼저 봅니다. 결함은 트렌드와 스펙트럼에서 직접 판단합니다. 2. 현장에 맞게 세운다: 현장마다 망, 보안, 알람 기준이 다릅니다. 구축 방식은 고객과 함께 정합니다. 3. 데이터를 만들고 모델을 올린다: 고장은 드물어 결함 데이터는 늘 부족합니다. 확보할 경로부터 찾습니다. 4. 계속 맞게 돌린다: 설치만 되고 쓰이지 않는 시스템을 만들지 않으려고 운영 기준을 세웁니다." />
</picture>
</p>

### 오픈소스 기여

일하면서 쓰는 도구의 버그와 부족한 기능을 직접 고쳐 원 저장소에 보냅니다.

<!-- 아래 구간은 scripts/update-oss.mjs 가 공개 PR을 읽어 자동으로 다시 씁니다. 손으로 고치지 않습니다. -->
<!-- OSS:START -->
프로젝트 6곳에 보낸 공개 PR 10건 가운데 6건이 병합됐고 4건은 진행 중입니다.

**[eclipse-basyx/basyx-aas-web-ui](https://github.com/eclipse-basyx/basyx-aas-web-ui)** · Industry 4.0 자산관리쉘(AAS) 웹 UI
- 엔드포인트가 여러 개인 AAS 디스크립터에서 설정한 저장소와 맞는 엔드포인트를 먼저 쓰도록 수정 [#1590](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1590)
- 연결 확인이 실패하면 어느 구성요소인지와 점검할 항목을 알려 주도록 안내 보강 [#1589](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1589)
- Company Data Portal에서 은행 계좌를 삭제할 수 있게 하고, 삭제 뒤 검증 오류와 저장 상태가 맞도록 수정 [#1588](https://github.com/eclipse-basyx/basyx-aas-web-ui/pull/1588)

**[node-influx/node-influx](https://github.com/node-influx/node-influx)** · InfluxDB Node.js 클라이언트
- 보존 정책을 만들거나 바꿀 때 샤드 그룹 기간을 지정하는 옵션 추가 [#790](https://github.com/node-influx/node-influx/pull/790)
- 호스트에 기본 경로가 설정돼 있으면 ping 요청에도 그 경로가 붙도록 수정 [#789](https://github.com/node-influx/node-influx/pull/789)

**[grafana/plugin-tools](https://github.com/grafana/plugin-tools)** · Grafana 플러그인 개발 도구
- rspack 개발 빌드에서 Grafana 런타임에 없는 jsxDEV가 나오지 않도록 플러그인 템플릿 수정 [#3116](https://github.com/grafana/plugin-tools/pull/3116)

**[grafana/grafana](https://github.com/grafana/grafana)** · 모니터링·시각화 플랫폼
- 필드 계산 변환에서 계산에 쓰이지 않은 쿼리 결과가 사라지지 않도록 수정 [#139038](https://github.com/grafana/grafana/pull/139038) · 진행 중
- Delta, Sum처럼 결과가 원본 범위를 벗어나는 계산에서도 게이지 자동 범위가 맞게 잡히도록 수정 [#137544](https://github.com/grafana/grafana/pull/137544) · 진행 중

**[influxdata/influxdb-client-python](https://github.com/influxdata/influxdb-client-python)** · InfluxDB Python 클라이언트
- 클라이언트를 import할 때 NumPy가 함께 로드되지 않도록 수정 [#740](https://github.com/influxdata/influxdb-client-python/pull/740) · 진행 중

**[tradingview/lightweight-charts](https://github.com/tradingview/lightweight-charts)** · 금융 차트 라이브러리
- 시간축의 사용자 정의 라벨이 서로 겹쳐 그려지지 않도록 수정 [#2222](https://github.com/tradingview/lightweight-charts/pull/2222) · 진행 중
<!-- OSS:END -->

### 쓰는 기술

신호처리는 FFT, STFT, 포락 스펙트럼, 회전 차수 분석을 씁니다. 진단 모델은 Python과 PyTorch로 만들고 1D-CNN, TabNet, One-Class SVM, 의사결정트리를 다뤘습니다.

수집과 서버는 NestJS(TypeScript)와 Socket.IO, 저장은 InfluxDB, MySQL, Redis, 화면은 Vue로 만듭니다. 배포와 운영은 Linux에서 Docker Compose, Nginx, GitHub Actions로 합니다.

### 학력과 논문

울산대학교 IT융합학부를 졸업하고(2017.03–2023.02) 같은 대학 대학원 전기전자컴퓨터공학과에서 석사 학위를 받았습니다(2023.03–2025.02).

학위논문은 「공작기계 설비 건전성 진단을 위한 신호처리 알고리즘 개발 및 딥러닝 기반의 상태 분류 알고리즘에 관한 연구」(2025.02, 지도교수 김종면)입니다. 학술대회에서는 제1저자로 두 편을 발표했습니다.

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
