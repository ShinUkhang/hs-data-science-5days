# 📊 파이썬으로 배우는 데이터 과학 — 배화여고 겨울방학 데이터 특강

> **배화여고 겨울방학 데이터 특강 (100분 × 6차시 = 총 600분)**  
> 🌐 **수업 홈페이지**: https://shinukhang.github.io/hs-data-science-5days/  
> 기반 교재: 송석리·이현아, 《모두의 데이터 분석 with 파이썬》(길벗)  
> 이론적 토대: **2022 개정 교육과정 〈데이터 과학〉** · **PPDAC 탐구 주기** · **PRIMM 학습 모형** · **한국교원대학교 및 한국컴퓨터교육학회(KACE) 최신 연구**

---

## 🎯 수업 철학: "100% 실제 공공데이터로 배우는 생각하는 원리 & 지도 시각화"

- **100% 공식 공공데이터 원본**: 기상청 · 행정안전부 · 서울 열린데이터광장 · 공공데이터포털(종로구)에서 내려받은 실제 공식 통계만 사용합니다.
- **거시적 탐구(PPDAC) + 미시적 코딩(PRIMM)**: 순수 파이썬(`csv`, `list`, `dict`, `for`, `if`)으로 원리를 먼저 구현하고, 5차시 말미에 `pandas` 3줄 코드와 대조하며 **추상화 계층**을 체감합니다.
- **지도 연계 & 내 생각 더하기**: 통계청 경계 GeoJSON과 지하철역 좌표를 결합해 **서울 25개 구 연령 지도**, **517개 지하철역 12년 성장률 지도**, **종로구 [인구 vs 반려동물] 비교 지도**를 직접 만들고 본인의 가설·기준·코멘트를 시각화합니다.

👉 상세한 논문 근거와 성취기준 매핑은 [이론적 배경 및 수업 설계 프레임워크](pedagogy/theoretical-framework.md)를 참고하세요.

---

## 📚 6차시 커리큘럼 & Google Colab 바로 열기

