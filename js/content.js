/* ==========================================================================
   content.js : 사이트에 보이는 내용은 이 파일만 고치면 됩니다.
   디자인은 css/style.css, 3D 장면과 동작은 js/main.js 에 있습니다.
   사진, 그림, CV 같은 파일은 assets/ 폴더에 넣습니다.
   ========================================================================== */

/* ---------- About ---------- */
const ABOUT = {
  lead: '인공지능학과에서 컴퓨터비전을 연구합니다.',
  // 소개 글: 무엇을 연구하는지 / 어떤 경험을 했는지 / 어떤 일을 찾는지
  bio: [
    '언어로 이미지의 영역을 찾아내는 segmentation과 vision-language 정렬을 연구합니다.',
    '어떤 경험을 했는지 한 문장으로 씁니다. 예: 산학 프로젝트 2건과 석사 연구를 수행했고, 논문 4편을 썼습니다.',
    '어떤 일을 찾고 있는지 한 문장으로 씁니다.'
  ],
  links: ['CV (PDF) ↓', 'Email', 'GitHub', 'Google Scholar'],
  // [학위와 학과, 학교와 기간, (선택) 지도교수]
  education: [
    ['M.S. 인공지능학과', 'OO대학교 · 20XX – 20XX', '지도교수 OOO'],
    ['B.S. OO학과', 'OO대학교 · 20XX – 20XX']
  ],
  interests: ['Segmentation', 'Vision–Language', 'Alignment', 'Multimodal'],
  skills: [
    ['주로 쓰는 것', '기술 1, 기술 2, 기술 3'],
    ['써본 것', '기술 4, 기술 5']
  ]
};

/* ---------- Projects ----------
   첫 번째 항목이 큰 대표 카드로 보입니다.
   folder 는 메인 화면의 모니터에 뜨는 폴더 이름입니다. (3개일 때 가장 보기 좋습니다)
   kind 는 'Research' 또는 'Industry' */
const PROJECTS = {
  lead: '직접 만들고 실험한 것들.',
  items: [
    { title: '석사 연구 프로젝트 제목',
      summary: '무엇을 제안했고 결과가 어땠는지 한 문장으로 씁니다. 예: 기준 모델 대비 mIoU +0.0.',
      folder: 'ms-research', kind: 'Research', period: '2025 – 2026',
      role: '1저자 · 연구 설계, 구현, 실험',
      tags: ['segmentation', 'vision-language', 'PyTorch'] },
    { title: '산학 프로젝트 제목 1',
      summary: '어떤 기업 과제를 어떻게 풀었는지 한 문장으로 씁니다.',
      folder: 'industry-1', kind: 'Industry', period: '2023',
      role: '팀 0명 · 맡은 역할',
      tags: ['키워드 1', '키워드 2'] },
    { title: '산학 프로젝트 제목 2',
      summary: '어떤 기업 과제를 어떻게 풀었는지 한 문장으로 씁니다.',
      folder: 'industry-2', kind: 'Industry', period: '2022',
      role: '팀 0명 · 맡은 역할',
      tags: ['키워드 1', '키워드 2'] }
  ]
};

// 프로젝트 상세 화면의 구역: [제목, 안내 문구, (선택) 'list' | 'fig' | 'table']
const PROJECT_DETAIL_GUIDE = [
  ['문제', '무엇이 어려웠고 왜 풀 가치가 있었는지 두세 문장으로 씁니다.'],
  ['내 기여', '직접 맡은 부분을 구분해서 씁니다. 팀 프로젝트라면 팀 인원과 내 역할을 함께 적습니다.', 'list'],
  ['방법', '핵심 아이디어 두세 문장과 구조도 하나를 넣습니다.', 'fig'],
  ['결과', '기준 모델과의 비교 표, 정성적 결과 그림, 실패 사례를 넣습니다.', 'table'],
  ['배운 점과 한계', '다시 한다면 무엇을 다르게 할지 씁니다.']
];

/* ---------- Publications ----------
   메인 화면의 책 4권과 순서대로 연결됩니다. (맨 위의 책 = 첫 번째 논문)
   project 는 "관련 프로젝트" 버튼이 여는 프로젝트 번호입니다. (PROJECTS.items 의 0, 1, 2) */
