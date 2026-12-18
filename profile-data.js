// 아직 확인되지 않은 재학 기간, 학적 상태, 경력과 소식은 임의로 넣지 않습니다.
window.profileData = {
  nameKo: '양민서',
  nameEn: 'Yang Min-Seo',
  handle: 'minseoyang',
  status: 'AI Researcher',
  github: 'https://github.com/minseoyang',
  email: 'msyang@sju.ac.kr',
  portraitUrl: 'yang-min-seo.png',
  // PDF를 dist/cv.pdf에 추가한 뒤 'cv.pdf'로 변경합니다.
  cvUrl: null,
  cvFilename: 'CV.pdf',
  interests: [
    {
      id: 'agents',
      title: 'LLM Agents',
      description: '언어 모델의 추론·계획·도구 사용을 연결해 복잡한 연구 작업을 수행하는 에이전트를 연구합니다. 다중 에이전트의 역할 분담과 작업 특성에 맞는 워크플로 설계에 관심이 있습니다.',
      tags: ['LLM Agents', 'Multi-Agent Systems', 'Agentic Workflows']
    },
    {
      id: 'healthcare',
      title: 'Healthcare AI',
      description: '의료·헬스케어 연구를 지원하는 AI 시스템을 연구합니다. 코호트 연구 등에서 연구 질문을 연구 설계와 분석 실행으로 연결하는 과정에 LLM 에이전트를 활용하는 방법을 탐구합니다.',
      tags: ['Healthcare AI', 'Cohort Studies', 'Research Automation']
    },
    {
      id: 'privacy',
      title: 'Privacy-Aware AI',
      description: '민감한 데이터를 다루는 환경에서 AI 에이전트가 필요한 정보를 적절히 활용하는 방법에 관심이 있습니다. 데이터 접근 범위와 모델의 역할을 함께 고려하는 워크플로 설계를 탐구합니다.',
      tags: ['Data Privacy', 'Role-Aware Workflows', 'Local LLMs']
    }
  ],
  // news: [{ date: 'YYYY-MM-DD', title: '소식 제목', description: '짧은 내용', url: 'https://...' }]
  news: [
    {
      dateLabel: 'Accepted',
      category: '논문',
      title: 'AAAI Workshop W3PHIAI-27 논문 채택',
      description: 'Task-Aware Agentic Workflows for Privacy-Sensitive Cohort Study Automation'
    },
    {
      date: '2026-06-08',
      category: '특허',
      title: 'LLM을 활용한 코호트 연구 방법 및 장치 특허 출원',
      description: '「LLM을 이용하여, 코호트 연구를 수행하는 방법 및 장치」에 관한 국내 특허를 출원했습니다.'
    },
    {
      date: '2026-04-01',
      dateLabel: '2026.04.01~',
      category: '연구 과제',
      title: '창의자율과제 · LLM 기반 다중 에이전트 추론 연구 진행',
      description: '메타버스의 복잡한 의사결정 문제를 대상으로, Multi-Agent Debate(MAD)를 활용한 추론 구조를 연구하고 있습니다.'
    },
    {
      date: '2025-03-02',
      dateLabel: '2025.03.02~2025.12.10',
      category: '수상',
      title: 'MINDI · 캡스톤디자인 대회 수상',
      description: '음성·텍스트 분석 모델과 LLM 챗봇을 개발한 캡스톤 프로젝트로 학과 1등, 인제주 챌린지 장려상, 세종 U&I페스티벌 우수상을 수상했습니다.'
    },
    {
      date: '2025-10-04',
      category: '논문',
      title: '디지털 트윈의 LoD 인식을 위한 CvT 연구 · Electronics 게재',
      description: 'A Novel Convolutional Vision Transformer Network for Effective Level-of-Detail Awareness in Digital Twins',
      url: 'https://www.mdpi.com/2079-9292/14/19/3942'
    },
    {
      date: '2024-12-27',
      category: '수상',
      title: '수강 이수 조건 기반 추천 시스템 개발 · 해커톤 장려상',
      description: '사용자 기반 협업 필터링 AI 모델을 개발하고, 커리큘럼 설계 자동화와 졸업 요건 분석으로 확장할 수 있도록 구조를 설계했습니다.'
    },
    {
      date: '2024-09-10',
      category: '특허',
      title: '가상 센서의 신뢰도 향상을 위한 데이터 수집 방법 및 장치 특허 출원',
      description: '가상 센서의 신뢰도 향상을 위한 데이터 수집 방법 및 장치에 관한 국내 특허를 출원했습니다.'
    },
    {
      date: '2023-09-22',
      category: '수상',
      title: 'FocuStudy · 단과대 연합 학술제 수상',
      description: '얼굴·눈 상태와 자세를 실시간 분석해 집중 시간을 기록하는 웹 서비스의 AI 모델을 개발했습니다.'
    }
  ],
  // 논문별 권·호·논문 번호·발행일·출판사와 원문 링크를 추가할 수 있습니다.
  publications: [
    {
      title: 'Task-Aware Agentic Workflows for Privacy-Sensitive Cohort Study Automation',
      authors: ['Min-Seo Yang', 'Ha-Lim Jeon', 'Hyun-Suk Lee'],
      ownAuthorName: 'Min-Seo Yang',
      venue: 'AAAI Workshop W3PHIAI-27',
      status: 'Accepted',
      description: '의료 데이터를 로컬에 유지하면서 코호트 연구의 설계·전처리·분석을 연결하는 LLM 에이전트 워크플로를 연구합니다. 계획·코드 생성·오류 수정 에이전트가 협력하는 로컬 및 하이브리드 실행 구조를 설계했습니다.',
      figure: {
        src: 'cohort-agentic-workflow.png',
        alt: '코호트 연구의 전처리와 분석 단계에서 계획, 코드 생성, 오류 수정 에이전트가 협력하는 로컬 및 하이브리드 워크플로',
        caption: '코호트 연구 자동화를 위한 로컬·하이브리드 에이전트 워크플로',
        width: 1800,
        height: 863
      },
      links: [
        { label: '연구 데모', url: 'https://minseoyang.github.io/pravastatin-cohort-demo/#/intro' }
      ]
    },
    {
      title: 'A Novel Convolutional Vision Transformer Network for Effective Level-of-Detail Awareness in Digital Twins',
      authors: ['Min-Seo Yang', 'Ji-Wan Kim', 'Hyun-Suk Lee'],
      ownAuthorName: 'Min-Seo Yang',
      date: '2025-10-04',
      year: '2025',
      venue: 'Electronics',
      volume: '14',
      issue: '19',
      articleNumber: '3942',
      publisher: 'MDPI',
      description: '디지털 트윈에 필요한 세부 수준(LoD)에 맞춰 이미지를 계층적으로 인식하는 LCvT 모델을 제안합니다. 공유 CvT 백본과 LoD별 분기에서 중요한 패치를 정교하게 분석하고, 조기 종료로 불필요한 연산을 줄입니다.',
      figure: {
        src: 'lcvt-architecture.png',
        alt: '공유 CvT 백본의 세 단계와 LoD별 분기에서 패치 선택 및 분할을 수행하는 LCvT 네트워크 구조',
        caption: '공유 CvT 백본과 LoD별 분기로 구성한 LCvT 아키텍처',
        width: 1800,
        height: 1013
      },
      links: [
        { label: '원문 보기', url: 'https://www.mdpi.com/2079-9292/14/19/3942' },
        { label: 'DOI', url: 'https://doi.org/10.3390/electronics14193942' }
      ]
    }
  ],
  // 출원 정보와 등록 정보는 각 날짜·번호를 구분해 입력합니다.
  patents: [
    {
      title: 'LLM을 이용하여, 코호트 연구를 수행하는 방법 및 장치',
      status: '출원',
      applicationNumber: '10-2026-0103414',
      applicationDate: '2026-06-08',
      inventors: ['이현석', '양민서'],
      ownInventorName: '양민서'
    },
    {
      title: '가상 센서의 신뢰도 향상을 위한 데이터 수집 방법 및 장치',
      status: '등록',
      applicationNumber: '10-2024-0122978',
      applicationDate: '2024-09-10',
      inventors: ['이현석', '양민서', '박성호'],
      ownInventorName: '양민서'
    }
  ],
  researchProjects: [
    {
      title: 'LLM 기반 Multi-Agent Debate 추론 연구',
      program: '창의자율과제',
      status: '진행 중',
      date: '2026-04-01',
      dateLabel: '2026.04.01~',
      description: '메타버스의 복잡한 의사결정 문제를 대상으로, 여러 LLM 에이전트의 토론을 활용한 추론 구조를 연구합니다.'
    }
  ],
  // projects: [{ title: '프로젝트 이름', description: '짧은 설명', url: 'https://github.com/...' }]
  projects: []
};
