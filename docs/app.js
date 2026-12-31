// GitHub Pages 배포 시 저장소 주소를 자동 감지하여 모든 Colab 및 GitHub 링크를 완성합니다.
function detectRepoConfig() {
  let user = 'ShinUkhang';
  let repo = 'hs-data-science-5days';
  const host = window.location.hostname;
  const pathParts = window.location.pathname.split('/').filter(Boolean);

  if (host.endsWith('.github.io')) {
    user = host.replace('.github.io', '');
    if (pathParts.length > 0) {
      repo = pathParts[0];
    }
  }
  return { user, repo };
}

const REPO = detectRepoConfig();

function colabUrl(nbPath) {
  return `https://colab.research.google.com/github/${REPO.user}/${REPO.repo}/blob/main/${encodeURI(nbPath)}`;
}

function githubUrl(filePath) {
  return `https://github.com/${REPO.user}/${REPO.repo}/blob/main/${encodeURI(filePath)}`;
}

const LESSONS = [
  {
    num: '1차시 · 100분',
    title: '데이터에게 질문하기 — 서울 기온 공식 원본과 알고리즘적 탐색',
    book: '모두의 데이터 분석 UNIT 01~03',
    principle: '문제 분해 · 상태 갱신 알고리즘(max/min) · 실제 기상청 결측치 방어적 사고',
    python: 'csv.reader, list 인덱싱, for, if, float() 형변환',
    standard: '[12데과01-01], [12데과01-02], [12데과02-02]',
    studentNb: 'notebooks/student/01_기온데이터_알고리즘탐색_학생용.ipynb',
    teacherNb: 'notebooks/teacher/01_기온데이터_알고리즘탐색_정답.ipynb',
    lessonDoc: 'lessons/lesson-01-temperature-thinking.md',
    worksheetDoc: 'worksheets/01_사고력활동지_1차시_기온탐색.md',
    aiCards: '카드 1 가장 더웠던 날 · 카드 9 가장 추웠던 날 · 카드 2 폭염일수 비교',
    lab: "폭염의 기준은 누가 정할까? 기준을 바꿔도 '더워졌다'는 결론은 그대로일까?",
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 5일치 기온에서 포스트잇 2장으로 최댓값 찾는 알고리즘 언어화' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): 문자열 vs 숫자 비교, 실제 기상청 결측치(2017-10-12·2022-08-08 폭우일) 방어 코드' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 최저기온(2021-01-08 -18.6℃), 최대 일교차(2025-04-12 21.1℃), 전반 5년(85일) vs 최근 5년(105일) 폭염 비교' },
      { time: '정리 (10분)', desc: '실제 결측치 2일의 의미와 데이터 범위 밝히기 + 생각하는 원리 1줄 기록' }
    ]
  },
  {
    num: '2차시 · 100분',
    title: '숫자를 그림으로 번역하기 — 내 생일 기온과 나만의 날씨',
    book: '모두의 데이터 분석 UNIT 04~06',
    principle: '추상화와 시각적 인코딩(추세·분포·이상치) · y축 착시 경계 · 내 생각 더하기',
    python: '빈 리스트 append(), split("-"), matplotlib',
    standard: '[12데과02-02], [12데과02-04]',
    studentNb: 'notebooks/student/02_내생일기온_시각화스토리_학생용.ipynb',
    teacherNb: 'notebooks/teacher/02_내생일기온_시각화스토리_정답.ipynb',
    lessonDoc: 'lessons/lesson-02-visualization-story.md',
    worksheetDoc: 'worksheets/02_사고력활동지_2차시_시각화해석.md',
    aiCards: '카드 3 광복절 기온은 꾸준히 올랐을까?',
    lab: "같은 데이터, 다른 이야기 무엇을 고르고 어떻게 그리느냐에 따라 이야기가 달라질까?",
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 연평균 15℃인 두 도시의 함정 + 질문 목적별 그래프 선택 퀴즈' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): split("-") 예측, Colab 한글 폰트, 최근 10년 광복절 실제 기온 추세' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 내 생일 10년 기온 + 1월 vs 8월 히스토그램 + 12개월 상자그림 + 내 기준 쾌적한 날' },
      { time: '정리 (10분)', desc: '실제 광복절 데이터로 체험하는 y축 착시 실험 + 비판적 시각 문해력 토의' }
    ]
  },
  {
    num: '3차시 · 100분',
    title: '공정하게 비교하는 법 — 전국 3,922개 동네 인구와 서울 25개 구 색상 지도',
    book: '모두의 데이터 분석 UNIT 07~09 + 지도 연계',
    principle: '정규화(비율 %) · 0명 지역(17건) 방어 코딩 · 서울 25개 구 연령 색상 지도',
    python: 'in 문자열 검색, 슬라이싱 [2:103], 음수 변환, 비율 계산, folium.Choropleth',
    standard: '[12데과02-02], [12데과02-03]',
    studentNb: 'notebooks/student/03_우리동네_인구구조분석_학생용.ipynb',
    teacherNb: 'notebooks/teacher/03_우리동네_인구구조분석_정답.ipynb',
    lessonDoc: 'lessons/lesson-03-population-structure.md',
    worksheetDoc: 'worksheets/03_사고력활동지_3차시_인구비교.md',
    aiCards: '카드 4 전국 고령화율 TOP 5 · 카드 5 사직동 고령 비율',
    lab: "어느 동네가 더 '젊은' 동네일까? 사람 수로 볼 때와 비율로 볼 때, 이기는 동네가 바뀔까?",
    twin: "🔍 닮은꼴 찾기: 우리 동네를 입력하면 나이 구조가 가장 닮은 동네를 전국에서 찾아 그래프로 비교합니다.",
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 동탄4동(4.9%) vs 해남 현산면(54.9%) 65세 이상 인구 착시 깨기' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): 전국 3,922개 동네 검색, 배화여고 소재 종로구 사직동(23.1%) 항아리 그래프' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 정규화 비교 + 서울 25개 구 Choropleth 색상 지도(내가 고른 연령대 지도 만들기!)' },
      { time: '정리 (10분)', desc: '종로구 사직동 거주 인구 vs 낮 시간 유동인구의 차이 (4차시 지하철 연결)' }
    ]
  },
  {
    num: '4차시 · 100분',
    title: '12년 도시의 역사를 읽다 — 서울 지하철 딕셔너리 집계 & 517개 역 성장률 지도',
    book: '모두의 데이터 분석 UNIT 11~12 심화 + 지도 연계',
    principle: '환승역 dict 집계 반전 · 12년 시계열(광화문·신도시 폭발) · 517개 역 성장률 지도',
    python: 'dict 키-값 누적, 24시간 인덱스, split("(") 통합, 성장률 정렬, folium 지도',
    standard: '[12데과01-03], [12데과02-04]',
    studentNb: 'notebooks/student/04_지하철데이터_패턴찾기_학생용.ipynb',
    teacherNb: 'notebooks/teacher/04_지하철데이터_패턴찾기_정답.ipynb',
    lessonDoc: 'lessons/lesson-04-subway-patterns.md',
    worksheetDoc: 'worksheets/04_사고력활동지_4차시_지하철패턴.md',
    aiCards: '카드 6 환승역 합치기',
    lab: "'가장 많이 성장한 역'은 하나일까? 기준 연도와 최소 이용객을 바꾸면 1위 역도 바뀔까?",
    twin: "🔍 닮은꼴 찾기: 역 이름을 입력하면 하루 승하차 리듬이 가장 닮은 역을 찾아 그래프로 비교합니다.",
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 배화여고 앞 경복궁(86.8%) vs 한 정거장 옆 독립문(52.5%) 추리' },
      { time: '전개 1 (30분)', desc: 'Part 1 (2026-11): 환승역 dict 합산으로 08시 하차 2~5위(시청·서울역·여의도·선릉) 전원 교체!' },
      { time: '전개 2 (35분)', desc: 'Part 2~4 (2015~2026): 광화문·경복궁 12년 추이 + 517개 역 성장률 색상 지도(마곡나루·지축·성수 & 내 주목 역 ⭐)' },
      { time: '정리 (10분)', desc: '데이터 문해력 반전: 상동(-100%)·당고개(-84.6%)는 망한 게 아니라 이관·개명이었다!' }
    ]
  },
  {
    num: '5차시 · 100분',
    title: '나만의 PPDAC 프로젝트 — 종로구 [인구 vs 애견] 지도 비교 & 왜 pandas를 쓸까?',
    book: '모두의 데이터 분석 UNIT 14~15 응용 + 지도 융합',
    principle: '데이터셋 통합(법정동→행정동) · 인구 vs 애견 지도 비교 · 소표본 착시 · pandas 3줄 대조',
    python: '1~4차시 종합 + folium 레이어 전환 지도 + pandas 3줄 비교',
    standard: '[12데과04-01], [12데과04-02], [12데과04-03]',
    studentNb: 'notebooks/student/05_미니프로젝트_PPDAC완주_학생용.ipynb',
    teacherNb: 'notebooks/teacher/05_미니프로젝트_PPDAC완주_정답.ipynb',
    lessonDoc: 'lessons/lesson-05-mini-project-and-beyond.md',
    worksheetDoc: 'worksheets/05_PPDAC_미니프로젝트_기획서_및_루브릭.md',
    aiCards: '카드 7 2015년 지하철 이용객은 몇 명? · 카드 8 2026년에 이용이 줄었을까?',
    lab: "'반려동물 1등 동네'를 뽑는 기준 기준을 바꾸면 1등 동네도 바뀔까? 그렇다면 어떤 기준이 가장 공정할까?",
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 소표본 착시(공평동 소유자 1명) & 법정동(83개) vs 행정동(17개) 통합 발상' },
      { time: '전개 1 (30분)', desc: '종로구 필운동·서촌 반려동물 분석 + 종로구 [고령화율 지도 vs 100명당 반려동물 지도] 레이어 비교 & 내 추천 동네!' },
      { time: '전개 2 (20분)', desc: '3분 라이트닝 발표 & 동료 피드백 (근거 수치 + 미등록/법정동 한계 밝히기)' },
      { time: '하이라이트 (25분)', desc: '순수 파이썬 20줄 vs pandas 3줄 대조 (종로구 반려동물 & 지하철 85,377행) → 5차시 성찰' }
    ]
  },
  {
    num: '6차시 · 100분',
    title: '자료를 엮어 바라보기 — 따로 볼 때는 안 보이던 것',
    book: '1~5차시 자료 종합',
    principle: '연결(같은 때·같은 곳) · 쪼개기와 엮기 · 그럴듯한 가설 의심하기',
    python: '새 문법 없음: 입력칸에서 고르고 예상하고 비교하기',
    standard: '[12데과01-03], [12데과02-04], [12데과04-03]',
    studentNb: 'notebooks/student/06_자료를_엮어_바라보기_학생용.ipynb',
    teacherNb: 'notebooks/teacher/06_자료를_엮어_바라보기_정답.ipynb',
    lessonDoc: 'lessons/lesson-06-connecting-data.md',
    worksheetDoc: 'worksheets/06_사고력활동지_6차시_자료엮기.md',
    aiCards: '카드 10 두 자료 합치기',
    lab: "지하철은 정말 회복됐을까? 구의 나이가 지하철 시간을 바꿀까? 추우면 지하철을 덜 탈까? 네 자료를 엮어 직접 시험합니다.",
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 네 자료를 무엇으로 이을까? 이을 수 있는 짝과 없는 짝 찾기' },
      { time: '전개 1 (30분)', desc: '제미나이 카드 10(합쳤더니 줄어든 자료 찾기) + 지하철 이용을 시간대로 쪼개 보기' },
      { time: '전개 2 (27분)', desc: '인구 × 지하철 엮어 보기 + 그럴듯한 가설 "추우면 지하철을 덜 탄다" 시험하기' },
      { time: '정리 (18분)', desc: '나의 인사이트 카드 만들기 → 짝에게 반박 하나, 칭찬 하나 받기' }
    ]
  }
];

