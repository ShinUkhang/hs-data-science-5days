// GitHub Pages 배포 시 저장소 주소를 자동 감지하여 모든 Colab 및 GitHub 링크를 완성합니다.
// 로컬에서 미리 볼 때는 아래 기본값(shinukhang / hs-data-science-5days)을 사용합니다.
function detectRepoConfig() {
  let user = 'shinukhang';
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
    title: '데이터에게 질문하기 — 서울 기온 데이터와 알고리즘적 탐색',
    book: '모두의 데이터 분석 UNIT 01~03',
    principle: '문제 분해 · 상태 갱신 알고리즘(max/min) · 결측치 방어적 사고',
    python: 'csv.reader, list 인덱싱, for, if, float() 형변환',
    standard: '[12데과01-01], [12데과01-02], [12데과02-02]',
    studentNb: 'notebooks/student/01_기온데이터_알고리즘탐색_학생용.ipynb',
    teacherNb: 'notebooks/teacher/01_기온데이터_알고리즘탐색_정답.ipynb',
    lessonDoc: 'lessons/lesson-01-temperature-thinking.md',
    worksheetDoc: 'worksheets/01_사고력활동지_1차시_기온탐색.md',
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 5일치 기온에서 포스트잇 2장으로 최댓값 찾는 알고리즘 언어화' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): 문자열 vs 숫자 비교 실험, 결측치(ValueError) 체험 및 방어 코드' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 가장 추웠던 날, 최대 일교차, 1990년대 vs 최근 10년 폭염일수 비교' },
      { time: '정리 (10분)', desc: '결측치 4일의 의미와 데이터 한계 밝히기 + 생각하는 원리 1줄 기록' }
    ]
  },
  {
    num: '2차시 · 100분',
    title: '숫자를 그림으로 번역하기 — 내 생일의 기온 변화와 분포 시각화',
    book: '모두의 데이터 분석 UNIT 04~06',
    principle: '추상화와 시각적 인코딩(추세·분포·이상치) · y축 착시 경계',
    python: '빈 리스트 append(), 문자열 split("-"), 병렬 리스트, matplotlib',
    standard: '[12데과02-02], [12데과02-04]',
    studentNb: 'notebooks/student/02_내생일기온_시각화스토리_학생용.ipynb',
    teacherNb: 'notebooks/teacher/02_내생일기온_시각화스토리_정답.ipynb',
    lessonDoc: 'lessons/lesson-02-visualization-story.md',
    worksheetDoc: 'worksheets/02_사고력활동지_2차시_시각화해석.md',
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 연평균 15℃인 두 도시의 함정 + 질문 목적별 그래프 선택 퀴즈' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): split("-") 예측, Colab 한글 폰트 설정, 광복절 기온 추세 그리기' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 내 진짜 생일 36년 기온 그래프 + 1월 vs 8월 히스토그램 + 12개월 상자그림' },
      { time: '정리 (10분)', desc: 'plt.ylim 조작으로 보는 그래프 착시 실험 + 비판적 시각 문해력 토의' }
    ]
  },
  {
    num: '3차시 · 100분',
    title: '공정하게 비교하는 법 — 우리 동네 인구 구조와 정규화의 원리',
    book: '모두의 데이터 분석 UNIT 07~09',
    principle: '정규화(비율 %)와 공정한 비교 · 음수 변환 대칭 시각화',
    python: 'in 문자열 검색, 슬라이싱 [2:103], 음수 변환, 비율 계산',
    standard: '[12데과02-02], [12데과02-03]',
    studentNb: 'notebooks/student/03_우리동네_인구구조분석_학생용.ipynb',
    teacherNb: 'notebooks/teacher/03_우리동네_인구구조분석_정답.ipynb',
    lessonDoc: 'lessons/lesson-03-population-structure.md',
    worksheetDoc: 'worksheets/03_사고력활동지_3차시_인구비교.md',
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 동탄2동 vs 해남 현산면 70세 인구 착시 깨기(정규화 발상)' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): 슬라이싱 예측, 신림동·대치1동 남녀 항아리 그래프 탐색' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 절대값 비교의 실패 → 비율(%) 정규화 성공 + 우리 동네 창업 컨설팅 파이차트' },
      { time: '정리 (10분)', desc: '거주 인구 vs 주간 유동인구의 한계 토론 (4차시 지하철 데이터 예고)' }
    ]
  },
  {
    num: '4차시 · 100분',
    title: '혼돈 속에서 패턴 찾기 — 지하철 시간대별 데이터와 딕셔너리 집계',
    book: '모두의 데이터 분석 UNIT 11~12',
    principle: '패턴 인식(도시의 리듬) · 자료구조 선택(dict 집계) · 집계 단위의 중요성',
    python: 'dict 키-값 누적, range(4, 24), 짝/홀 인덱스 공식, 정렬',
    standard: '[12데과01-03], [12데과02-04]',
    studentNb: 'notebooks/student/04_지하철데이터_패턴찾기_학생용.ipynb',
    teacherNb: 'notebooks/teacher/04_지하철데이터_패턴찾기_정답.ipynb',
    lessonDoc: 'lessons/lesson-04-subway-patterns.md',
    worksheetDoc: 'worksheets/04_사고력활동지_4차시_지하철패턴.md',
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 승·하차 패턴만으로 강남·신림·홍대입구 추리 + 시간 인덱스 공식 찾기' },
      { time: '전개 1 (30분)', desc: 'PRIMM(P-R-I): 08시 승·하차 1위 역 탐색 및 서울 지하철 전체 출퇴근 피크 곡선' },
      { time: '전개 2 (35분)', desc: 'PRIMM(M-M): 환승역 dict 합산(여의도 2위 급상승!) + 나만의 역 유형 자동 분류기' },
      { time: '정리 (10분)', desc: '호선별 vs 역별 합산: 내 질문에 따라 집계 단위가 달라지는 원리 성찰' }
    ]
  },
  {
    num: '5차시 · 100분',
    title: '나만의 데이터 과학 프로젝트 — PPDAC 완주 & 왜 pandas를 쓸까?',
    book: '모두의 데이터 분석 UNIT 14~15 응용',
    principle: 'PPDAC 전 주기 완주 · 상관≠인과 & 데이터 윤리 · 추상화 계층(pandas 대조)',
    python: '1~4차시 종합(dict 그룹 평균·산점도) + pandas 3줄 비교',
    standard: '[12데과04-01], [12데과04-02], [12데과04-03]',
    studentNb: 'notebooks/student/05_미니프로젝트_PPDAC완주_학생용.ipynb',
    teacherNb: 'notebooks/teacher/05_미니프로젝트_PPDAC완주_정답.ipynb',
    lessonDoc: 'lessons/lesson-05-mini-project-and-beyond.md',
    worksheetDoc: 'worksheets/05_PPDAC_미니프로젝트_기획서_및_루브릭.md',
    timeline: [
      { time: '도입 (15분)', desc: '언플러그드: 상관관계 vs 인과관계 함정 퀴즈 + 나만의 PPDAC 프로젝트 가설 기획' },
      { time: '전개 1 (30분)', desc: '순수 파이썬 구현: 결측치 점검, 학년별 수면·스트레스 비교, 나만의 산점도 탐구' },
      { time: '전개 2 (20분)', desc: '3분 라이트닝 발표 & 동료 피드백 (근거 수치 + 분석 한계 밝히기)' },
      { time: '하이라이트 (25분)', desc: '순수 파이썬 20줄 vs pandas 3줄 직접 대조 → 추상화 계층의 깨달음과 종강 성찰' }
    ]
  }
];