| 차시 | 주제 (100분) | 핵심 '생각하는 원리' & 지도 시각화 | 교사용 교안 | 활동지 | 학생용 Colab | 정답 Colab |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **1차시** | **데이터에게 질문하기**<br>기상청 서울 기온 탐색 | 상태 갱신 알고리즘 · 실제 결측치(`2017-10-12`·`2022-08-08` 폭우일) 방어 | [교안](lessons/lesson-01-temperature-thinking.md) | [활동지](worksheets/01_사고력활동지_1차시_기온탐색.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/student/01_%EA%B8%B0%EC%98%A8%EB%8D%B0%EC%9D%B4%ED%84%B0_%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98%ED%83%90%EC%83%89_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/teacher/01_%EA%B8%B0%EC%98%A8%EB%8D%B0%EC%9D%B4%ED%84%B0_%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98%ED%83%90%EC%83%89_%EC%A0%95%EB%8B%B5.ipynb) |
| **2차시** | **숫자를 그림으로 번역하기**<br>내 생일 기온 · 나만의 날씨 | 시각적 인코딩 · y축 착시 · 내 기준 쾌적한 날 | [교안](lessons/lesson-02-visualization-story.md) | [활동지](worksheets/02_사고력활동지_2차시_시각화해석.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/student/02_%EB%82%B4%EC%83%9D%EC%9D%BC%EA%B8%B0%EC%98%A8_%EC%8B%9C%EA%B0%81%ED%99%94%EC%8A%A4%ED%86%A0%EB%A6%AC_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/teacher/02_%EB%82%B4%EC%83%9D%EC%9D%BC%EA%B8%B0%EC%98%A8_%EC%8B%9C%EA%B0%81%ED%99%94%EC%8A%A4%ED%86%A0%EB%A6%AC_%EC%A0%95%EB%8B%B5.ipynb) |
| **3차시** | **공정하게 비교하는 법**<br>전국 3,922개 동네 인구 | 정규화(비율 %) · 0명 방어 · 🗺️ **서울 25개 구 연령 Choropleth 지도** | [교안](lessons/lesson-03-population-structure.md) | [활동지](worksheets/03_사고력활동지_3차시_인구비교.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/student/03_%EC%9A%B0%EB%A6%AC%EB%8F%99%EB%84%A4_%EC%9D%B8%EA%B5%AC%EA%B5%AC%EC%A1%B0%EB%B6%84%EC%84%9D_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/teacher/03_%EC%9A%B0%EB%A6%AC%EB%8F%99%EB%84%A4_%EC%9D%B8%EA%B5%AC%EA%B5%AC%EC%A1%B0%EB%B6%84%EC%84%9D_%EC%A0%95%EB%8B%B5.ipynb) |
| **4차시** | **12년 도시의 역사를 읽다**<br>서울 지하철 집계 & 성장률 | 환승역 `dict` 반전 · 광화문 12년 · 🗺️ **517개 역 성장률 색상 지도** | [교안](lessons/lesson-04-subway-patterns.md) | [활동지](worksheets/04_사고력활동지_4차시_지하철패턴.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/student/04_%EC%A7%80%ED%95%98%EC%B2%A0%EB%8D%B0%EC%9D%B4%ED%84%B0_%ED%8C%A8%ED%84%B4%EC%B0%BE%EA%B8%B0_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/teacher/04_%EC%A7%80%ED%95%98%EC%B2%A0%EB%8D%B0%EC%9D%B4%ED%84%B0_%ED%8C%A8%ED%84%B4%EC%B0%BE%EA%B8%B0_%EC%A0%95%EB%8B%B5.ipynb) |
| **5차시** | **나만의 PPDAC 프로젝트**<br>종로구 [인구 vs 애견] & `pandas` | 소표본 착시 · 🗺️ **종로구 17개 동 [인구 vs 애견] 레이어 지도** · `pandas` 3줄 | [교안](lessons/lesson-05-mini-project-and-beyond.md) | [기획서](worksheets/05_PPDAC_미니프로젝트_기획서_및_루브릭.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/student/05_%EB%AF%B8%EB%8B%88%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8_PPDAC%EC%99%84%EC%A3%BC_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/teacher/05_%EB%AF%B8%EB%8B%88%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8_PPDAC%EC%99%84%EC%A3%BC_%EC%A0%95%EB%8B%B5.ipynb) |
| **6차시** | **자료를 엮어 바라보기**<br>네 자료 종합 & 인사이트 카드 | 연결(같은 때·같은 곳) · 쪼개기와 엮기 · 그럴듯한 가설 의심하기 | [교안](lessons/lesson-06-connecting-data.md) | [활동지](worksheets/06_사고력활동지_6차시_자료엮기.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/student/06_%EC%9E%90%EB%A3%8C%EB%A5%BC_%EC%97%AE%EC%96%B4_%EB%B0%94%EB%9D%BC%EB%B3%B4%EA%B8%B0_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ShinUkhang/hs-data-science-5days/blob/main/notebooks/teacher/06_%EC%9E%90%EB%A3%8C%EB%A5%BC_%EC%97%AE%EC%96%B4_%EB%B0%94%EB%9D%BC%EB%B3%B4%EA%B8%B0_%EC%A0%95%EB%8B%B5.ipynb) |

---

## 📦 포함된 100% 공식 공공데이터 (`data/`) 및 지도 자료 (`data/geo/`)

| 파일명 | 기간 및 규모 | 공식 원본 출처 |
|---|---|---|
| [`data/seoul_temp.csv`](data/seoul_temp.csv) | `2017-01-01`~`2026-12-21` (3,642일) | 기상청 기상자료개방포털 ASOS 서울(108) |
| [`data/korea_population_202611.csv`](data/korea_population_202611.csv) | `2026년 11월` (전국 3,922개 구역) | 행정안전부 주민등록 연령별 인구현황 |
| [`data/seoul_subway_202611.csv`](data/seoul_subway_202611.csv) | `2026년 11월` (621개 역-호선) | 서울 열린데이터광장 지하철 시간대별 승하차 |
| [`data/seoul_subway_monthly_2015_2026.csv`](data/seoul_subway_monthly_2015_2026.csv) | `2015-01`~`2026-11` (85,377행) | 서울 열린데이터광장 (원본 중복 1,325건 제거) |
| [`data/jongno_pets_20250725.csv`](data/jongno_pets_20250725.csv) | `2025-07-25` (종로구 83개 법정동) | 공공데이터포털(`15077494`) 종로구 반려동물 등록현황 |
| [`data/geo/seoul_gu_geo.json`](data/geo/seoul_gu_geo.json) | 서울 25개 자치구 경계 | 통계청 KOSTAT 기반 (`southkorea/seoul-maps`) |
| [`data/geo/jongno_dong_geo.json`](data/geo/jongno_dong_geo.json) | 종로구 17개 행정동 경계 | 통계청 KOSTAT 기반 (`southkorea/seoul-maps`) |
| [`data/geo/seoul_subway_coords.csv`](data/geo/seoul_subway_coords.csv) | 지하철역 517개 위도·경도 | 서울시·수도권 지하철역 공개 좌표 데이터 |