const DATASETS = [
  {
    name: 'seoul_temp.csv',
    size: '공식 원본 · 3,642일 (10년)',
    source: '공식 출처: 기상청 기상자료개방포털 ASOS 서울(108) 일자료 (2017-01-01 ~ 2026-12-21)',
    desc: '최근 10년간 서울 실제 일별 기온 공식 원본입니다. 영문 컬럼명(date, station, avg_temp, min_temp, max_temp)을 적용했으며 실제 결측치 2건(2017-10-12, 2022-08-08 폭우일)을 그대로 보존했습니다.',
    path: 'data/seoul_temp.csv'
  },
  {
    name: 'korea_population_202611.csv',
    size: '공식 원본 · 전국 3,922개 구역',
    source: '공식 출처: 행정안전부 주민등록 연령별 인구현황 (2026년 11월, 1세 단위 남녀)',
    desc: '대한민국 모든 시·도·군·구·읍·면·동 3,922개 전체의 공식 인구 데이터입니다. 통계청 서울 25개 구 경계 지도(seoul_gu_geo.json)와 연계해 연령대별 서울 색상 지도를 그립니다.',
    path: 'data/korea_population_202611.csv'
  },
  {
    name: 'seoul_subway_202611.csv',
    size: '공식 원본 · 621개 역-호선',
    source: '공식 출처: 서울 열린데이터광장 서울시 지하철 호선별 역별 시간대별 승하차 인원 (2026-11)',
    desc: '2026년 11월 27개 노선 621개 역-호선의 24시간(04~03시) 승·하차 공식 데이터입니다. 환승역 dict 합산 반전과 배화여고 인근 경복궁(86.8%) vs 독립문(52.5%) 비교에 활용합니다.',
    path: 'data/seoul_subway_202611.csv'
  },
  {
    name: 'seoul_subway_monthly_2015_2026.csv',
    size: '공식 원본 · 12년 85,377행',
    source: '공식 출처: 서울 열린데이터광장 지하철 시간대별 승하차 (2015-01 ~ 2026-11, 중복 1,325건 제거)',
    desc: '12년간 서울 지하철 월별 추이 공식 데이터입니다. 517개 역 좌표(seoul_subway_coords.csv)와 결합해 광화문·경복궁 추이와 신도시 폭증 역(마곡나루·지축·마곡·성수)을 지도 위에 표시합니다.',
    path: 'data/seoul_subway_monthly_2015_2026.csv'
  },
  {
    name: 'jongno_pets_20250725.csv',
    size: '공식 원본 · 83개 법정동',
    source: '공식 출처: 공공데이터포털(15077494) 서울특별시 종로구 반려동물 등록현황 (2025-07-25)',
    desc: '배화여고 소재 필운동(56마리)과 종로구 83개 법정동 총 11,562마리 공식 데이터입니다. 종로구 17개 행정동 경계(jongno_dong_geo.json)·인구 데이터와 통합해 [인구 vs 애견] 비교 지도를 만듭니다.',
    path: 'data/jongno_pets_20250725.csv'
  }
];

