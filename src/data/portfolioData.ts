import type {
  ArchiveCategory,
  DeepDiveItem,
  EngineeringNote,
  ProfileData,
  ProjectItem,
  SectionNavItem,
  TechStackRow,
} from '../types/portfolio';

export const SECTION_NAV: SectionNavItem[] = [
  { id: 'overview', label: 'Overview & Stack', shortLabel: 'Overview' },
  { id: 'core-projects', label: 'Core Server & Network Projects', shortLabel: 'Core Projects' },
  { id: 'deep-dive', label: 'Architecture Deep Dive', shortLabel: 'Deep Dive' },
  { id: 'additional-projects', label: 'Additional Projects & Automation', shortLabel: 'Additional' },
];

export const ARCHIVE_FILTERS: { id: ArchiveCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'award', label: '수상' },
  { id: 'devops', label: 'DevOps·자동화' },
  { id: 'pipeline', label: '파이프라인' },
  { id: 'audio', label: 'Audio·TA' },
];

export const PROFILE: ProfileData = {
  name: '정호준',
  handle: 'HighCaffeine',
  role: 'C++ Game Server Programmer',
  statusBadge: 'AVAILABLE FOR NEW GRAD',
  positioning: '데이터 무결성과 비동기 성능 최적화를 설계하는 C++ 게임 서버 프로그래머',
  githubUrl: 'https://github.com/HighCaffeine',
  email: 'ghwns9099@naver.com',
  // 추후 노션 공개 URL을 채우면 사이드바 버튼이 즉시 표시됩니다.
  // 예: https://gigantic-end-0f0.notion.site/42663b92a03c81548d9ff343c640a798
  notionUrl: '',
  awards: [
    {
      title: '네오위즈 졸업작품 전시회',
      prize: '「Creative상」 수상',
      date: '2026',
      project: 'Monster Hair Salon',
    },
    {
      title: '청강문화산업대학교 & 스마일게이트 산학 협업 샌드박스 게임 개발 프로젝트',
      prize: '「창의상」 수상',
      date: '2025.07',
    },
  ],
  education: [
    '청강문화산업대학교 게임콘텐츠스쿨 게임전공 (2022.02 ~ 2027.02 졸업 예정)',
    '부산남일고등학교 졸업',
    '병역필',
  ],
};

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'why-full-pipeline',
    label: 'ENGINEERING PHILOSOPHY',
    title: '왜 서버·클라이언트·사운드를 모두 다루었는가?',
    lead: '주력은 C++ 비동기 게임 서버와 데이터 무결성 설계입니다. 서비스 병목을 끝까지 직접 검증하고 해결하기 위해 인접 영역까지 역량을 넓혔습니다.',
    bullets: [
      {
        keyword: '서버 동기화 끝단 검증',
        text: 'UNIX 타임스탬프 기반 RTT 보정과 상태 동기화 품질을 클라이언트 단까지 직접 프로파일링하기 위해 Unity 코어를 구현했습니다.',
      },
      {
        keyword: '멀티스레드 병렬 최적화',
        text: '실시간 고부하 연산 병목을 AsyncGPUReadback과 Job System·Burst 병렬 파이프라인으로 직접 돌파했습니다.',
      },
      {
        keyword: '팀 병목 해소 (DevOps · Audio)',
        text: '제작 공백과 반복 운영 업무를 Docker/Azure CI·CD, 자동화 봇, FMOD 오디오 아키텍처로 시스템화했습니다.',
      },
    ],
  },
  {
    id: 'experience-transfer',
    label: 'EXPERIENCE TRANSFER · BREAKTHROUGH',
    title: '경험의 확장과 기술적 돌파 (Experience Transfer)',
    lead: '선행 경험에서 검증한 자동화 구조와 시행착오의 오답노트를 다음 프로젝트의 핵심 아키텍처와 성능 돌파로 확장해 왔습니다.',
    bullets: [
      {
        keyword: '군 복무(Batch·XML 자동화) → 대량 PC 프로비저닝',
        text: '군 복무 중 다룬 배치 스크립트·XML 자동화 경험을 발전시켜 config.txt 모듈화 기반 강의실 대량 PC 설치 유틸리티를 단독 개발했습니다(설치 누락 0건).',
      },
      {
        keyword: 'Wak Ent. Story(시트 파이프라인) → 출퇴근부 GAS 무결성',
        text: '기획·개발 Google Sheets 이원화 경험에서 확장해, 셀 권한 제어와 Google Apps Script 서버 시간 동기화로 출퇴근부 조작 리스크를 원천 차단했습니다.',
      },
      {
        keyword: 'Wak Ent. Story(유사도 R&D) → Coloring Nightmare(병렬화)',
        text: '코사인 유사도 단일 스레드 한계를 오답노트로 정리해 후속작에서 자카드 채택과 AsyncGPUReadback + Job System/Burst 병렬 최적화로 돌파했습니다.',
      },
    ],
  },
];

export const TECH_STACKS: TechStackRow[] = [
  {
    category: 'Server & Network (Core)',
    badge: 'PRIMARY',
    items: [
      {
        name: 'C / C++',
        evidence:
          'Windows IOCP 논블로킹 서버, TCP/UDP Socket, Circular Buffer 패킷 분절·병합 처리, Protobuf IDL, RapidJSON 1만 건 벤치마크 채택, spdlog (일자별 로그 로테이션)',
      },
      {
        name: 'Redis',
        evidence:
          '60초 TTL 일회성 인증 토큰 2차 검증(mt19937 · 허가 즉시 삭제), MULTI/EXEC 트랜잭션 기반 아이템 거래 원자성(ACID) 보장',
      },
      {
        name: 'Docker · Azure · CI/CD',
        evidence:
          'Windows NanoServer 멀티 컨테이너(docker-compose), GitHub Actions & PowerShell 원클릭 배포, Ubuntu Linux 24시간 상시 프로세스 운영',
      },
      {
        name: 'spdlog · Sentry · Webhook BTS',
        evidence:
          'spdlog 일자별 서버 로그 자동 분할·적재(로그 로테이션), Sentry 예외·크래시 수집 및 docker inspect + 최신 로그(Tail 15줄) Slack/Discord Webhook 실시간 알림 연동',
      },
    ],
  },
  {
    category: 'Game Engine',
    badge: 'CLIENT & PARALLEL',
    items: [
      {
        name: 'Unity (C#)',
        evidence:
          'Job System · Burst Compiler · NativeArray · AsyncGPUReadback 멀티스레드 병렬 최적화, Custom Editor 생산성 툴 개발',
      },
      {
        name: 'URP Shader · Lighting · Stencil',
        evidence:
          'URP Render Asset 스텐실 버퍼 아웃라인, M_LitRawImage_URP·SpriteSkewShadow·WorldFogObject 커스텀 셰이더, MaterialPropertyBlock 및 TimeOfDay 2.5D 라이팅 파이프라인',
      },
    ],
  },
  {
    category: 'Audio & Automation Pipeline',
    badge: 'EXTENDED',
    items: [
      {
        name: 'FMOD Studio · Wwise · Cakewalk',
        evidence:
          '5대 카테고리 SFX 제작 및 DAW 믹싱·마스터링, 5종 SoundDataSO·4채널 VCA·스냅샷 덕킹, 한글 연음·억양 기반 대사 보이스 생성기 구현, Wwise RTPC·SoundBank·3D Spatialization 이해',
      },
      {
        name: 'Python · Discord API · GAS',
        evidence:
          'Ubuntu 24시간 실습실 자동 예약 봇 구축, Google Apps Script 서버 시간 동기화 및 셀 권한 제어를 통한 출퇴근부 무결성 확보',
      },
      {
        name: 'Batch · PowerShell',
        evidence:
          'config.txt 모듈화 기반 강의실 대량 PC 자동 프로비저닝(설치 누락 0건), docker inspect + spdlog Webhook 크래시 감시 자동화',
      },
    ],
  },
];

