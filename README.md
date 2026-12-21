# 📊 파이썬으로 배우는 데이터 과학 — 배화여고 겨울방학 데이터 특강

> **배화여고 겨울방학 데이터 특강 (100분 × 5차시 = 총 500분)**  
> 기반 교재: 송석리·이현아, 《모두의 데이터 분석 with 파이썬》(길벗)  
> 이론적 토대: **2022 개정 교육과정 〈데이터 과학〉** · **PPDAC 탐구 주기** · **PRIMM 프로그래밍 학습 모형** · **한국교원대학교 및 한국컴퓨터교육학회(KACE) 최신 연구**

---

## 🎯 수업 철학: "문법 암기 대신, 데이터로 생각하는 원리"

지난 5차시 동안 파이썬 기초(변수, 조건문, 반복문, 리스트, 딕셔너리)를 배운 고등학교 1학년 학생들이 **블랙박스 라이브러리를 무작정 따라 치는 대신**, 순수 파이썬(`csv`, `list`, `dict`, `for`, `if`)과 기초 시각화(`matplotlib`)로 분석 원리를 직접 구현하며 **컴퓨팅 사고력(CT)**과 **데이터 리터러시**를 기르는 수업입니다.

- **거시적 탐구 흐름 (PPDAC)**: Problem(문제 정의) → Plan(계획) → Data(데이터 확인·정제) → Analysis(분석·시각화) → Conclusion(비판적 해석)
- **미시적 코딩 학습 (PRIMM)**: Predict(실행 전 예측) → Run(실행) → Investigate(코드 해부) → Modify(조건 수정) → Make(나만의 질문 해결)
- **추상화 계층의 발견 (5차시)**: 1~4차시에 직접 짠 20줄 순수 파이썬 코드를 5차시 말미에 `pandas` 3줄 코드와 대조하며 *"원리를 아는 사람에게 라이브러리는 마법이 아니라 도구"*임을 체감합니다.

👉 상세한 논문 근거와 성취기준 매핑은 [이론적 배경 및 수업 설계 프레임워크](pedagogy/theoretical-framework.md)를 참고하세요.

---

## 📚 5차시 커리큘럼 & Google Colab 바로 열기

> 💡 **교사 안내**: 이 저장소를 본인 GitHub 계정에 올린 뒤 `scripts/update_repo_links.ps1`을 실행하면 아래 `shinukhang/hs-data-science-5days` 링크와 모든 Colab 노트북의 데이터 자동 로드 주소가 한 번에 본인 저장소 주소로 바뀝니다.