// 정답 단추는 교사용 보기를 켠 브라우저에서만 나옵니다. 처음 열면 학생 화면입니다.
const TEACHER_KEY = 'ds5-teacher';
let teacherMode = false;
try { teacherMode = localStorage.getItem(TEACHER_KEY) === '1'; } catch (e) { /* 저장소를 못 쓰면 학생 화면 */ }
let currentLesson = 0;

function setTeacherMode(on) {
  teacherMode = on;
  try { localStorage.setItem(TEACHER_KEY, on ? '1' : '0'); } catch (e) { /* 이번 화면에만 적용 */ }
  renderLesson(currentLesson);
  renderFooterLinks();
}

function renderLesson(index) {
  currentLesson = index;
  const l = LESSONS[index];
  const panel = document.getElementById('lesson-detail');
  panel.innerHTML = `
    <div class="lp-top">
      <div>
        <div class="lp-kicker">${l.num} · ${l.book}</div>
        <h3>${l.title}</h3>
      </div>
      <div class="lp-actions">
        <a class="btn btn-primary" href="${colabUrl(l.studentNb)}" target="_blank" rel="noopener">👩‍🎓 학생용 Colab 열기</a>
        ${teacherMode ? `<a class="btn btn-teal" href="${colabUrl(l.teacherNb)}" target="_blank" rel="noopener">👨‍🏫 정답 Colab 열기</a>` : ''}
      </div>
    </div>

    <div class="lp-meta">
      <div class="meta-box">
        <span>🧠 핵심 생각하는 원리</span>
        <p>${l.principle}</p>
      </div>
      <div class="meta-box">
        <span>🐍 선수 파이썬 연결</span>
        <p>${l.python}</p>
      </div>
      <div class="meta-box">
        <span>📘 2022 개정 성취기준</span>
        <p>${l.standard}</p>
      </div>
    </div>

    <div class="lp-timeline">
      <h4>⏱️ 100분 수업 구성 (중간 10분 휴식 포함)</h4>
      <div class="tl-grid">
        ${l.timeline.map(t => `
          <div class="tl-item">
            <strong>${t.time}</strong>
            ${t.desc}
          </div>
        `).join('')}
      </div>
    </div>

    <div class="ai-cards">
      <strong>🤖 제미나이 코드 검증 카드</strong>
      <p>${l.aiCards}</p>
      <span>제미나이가 제시한 코드를 실행 전에 예측하고, 직접 실행해 맞는지 틀렸는지 근거와 함께 판단해 보세요. 카드는 학생용 Colab의 해당 실습 바로 아래에 있습니다.</span>
    </div>

    <div class="ai-cards">
      <strong>🎛️ 변수 실험실</strong>
      <p>${l.lab}</p>
      ${l.twin ? `<p>${l.twin}</p>` : ''}
      <span>코드를 고치지 않고 입력칸에서 값을 골라 보세요. 예상하고, 변수 하나만 바꾸고, 쌓인 실험 기록을 비교하며 결론이 언제 바뀌는지 찾아봅니다.</span>
    </div>

    <div class="lp-links">
      <a href="${githubUrl(l.lessonDoc)}" target="_blank" rel="noopener">📄 교사용 상세 교안 보기 →</a>
      <a href="${githubUrl(l.worksheetDoc)}" target="_blank" rel="noopener">📝 학생용 사고력 활동지 보기 →</a>
      <a href="${githubUrl(`worksheets/print/0${index + 1}_생각기록검증_${index + 1}차시.pdf`)}" target="_blank" rel="noopener">🖨️ 인쇄용 생각·기록·검증 활동지(PDF) →</a>
    </div>
  `;
}

