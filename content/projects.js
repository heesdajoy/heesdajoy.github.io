// Projects. 첫 번째 항목이 대표 카드
const PROJECTS = {
  lead: '석사 연구와 두 번의 산학 프로젝트.',

  items: [
    // 석사 연구
    {
      title:   'HiProS: 계층적 임상 프롬프트 선택 기반 의료영상 분할',
      summary: '임상 보고서의 Findings와 Impressions를 디코더 단계에 맞게 나눠 쓰는 vision-language 분할 모델입니다. QaTa-COV19에서 Dice 92.64%, MosMedData+에서 Dice 84.27%를 기록했습니다.',
      folder:  'hipros',      // 메인 화면 폴더 이름
      kind:    'Research',    // 'Research' | 'Industry'
      period:  '2025 – 2026',
      role:    '1저자 · 연구 설계, 구현, 실험',
      tags:    ['Vision–Language', 'Medical Segmentation', 'PyTorch'],
      image:   '', // 대표 그림 (16:9)
      links:   { code: '', demo: '', paper: '' },
      detail: {
        problem: '기존의 텍스트 기반 의료영상 분할은 하나의 텍스트 표현을 모든 디코더 단계에 똑같이 넣습니다. 그런데 디코더의 낮은 단계는 병변의 세밀한 형태를, 높은 단계는 전체 맥락을 다룹니다. 병변의 위치와 형태를 적은 Findings와 진단을 요약한 Impressions가 구분 없이 섞이면, 각 단계의 시각 특징과 정확히 맞물리지 못합니다.',
        contributions: [
          '임상 보고서의 계층 구조(Findings, Impressions)를 디코더 단계의 추상화 수준에 맞춰 배정하는 구조 제안',
          '단계마다 시각 특징과 관련 있는 텍스트 토큰만 남기는 Stage-wise Prompt Selector(SPS) 설계',
          '선택된 토큰을 다중 스케일 시각 특징과 정렬하고 융합하는 Fusion-Alignment Module(FAM) 설계',
          '의료 VLM으로 구조화된 보고서를 자동 생성해, 전문가가 작성한 보고서에 대한 의존도를 낮춤'
        ],
        method: 'MiniGPT-Med가 입력 영상만 보고 Findings와 Impressions를 생성합니다. 텍스트는 BioClinicalBERT로, 영상은 ConvNeXt-Tiny로 인코딩한 뒤, 디코더 네 단계 중 가장 추상적인 단계에는 Impressions를, 나머지 단계에는 Findings를 배정합니다. SPS는 각 단계의 시각 특징과 토큰 사이의 코사인 유사도를 계산하고 학습 가능한 임계값으로 토큰을 걸러냅니다. FAM은 남은 토큰을 cross-attention과 skip connection으로 시각 특징에 융합합니다.',
        methodImage: '', // 구조도
        results: '흉부 X-ray(QaTa-COV19)와 흉부 CT(MosMedData+) 두 데이터셋에서 비교 모델 가운데 가장 높은 성능을 보였습니다. 특히 병변이 작고 넓게 퍼진 MosMedData+에서 같은 백본을 쓰는 FMISeg보다 Dice 4.97%p, mIoU 10.79%p 높았습니다. Findings와 Impressions의 배정을 서로 바꾸면 성능이 떨어져, 텍스트의 계층과 디코더 단계를 맞추는 것이 핵심임을 확인했습니다.',
        table: { // 마지막 행 강조. 표가 없으면 null
          head: ['방법', 'QaTa Dice', 'QaTa mIoU', 'MosMed Dice', 'MosMed mIoU'],
          rows: [['LViT (TMI 2023)',      '83.66', '75.11', '74.57', '61.33'],
                 ['TGCAM (MICCAI 2024)',  '90.60', '82.81', '77.82', '63.69'],
                 ['FMISeg (MICCAI 2025)', '91.21', '83.84', '79.30', '65.71'],
                 ['HiProS (Ours)',        '92.64', '87.10', '84.27', '76.50']]
        },
        resultImage: '', // 정성적 결과
        lessons: '2D 영상에서만 검증했습니다. 3D 의료영상으로 확장하고, 계층적 텍스트 표현을 더 정교하게 만드는 것이 남은 과제입니다.'
      }
    },

    // 산학 프로젝트 1
    {
      title:   '규칙 기반 AI 챗봇을 활용한 지역사 교육',
      summary: '대구·경북 지역사 교육을 위해, 미리 구축한 질의응답에서 가장 가까운 답을 찾아 주는 규칙 기반 챗봇의 구조를 설계했습니다.',
      folder:  'history-chatbot',
      kind:    'Industry',
      period:  '2024',
      role:    '㈜모티버 산학협력 · 학부생 4명 팀',
      tags:    ['Chatbot', 'Sentence-BERT', 'NLP'],
      image:   '',
      links:   { code: '', demo: '', paper: '' },
      detail: {
        problem: '대구·경북 지역의 지역사 교육에서는 수정된 정보가 반영되지 않은 교재를 쓰거나, 유적지에 대한 믿을 만한 정보를 얻기 어려운 문제가 있었습니다. LLM 기반 챗봇은 환각 때문에 교육용으로 쓰기 어려워, 정확한 답만 돌려주는 학습 보조 도구가 필요했습니다.',
        contributions: ['', '', ''],
        method: '역사 자료로 질의응답 데이터를 만들고 의도(Intent)별로 분류했습니다. 질문들을 Sentence-BERT 계열 모델(ko-sroberta-multitask)로 미리 임베딩해 두고, 사용자의 질문도 같은 모델로 임베딩한 뒤 코사인 유사도가 높은 상위 N개의 질의응답을 돌려줍니다. 역사 데이터는 대구 역사 연구교사회의 자문을 받아 확보했습니다.',
        methodImage: '',
        results: '데이터 구축, 임베딩, 검색과 반환의 3단계로 이루어진 챗봇 구조를 제시했습니다. 실제 유적지를 구현한 메타버스와 연동하는 것을 전제로 설계했고, 결과를 ASK 2024 학술발표대회에서 발표했습니다.',
        table: null,
        resultImage: '',
        lessons: '질문의 의도가 이미 분류되어 들어온다고 가정했습니다. 실제 서비스에 쓰려면 의도 분류기를 더해야 합니다.'
      }
    },

    // 산학 프로젝트 2
    {
      title:   'PHR 기반 Self-Care 및 응급상황 대응 통합 관리 시스템',
      summary: '개인 건강 기록(PHR)을 평소의 자기돌봄과 응급의료 현장에서 함께 활용하는 통합 관리 시스템을 설계했습니다.',
      folder:  'phr-care',
      kind:    'Industry',
      period:  '2024',
      role:    '㈜신라시스템 산학협력 · 학부생 5명 팀',
      tags:    ['Healthcare', 'PHR', 'AI Chatbot'],
      image:   '',
      links:   { code: '', demo: '', paper: '' },
      detail: {
        problem: '국내에도 PHR 서비스가 운영되고 있지만, 이용자가 내용을 이해하고 활용하기 어렵고 응급의료와의 연계가 부족합니다. 특히 환자가 의식이 없거나 자신의 상태를 설명하지 못하면 의료진의 처치가 늦어집니다.',
        contributions: ['', '', ''],
        method: '평소에는 질병명, 투약, 수술 이력 같은 필수 정보만 이해하기 쉽게 보여주고, PHR과 연동된 AI 챗봇이 자기돌봄에 필요한 조언을 제공합니다. 응급 상황에서는 환자가 미리 동의한 범위의 PHR을 휴대전화의 긴급 의료정보 화면으로 공유해, 구급대와 병원 의료진이 과거력을 바로 확인하도록 설계했습니다.',
        methodImage: '',
        results: '평상시와 응급 상황을 함께 다루는 시스템 구조를 제안했고, 결과를 2024년 한국방송·미디어공학회 추계학술대회에서 발표했습니다.',
        table: null,
        resultImage: '',
        lessons: 'PHR을 병원의 EMR에 바로 반영하려면 EMR 표준화가 먼저 필요합니다. FHIR 기반 표준화와 연동 알고리즘, 환자 동의와 보안 정책이 남은 과제입니다.'
      }
    }
  ]
};