export const CORE_PROJECTS: ProjectItem[] = [
  {
    id: 'project-run',
    category: 'core',
    categoryLabel: 'Distributed C++ Server',
    isRepresentative: true,
    title: 'Project Run',
    subtitle: '로비-게임 분산 C++ IOCP 멀티플레이 서버 및 Azure CI/CD 인프라 구축',
    period: '2026.02 ~ 2026.06',
    status: '완료',
    role: 'TD / 네트워크 및 서버 총괄',
    tags: ['C++ IOCP', 'Redis', 'RapidJSON', 'Docker · Azure', 'Unity URP'],
    oneLiner:
      '2인 실시간 협동 탈출 액션 게임의 로비-게임 분산 C++ IOCP 서버와 무중단 Azure CI/CD 인프라를 총괄 설계·구현한 대표 프로젝트입니다.',
    keyBullets: [
      {
        keyword: '동적 분산 로비 & 2차 토큰 인증',
        text: '전용 PC 중앙 로비·DNS를 구축하고 게임 서버 포화 시 신규 인스턴스를 동적 할당했으며, Redis 60초 TTL(mt19937 · 허가 즉시 삭제)로 우회 접속을 차단했습니다.',
      },
      {
        keyword: '원형 버퍼 RTT 최적화 & 파서 벤치마크',
        text: '고정 원형 버퍼로 TCP 패킷 분절·병합 및 힙 할당 병목을 제거해 RTT 14ms / Offset -6ms 동기화를 달성했고, 1만 건 벤치마크로 RapidJSON을 최종 채택했습니다.',
      },
      {
        keyword: 'CI/CD · Observability & 클라이언트 툴',
        text: 'Windows NanoServer Docker·Azure 배포, spdlog 일자별 로깅·Sentry/Webhook BTS, NavMesh 핫스왑 및 URP 스텐실·맵 에디터 툴을 완성했습니다.',
      },
    ],
    summary:
      '2인 실시간 협동 탈출 액션 게임의 분산 멀티플레이 서버와 라이브 운영 인프라를 총괄 설계·구현한 대표 프로젝트입니다. 전용 PC에 중앙 로비 서버와 DNS를 구축해 게임 서버 포화 시 신규 인스턴스를 동적 할당하는 분산 구조를 만들었습니다. 또한 원형 버퍼 기반 TCP 패킷 최적화, Redis 60초 TTL 일회성 토큰 2차 검증, UNIX 타임스탬프 기반 RTT/Offset 보정 및 데드레커닝을 구현했습니다.',
    metrics: ['RTT 14ms · Offset -6ms', 'Redis 60초 TTL 2차 검증', '1만 건 RapidJSON 벤치마크'],
    previewVariant: 'project-run',
    thumbnail: 'images/project-run-toon-result.webp',
    githubUrl: 'https://github.com/HighCaffeine/ProjectRun',
    extraGithubUrls: [
      { label: 'Server Repo', url: 'https://github.com/HighCaffeine/ProjectRunServer' },
    ],
    youtubeUrl: 'https://youtu.be/6oY7_JEU9KQ',
    notionUrl: '',
    details: {
      overview: [
        '2인 실시간 협동 탈출 액션 게임(청강문화산업대학교 졸업작품 1학기)의 분산 서버 아키텍처, 네트워크 동기화, 클라우드 배포 파이프라인 및 클라이언트 코어 툴을 총괄 설계·구현했습니다.',
        '전용 PC에 중앙 로비 서버와 DNS를 구축해 하드코딩 IP 종속성을 제거했습니다. 게임 서버 수용량이 포화되면 신규 게임 서버 인스턴스를 동적으로 할당해 접속을 이어주는 로비 분배 로직도 구현했습니다.',
      ],
      techRationale: [
        {
          name: 'C++ & Windows IOCP',
          reason: '실시간 멀티플레이 패킷을 스레드 블로킹 없이 논블로킹 비동기 I/O로 처리해 지연 편차를 최소화하기 위해 채택했습니다.',
        },
        {
          name: 'RapidJSON (vs nlohmann/json 1만 건 벤치마크)',
          reason: '인게임 기믹·맵 데이터 로딩 시 틱 레이트 저하를 막기 위해 임의 데이터 1만 건 파싱 벤치마크를 진행했습니다. 비교 결과 속도와 메모리 할당 효율이 압도적으로 앞선 RapidJSON을 최종 채택했습니다.',
        },
        {
          name: 'Redis (60초 TTL 일회성 토큰)',
          reason: '로비-게임 분산 서버 간 2차 세션 검증 시 디스크 I/O 없이 고속으로 조회하기 위해 도입했습니다. mt19937 난수 토큰을 60초 TTL로 관리하고, 검증을 통과하는 즉시 삭제해 재사용을 막았습니다.',
        },
        {
          name: 'Docker (Windows NanoServer) & Azure / GitHub Actions',
          reason: '로컬과 클라우드 간 C++ 런타임·DLL(Sentry, RecastNavigation) 종속성 차이를 없애고, Redis와 멀티 컨테이너 자동 배포 파이프라인을 구축하기 위해 채택했습니다.',
        },
        {
          name: 'spdlog · Sentry · Slack/Discord Webhook (Observability & BTS)',
          reason: '장기 가동 서버에서 단일 로그 파일이 비대해지는 것을 막기 위해 spdlog 일자별 로그 로테이션을 적용했습니다. 크래시가 발생하면 Sentry 예외 수집과 최신 로그(Tail 15줄) Webhook 알림이 함께 동작해 즉시 원인을 역추적할 수 있습니다.',
        },
      ],
      architecture: [
        '로비-게임 분산 서버: 전용 PC 중앙 로비 서버 + DNS 라우팅 + 기존 게임 서버 포화 시 신규 게임 서버 인스턴스 동적 할당 및 접속 인계',
        '원형 버퍼(Circular Buffer) 패킷 엔진: TCP 스트림 분절(Fragmentation)·병합(Coalescing)을 고정 버퍼 재사용으로 조립·처리해 동적 메모리 할당 제거',
        '2차 세션 무결성 검증: 로비 승인 시 mt19937 기반 난수 토큰을 Redis에 SETEX(60초 TTL) 저장 → 게임 서버 진입 시 검증 후 즉시 DEL 소비, 미인증 세션 강제 종료',
        {
          text: 'UNIX 타임스탬프 동기화: 패킷 절대 시각 기반 RTT(14ms) / Offset(-6ms) 계측 및 클라이언트 보간·데드레커닝 적용',
          images: [
            {
              src: 'images/project-run-timesync.webp',
              caption: '로비→게임 서버 핸드오버 토큰 및 TimeSync 실측 로그 (RTT 14ms, Offset -6ms)',
            },
          ],
        },
        '로깅 및 장애 트래킹(Observability): spdlog 일자별 서버 로그 분할·적재 → 크래시 시 Sentry 예외 수집 및 docker inspect + 최신 로그(Tail 15줄) Slack/Discord Webhook 실시간 알림 연동',
        {
          text: 'DevOps CI/CD & 핫스왑 자동화: CMake POST_BUILD + PowerShell + GitHub Actions 원클릭 배포, docker cp 기반 무재빌드 런타임 NavMesh 핫스왑',
          images: [
            {
              src: 'images/project-run-cicd.webp',
              caption: 'GitHub Actions Server CI/CD & Docker Push 파이프라인 및 DLL 종속성 해결 이력',
            },
          ],
        },
        {
          text: '클라이언트 코어/그래픽스: 인게임 맵 에디터 툴, URP Render Asset 스텐실 아웃라인, 툰 쉐이더, 갓레이 최적화',
          images: [
            {
              src: 'images/project-run-editor.webp',
              caption: 'Unity 커스텀 기믹 배치 팔레트 및 MapEditorTool 생산성 툴',
            },
            {
              src: 'images/project-run-toon-result.webp',
              caption: 'URP 툰 쉐이더 및 스텐실 아웃라인 인게임 적용 결과',
            },
            {
              src: 'images/project-run-stencil-urp.webp',
              caption: 'URP Render Objects 스텐실 버퍼 아웃라인 설정',
            },
            {
              src: 'images/project-run-toonshader.webp',
              caption: 'ToonShader_Ver3 URP Shader Graph',
            },
            {
              src: 'images/project-run-godray.webp',
              caption: 'GodRay URP Shader Graph (Simple Noise · Fresnel · Depth Fade)',
            },
          ],
        },
      ],
      troubleshooting: [
        {
          title: 'TCP 패킷 분절·병합 및 메모리 할당 오버헤드로 인한 RTT 폭증 해결',
          problem: '멀티플레이 테스트 중 RTT가 계속 누적되며 실시간 조작이 불가능할 정도로 서버 지연이 커졌습니다.',
          cause: '초기에는 GC·힙 할당을 의심했으나 실무자 피드백과 송수신 로그를 대조한 결과, 서버-클라이언트 간 패킷 처리 단위 불일치와 수신부의 반복 할당·복사가 핵심 병목임을 확인했습니다.',
          solution: '고정 크기 원형 버퍼(Circular Buffer)를 도입해 버퍼 메모리를 재사용하고, TCP 스트림 내 분절·병합된 패킷을 경계 단위로 일괄 조립·디스패치하도록 전면 리팩토링했습니다.',
          result: '불필요한 동적 메모리 할당을 제거해 RTT 누적 병목을 해소했고, 저수준 자료구조 기반 메모리 재사용이 실시간 서버 지연에 미치는 영향을 직접 검증했습니다.',
        },
        {
          title: '분산 로비-게임 서버 우회 접속 차단 및 지터링 보정',
          problem: '패킷을 변조해 로비를 우회하고 게임 룸에 무단 침입할 수 있는 취약점과, 지연 구간에서 캐릭터 위치가 끊기는 지터링 현상이 확인되었습니다.',
          cause: '게임 서버 진입 시 로비 인가 이력을 저지연으로 교차 검증할 토큰 계층이 없었고, 단순 좌표 덮어쓰기로는 프레임·지연 편차를 흡수할 수 없었습니다.',
          solution: 'Redis 60초 TTL 일회성 토큰(mt19937 난수·허가 즉시 삭제) 2차 인증을 도입하고, UNIX 타임스탬프 기반 RTT(14ms)/Offset(-6ms) 산출 및 데드레커닝 보간을 적용했습니다.',
          result: '입장 지연 없이 무단 접속을 원천 차단했고, 지연이 변동되는 환경에서도 부드러운 이동 동기화 품질을 확보했습니다.',
        },
        {
          title: 'Azure 수동 배포 누락·크래시 인지 지연 해소(일자별 로깅·BTS 구축) 및 맵 핫스왑 자동화',
          problem: 'C++ 바이너리·의존 DLL·NavMesh를 수동 배포하면서 파일 누락이 잦았고, 장기 가동 시 단일 로그 비대화·원격 크래시 파악 지연 문제가 겹쳤습니다. 맵을 수정할 때마다 도커 이미지를 통째로 재빌드해야 하는 비효율도 있었습니다.',
          cause: '빌드·배포 자동화, 일자별 로그 분리·예외 수집·실시간 알림(Observability/BTS), 맵 데이터 갱신 파이프라인이 체계화되어 있지 않았습니다.',
          solution: 'CMake POST_BUILD + PowerShell + GitHub Actions 원클릭 CI/CD와 docker cp 기반 NavMesh 핫스왑을 구축했습니다. 이어 spdlog 일자별 로그를 분리하고 크래시 직전 로그(Tail 15줄)를 Sentry 및 Slack/Discord Webhook BTS와 연동했습니다.',
          result: '배포 소요 시간을 초 단위로 줄이고 날짜별 장애 이력 추적성을 확보했습니다. 원격 서버에 직접 접속하지 않아도 Webhook 알림과 크래시 직전 로그(15줄)만으로 즉시 원인을 파악할 수 있게 되었습니다.',
        },
      ],
    },
  },
  {
    id: 'item-trade-server',
    category: 'core',
    categoryLabel: 'Authoritative C++ Server',
    title: '온라인 아이템 거래 서버',
    subtitle: 'Deque 메모리 사전 시뮬레이션 & Redis MULTI/EXEC 기반 ACID 거래 서버',
    period: '2025.08 ~ 2025.12',
    status: '완료',
    role: '서버 프로그래머 / 거래 파이프라인 설계',
    tags: ['C++ IOCP', 'TCP/IP', 'Redis MULTI/EXEC', 'STL Deque'],
    oneLiner:
      '아이템 복사·증발 및 패킷 변조 어뷰징을 원천 차단하기 위해 메모리 사전 시뮬레이션과 트랜잭션 원자성을 결합한 권위형 거래 서버입니다.',
    keyBullets: [
      {
        keyword: 'IOCP/TCP 권위형 상태 통제',
        text: '클라이언트의 거래 요청과 확정(Confirm) 패킷을 신뢰하지 않고 서버가 모든 소유권·상태 전이를 직접 검증·통제했습니다.',
      },
      {
        keyword: 'Deque 메모리 사전 시뮬레이션',
        text: '양측 확정 시 DB 쓰기에 앞서 서버 메모리 Deque로 교환 후 인벤토리 여유 슬롯을 시뮬레이션해 부족 시 DB 접근 전에 즉시 차단했습니다.',
      },
      {
        keyword: 'Redis MULTI/EXEC ACID 커밋',
        text: '사전 검증을 통과한 거래만 단일 트랜잭션 블록으로 일괄 실행해 장애·지연 상황의 부분 갱신과 아이템 복사를 방지했습니다.',
      },
    ],
    summary:
      '온라인 게임 경제 시스템에서 치명적인 아이템 복사·증발 및 패킷 변조 어뷰징을 원천 차단하기 위해 설계·구현한 권위형 거래 서버입니다. 양측 확정 시 DB 접근 전 Deque 기반 서버 메모리 인벤토리 사전 시뮬레이션과 Redis MULTI/EXEC 단일 트랜잭션을 적용했습니다.',
    metrics: ['DB 접근 전 100% 사전 차단', 'Redis MULTI/EXEC 원자성', '권위형 IOCP 거래 제어'],
    previewVariant: 'item-trade',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/CKOnlineGameProgramming',
    youtubeUrl: 'https://youtu.be/eQ0fqWbNnHA',
    notionUrl: '',
    details: {
      overview: [
        '다수 플레이어가 동시에 아이템을 교환하는 환경에서 패킷 변조, 인벤토리 초과 증발, 서버 장애 시 부분 갱신(아이템 복사)을 원천 차단하는 권위형 거래 파이프라인을 단독 설계·구현했습니다.',
      ],
      techRationale: [
        {
          name: 'C++ IOCP & TCP/IP',
          reason: '동시 다발적 거래 패킷을 스레드 블로킹 없이 비동기 처리하면서도 거래 상태 전이의 순서와 전달 신뢰성을 보장하기 위해 채택했습니다.',
        },
        {
          name: 'C++ STL Deque 메모리 시뮬레이션',
          reason: 'DB 쓰기 전에 서버 메모리에서 양측 인벤토리 교환 결과를 고속 시뮬레이션해 롤백 비용 없이 슬롯 부족·비정상 조합을 사전 차단하기 위해 적용했습니다.',
        },
        {
          name: 'Redis MULTI / EXEC Transaction',
          reason: '인메모리 DB의 빠른 응답성을 유지하면서도 두 계정의 차감·지급 명령을 하나의 원자적 실행 단위로 묶어 ACID 무결성을 보장하기 위해 채택했습니다.',
        },
      ],
      architecture: [
        '권위형 거래 상태 머신: 클라이언트의 요청·확정(Confirm) 패킷만 수신하고 모든 소유권 검증과 상태 전이는 서버가 통제',
        '2단계 방어선 (1차 메모리 검증): Redis에서 양측 인벤토리 스냅샷을 서버 메모리 Deque에 적재 → 교환 후 슬롯 여유 사전 시뮬레이션 → 실패 시 DB 미접근 즉시 반려',
        '2단계 방어선 (2차 원자 커밋): 사전 검증을 통과한 거래에 한해 MULTI ~ EXEC 블록으로 양측 인벤토리 갱신 쿼리를 일괄 실행',
      ],
      troubleshooting: [
        {
          title: '패킷 변조 어뷰징 및 인벤토리 슬롯 부족에 따른 아이템 증발 차단',
          problem: '클라이언트가 거래 유효성을 판단하거나 서버가 단순 중계만 하면, 패킷 변조로 아이템을 복사하거나 인벤토리 공간 부족으로 아이템이 증발할 위험이 있었습니다.',
          cause: 'DB에 차감·지급을 순차 반영하기 전에 교환 결과를 미리 검증하는 서버 메모리 계층이 없었습니다.',
          solution: '양측 Confirm 패킷 수신 후 서버가 Redis 인벤토리를 임시 Deque에 복제해 교환 완료 후 상태를 사전 시뮬레이션하고, 슬롯 부족 시 DB 접근 없이 즉시 거래를 취소하도록 구현했습니다.',
          result: '인벤토리 초과 예외와 패킷 변조 어뷰징을 DB 접근 전 단계에서 100% 차단했습니다.',
        },
        {
          title: '거래 도중 크래시·지연 시 발생하는 부분 갱신(데이터 불일치) 방지',
          problem: 'A 유저 인벤토리에서 아이템이 차감된 직후 장애가 나면 B 유저에게 지급되지 않는 치명적인 데이터 불일치가 발생할 수 있었습니다.',
          cause: '두 유저의 인벤토리 업데이트가 개별 독립 쿼리로 분리되어 원자성이 보장되지 않았습니다.',
          solution: '사전 검증을 통과한 거래만 Redis MULTI로 양측 인벤토리 갱신 명령을 단일 트랜잭션 블록에 적재하고 EXEC로 일괄 커밋하도록 파이프라인을 설계했습니다.',
          result: '예외가 발생해도 양측 데이터가 동시에 반영되거나 전혀 반영되지 않도록 경제 시스템 무결성을 확보했습니다.',
        },
      ],
    },
  },
  {
    id: 'mocap-network-rd',
    category: 'core',
    categoryLabel: 'Protocol & Streaming R&D',
    title: '모션캡쳐 네트워크 최적화 R&D',
    subtitle: 'MVN 바이너리 역직렬화 · Protobuf IDL · 비동기 UDP 스트리밍 및 3D 수학 파이프라인',
    period: '2025.08 ~ 2025.11',
    status: '1차 R&D 완료',
    role: '클라이언트·네트워크 프로그래머 / TD',
    tags: ['Unity C#', 'Async UDP', 'Binary Packet', 'Protobuf IDL', 'Xsens MVN'],
    oneLiner:
      '실제 버추얼 라이브 방송 환경 투입을 목표로 바이너리 프로토콜 경량화와 비동기 UDP 스트리밍 1차 R&D 검증을 완료한 프로젝트입니다.',
    keyBullets: [
      {
        keyword: 'MVN 역직렬화 & Protobuf IDL 연구',
        text: 'Xsens MVN 압축 바이너리 패킷 역직렬화와 다중 통신용 경량 커스텀 헤더를 재설계하고 Protobuf IDL 스키마 대역폭 최적화를 검증했습니다.',
      },
      {
        keyword: '3-Tier 분산 구조 & 논블로킹 UDP',
        text: '스트리머-중앙 컨트롤-다중 카메라 3-Tier 아키텍처를 기획해 단일 클라이언트 프로토타입을 검증하고, Async Task + CancellationToken·Stopwatch RTT 계측을 구축했습니다.',
      },
      {
        keyword: '3D 수학 보정 & 커스텀 에디터 툴',
        text: '오른손/왼손 좌표계 변환, Quaternion.Inverse 본 오프셋 보정, Deadzone 가상 짐벌, BoneRebinder·SensorEditorWindow 툴로 세팅 병목을 제거했습니다.',
      },
    ],
    summary:
      '버추얼 라이브 모션캡처 환경에서 초당 수십 프레임의 센서 데이터를 저지연으로 송출·동기화하기 위한 네트워크 최적화 및 에디터 툴 R&D 프로젝트입니다. MVN 바이너리 역직렬화, Protobuf IDL, 3-Tier 분산 아키텍처 기획 및 비동기 UDP 수신·3D 수학 보정 툴을 개발했습니다.',
    metrics: ['MVN 바이너리 · Protobuf IDL', '3-Tier 분산 아키텍처 기획', '논블로킹 UDP · RTT 계측'],
    previewVariant: 'mocap-rd',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/VirtualMotionCapture',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '버추얼 라이브 방송 환경 투입을 목표로 Xsens 모션캡처 장비의 고빈도 센서 데이터를 저지연으로 송수신하고, 다양한 리깅 구조의 VRM 아바타에 실시간 동기화하는 1차 네트워크·툴링 R&D를 마쳤습니다.',
        '단일 클라이언트 실시간 동기화 프로토타입 검증을 완료했습니다. 설계해 둔 Protobuf IDL 스키마 실연동과 3-Tier 다중 기기 송출 환경으로 단계적 고도화가 가능하도록 구조를 모듈화했습니다.',
      ],
      techRationale: [
        {
          name: 'UDP Socket & Async Task (CancellationToken · Stopwatch)',
          reason: '과거 프레임 재전송보다 최신 프레임의 실시간성이 핵심인 모션 스트리밍 특성상 UDP를 채택하고, 메인 렌더링 스레드 블로킹을 막기 위해 백그라운드 비동기 Task 수신 구조를 설계했습니다.',
        },
        {
          name: 'MVN Binary Deserialization & Protobuf IDL',
          reason: '압축 바이너리 페이로드의 대역폭 오버헤드를 분석하고 다중 클라이언트 송출에 적합한 경량 커스텀 헤더 재설계 및 Protobuf 스키마 기반 압축·파싱 최적화를 검증했습니다.',
        },
      ],
      architecture: [
        '패킷 계층: Xsens MVN 압축 바이너리 역직렬화 + 불필요 필드를 제거한 다중 통신용 경량 커스텀 헤더 재설계 + Protobuf IDL 스키마 설계',
        '3-Tier 분산 아키텍처 R&D: 스트리머(송출) ↔ 중앙 컨트롤(중계·제어) ↔ 다중 카메라(렌더링) 구조 기획 및 단일 클라이언트 실시간 동기화 프로토타입 검증',
        '논블로킹 수신부: UdpClient + Async Task 백그라운드 수신 큐 분리, CancellationToken 수명 관리, Stopwatch 기반 실시간 RTT 계측',
        '3D 수학 & 툴링: Xsens(오른손)→Unity(왼손) 좌표계 변환, Quaternion.Inverse 본 오프셋 보정, wristDeadzone/pinchDeadzone 가상 짐벌(SelfieCamController), BoneRebinder & SensorEditorWindow 커스텀 툴',
      ],
      troubleshooting: [
        {
          title: '고빈도 모션 UDP 패킷 수신으로 인한 메인 스레드 프레임 드랍 해결',
          problem: '초당 수십 프레임으로 유입되는 모션 패킷을 Unity 메인 스레드에서 직접 수신·파싱할 경우 렌더링 프레임 드랍이 발생했습니다.',
          cause: '동기 소켓 대기 및 바이너리 역직렬화 연산이 메인 렌더링 루프를 직접 점유하고 있었습니다.',
          solution: 'UdpClient와 비동기 Task로 수신 큐를 백그라운드 분리하고 CancellationToken으로 스레드 누수를 차단했으며, Stopwatch RTT 계측 및 경량 커스텀 헤더·Protobuf IDL 최적화를 설계했습니다.',
          result: '메인 렌더링 스레드와 네트워크 I/O를 완전 분리해 프레임 안정성을 확보하고 다중 송출 확장 기반을 마련했습니다.',
        },
        {
          title: '좌표계 불일치 관절 뒤틀림 및 센서 노이즈·아바타 교체 세팅 병목 해결',
          problem: 'Xsens(오른손) 데이터를 Unity(왼손) 아바타에 적용하면 관절이 뒤틀리고, 손의 미세 떨림으로 카메라 멀미가 발생했습니다. 아바타를 교체할 때마다 Bone/BindPose를 수동으로 다시 잡아야 하는 병목도 있었습니다.',
          cause: '엔진 간 축 정의 및 기준·타겟 아바타 리깅 오프셋 차이, 노이즈 필터 부재, 씬 종속 수동 세팅 구조가 원인이었습니다.',
          solution: '축 변환 + Quaternion.Inverse 역연산 보정, SelfieCamController(wristDeadzone/pinchDeadzone) 필터, BoneRebinder·SensorEditorWindow(JSON 직렬화) 커스텀 툴을 구현했습니다.',
          result: '다양한 VRM 아바타에 일관된 모션 매핑과 흔들림 없는 가상 짐벌 연출을 구현했고, 아바타 교체 시 발생하던 수동 재설정 병목도 해소했습니다.',
        },
      ],
    },
  },
  {
    id: 'coloring-nightmare',
    category: 'core',
    categoryLabel: 'Async & Multithread Optimization',
    title: 'Coloring Nightmare',
    subtitle: 'AsyncGPUReadback · Job System · Burst 멀티스레드 병렬 최적화 및 유사도 판정 엔진',
    period: '2025.08 ~ 2025.12',
    status: '완료',
    role: 'TD / 코어 시스템 및 병렬 최적화',
    tags: ['Unity C#', 'Job System · Burst', 'AsyncGPUReadback', 'NativeArray'],
    oneLiner:
      '실시간 드로잉 픽셀 판정 병목을 AsyncGPUReadback과 Job System·Burst 멀티스레드 병렬 파이프라인으로 해결한 2D 액션 게임 프로젝트입니다.',
    keyBullets: [
      {
        keyword: '비동기 GPU 읽기 & 멀티스레드 병렬화',
        text: 'AsyncGPUReadback 논블로킹 회수와 NativeArray + Job System + Burst Compiler SIMD 워커 병렬 처리로 프레임 드랍을 제거했습니다.',
      },
      {
        keyword: '유사도 비교 채택 & MVP ID 아키텍처',
        text: '1주 프로토타입 검증 후 2주간 코사인·자카드·다이스를 비교해 자카드(Jaccard)를 채택하고 MVP·데이터 테이블 ID 체계를 구축했습니다.',
      },
      {
        keyword: '물리 최적화 & 커스텀 도안 툴',
        text: 'Douglas-Peucker 정점 축소, EdgeCollider2D 전환, RGB→HSV 색상 판정, 그래픽 팀원용 커스텀 도안 에디터 툴을 개발했습니다.',
      },
    ],
    summary:
      '플레이어가 실시간으로 그린 도안을 판정해 무기를 생성하는 2D 드로잉 액션 게임의 코어 아키텍처와 병렬 연산 최적화를 주도했습니다. 2주 비교 검증으로 자카드 유사도를 채택하고 AsyncGPUReadback + Job System·Burst 멀티스레드 처리로 실시간 병목을 해결했습니다.',
    metrics: ['AsyncGPUReadback + Job/Burst', '2주 비교 검증 → 자카드 채택', 'Douglas-Peucker · EdgeCollider2D'],
    previewVariant: 'coloring-nightmare',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/ColoringNightmare',
    youtubeUrl: 'https://youtu.be/S8MezkMypk8',
    notionUrl: '',
    details: {
      overview: [
        '실시간 드로잉 픽셀 판정과 2D 물리 전투가 결합된 액션 게임에서, 고부하 연산을 비동기·멀티스레드 파이프라인으로 재설계하고 아트·기획 협업 생산성 툴까지 총괄 구축했습니다.',
      ],
      techRationale: [
        {
          name: 'AsyncGPUReadback + Job System + Burst + NativeArray',
          reason: '동기 GPU 읽기(ReadPixels)의 파이프라인 스톨과 메인 스레드 픽셀 비교 병목을 제거하기 위해 비동기 GPU 회수 + 무할당 NativeArray + 멀티스레드 SIMD 병렬 처리를 채택했습니다.',
        },
        {
          name: '자카드(Jaccard) 유사도 (2주 비교 검증)',
          reason: '1주 프로토타입 직후 2주간 코사인·자카드·다이스 계수를 실제 드로잉 데이터로 비교 분석한 결과, 외곽·면적 변별력이 가장 우수한 자카드 유사도를 최종 채택했습니다.',
        },
        {
          name: 'MVP 아키텍처 & 데이터 테이블 ID 체계',
          reason: '드로잉 판정·전투 비즈니스 로직과 연출 뷰의 결합도를 낮추고, 도안·무기·몬스터 데이터를 고유 ID 테이블로 확장 관리하기 위해 설계했습니다.',
        },
      ],
      architecture: [
        '비동기·병렬 판정 파이프라인: GPU RenderTexture → AsyncGPUReadback(논블로킹) → NativeArray(Zero-GC) → Job System + Burst Compiler 워커 스레드 병렬 비교 → 자카드 일치율 산출',
        'MVP & ID 데이터 구조: Model/Presenter/View 책임 분리 및 ID 기반 테이블 매핑',
        '물리·정점 최적화: Douglas-Peucker 다각형 근사화로 LineRenderer 정점 축소 + PolygonCollider2D → EdgeCollider2D 전환',
        '그래픽스·에디터 툴: 그래픽 팀원용 커스텀 도안 에디터 툴, RGB→HSV 색 공간 유사도 판정, 무기 Bounds 비례 이펙트 동적 스케일링, 애니메이션 공격 쿨타임 및 타격·피격 이벤트 프레임 동기화',
      ],
      troubleshooting: [
        {
          title: '실시간 픽셀 유사도 판정 시 메인 스레드 스톨 및 프레임 드랍 해결',
          problem: '드로잉 완료 시점에 텍스처 픽셀을 읽어 정답 도안과 비교하는 순간 눈에 띄는 프레임 스톨이 발생했습니다.',
          cause: '동기 GPU 플러시 대기와 메인 스레드 단일 루프 기반 대량 픽셀 비교 연산이 CPU/GPU 양측 병목을 유발했습니다.',
          solution: 'AsyncGPUReadback 비동기 읽기로 GPU 대기를 제거하고, NativeArray + Unity C# Job System + Burst Compiler 워커 스레드에서 병렬 픽셀 비교를 수행하도록 파이프라인을 재설계했습니다.',
          result: '프레임 드랍 없는 즉각적인 실시간 판정을 달성했으며, 비동기 I/O와 워커 스레드 병렬화·무할당 버퍼 설계 역량을 실전 검증했습니다.',
        },
        {
          title: '드로잉 정점 과다·2D 물리 부하·벽 뚫음 및 중복 타격 버그 해결',
          problem: 'LineRenderer 정점이 과도하게 생성되어 PolygonCollider2D 연산 부하가 급증했고, 몬스터 벽 뚫음 및 비정상 연타 버그가 발생했습니다.',
          cause: '원시 포인터 샘플링을 그대로 물리 메시에 적용했고, 충돌 판정과 애니메이션 공격 쿨타임·타격 이벤트 프레임이 어긋나 있었습니다.',
          solution: 'Douglas-Peucker 다각형 근사화 + EdgeCollider2D 전환으로 물리 비용을 절감하고, 충돌 로직 보정 및 애니메이션 공격 쿨타임과 타격·피격 이벤트 프레임을 정밀 동기화했습니다.',
          result: '전투 구간 프레임 드랍과 물리·연타 버그를 완전히 차단하고, Bounds 비례 이펙트 스케일링과 RGB→HSV 색 판정으로 시각·판정 완성도를 높였습니다.',
        },
      ],
    },
  },
];