function renderDatasets() {
  const grid = document.getElementById('dataset-grid');
  grid.innerHTML = DATASETS.map(d => `
    <article class="ds-card">
      <div class="ds-head">
        <h3>${d.name}</h3>
        <span class="ds-size">${d.size}</span>
      </div>
      <p style="font-size:0.83rem;color:#0f766e;font-weight:700;margin-bottom:6px;">📌 ${d.source}</p>
      <p>${d.desc}</p>
      <a class="ds-link" href="${githubUrl(d.path)}" target="_blank" rel="noopener">CSV 파일 보기 / 다운로드 →</a>
    </article>
  `).join('');
}

function renderFooterLinks() {
  const box = document.getElementById('footer-links');
  box.innerHTML = `
    <a href="https://github.com/${REPO.user}/${REPO.repo}" target="_blank" rel="noopener">GitHub 저장소</a>
    <a href="${githubUrl('pedagogy/theoretical-framework.md')}" target="_blank" rel="noopener">이론적 배경</a>
    <a href="${githubUrl('pedagogy/public-data-guide.md')}" target="_blank" rel="noopener">공공데이터 가이드</a>
    <button type="button" id="teacher-toggle" class="teacher-toggle" aria-pressed="${teacherMode}">${teacherMode ? '교사용 보기 끄기' : '교사용 보기'}</button>
  `;
  document.getElementById('teacher-toggle').addEventListener('click', () => {
    setTeacherMode(!teacherMode);
    document.getElementById('teacher-toggle').focus();
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderLesson(Number(btn.dataset.lesson));
  });
});

renderLesson(0);
renderDatasets();
renderFooterLinks();