const PUBLICATIONS = {
  lead: '보는 것과 말하는 것을 정렬하는 연구.',
  me: 'Da-Hee Kim', // 저자 목록에서 밑줄로 강조할 이름
  items: [
    { title: '국제 학회 논문 제목', authors: 'Da-Hee Kim, 공저자, 지도교수',
      venue: '국제 학회 이름 (약칭), 20XX', type: 'International Conference', year: '20XX',
      summary: '석사 연구에서 무엇을 제안했고 무엇이 나아졌는지 한 문장으로 씁니다.', project: 0 },
    { title: '석사학위논문 제목', authors: 'Da-Hee Kim',
      venue: 'OO대학교 인공지능학과 석사학위논문, 20XX', type: "Master's Thesis", year: '20XX',
      summary: '학위논문 전체의 주제와 기여를 한 문장으로 씁니다.', project: 0 },
    { title: '국내 학회 논문 제목 1', authors: 'Da-Hee Kim, 공저자, 지도교수',
      venue: '국내 학회 이름, 20XX', type: 'Domestic Conference', year: '20XX',
      summary: '산학 프로젝트에서 얻은 결과를 한 문장으로 씁니다.', project: 1 },
    { title: '국내 학회 논문 제목 2', authors: 'Da-Hee Kim, 공저자, 지도교수',
      venue: '국내 학회 이름, 20XX', type: 'Domestic Conference', year: '20XX',
      summary: '산학 프로젝트에서 얻은 결과를 한 문장으로 씁니다.', project: 2 }
  ]
};

/* ---------- Experience ----------
   per: 기간, t: 이름, o: 소속이나 내역, d: (선택) 한 줄 설명
   proj: (선택) 관련 프로젝트 번호, sub: (선택) 아래에 붙는 강조 상자
   more: (선택) 눌러서 펼치는 내용. [항목 이름, 설명, (선택) 단계 목록] */
const AWARD_DETAIL = [
  ['대회 소개', '주최 기관, 주제, 참가 규모를 한두 문장으로 씁니다.'],
  ['아이디어', '무엇을 제안했는지 한두 문장으로 씁니다.'],
  ['과정', '팀 구성과 내 역할, 그리고 문제를 어떻게 정의하고 아이디어를 좁혔는지 씁니다.', ['문제 정의', '아이디어 도출', '검증', '발표']],
  ['자료', '발표 자료 · 현장 사진 · 상장']
];
const EXPERIENCE = {
  lead: '연구하고, 가르치고, 도전한 기록.',
  groups: [
    { g: 'Research', items: [
      { per: '20XX – 20XX', t: '석사과정 연구원', o: 'OO대학교 인공지능학과 · OO 연구실 (지도교수 OOO)',
        d: '연구 주제를 한 줄로 씁니다.', proj: 0,
        sub: { tag: '선정 과제', t: '연구장려금 과제 제목', o: '주관 기관 · 사업 정식 명칭 · 20XX',
               d: '제안한 연구 주제와 수행 내용을 한 줄로 씁니다.' } }
    ] },
    { g: 'Teaching', items: [
      { per: '20XX', t: '조교 (TA)', o: '과목 이름 · OO대학교', d: '맡은 일을 한 줄로 씁니다. 예: 실습 지도, 과제 채점.' },
      { per: '20XX', t: '멘토링', o: '프로그램 이름', d: '누구를 대상으로 무엇을 도왔는지 한 줄로 씁니다.' }
    ] },
    { g: 'Awards & Scholarships', items: [
      { per: '20XX', t: '아이디어톤 이름', o: '수상 내역 · 주최 기관', more: AWARD_DETAIL },
      { per: '20XX', t: '아이디어 대회 이름', o: '수상 내역 · 주최 기관', more: AWARD_DETAIL },
      { per: '20XX', t: '장학금 이름', o: '장학 재단 또는 기관' }
    ] },
    { g: 'Activities', items: [
      { per: '20XX', t: '대외활동 이름 1', o: '소속 · 역할', d: '한 일을 한 줄로 씁니다.' },
      { per: '20XX', t: '대외활동 이름 2', o: '소속 · 역할', d: '한 일을 한 줄로 씁니다.' }
    ] }
  ]
};

/* ---------- Contact ----------
   [이름, 보여줄 글자, 동작 표시]  동작 표시가 'copy' 인 항목에는 "주소 복사" 버튼이 붙습니다. */
const CONTACT = {
  lead: '컴퓨터비전, 멀티모달 분야의 연구, 엔지니어링 포지션을 찾고 있습니다.',
  items: [
    ['CV', 'PDF 내려받기', '↓'],
    ['Email', 'your.name@email.com', 'copy'],
    ['GitHub', 'github.com/your-id', '↗'],
    ['Google Scholar', '프로필 주소', '↗'],
    ['LinkedIn', 'linkedin.com/in/your-id', '↗']
  ]
};