export const ADDITIONAL_PROJECTS: ProjectItem[] = [
  {
    id: 'monster-hair-salon',
    category: 'audio',
    additionalCategories: ['award'],
    categoryLabel: 'Audio · TA',
    awardLabel: '네오위즈 졸업작품 전시회 「Creative상」 수상 (2026)',
    title: 'Monster Hair Salon',
    subtitle:
      '데이터 주도 Unity–FMOD 오디오 시스템(한글 연음 보이스·동적 UI 바인더) & 2.5D URP 라이팅·커스텀 셰이더 파이프라인',
    period: '2026.07 ~ 2026.11',
    status: '개발 완료',
    role: '테크니컬 오디오 디렉터 & 테크니컬 아티스트 (TA)',
    tags: [
      'Unity URP',
      'FMOD Studio',
      '5종 SoundDataSO · VCA',
      'Custom Shader · MPB',
      'Editor Snapshot · Addressables',
    ],
    summary:
      '데이터 주도 Unity–FMOD 파이프라인(5종 SoundDataSO·4채널 VCA·스냅샷 덕킹)과 한글 연음·억양 기반 대사 보이스 생성기, 동적 UI 사운드 자동 바인더를 구축했습니다. 아울러 TimeOfDay 2.5D 라이팅·커스텀 셰이더(갓레이·기울임 그림자·월드 포그), 원본 씬 스냅샷 에디터 툴 및 Addressables RenderTexture 진단·복구 시스템을 구현해 전시 빌드를 완성했습니다.',
    metrics: [
      '네오위즈 「Creative상」 수상 (2026)',
      'FMOD 파이프라인 · 한글 연음 보이스',
      '2.5D URP 셰이더 · 에디터 스냅샷 툴',
    ],
    previewVariant: 'monster-hair-salon',
    thumbnail: '',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '2.5D 미용실 경영·전투 게임에서 테크니컬 오디오 디렉터(Part 1)와 테크니컬 아티스트(Part 2) 역할을 겸하며 사운드 제작·믹싱/마스터링, 데이터 주도 Unity–FMOD 파이프라인, 2.5D URP 라이팅·커스텀 셰이더, 아티스트용 에디터 툴 및 빌드 렌더링 진단·복구 시스템을 총괄 구현해 네오위즈 졸업작품 전시회 「Creative상」(2026)을 수상했습니다.',
      ],
      techRationale: [
        {
          name: 'FMOD Studio & VCA 라우팅 / 5종 SoundDataSO + 정적 파사드',
          reason:
            'ToolSpeed, IsCutting, Regrow_Type, BossPhase, IsShadow 등 게임 상태를 파라미터·스냅샷·4채널 VCA(VCA_Master/BGM/SFX/UI)로 제어하고, Battle·BGM·HairSalon·UI·Voice 5개 SoundDataSO와 SoundManager/SoundEvents 정적 계층으로 오디오 에셋과 로직을 완전히 분리했습니다.',
        },
        {
          name: 'ScriptableObject 프리셋 · TimeOfDayEditor & URP 커스텀 셰이더 · MaterialPropertyBlock',
          reason:
            'TimeOfDayLightPreset·TimeOfDayScheduleData·TimeOfDayEditor로 4단계 조명과 방향별(Diagonal/Down/Right)·성급·전투 라이트를 즉시 프리뷰·튜닝할 수 있게 했고, M_LitRawImage_URP·SpriteSkewShadow.shader·WorldFogObject.shader·RendererFeatureToggle과 MaterialPropertyBlock으로 저비용 실시간 제어를 구현했습니다.',
        },
      ],
      architecture: [
        'Part 1 (Technical Audio): 5대 카테고리 SFX·대사 제작 및 DAW 믹싱·마스터링, dialogueLayer·demonBossP3IaidoDuckSnapshot 스냅샷 덕킹, 한글 연음·억양 계산 대사 보이스 생성기(_dialogueGeneration 세대 토큰), UIButtonSoundBinder 동적 자동 바인딩, CoGroggySlowMoAudio 테이프 스톱 & 15초 IaidoDuckWatchdogRoutine, HandleLoopSound 수명주기 관리',
        'Part 2 (2.5D URP TA & Rendering): TimeOfDayLightingController 시간대·영업·성급·전투 통합 제어, MaterialPropertyBlock 기반 갓레이·WindowLightCookie·SpriteSkewShadow·WorldFogObject 셰이더 파이프라인, EditorSceneSnapshot 원본 씬 복구 에디터 툴, MonsterCameraBinder 런타임 단일 RT 및 [BeautyDiag] 빌드 자동 진단 시스템',
      ],
      troubleshooting: [
        {
          title: '[Audio] 씬 전환 오디오 누수 및 UI·전투 사운드 중첩 재생 해결',
          problem:
            '씬 전환 시 대사·루프 사운드가 조기 재생되거나 잔류하고, 몬스타그램 UI 댓글/뒤로가기 및 전투 그로기·공격 구간에서 효과음이 중복 재생되거나 SmartPhoneUI·DayClosingUIWidget에서 NullReferenceException이 발생했습니다.',
          cause:
            '씬 전환 시 활성 FMOD 이벤트 인스턴스 해제 시점이 분산되어 있었고, 타자기 지연 코루틴 취소 가드·그로기 트리거 재진입 방어·UI 널 체크가 누락되어 있었습니다.',
          solution:
            'OnDestroy/씬 전환 훅에서 BGM·루프 인스턴스를 일괄 해제하고, 대사 세대 토큰(_dialogueGeneration) 취소 처리, 그로기 알람 코루틴·핸들 초기화 및 AHDSR 페이드아웃, UI 위젯 널 방어 코드를 적용했습니다.',
          result:
            '전시 빌드 기준 씬 전환 오디오 누수, 중복 재생, UI 예외를 모두 제거하고 안정적인 오디오 피드백 품질을 확보했습니다.',
        },
        {
          title: '[TA] Addressables 빌드 환경 미용 화면 RenderTexture 단절(검은 화면) 해결',
          problem:
            'Unity 에디터에서는 정상 출력되던 미용 RawImage 화면이 Addressables 빌드 환경에서 검거나 흰 사각형으로 깨지는 현상이 발생했습니다.',
          cause:
            '씬과 Addressables 번들에 포함된 UI 프리팹(PF_UIManager)이 동일한 BeautyRenderTexture 에셋을 각각 참조하면서, 빌드 런타임에 에셋이 씬용·번들용 두 개로 복제되어 미용 카메라와 RawImage가 서로 다른 텍스처 인스턴스를 바라보고 있었습니다.',
          solution:
            '정적 RT 에셋 참조를 제거하고 MonsterCameraBinder가 런타임에 단일 RenderTexture(CurrentRT)를 생성·해상도 동기화하도록 변경했습니다. BeautyUIWidget에서는 RT 준비 전 RawImage를 비활성화해 흰 사각형 깜빡임을 막고, [BeautyDiag] 런타임 픽셀·카메라·프러스텀 진단 로그를 구축해 빌드 검증을 완료했습니다.',
          result:
            '에디터와 Addressables 빌드, 창 해상도 변경 환경 모두에서 미용 화면 렌더링 단절 없이 일관된 출력을 확보했습니다.',
        },
        {
          title: '[TA] 인게임 저녁·밤 과노출 및 URP Global Volume Priority 충돌 해결',
          problem:
            'AD가 잡은 밤 레퍼런스 대비 인게임 밤 화면이 하얗게 날아가는 과노출이 발생했고, 저녁 구간에서도 BaseObjects가 켜져 있는데 밤 톤으로 출력되는 현상이 나타났습니다.',
          cause:
            '① 밤 구간에 BaseObjects 실내 라이트와 nightObjects 라이트가 동시 중첩되어 광량이 과다 합산되었고, ② 저녁에 뒤늦게 활성화된 nightObjects 하위 URP Global Volume(GaruPostProcessing)이 BaseObjects Volume과 동일한 Priority를 가져 Unity VolumeManager 등록 순서상 기존 저녁 Volume을 덮어쓰고 있었습니다.',
          solution:
            'SyncBaseObjectsActive() 단일 진입점과 _isInitializingState 재귀 방어 가드로 Evening은 병행, Night는 BaseObjects가 자동 소등되도록 리팩토링하고, Global Volume 계층 Priority를 nightObjects(0) < BaseObjects(1) < GaryuObjects(2) < Combat(3+) 순으로 명확히 분리했습니다.',
          result:
            '수동 토글 없이 낮→저녁→밤→전투 전 구간에서 AD 레퍼런스와 동일한 라이팅 톤과 노출 일관성을 확보했습니다.',
        },
      ],
    },
    detailParts: [
      {
        id: 'technical-audio',
        badge: 'PART 1 · TECHNICAL AUDIO',
        tabLabel: 'Part 1. Technical Audio',
        title: 'Part 1. 사운드 파이프라인 (Technical Audio)',
        accent: 'blue',
        role: '테크니컬 오디오 디렉터 (사운드 디자인·제작·믹싱/마스터링, FMOD Studio 파이프라인, Unity C# 오디오 시스템 구축)',
        overview: [
          '2.5D 미용실 경영·전투 게임에서 오디오 에셋과 게임 로직을 완전히 분리하는 데이터 주도 Unity–FMOD 파이프라인을 설계했습니다.',
          '한글 연음·억양을 계산하는 대사 보이스 생성기와 동적 UI 자동 바인더, 전투 연출 연동 오디오 시스템을 구현해 전시 빌드를 완성했습니다.',
        ],
        techRationale: [
          {
            name: 'FMOD Studio & VCA 라우팅',
            reason:
              '미용 도구 속도(ToolSpeed), 표면·커팅 판정(IsCutting, Regrow_Type), 보스 페이즈(BossPhase) 및 거울 세계 전환(IsShadow) 등 실시간 게임 상태를 코드 하드코딩 없이 파라미터·스냅샷·4채널 VCA(VCA_Master/BGM/SFX/UI)로 제어하기 위해 채택했습니다.',
          },
          {
            name: 'ScriptableObject + 정적 파사드 분리 (SoundManager / SoundEvents / 5종 SoundDataSO)',
            reason:
              'Battle·BGM·HairSalon·UI·Voice 5개 카테고리의 EventReference를 데이터 에셋으로 분리하고 정적 이벤트 계층(SoundEvents)으로 감싸, 클라이언트 로직 수정 없이 에셋 교체와 믹스 튜닝이 가능하도록 설계했습니다.',
          },
        ],
        architectureGroups: [
          {
            groupTitle: 'FMOD Studio 단 — 사운드 제작 · 믹싱/마스터링 · 미들웨어',
            items: [
              {
                title: '사운드 제작 및 마스터링 파이프라인',
                description:
                  'Battle / BGM / Salon / UI / Dialogue 5대 카테고리 기준으로 SFX·대사 소스를 제작하고 DAW 믹싱·마스터링, 마스터 버스 리미터·LPF 음압 제어 및 미사용 에셋(#unused) 정리로 뱅크를 경량화했습니다.',
              },
              {
                title: '스냅샷 덕킹 및 실시간 파라미터 설계',
                description:
                  '대사 출력(dialogueLayer)과 마왕 보스 3페이즈 발도술(demonBossP3IaidoDuckSnapshot) 구간에 스냅샷 덕킹을 적용했습니다. 도구 드래그 속도(ToolSpeed), 실제 절삭 여부(IsCutting), 발모제 표면(Regrow_Type: Bone/Hair), 발소리 무게(Weight_type), 몬스터별 사망·회피 분기(Monster_Type), 보스 페이즈·그림자 세계(BossPhase, IsShadow), 정산 증감(IsFollowerIncrease) 파라미터 연동 및 AHDSR 엔벨로프 튜닝을 구축했습니다.',
              },
            ],
          },
          {
            groupTitle: 'Unity 엔진 단 — C# 오디오 시스템 · 런타임 안전성',
            items: [
              {
                title: '한글 연음·억양 기반 대사 보이스 생성기',
                description:
                  '여성 음원 피치 변조 기반 자·모음 에셋을 분리하고, DialogueLineBegin / DialogueTypeAt 훅에서 겹받침까지 반영한 한글 연음 규칙(ApplyKoreanLiaison, JongToCho/JongRemain), 절 단위 억양 곡선(CalculateProsodyOffsets), 연속 생략을 막는 소프트 멈블, 거센/된소리 자음 감압을 계산했습니다. 대사 스킵 시 지연 코루틴 오동작을 차단하는 세대 토큰(_dialogueGeneration)과 캐릭터별(샌즈, 용족 브레스 등) 전용 레이어 분기를 구현했습니다.',
              },
              {
                title: '동적 UI 사운드 자동 바인더 (UIButtonSoundBinder)',
                description:
                  'ScrollRect·LayoutGroup 컨테이너에 ChildButtonWatcher(OnTransformChildrenChanged)를 부착해 런타임에 동적 생성되는 버튼과 좋아요 버튼까지 인스펙터 수동 연결 없이 ButtonSoundRelay로 자동 바인딩했습니다.',
              },
              {
                title: '전역 슬로우 모션 테이프 스톱 & 워치독 방어',
                description:
                  'SoundManager.Update()에서 Time.timeScale이 0.001~0.85 구간에 0.08초 이상 유지될 때(일시정지·짧은 히트스톱 제외) CoGroggySlowMoAudio를 트리거해 0.04초 타격 어택감을 유지한 뒤 3차 곡선으로 BGM·타격음 피치를 감속·복구했습니다. 발도술 덕킹 스냅샷에는 15초 실시간 워치독(IaidoDuckWatchdogRoutine)을 둬 비정상 흐름에서도 덕킹 고착을 방지했습니다.',
              },
              {
                title: '리소스 수명주기 관리',
                description:
                  'HandleLoopSound 딕셔너리 기반 지속형 루프 중복 방지 및 OnDestroy 일괄 해제, FMOD 공식 라이선스 스플래시(All Sequential) 연동을 구현했습니다.',
              },
            ],
          },
        ],
        troubleshooting: [
          {
            title: '씬 전환 오디오 누수 및 UI·전투 사운드 중첩 재생 해결',
            problem:
              '씬 전환 시 대사·루프 사운드가 조기 재생되거나 잔류하고, 몬스타그램 UI 댓글/뒤로가기 및 전투 그로기·공격 구간에서 효과음이 중복 재생되거나 일부 UI(SmartPhoneUI, DayClosingUIWidget)에서 NullReferenceException이 발생했습니다.',
            cause:
              '씬 전환 시 활성 FMOD 이벤트 인스턴스 해제 시점이 분산되어 있었고, 타자기 지연 코루틴 취소 가드·그로기 트리거 재진입 방어·UI 널 체크가 누락되어 있었습니다.',
            solution:
              'OnDestroy/씬 전환 훅에서 BGM·루프 인스턴스를 일괄 해제하고, 대사 세대 토큰(_dialogueGeneration) 취소 처리, 그로기 알람 코루틴·핸들 초기화 및 AHDSR 페이드아웃, UI 위젯 널 방어 코드를 적용했습니다.',
            result:
              '전시 빌드 기준 씬 전환 오디오 누수, 중복 재생, UI 예외를 모두 제거하고 안정적인 오디오 피드백 품질을 확보했습니다.',
          },
        ],
      },
      {
        id: 'urp-ta-rendering',
        badge: 'PART 2 · 2.5D URP TA & RENDERING',
        tabLabel: 'Part 2. 2.5D URP TA & Rendering',
        title: 'Part 2. TA 파트 작업 (2.5D URP TA & Rendering Pipeline)',
        accent: 'emerald',
        role: '테크니컬 아티스트 (2.5D URP 라이팅 아키텍처, 커스텀 셰이더·머티리얼, 그림자·갓레이·월드 포그 파이프라인, 아티스트용 에디터 툴 제작)',
        overview: [
          '2.5D 미용실의 시간대 변화와 전투 전환을 자동화하는 ScriptableObject 기반 라이팅 컨트롤러와 갓레이·기울임 그림자·월드 포그 커스텀 셰이더를 구현했습니다.',
          '원본 씬 오염 없이 검증하는 에디터 스냅샷 툴과 Addressables 빌드 렌더링 버그 진단·복구 시스템까지 구축했습니다.',
        ],
        techRationale: [
          {
            name: 'ScriptableObject 프리셋 & 커스텀 에디터 (TimeOfDayLightPreset / TimeOfDayScheduleData / TimeOfDayEditor)',
            reason:
              '아침·점심·저녁·밤 4단계 조명과 방향별(Diagonal/Down/Right)·성급·전투 라이트를 런타임 실행 없이 인스펙터에서 즉시 프리뷰하고 아티스트가 직접 튜닝할 수 있게 분리했습니다.',
          },
          {
            name: 'URP 커스텀 셰이더 & MaterialPropertyBlock (M_LitRawImage_URP / SpriteSkewShadow.shader / WorldFogObject.shader / RendererFeatureToggle)',
            reason:
              '2.5D 배경과 2D 캐릭터 간 조명 톤 이질감을 해소하고, 머티리얼 인스턴스 복제 없이 다수의 갓레이·그림자·월드 포그 파라미터와 URP 렌더러 피처를 저비용으로 실시간 제어하기 위해 적용했습니다.',
          },
        ],
        architectureGroups: [
          {
            items: [
              {
                title: '시간대·영업·전투·성급 통합 라이팅 컨트롤러 (TimeOfDayLightingController)',
                subItems: [
                  'Morning → Noon → Evening → Night 전환 시 Directional Light, URP Global Volume(ColorAdjustments), Ambient/Fog를 보간하고 저녁→밤 구간 일몰 궤적(LerpSunsetToNight)을 적용했습니다.',
                  '영업 오픈 시 형광등 깜빡임 커브(FlickerThenLerp)와 점등 사운드를 연동하고 마감 시 자동 소등되도록 구성했습니다. 실내 라이트 원본 광량(CachedIndoorLightInfo)을 캐싱하고 BaseObjects·성급별 그룹(Star 0~3)·GaryuObjects·nightOnlyObjects·전투 타입별(Normal/MidBoss/DemonBoss) 라이트를 충돌 없이 전환합니다.',
                ],
              },
              {
                title: '2.5D 갓레이 · 그림자 · 월드 포그 셰이더 파이프라인',
                subItems: [
                  'MaterialPropertyBlock으로 갓레이 색상·알파·회전을 제어하고 WindowLightCookie(Directional Light Cookie) 회전·UV 오프셋을 갓레이 각도와 연동했습니다. 밤에는 달빛 갓레이로 전환하고 전투 시 자동 소등됩니다.',
                  'SpriteSkewShadow.shader·BlobShadowFollowLight 기반 캐릭터 그림자 동적 부착(풀링 재사용 대응) 및 글로벌 셰이더 변수(_BlobShadowParams, _FloorCookieWorldToUV, _FloorLightFactor) 프레임 동기화, WorldFogObject.shader 기반 공간 안개 연출 및 전투/미용 Cast Shadows 자동 분기를 구축했습니다.',
                ],
              },
              {
                title: '아티스트 협업용 커스텀 에디터 & 원본 씬 스냅샷 복구 (TimeOfDayEditor)',
                description:
                  '에디터 모드에서 시간대 프리셋·구간 전환(From→To)·전체 사이클·성급·전투 모드를 즉시 프리뷰하고, 테스트 시작 시 EditorSceneSnapshot으로 원본 씬 상태를 백업해 종료 시 100% 복구함으로써 협업 중 씬 Dirty 오염을 방지했습니다.',
              },
              {
                title: '런타임 RenderTexture 바인딩 & 빌드 자동 진단 시스템 (MonsterCameraBinder / BeautyUIWidget)',
                description:
                  '에셋 참조 대신 런타임 단일 RenderTexture를 생성해 해상도 변경(Screen.width/height)에 맞춰 재생성하고 RawImage와 매 프레임 동기화했습니다. 빌드 검은 화면 추적용 [BeautyDiag] 진단 루틴(RT 픽셀 ReadPixels 샘플링, 카메라 프러스텀·URP 설정·레이어 렌더러 덤프)을 구축했습니다.',
              },
            ],
          },
        ],
        troubleshooting: [
          {
            title: '트러블슈팅 1 — Addressables 빌드 환경 미용 화면 RenderTexture 단절(검은 화면) 해결',
            problem:
              'Unity 에디터에서는 정상 출력되던 미용 RawImage 화면이 Addressables 빌드 환경에서 검거나 흰 사각형으로 깨지는 현상이 발생했습니다.',
            cause:
              '씬과 Addressables 번들에 포함된 UI 프리팹(PF_UIManager)이 동일한 BeautyRenderTexture 에셋을 각각 참조하면서, 빌드 런타임에 에셋이 씬용·번들용 두 개로 복제되어 미용 카메라와 RawImage가 서로 다른 텍스처 인스턴스를 바라보고 있었습니다.',
            solution:
              '정적 RT 에셋 참조를 제거하고 MonsterCameraBinder가 런타임에 단일 RenderTexture(CurrentRT)를 생성·해상도 동기화하도록 변경했습니다. BeautyUIWidget에서는 RT가 준비되기 전 RawImage를 비활성화해 흰 사각형 깜빡임을 막고, [BeautyDiag] 런타임 픽셀·카메라·프러스텀 진단 로그를 구축해 빌드 검증을 완료했습니다.',
            result:
              '에디터와 Addressables 빌드, 창 해상도 변경 환경 모두에서 미용 화면 렌더링 단절 없이 일관된 출력을 확보했습니다.',
          },
          {
            title: '트러블슈팅 2 — 인게임 저녁·밤 과노출 및 URP Global Volume Priority 충돌 해결',
            problem:
              'AD가 잡은 밤 레퍼런스 대비 인게임 밤 화면이 하얗게 날아가는 과노출이 발생했고, 저녁 구간에서도 BaseObjects가 켜져 있는데 밤 톤으로 출력되는 현상이 발생했습니다.',
            cause:
              '① 밤 구간에 BaseObjects 실내 라이트와 nightObjects 라이트가 동시 중첩되어 광량이 과다 합산되었고, ② 저녁에 뒤늦게 활성화된 nightObjects 하위 URP Global Volume(GaruPostProcessing)이 BaseObjects Volume과 동일한 Priority를 가져 Unity VolumeManager 등록 순서상 기존 저녁 Volume을 덮어쓰고 있었습니다.',
            solution:
              'SyncBaseObjectsActive() 단일 진입점과 _isInitializingState 재귀 방어 가드로 Evening은 병행, Night는 BaseObjects가 자동 소등되도록 리팩토링하고, Global Volume 계층 Priority를 nightObjects(0) < BaseObjects(1) < GaryuObjects(2) < Combat(3+) 순으로 명확히 분리했습니다.',
            result:
              '수동 토글 없이 낮→저녁→밤→전투 전 구간에서 AD 레퍼런스와 동일한 라이팅 톤과 노출 일관성을 확보했습니다.',
          },
        ],
      },
    ],
  },
  {
    id: 'smilegate-sandbox',
    category: 'award',
    categoryLabel: '수상 · 산학 협업',
    title: '스마일게이트 산학 협업 샌드박스 게임 프로젝트',
    subtitle: '청강대-스마일게이트 산학 협업 「창의상」 수상작 (2인 팀 핵심 시스템 구현)',
    period: '2025.05 ~ 2025.07',
    status: '완료 · 창의상 수상',
    role: '프로그래머 / 시스템 기획',
    tags: ['산학 협업', '창의상 수상', '2인 팀 프로젝트', 'NDA 준수'],
    summary:
      '청강대-스마일게이트 산학 협업(2인 팀)에서 샌드박스 핵심 코어 시스템을 전담 구현해 「창의상」을 수상했습니다. 프로젝트 초기 제공된 개발 툴의 실행 불가·무한 재설치 루프 이슈를 로컬 설치 경로 분석으로 규명해 현업 측에 해결책을 공유하고 테스트를 즉시 정상화했습니다.',
    metrics: ['스마일게이트 「창의상」 수상', '초기 개발 툴 블로커 원인 규명·정상화'],
    previewVariant: 'smilegate-sandbox',
    thumbnail: '',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '청강문화산업대학교 & 스마일게이트 산학 협업 과정으로 진행한 샌드박스 게임 개발 프로젝트입니다.',
        '기업 NDA(비밀유지계약)를 철저히 지키는 범위 내에서, 2인 팀으로 핵심 게임플레이 시스템의 구조 설계, 빠른 프로토타이핑, 반복 검증을 주도해 「창의상」을 수상했습니다.',
      ],
      techRationale: [
        {
          name: '신속 프로토타이핑 & 모듈화 코어 설계',
          reason: '2개월의 압축된 산학 협업 기간 동안 멘토링 피드백을 즉각 구조 개선에 반영하고, 2인 팀의 개발 리소스를 핵심 샌드박스 재미 검증에 집중하기 위해 채택했습니다.',
        },
      ],
      architecture: [
        '2인 팀 R&R 분리 기반의 핵심 샌드박스 상호작용 코어 루프 설계 및 구현',
        '현업 멘토링 리뷰 사이클에 맞춘 주 단위 플레이어블 빌드 검증 및 구조 리팩토링',
      ],
      troubleshooting: [
        {
          title: '협업 초기 개발 툴 실행 불가·무한 재설치 루프 규명 및 테스트 정상화',
          problem: '프로젝트 초기, 제공된 개발 툴이 로딩 단계에서 멈추거나 실행되지 않고 재설치를 반복 요구해 개발 착수가 지연될 수 있는 블로커가 발생했습니다.',
          cause: '현업 측에 버그 리포트가 접수된 상태에서 외부 패치를 기다리지 않고 툴의 실제 설치 파일과 로컬 디렉터리 구조를 직접 점검했습니다. 그 결과 기본 실행 경로의 재설치 루프와 달리, 로컬 경로(Local 영역) 내부의 실제 설치 파일로 재설치하면 정상 초기화·구동된다는 점을 특정했습니다.',
          solution: '로컬 경로 기반 정상 재설치 절차와 재현 조건을 정리해 스마일게이트 측에 공유하고, 팀 개발 환경을 즉시 복구했습니다.',
          result: '패치 대기 없이 당일 테스트와 개발을 재개해 짧은 2개월 일정의 초기 병목을 해소했고, 완성도를 끌어올려 「창의상」 수상으로 이어졌습니다.',
        },
        {
          title: '단기 2인 팀 일정 내 코어 재미 검증 및 완성도 확보',
          problem: '약 2개월이라는 짧은 기간에 2인 체제로 기획부터 플레이어블 완성도까지 동시에 끌어올려야 하는 일정 압박이 있었습니다.',
          cause: '초기 스코프가 과도하게 넓어질 경우 핵심 샌드박스 메커니즘의 완성도가 분산될 위험이 컸습니다.',
          solution: '핵심 상호작용 루프를 우선 구현해 매주 실플레이 검증과 산학 멘토링 피드백을 즉각 반영하는 반복 개발 사이클을 운영했습니다.',
          result: '높은 시스템 완성도와 독창성을 인정받아 최종 평가에서 「창의상」을 수상했습니다.',
        },
      ],
    },
  },
  {
    id: 'studio-automation',
    category: 'devops',
    categoryLabel: 'DevOps · 자동화',
    title: '스튜디오 운영 자동화 및 데이터 무결성 시스템',
    subtitle: 'Ubuntu 24시간 Python/Discord 자동 예약 봇 & GAS 서버 시간 기반 출퇴근부 무결성 확보',
    period: '2026.02 ~ 2026.08',
    status: '완료',
    role: '자동화 파이프라인 및 시스템 단독 설계·개발',
    tags: ['Python', 'Discord API', 'Ubuntu Linux', 'Google Apps Script'],
    summary:
      'Wak Ent. Story의 Google Sheets 이원화 파이프라인 경험을 확장해, GAS 서버 시간 동기화와 셀 권한 제어로 출퇴근부 조작 리스크를 원천 차단했습니다. 아울러 Ubuntu 24시간 Python/Discord 봇으로 매일 반복되던 수동 예약을 완전 자동화(예약 누락 방지)했습니다.',
    metrics: ['매일 반복되던 수동 예약 완전 자동화 (예약 누락 방지)', '구글 서버 시간 동기화'],
    previewVariant: 'studio-automation',
    thumbnail: '',
    githubUrl: '',
    youtubeUrl: 'https://youtu.be/xoxlNollxUQ',
    notionUrl: '',
    details: {
      overview: [
        'Wak Ent. Story에서 구축한 Google Sheets 데이터 파이프라인 경험을 보안·데이터 무결성 관점으로 확장해 출퇴근 로그 위변조 문제를 해결했습니다. 또한 Ubuntu 상시 예약 봇으로 실습실 신청 누락 리스크까지 원천 제거한 운영 자동화 프로젝트입니다.',
      ],
      techRationale: [
        {
          name: 'Ubuntu Linux + Python / Discord API',
          reason: '팀원 로컬 PC 전원 상태와 무관하게 24시간 무중단 예약 데몬을 운영하고, Discord 채널에서 투명하게 예약 요청과 결과를 연동하기 위해 채택했습니다.',
        },
        {
          name: 'Google Apps Script (GAS) & 셀 권한 제어',
          reason: '별도 유료 DB·망 분리 인프라 제약 속에서도 구글 서버 절대 시간과 읽기 전용 셀 권한 모델링으로 출퇴근 로그 위변조를 차단하기 위해 도입했습니다.',
        },
      ],
      architecture: [
        'Ubuntu 24시간 백그라운드 Python 예약 봇 + Discord 명령/알림 연동 파이프라인',
        '학번·이름 외 전체 로그 셀 쓰기 차단(읽기 전용) + GAS 버튼 클릭 시 구글 서버 시간(Server Time) 기준 강제 타임스탬프 기록',
      ],
      troubleshooting: [
        {
          title: '인프라 제약 환경에서의 수기 출퇴근부 조작 리스크 차단',
          problem: '수기 출퇴근부는 학생이 직접 시간을 입력해 기록 조작 가능성이 높았으나, 물리적 망 분리나 IP 제한 인프라는 구축이 불가능했습니다.',
          cause: '클라이언트 로컬 시간과 자유 편집 셀 구조에서는 기록의 신뢰성을 시스템적으로 보장할 수 없었습니다.',
          solution: '식별자 외 모든 셀의 쓰기 권한을 차단하고, GAS 트리거 버튼을 통해 구글 서버 시간으로만 기록되도록 제어하며 실사용자 피드백을 반영해 개선했습니다.',
          result: '추가 인프라 비용 없이 어뷰징을 차단해 데이터 무결성을 확보하고 제약 조건 속 최적의 시스템 트레이드오프를 구현했습니다.',
        },
        {
          title: '실습실 수동 예약 누락 및 반복 수작업 제거',
          problem: '매번 수동으로 웹 예약 페이지에 접속해야 했고, 예약을 놓치면 팀 전체의 오프라인 작업 공간이 사라질 위험이 있었습니다.',
          cause: '정기 운영 업무가 담당자의 기억과 수작업에 의존하고 있었습니다.',
          solution: '예약 웹 요청 구조를 분석해 Python 자동 예약 봇을 개발하고, Ubuntu 서버에서 24시간 상시 구동하며 Discord 알림까지 연동했습니다.',
          result: '매일 반복되던 수동 예약을 완전 자동화(예약 누락 방지)해 팀원들이 개발에만 집중할 수 있는 안정적인 스튜디오 환경을 유지했습니다.',
        },
      ],
    },
  },
  {
    id: 'pc-provisioning',
    category: 'devops',
    categoryLabel: 'DevOps · 자동화',
    title: '강의실 대량 PC 자동 프로비저닝 유틸리티',
    subtitle: 'Batch/PowerShell + config.txt 모듈화 기반 강의실 PC 환경 일괄 구축 자동화',
    period: '2026.01 ~ 2026.08',
    status: '완료',
    role: '시스템 자동화 단독 설계 및 개발',
    tags: ['Batch Script', 'PowerShell', 'config.txt 모듈화'],
    summary:
      '군 복무 중 다룬 배치 스크립트·XML 자동화 경험을 발전시켜, 설정을 config.txt로 완전 분리한 강의실별 대량 PC 일괄 설치 유틸리티를 단독 개발했습니다. 시리얼 자동 입력·예외 처리 및 인수인계 매뉴얼로 소프트웨어 설치 누락 0건을 달성했습니다.',
    metrics: ['소프트웨어 설치 누락 0건', 'config.txt 완전 모듈화'],
    previewVariant: 'pc-provisioning',
    thumbnail: 'images/pc-provisioning-config.webp',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '군 복무 시절 다뤘던 배치 스크립트·XML 자동화 경험을 실무 프로비저닝 구조로 발전시켰습니다. 포맷 직후의 클린 Windows 환경 수십 대에 강의실별 필수 개발 툴과 OS 설정을 원클릭으로 배포하는 대량 PC 자동 프로비저닝 유틸리티를 단독 설계·개발했습니다.',
      ],
      techRationale: [
        {
          name: 'Windows Batch Script & PowerShell',
          reason: '별도 런타임 설치 없이 클린 Windows에서 즉시 실행되며, 패키지 설치·시리얼 입력·OS 환경 구성을 네이티브로 제어할 수 있어 채택했습니다.',
        },
        {
          name: 'config.txt 외부 설정 분리',
          reason: '학기·강의실별로 변하는 소프트웨어 목록과 경로를 코드와 분리해 후임자도 스크립트 수정 없이 유지보수하도록 모듈화했습니다.',
        },
      ],
      architecture: [
        {
          text: '설정 분리형 프로비저닝 엔진: config.txt 파싱 → 강의실별 맞춤 설치 목록 로드 → 순차 자동 설치 실행',
          images: [
            {
              src: 'images/pc-provisioning-config.webp',
              caption: '강의실별 소프트웨어 설치 구성을 코드와 분리한 config.txt 모듈화 구조',
            },
          ],
        },
        '시리얼 자동 입력 및 예외 처리 파이프라인 + 차기 운영자용 표준 인수인계 매뉴얼 문서화',
      ],
      troubleshooting: [
        {
          title: '수십 대 강의실 PC 수작업 세팅의 장시간 소요 및 설치 누락 해결',
          problem: '매 학기 수십 대 PC에 Visual Studio, Unity, 3ds Max 등 대용량 툴을 수동 설치하면서 막대한 시간이 소요되고 누락·설정 불일치가 빈번했습니다.',
          cause: '강의실별 소프트웨어 구성 차이와 시리얼 입력 절차가 담당자 수작업과 하드코딩에 의존하고 있었습니다.',
          solution: 'Batch/PowerShell 통합 프로비저닝 유틸리티를 단독 개발하고 config.txt 기반 모듈화, 시리얼 자동 입력, 예외 처리 및 인수인계 매뉴얼을 구축했습니다.',
          result: '대량 PC 세팅 시간을 획기적으로 단축하고 소프트웨어 설치 누락 0건을 달성했습니다.',
        },
      ],
    },
  },
  {
    id: 'wak-ent-story',
    category: 'pipeline',
    categoryLabel: '파이프라인 · 코어 시스템',
    title: 'Wak Ent. Story',
    subtitle: 'Google Sheets 이원화 자동화 데이터 파이프라인 · FSM/A* · R&D 오답노트',
    period: '2024.02 ~ 2025.07',
    status: '완료',
    role: '프로젝트 리드 / 클라이언트 및 데이터 파이프라인 설계',
    tags: ['Unity C#', 'Google Sheets API', 'JSON Serialization', 'FSM · A*'],
    summary:
      '시트 이원화로 기획-개발 간 덮어쓰기 충돌을 원천 차단하고, JSON 자동 역직렬화와 FSM+A* 길찾기·Z-Fighting 렌더링 이슈를 해결했습니다. 당시 정리한 코사인 유사도 R&D 오답노트는 후속작 Coloring Nightmare의 병렬 최적화 성공으로 이어졌습니다.',
    metrics: ['시트 이원화로 기획-개발 간 덮어쓰기 충돌 원천 차단', 'R&D 오답노트 → 차기작 돌파'],
    previewVariant: 'wak-ent-story',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/WakEnt_Story',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        'Unity 기반 게임 프로젝트의 리드 및 클라이언트·데이터 파이프라인 설계를 맡았습니다. 협업 데이터 자동화, AI 길찾기, 렌더링 최적화와 함께 장기 프로젝트의 스코프·R&R 리스크 관리까지 주도했습니다.',
      ],
      techRationale: [
        {
          name: 'Google Sheets 이원화 + JSON Serialization',
          reason: '기획자에게 친숙한 스프레드시트 편집 환경을 유지하면서 인게임 정규화 스키마를 물리적으로 분리해 고속 JSON 역직렬화와 협업 무결성을 동시에 확보하기 위해 구축했습니다.',
        },
      ],
      architecture: [
        '기획자 입력용 시트 → 수식 자동 정규화 → 인게임 로드용 시트 → JSON 추출 → Unity C# 구조체 자동 역직렬화 로더',
        'FSM 상태 기반 A* 경로 탐색 갱신 최적화 및 깊이 정렬 기준 통일을 통한 Z-Fighting 제거',
      ],
      troubleshooting: [
        {
          title: '단일 시트 공유로 인한 데이터 덮어쓰기 및 수동 파싱 오류 해결',
          problem: '기획자와 프로그래머가 같은 시트를 편집하며 수동 반영하는 과정에서 오타, 변수명 불일치, 덮어쓰기 충돌이 반복 발생했습니다.',
          cause: '기획 편집 영역과 런타임 로드 스키마가 물리적으로 분리되지 않았고 수동 이관 단계에 의존하고 있었습니다.',
          solution: '기획자용/인게임용 시트를 이원화하고 함수 정규화 → JSON 자동 추출 → Unity C# 역직렬화 파이프라인을 설계·구축했습니다.',
          result: '시트 이원화로 기획-개발 간 덮어쓰기 충돌과 수동 파싱 휴먼 에러를 원천 차단했습니다.',
        },
        {
          title: '초기 코사인 유사도 R&D 한계 분석 및 차기작 성과 연계',
          problem: '초기 R&D로 시도한 코사인 유사도 기반 패턴 판정이 변별력과 단일 스레드 연산 성능 면에서 한계를 보였습니다.',
          cause: '단일 유사도 지표 의존과 메인 스레드 순차 픽셀 처리 구조가 병목이었습니다.',
          solution: '실패 원인을 체계적인 오답노트로 정리해 후속작 Coloring Nightmare에서 자카드 채택 및 AsyncGPUReadback + Job System/Burst 병렬 파이프라인으로 완벽히 극복했습니다.',
          result: '초기 R&D 시행착오를 차기작 핵심 최적화 성과로 전환하고, 스코프·R&R 리스크 관리 기준을 정립했습니다.',
        },
      ],
    },
  },
  {
    id: 'exosister-audio',
    category: 'audio',
    categoryLabel: 'Audio · TA',
    title: 'Exosister 오디오 파이프라인 구축',
    subtitle: '외부 팀 FMOD Studio 초기 아키텍처 구축 · 동시 재생/메모리 최적화 및 온보딩 인계',
    period: '2026.06 (4일)',
    status: '완료',
    role: 'FMOD 오디오 아키텍처 설계 및 기술 온보딩 리드',
    tags: ['Unity', 'FMOD Studio', 'Cakewalk', 'Audio Optimization'],
    summary:
      '외부 팀의 FMOD Studio 이벤트·파라미터 초기 아키텍처를 4일 만에 구축하고 동시 재생 수 제한 및 압축 포맷으로 메모리·버퍼를 최적화했습니다. 외부 사운드 팀이 자립 운영할 수 있도록 기술 온보딩 가이드를 문서화해 인계했습니다.',
    metrics: ['4일 내 FMOD 아키텍처 구축', '동시 재생·메모리 최적화'],
    previewVariant: 'exosister-audio',
    thumbnail: 'images/exosister-fmod-mixer.webp',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '오디오 미들웨어 엔진 연동 경험이 부족했던 외부 졸업작품 팀(퀼트베어 팀)을 대상으로 FMOD Studio 표준 파이프라인 설계, 런타임 오디오 최적화 및 기술 온보딩 문서 인계를 4일 만에 완수했습니다.',
      ],
      techRationale: [
        {
          name: 'FMOD Studio & Cakewalk',
          reason: 'Unity 기본 AudioSource의 동적 제어 한계를 넘어 이벤트·파라미터 기반 인터랙티브 믹싱과 메모리 압축 정책을 체계화하기 위해 도입했습니다.',
        },
      ],
      architecture: [
        {
          text: '기획서 기반 BGM 전환·효과음 트리거·3D 거리 감쇄(Attenuation) FMOD Event/Parameter 초기 아키텍처',
          images: [
            {
              src: 'images/exosister-fmod-mixer.webp',
              caption: 'FMOD Studio 버스(BGM/SFX/UI) · Return Reverb · VCA 믹서 아키텍처',
            },
            {
              src: 'images/exosister-fmod-event.webp',
              caption: 'FMOD Saw_Combo 이벤트 타임라인 및 3D Spatializer 거리 감쇄 설정',
            },
          ],
        },
        '동시 재생 보이스(Max Instances) 제한 + 용도별 자산 압축 포맷 최적화 + 사운드 마스킹 방지 EQ/공간감 믹싱',
        '외부 사운드 인원이 독립적으로 이벤트를 확장할 수 있는 FMOD 실무 운영 가이드 및 템플릿 인계',
      ],
      troubleshooting: [
        {
          title: '외부 팀 미들웨어 진입 장벽 및 오디오 리소스 성능 리스크 단기 해소',
          problem: '외부 사운드 팀이 FMOD-Unity 연동 기준을 잡지 못해 제작이 지연되고 있었습니다. 비압축 에셋 남용과 무제한 동시 재생으로 런타임 메모리·버퍼 과부하와 마스킹 우려도 컸습니다.',
          cause: '초기 단계에서 이벤트 네이밍, 파라미터 규격, 보이스 제한, 압축 정책의 공통 기준이 잡혀 있지 않았습니다.',
          solution: '4일간 핵심 FMOD 이벤트·파라미터와 3D 감쇄·EQ 프리셋, 동시 재생 제한·압축 기준을 직접 구축하고 단계별 기술 온보딩 가이드를 문서화해 인계했습니다.',
          result: '단기간 내 안정적인 FMOD 오디오 파이프라인을 가동했고, 외부 사운드 팀이 스스로 운영할 수 있는 기반을 마련했습니다.',
        },
      ],
    },
  },
];