| 차시 | 주제 (100분) | 핵심 '생각하는 원리' | 교사용 교안 | 학생용 활동지 | 학생용 Colab | 정답 Colab |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **1차시** | **데이터에게 질문하기**<br>서울 기온 데이터와 알고리즘적 탐색 | 문제 분해 · 상태 갱신 알고리즘 · 결측치 방어적 사고 | [교안](lessons/lesson-01-temperature-thinking.md) | [활동지](worksheets/01_사고력활동지_1차시_기온탐색.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/student/01_%EA%B8%B0%EC%98%A8%EB%8D%B0%EC%9D%B4%ED%84%B0_%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98%ED%83%90%EC%83%89_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/teacher/01_%EA%B8%B0%EC%98%A8%EB%8D%B0%EC%9D%B4%ED%84%B0_%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98%ED%83%90%EC%83%89_%EC%A0%95%EB%8B%B5.ipynb) |
| **2차시** | **숫자를 그림으로 번역하기**<br>내 생일의 기온 변화와 분포 시각화 | 추상화 · 시각적 인코딩(추세/분포/이상치) · 축 착시 경계 | [교안](lessons/lesson-02-visualization-story.md) | [활동지](worksheets/02_사고력활동지_2차시_시각화해석.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/student/02_%EB%82%B4%EC%83%9D%EC%9D%BC%EA%B8%B0%EC%98%A8_%EC%8B%9C%EA%B0%81%ED%99%94%EC%8A%A4%ED%86%A0%EB%A6%AC_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/teacher/02_%EB%82%B4%EC%83%9D%EC%9D%BC%EA%B8%B0%EC%98%A8_%EC%8B%9C%EA%B0%81%ED%99%94%EC%8A%A4%ED%86%A0%EB%A6%AC_%EC%A0%95%EB%8B%B5.ipynb) |
| **3차시** | **공정하게 비교하는 법**<br>우리 동네 인구 구조와 정규화 | 정규화(비율 %) · 절대값 착시 깨기 · 음수 대칭 시각화 | [교안](lessons/lesson-03-population-structure.md) | [활동지](worksheets/03_사고력활동지_3차시_인구비교.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/student/03_%EC%9A%B0%EB%A6%AC%EB%8F%99%EB%84%A4_%EC%9D%B8%EA%B5%AC%EA%B5%AC%EC%A1%B0%EB%B6%84%EC%84%9D_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/teacher/03_%EC%9A%B0%EB%A6%AC%EB%8F%99%EB%84%A4_%EC%9D%B8%EA%B5%AC%EA%B5%AC%EC%A1%B0%EB%B6%84%EC%84%9D_%EC%A0%95%EB%8B%B5.ipynb) |
| **4차시** | **혼돈 속에서 패턴 찾기**<br>지하철 시간대별 데이터와 딕셔너리 집계 | 패턴 인식 · 자료구조 선택(`dict` 집계) · 집계 단위의 중요성 | [교안](lessons/lesson-04-subway-patterns.md) | [활동지](worksheets/04_사고력활동지_4차시_지하철패턴.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/student/04_%EC%A7%80%ED%95%98%EC%B2%A0%EB%8D%B0%EC%9D%B4%ED%84%B0_%ED%8C%A8%ED%84%B4%EC%B0%BE%EA%B8%B0_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/teacher/04_%EC%A7%80%ED%95%98%EC%B2%A0%EB%8D%B0%EC%9D%B4%ED%84%B0_%ED%8C%A8%ED%84%B4%EC%B0%BE%EA%B8%B0_%EC%A0%95%EB%8B%B5.ipynb) |
| **5차시** | **나만의 데이터 과학 프로젝트**<br>PPDAC 완주 & 왜 `pandas`를 쓸까? | PPDAC 전 주기 · 상관≠인과 & 윤리 · 추상화 계층(`pandas` 대조) | [교안](lessons/lesson-05-mini-project-and-beyond.md) | [기획서·루브릭](worksheets/05_PPDAC_미니프로젝트_기획서_및_루브릭.md) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/student/05_%EB%AF%B8%EB%8B%88%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8_PPDAC%EC%99%84%EC%A3%BC_%ED%95%99%EC%83%9D%EC%9A%A9.ipynb) | [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/shinukhang/hs-data-science-5days/blob/main/notebooks/teacher/05_%EB%AF%B8%EB%8B%88%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8_PPDAC%EC%99%84%EC%A3%BC_%EC%A0%95%EB%8B%B5.ipynb) |

---

## 🗂️ 저장소 구조

```text
├── README.md                          # 전체 수업 안내 및 Open in Colab 배지
├── docs/                              # GitHub Pages 수업 홈페이지 (index.html, style.css, app.js)
├── pedagogy/                          # 최신 컴퓨터교육 연구 근거 & 공공데이터 내려받기 가이드
├── lessons/                           # 교사용 5차시 상세 지도안 (100분 타임라인·발문·오개념 대응)
├── worksheets/                        # 학생용 사고력 활동지 5종 (언플러그드·PRIMM·PPDAC 기획서)
├── notebooks/
│   ├── student/                       # 학생용 Google Colab 실습 노트북 (.ipynb)
│   └── teacher/                       # 교사용 정답 Colab 노트북 (.ipynb)
├── data/                              # 즉시 실행 가능한 현실형 샘플 공공데이터 CSV 4종 (UTF-8)
└── scripts/
    └── update_repo_links.ps1          # GitHub 사용자명/저장소명 일괄 반영 스크립트
```