const DATASETS = [
  {
    name: 'seoul_temp.csv',
    size: '교육용 시뮬레이션 · 13,149일',
    source: '참고 포맷: 기상청 기상자료개방포털 (data.kma.go.kr, 서울 108번)',
    desc: '기상청 서울 일별 기온 데이터 구조와 대표 극값(2018-08-01 39.6℃ 등)·계절 곡선을 바탕으로 제작한 교육용 시뮬레이션 데이터입니다. 모든 학생의 생일 분석과 결측치(5건) 학습이 가능합니다.',
    path: 'data/seoul_temp.csv'
  },
  {
    name: 'korea_population_2025.csv',
    size: '교육용 시뮬레이션 · 12개 지역',
    source: '참고 포맷: 행정안전부 주민등록 인구통계 (jumin.mois.go.kr)',
    desc: '행정안전부 1세 단위 남녀 인구통계 구조를 바탕으로 신림동·대치1동·동탄2동·해남 현산면 등 12개 지역의 인구 구조 특성을 모델링한 교육용 시뮬레이션 데이터입니다.',
    path: 'data/korea_population_2025.csv'
  },
  {
    name: 'seoul_subway_2025.csv',
    size: '교육용 시뮬레이션 · 29개 역-호선',
    source: '참고 포맷: 티머니 교통통계자료실 / 서울 열린데이터광장 (data.seoul.go.kr)',
    desc: '지하철 시간대별 승·하차 통계 구조를 바탕으로 주거지·업무지구·상권 리듬과 환승역 분리(강남·여의도 등)를 모델링한 교육용 시뮬레이션 데이터입니다.',
    path: 'data/seoul_subway_2025.csv'
  },
  {
    name: 'school_life_survey.csv',
    size: '교육용 가상 설문 · 120명',
    source: '출처: 5차시 PPDAC 미니 프로젝트용 자체 제작 가상 데이터',
    desc: '고등학생의 통학·수면·스마트폰·공부·운동·아침식사·스트레스·만족도 관계를 탐구할 수 있도록 제작한 교육용 가상 설문 데이터(결측치 3건 포함)입니다.',
    path: 'data/school_life_survey.csv'
  }
];

function renderLesson(index) {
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
        <a class="btn btn-teal" href="${colabUrl(l.teacherNb)}" target="_blank" rel="noopener">👨‍🏫 정답 Colab 열기</a>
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

    <div class="lp-links">
      <a href="${githubUrl(l.lessonDoc)}" target="_blank" rel="noopener">📄 교사용 상세 교안 보기 →</a>
      <a href="${githubUrl(l.worksheetDoc)}" target="_blank" rel="noopener">📝 학생용 사고력 활동지 보기 →</a>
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
  `;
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