export const DEEP_DIVES: DeepDiveItem[] = [
  {
    id: 'dd-distributed-lobby',
    tag: 'DISTRIBUTED AUTH & SYNC',
    title: '분산 로비-게임 서버 & Redis TTL 2차 인증',
    projectRef: 'Project Run',
    diagramId: 'distributed-lobby-redis',
    summary:
      '전용 PC 중앙 로비 서버와 DNS로 진입점을 추상화하고 게임 서버 포화 시 신규 인스턴스를 동적 할당합니다. 로비 승인 시 mt19937 난수 일회성 토큰을 Redis에 60초 TTL(SETEX)로 기록하며, 게임 서버 입장 검증 통과 즉시 DEL로 소비해 우회 접속·재사용을 원천 차단합니다.',
    highlights: [
      '로비 포화 감지 시 신규 게임 서버 인스턴스 동적 할당',
      'Redis SETEX 60s + 2차 검증 통과 즉시 DEL 소비',
      'UNIX 타임스탬프 기반 RTT/Offset 보정 & 데드레커닝',
    ],
    logSnippet: [
      '[LobbyAuth] mt19937 Token -> Redis SETEX auth:tok 60 OK',
      '[GameServer] 2nd Verify OK -> Redis DEL auth:tok (1-Time)',
      '[TimeSync 완료] RTT: 14ms, Offset: -6ms | DeadReckoning',
    ],
  },
  {
    id: 'dd-ring-buffer-rapidjson',
    tag: 'NETWORK MEMORY & PARSER',
    title: 'TCP 원형 버퍼 & 1만 건 RapidJSON 벤치마크',
    projectRef: 'Project Run',
    diagramId: 'ring-buffer-rapidjson',
    summary:
      'TCP 스트림 분절·병합 처리 과정에서 발생하던 반복 힙 할당을 고정 크기 원형 버퍼(ReadIdx/WriteIdx)로 제거해 RTT 누적 병목을 해결했습니다. 서버 JSON 파서는 임의 데이터 1만 건 파싱 벤치마크로 nlohmann/json과 RapidJSON을 직접 비교해 RapidJSON을 최종 채택했습니다.',
    highlights: [
      'Zero-Allocation 고정 원형 버퍼 메모리 재사용',
      'TCP 패킷 분절(Fragmentation)·병합(Coalescing) 일괄 조립',
      '1만 건 임의 데이터 벤치마크 기반 RapidJSON 최종 채택',
    ],
  },
  {
    id: 'dd-trade-acid',
    tag: 'DATA INTEGRITY & ACID',
    title: '권위형 거래 서버 & Redis MULTI/EXEC 원자성',
    projectRef: '온라인 아이템 거래 서버',
    diagramId: 'authoritative-trade-acid',
    summary:
      '클라이언트를 신뢰하지 않는 C++ IOCP/TCP 권위형 거래 구조 위에 2중 무결성 방어선을 구축했습니다. 양측 Confirm 시 DB 접근 전에 서버 메모리 Deque에서 인벤토리 교환을 사전 시뮬레이션해 슬롯 부족을 차단하고, 통과 건만 Redis MULTI/EXEC 단일 트랜잭션으로 커밋합니다.',
    highlights: [
      'Deque 서버 메모리 인벤토리 사전 시뮬레이션 검증',
      '슬롯 부족·비정상 요청 시 DB 접근 전 즉시 반려',
      'Redis MULTI/EXEC 일괄 실행으로 아이템 복사·증발 차단',
    ],
  },
  {
    id: 'dd-async-parallel',
    tag: 'ASYNC & MULTITHREAD',
    title: 'AsyncGPUReadback & Job System/Burst 병렬 파이프라인',
    projectRef: 'Coloring Nightmare',
    diagramId: 'async-gpu-job-burst',
    summary:
      '실시간 드로잉 픽셀 판정 시 발생하던 동기 GPU 플러시 스톨과 메인 스레드 부하를 해소하기 위해, AsyncGPUReadback 비동기 회수 → Zero-GC NativeArray 적재 → Unity C# Job System + Burst Compiler 워커 스레드 병렬 자카드 연산 파이프라인으로 재설계했습니다.',
    highlights: [
      'AsyncGPUReadback 논블로킹 GPU 텍스처 회수',
      'NativeArray 무할당 버퍼 + Job System/Burst SIMD 병렬화',
      '2주 비교 검증(코사인·자카드·다이스) 후 자카드 최종 채택',
    ],
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...CORE_PROJECTS, ...ADDITIONAL_PROJECTS];
