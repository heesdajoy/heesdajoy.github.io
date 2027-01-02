// Publications. 순서대로 메인 화면의 책 4권과 연결 (맨 위 책 = 첫 번째)
const PUBLICATIONS = {
  lead: '의료영상과 언어를 잇는 연구, 그리고 산학 프로젝트의 결과물.',

  me: ['Da-Hee Kim', '김다희'], // 저자 목록에서 강조할 이름

  items: [
    // 국제 학회
    {
      title:   'HiProS: A Hierarchical Prompt Selection for Stage-wise Vision–Language Alignment in Medical Image Segmentation',
      authors: 'Da-Hee Kim, Jongbin Chae, Seungyeon Lee, Dong-Gyu Lee',
      venue:   'MICCAI 2026 (International Conference on Medical Image Computing and Computer-Assisted Intervention)',
      type:    'International Conference',
      year:    '2026',
      summary: '임상 보고서의 Findings와 Impressions를 디코더 단계별로 나눠 배정하고, 각 단계에 필요한 텍스트 토큰만 골라 정렬하는 의료영상 분할 모델을 제안했습니다. MosMedData+에서 같은 백본의 기존 최고 모델보다 Dice 4.97%p, mIoU 10.79%p 높은 성능을 보였습니다.',
      project: 0, // 관련 프로젝트 번호 (0부터). 없으면 null
      links:   { pdf: '', code: '', bibtex: '' }
    },

    // 석사학위논문
    {
      title:   'Vision-Language Medical Image Segmentation Using Hierarchical Clinical Prompt Selection',
      authors: 'Da-Hee Kim',
      venue:   '경북대학교 대학원 인공지능학과 석사학위논문, 2026',
      type:    'Master\'s Thesis',
      year:    '2026',
      summary: 'HiProS 연구를 확장해 정리한 학위논문입니다. 계층적 임상 보고서 생성부터 단계별 토큰 선택과 융합까지의 전체 구조를 다루고, 텍스트 구성, 모듈, 보고서 생성 모델에 따른 성능 변화를 분석했습니다.',
      project: 0,
      links:   { pdf: '', code: '', bibtex: '' }
    },

    // 국내 학회 (2024 추계)
    {
      title:   'PHR을 활용한 Self-Care 및 응급상황 대응 통합 관리 시스템',
      authors: '서동혁, 김민희, 김나현, 김다희, 김동혁, 김현주, 고석주',
      venue:   '2024년 한국방송·미디어공학회 추계학술대회 (대학생 논문), pp. 291–293',
      type:    'Domestic Conference',
      year:    '2024',
      summary: '개인 건강 기록(PHR)을 일상의 자기돌봄과 응급의료에 함께 활용하는 통합 관리 시스템을 제안했습니다. 평소에는 AI 챗봇이 건강 조언을 제공하고, 응급 상황에서는 구급대와 의료진이 환자 정보를 바로 확인하는 구조입니다.',
      project: 2,
      links:   { pdf: '', code: '', bibtex: '' }
    },

    // 국내 학회 (2024 춘계)
    {
      title:   '규칙 기반 AI 챗봇을 활용한 역사 교육에 관한 연구',
      authors: '김동주, 김나현, 김다희, 김현주, 고석주',
      venue:   '한국정보처리학회 ASK 2024 학술발표대회 논문집 31권 1호, pp. 619–620',
      type:    'Domestic Conference',
      year:    '2024',
      summary: '대구·경북 지역사 교육을 위한 규칙 기반 챗봇의 구조를 제안했습니다. 질의응답 데이터를 Sentence-BERT로 임베딩하고 코사인 유사도로 가장 가까운 질문의 답을 돌려줘, 환각 없이 정확한 내용을 전달합니다.',
      project: 1,
      links:   { pdf: '', code: '', bibtex: '' }
    }
  ]
};
