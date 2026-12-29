// Publications. 순서대로 메인 화면의 책 4권과 연결 (맨 위 책 = 첫 번째)
const PUBLICATIONS = {
  lead: '보는 것과 말하는 것을 정렬하는 연구.',

  me: 'Da-Hee Kim', // 저자 목록에서 강조할 이름

  items: [
    // 국제 학회
    {
      title:   '국제 학회 논문 제목',
      authors: 'Da-Hee Kim, 공저자, 지도교수',
      venue:   '국제 학회 이름 (약칭), 20XX',
      type:    'International Conference',
      year:    '20XX',
      summary: '석사 연구에서 무엇을 제안했고 무엇이 나아졌는지 한 문장으로 씁니다.',
      project: 0, // 관련 프로젝트 번호 (0부터). 없으면 null
      links:   { pdf: '', code: '', bibtex: '' }
    },

    // 석사학위논문
    {
      title:   '석사학위논문 제목',
      authors: 'Da-Hee Kim',
      venue:   'OO대학교 인공지능학과 석사학위논문, 20XX',
      type:    'Master\'s Thesis',
      year:    '20XX',
      summary: '학위논문 전체의 주제와 기여를 한 문장으로 씁니다.',
      project: 0,
      links:   { pdf: '', code: '', bibtex: '' }
    },

    // 국내 학회 1
    {
      title:   '국내 학회 논문 제목 1',
      authors: 'Da-Hee Kim, 공저자, 지도교수',
      venue:   '국내 학회 이름, 20XX',
      type:    'Domestic Conference',
      year:    '20XX',
      summary: '산학 프로젝트에서 얻은 결과를 한 문장으로 씁니다.',
      project: 1,
      links:   { pdf: '', code: '', bibtex: '' }
    },

    // 국내 학회 2
    {
      title:   '국내 학회 논문 제목 2',
      authors: 'Da-Hee Kim, 공저자, 지도교수',
      venue:   '국내 학회 이름, 20XX',
      type:    'Domestic Conference',
      year:    '20XX',
      summary: '산학 프로젝트에서 얻은 결과를 한 문장으로 씁니다.',
      project: 2,
      links:   { pdf: '', code: '', bibtex: '' }
    }
  ]
};
