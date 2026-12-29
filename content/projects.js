// Projects. 첫 번째 항목이 대표 카드
const PROJECTS = {
  lead: '직접 만들고 실험한 것들.',

  items: [
    // 석사 연구
    {
      title:   '석사 연구 프로젝트 제목',
      summary: '무엇을 제안했고 결과가 어땠는지 한 문장으로 씁니다. 예: 기준 모델 대비 mIoU +0.0.',
      folder:  'ms-research', // 메인 화면 폴더 이름
      kind:    'Research',    // 'Research' | 'Industry'
      period:  '2025 – 2026',
      role:    '1저자 · 연구 설계, 구현, 실험',
      tags:    ['segmentation', 'vision-language', 'PyTorch'],
      image:   '', // 대표 그림 (16:9)
      links:   { code: '', demo: '', paper: '' },
      detail: {
        problem: '',
        contributions: ['', '', ''],
        method: '',
        methodImage: '', // 구조도
        results: '',
        table: { // 마지막 행 강조. 표가 없으면 null
          head: ['방법', '지표 1', '지표 2'],
          rows: [['Baseline', '00.0', '00.0'],
                 ['Ours',     '00.0', '00.0']]
        },
        resultImage: '', // 정성적 결과
        lessons: ''
      }
    },

    // 산학 프로젝트 1
    {
      title:   '산학 프로젝트 제목 1',
      summary: '어떤 기업 과제를 어떻게 풀었는지 한 문장으로 씁니다.',
      folder:  'industry-1',
      kind:    'Industry',
      period:  '2023',
      role:    '팀 0명 · 맡은 역할',
      tags:    ['키워드 1', '키워드 2'],
      image:   '',
      links:   { code: '', demo: '', paper: '' },
      detail: {
        problem: '',
        contributions: ['', '', ''],
        method: '',
        methodImage: '',
        results: '',
        table: null,
        resultImage: '',
        lessons: ''
      }
    },

    // 산학 프로젝트 2
    {
      title:   '산학 프로젝트 제목 2',
      summary: '어떤 기업 과제를 어떻게 풀었는지 한 문장으로 씁니다.',
      folder:  'industry-2',
      kind:    'Industry',
      period:  '2022',
      role:    '팀 0명 · 맡은 역할',
      tags:    ['키워드 1', '키워드 2'],
      image:   '',
      links:   { code: '', demo: '', paper: '' },
      detail: {
        problem: '',
        contributions: ['', '', ''],
        method: '',
        methodImage: '',
        results: '',
        table: null,
        resultImage: '',
        lessons: ''
      }
    }
  ]
};