---

## 📦 포함된 실습 데이터셋 (`data/`) 및 출처 안내

> ℹ️ **데이터 성격 및 출처 안내**: 아래 `data/` 폴더의 CSV 4종은 **실제 공식 통계 원본을 그대로 재배포한 파일이 아니라**, 실제 공공데이터의 열 구조·현실적 패턴을 참고하여 수업 목적(결측치 처리·정규화 비교·딕셔너리 집계·PPDAC 프로젝트)에 맞게 자체 제작한 **교육용 시뮬레이션(가상) 데이터**입니다. 공식 통계 원본 데이터를 직접 내려받는 방법은 [공공데이터 가이드](pedagogy/public-data-guide.md)를 참고하세요.

| 파일명 | 데이터 성격 및 규모 | 참고한 공식 데이터 포맷 / 출처 | 교육적 설계 포인트 |
|---|---|---|---|
| [`seoul_temp.csv`](data/seoul_temp.csv) | 교육용 시뮬레이션 (13,149일) | 기상청 기상자료개방포털 (`data.kma.go.kr`, 서울 108번) 구조 참고 | 모든 학생 생일 분석 가능 · 대표 극값 반영 · 의도적 결측치 5건 포함 |
| [`korea_population_2025.csv`](data/korea_population_2025.csv) | 교육용 시뮬레이션 (12개 지역 × 204열) | 행정안전부 주민등록 인구통계 (`jumin.mois.go.kr`) 구조 참고 | 신림동·대치1동·동탄2동·해남 현산면 등 정규화 대조 모델링 |
| [`seoul_subway_2025.csv`](data/seoul_subway_2025.csv) | 교육용 시뮬레이션 (29개 역-호선 × 43열) | 티머니 교통통계자료실 / 서울 열린데이터광장 (`data.seoul.go.kr`) 구조 참고 | 강남·여의도·잠실·서울역 환승 분리 → `dict` 합산 시 순위 역전 체험 |
| [`school_life_survey.csv`](data/school_life_survey.csv) | 교육용 가상 설문 (120명 × 12열) | 5차시 미니 프로젝트용 자체 제작 가상 데이터 | 수면·스마트폰·운동·스트레스·만족도 관계 및 결측치 3건 포함 |

---

## 🚀 GitHub 배포 & GitHub Pages 활성화 방법 (3분 완성)

1. **GitHub 저장소 생성**: GitHub에서 새 Public 저장소(예: `hs-data-science-5days`)를 만듭니다.
2. **링크 자동 업데이트 (선택이지만 강력 권장)**: PowerShell에서 아래 명령을 실행하면 모든 `README.md`, Colab 노트북, 웹페이지 링크가 본인 저장소 주소로 자동 변환됩니다.
   ```powershell
   .\scripts\update_repo_links.ps1 -Username "내깃허브아이디" -Repo "hs-data-science-5days"
   ```
3. **업로드 (Git 또는 GitHub Desktop / 웹 업로드)**:
   - Git 설치 후:
     ```powershell
     git init
     git add .
     git commit -m "Initial commit: 고1 겨울방학 데이터 과학 5차시 커리큘럼"
     git branch -M main
     git remote add origin https://github.com/내깃허브아이디/hs-data-science-5days.git
     git push -u origin main
     ```
4. **GitHub Pages 수업 홈페이지 켜기**:
   - 저장소 상단 **Settings → Pages** 이동
   - **Branch**: `main`, 폴더: **`/docs`** 선택 후 **Save**
   - 약 1분 뒤 `https://내깃허브아이디.github.io/hs-data-science-5days/`로 학생들에게 공유할 수 있는 수업 홈페이지가 열립니다!
