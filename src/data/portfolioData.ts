import type {
  ArchiveCategory,
  DeepDiveItem,
  EngineeringNote,
  ProfileData,
  ProjectItem,
  ProjectOverviewRow,
  SectionNavItem,
  TechStackRow,
} from '../types/portfolio';

export const SECTION_NAV: SectionNavItem[] = [
  { id: 'overview', label: '개발 방향', shortLabel: '개발 방향' },
  { id: 'project-list', label: '전체 프로젝트 일람', shortLabel: '프로젝트 일람' },
  { id: 'tech-stack', label: '보유 기술', shortLabel: '보유 기술' },
  { id: 'core-projects', label: '주요 서버·시스템 프로젝트', shortLabel: '주요 프로젝트' },
  { id: 'deep-dive', label: '핵심 구조 정리', shortLabel: '핵심 구조' },
  { id: 'additional-projects', label: '협업·오디오·툴 프로젝트', shortLabel: '협업·오디오·툴' },
];

export const ARCHIVE_FILTERS: { id: ArchiveCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'award', label: '수상' },
  { id: 'devops', label: '운영·자동화' },
  { id: 'pipeline', label: '파이프라인' },
  { id: 'audio', label: '오디오·TA' },
];

export const PROFILE: ProfileData = {
  name: '정호준',
  handle: 'HighCaffeine',
  role: 'C++ Game Server Programmer',
  positioning: 'C++ 비동기 게임 서버와 실시간 동기화, 운영 자동화를 다루는 서버 프로그래머',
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

export const PROJECT_OVERVIEW_ROWS: ProjectOverviewRow[] = [
  {
    projectId: 'project-run',
    title: 'Project Run',
    category: '졸업작품',
    period: '2026.02 ~ 2026.06',
    role: 'TD / 네트워크·서버 총괄',
    tech: 'C++, IOCP, Redis, Unity',
    statusOutcome: '완료 (대표작)',
    isRepresentative: true,
  },
  {
    projectId: 'item-trade-server',
    title: '온라인 아이템 거래 서버',
    category: '수업 과제',
    period: '2025.08 ~ 2025.12',
    role: '서버 설계 및 개발',
    tech: 'C++, IOCP, Redis',
    statusOutcome: '완료',
  },
  {
    projectId: 'mocap-network-rd',
    title: '모션캡쳐 네트워크 최적화 R&D',
    category: '외부 R&D',
    period: '2024.02 ~ 2025.07',
    role: '클라이언트·네트워크 프로그래머',
    tech: 'Unity, C#, Xsens, Protobuf',
    statusOutcome: '완료',
  },
  {
    projectId: 'coloring-nightmare',
    title: 'Coloring Nightmare',
    category: '학기작',
    period: '2025.08 ~ 2025.12',
    role: 'TD / 시스템 프로그래밍',
    tech: 'Unity, C#, Job System, Burst',
    statusOutcome: '완료',
  },
  {
    projectId: 'monster-hair-salon',
    title: 'Monster Hair Salon',
    category: '졸업작품',
    period: '2026.07 ~ 2026.12',
    role: '테크니컬 오디오 디렉터, TA',
    tech: 'Unity, FMOD, URP, DAW',
    statusOutcome: '완료 · Creative상',
    hasAward: true,
  },
  {
    projectId: 'smilegate-sandbox',
    title: '스마일게이트 산학 협업',
    category: '산학 협력',
    period: '2025.05 ~ 2025.07',
    role: '프로그래머, 기획',
    tech: 'Unity, C# (NDA)',
    statusOutcome: '완료 · 창의상',
    hasAward: true,
  },
  {
    projectId: 'studio-automation',
    title: '스튜디오 출퇴근·알림 자동화',
    category: '운영 지원',
    period: '2026.02 ~ 2026.08',
    role: '봇·자동화 시스템 개발 및 유지보수',
    tech: 'Python, Ubuntu, GAS, Discord API',
    statusOutcome: '완료',
  },
  {
    projectId: 'pc-provisioning',
    title: '강의실 PC 자동 설치 도구',
    category: '행정 지원',
    period: '2026.01 ~ 2026.08',
    role: '실습실 배포 자동화 프로그램 개발',
    tech: 'Batch Script, PowerShell',
    statusOutcome: '완료',
  },
  {
    projectId: 'wak-ent-story',
    title: 'Wak Ent. Story',
    category: '외부 팀',
    period: '2024.02 ~ 2025.07',
    role: '팀장 / 프로그래머 / 기획 총괄',
    tech: 'Unity, Google Sheets API',
    statusOutcome: '종료',
  },
  {
    projectId: 'exosister-audio',
    title: 'Exosister',
    category: '외부 협업',
    period: '2026.06',
    role: 'FMOD 사운드 미들웨어 서포터',
    tech: 'Unity, FMOD',
    statusOutcome: '완료',
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'why-full-pipeline',
    title: '개발 방향',
    lead: '주력은 C++ 게임 서버(IOCP, 분산 구조, 데이터 동기화)입니다. 팀 프로젝트를 진행하면서 필요한 파트가 생기면 서버 외에도 클라이언트, 자동화 툴, 사운드 파트를 직접 맡아 작업했습니다.',
    bullets: [
      {
        keyword: '클라이언트 및 테스트 툴',
        text: '서버에서 만든 패킷 처리나 시간 동기화가 실제 게임에서 제대로 동작하는지 확인하기 위해 Unity 클라이언트와 테스트 툴을 같이 구현했습니다.',
      },
      {
        keyword: '반복 작업 자동화',
        text: '서버 배포나 실습실 PC 세팅, 예약 관리처럼 수작업으로 하다가 누락이 생기는 일이 많아서 Docker/GitHub Actions 배포, 예약 봇, PC 일괄 설치 도구를 만들어 사용했습니다.',
      },
      {
        keyword: '사운드 및 TA 작업',
        text: '졸업작품과 협업 프로젝트에서 사운드·라이팅 파트를 맡았고, FMOD 연동 구조, 한글 대사 처리 로직, 에디터 툴까지 직접 코드로 작성해 적용했습니다.',
      },
    ],
  },
  {
    id: 'experience-transfer',
    title: '앞선 경험을 다음 작업으로 이어간 과정',
    lead: '이전 프로젝트에서 겪은 시행착오와 자동화 경험을 정리해 두고, 다음 프로젝트의 설계와 문제 해결에 바로 적용했습니다.',
    bullets: [
      {
        keyword: '군 복무(Batch·XML 자동화) -> 강의실 PC 자동 설치 도구',
        text: '군 복무 중 다룬 배치 스크립트·XML 자동화 경험을 바탕으로, config.txt로 설치 목록을 분리한 강의실 PC 자동 설치 도구를 단독 개발해 설치 누락 0건을 달성했습니다.',
      },
      {
        keyword: 'Wak Ent. Story(시트 분리) -> 스튜디오 출퇴근부 시간 검증',
        text: 'Google Sheets를 입력용·로드용으로 나눠 충돌을 막은 경험을 바탕으로, 셀 잠금과 GAS 구글 서버 시간 기록으로 출퇴근부 임의 수정을 막았습니다.',
      },
      {
        keyword: 'Wak Ent. Story(유사도 실패 기록) -> Coloring Nightmare(병렬화)',
        text: '코사인 유사도 단일 스레드 계산의 한계를 정리해 둔 뒤, 다음 작품에서 자카드 유사도 채택과 AsyncGPUReadback + Job System/Burst 병렬 처리로 해결했습니다.',
      },
    ],
  },
];

export const TECH_STACKS: TechStackRow[] = [
  {
    category: '서버 · 네트워크',
    badge: '주력 기술',
    items: [
      {
        name: 'C / C++',
        evidence:
          'Windows IOCP 비동기 서버, TCP/UDP 소켓, 고정 원형 버퍼 패킷 조립, Protobuf IDL, 1만 건 비교 테스트 후 RapidJSON 채택, spdlog 일자별 로그 분리',
      },
      {
        name: 'Redis',
        evidence:
          'mt19937 난수 기반 60초 TTL 일회용 토큰 2차 검증(SETEX 저장 후 접속 확인 즉시 DEL 삭제), MULTI/EXEC 트랜잭션으로 아이템 거래 일괄 반영',
      },
      {
        name: 'Docker · Azure · CI/CD',
        evidence:
          'Windows NanoServer 멀티 컨테이너(docker-compose), GitHub Actions & PowerShell 원클릭 배포, Ubuntu 24시간 상시 봇 운영',
      },
      {
        name: 'spdlog · Sentry · Webhook 알림',
        evidence:
          'spdlog 일자별 서버 로그 저장, 크래시 시 Sentry 예외 수집 및 docker inspect + 최신 로그 Tail 15줄 Slack/Discord Webhook 실시간 전송',
      },
    ],
  },
  {
    category: '클라이언트 · 그래픽스',
    badge: '활용 기술',
    items: [
      {
        name: 'Unity (C#)',
        evidence:
          'Job System · Burst Compiler · NativeArray · AsyncGPUReadback 병렬 처리, 비동기 UDP 수신 Task, Custom Editor 툴 제작',
      },
      {
        name: 'URP Shader · Lighting · Stencil',
        evidence:
          'URP Render Asset 스텐실 버퍼 아웃라인, M_LitRawImage_URP·SpriteSkewShadow·WorldFogObject 커스텀 셰이더, MaterialPropertyBlock과 TimeOfDay 2.5D 라이팅 제어',
      },
    ],
  },
  {
    category: '오디오 · 운영 자동화',
    badge: '협업·도구',
    items: [
      {
        name: 'FMOD Studio · Wwise · Cakewalk',
        evidence:
          '5대 카테고리 SFX 제작 및 DAW 믹싱·마스터링, 5종 SoundDataSO·4채널 VCA·스냅샷 덕킹, 한글 연음·억양 기반 대사 보이스 생성기 구현, Wwise RTPC·SoundBank·3D 공간 음향 이해',
      },
      {
        name: 'Python · Discord API · GAS',
        evidence:
          'Ubuntu 24시간 실습실 자동 예약 봇 구축, GAS 구글 서버 시간 기록과 셀 잠금으로 출퇴근부 조작 방지',
      },
      {
        name: 'Batch · PowerShell',
        evidence:
          'config.txt 설정 분리를 통한 강의실 PC 자동 설치(설치 누락 0건), docker inspect + spdlog Webhook 크래시 감시 연동',
      },
    ],
  },
];

export const CORE_PROJECTS: ProjectItem[] = [
  {
    id: 'project-run',
    category: 'core',
    categoryLabel: '졸업작품 · 분산 서버',
    isRepresentative: true,
    title: 'Project Run',
    subtitle: '로비-게임 분산 C++ IOCP 멀티플레이 서버 및 Azure CI/CD 배포 환경 구축',
    period: '2026.02 ~ 2026.06',
    status: '완료',
    role: 'TD / 네트워크·서버 총괄',
    tags: ['C++ IOCP', 'Redis', 'RapidJSON', 'Docker · Azure', 'Unity URP'],
    oneLiner:
      '2인 협동 탈출 액션 게임의 로비-게임 분산 C++ IOCP 서버와 Azure 자동 배포 파이프라인을 총괄 설계·구현한 대표 프로젝트입니다.',
    keyBullets: [
      {
        keyword: '동적 분산 로비 & 2차 토큰 인증',
        text: '전용 PC에 중앙 로비와 DNS를 두고 게임 서버가 꽉 차면 새 인스턴스를 띄워 넘겨줍니다. 로비에서 발급한 mt19937 토큰을 Redis 60초 TTL(SETEX)로 저장하고, 게임 서버 접속 확인 즉시 DEL로 지워 우회 접속을 막았습니다.',
      },
      {
        keyword: '원형 버퍼 RTT 개선 & 파서 교체',
        text: '고정 크기 원형 버퍼로 TCP 패킷 분절·병합과 반복 힙 할당을 없애 RTT 14ms / Offset -6ms 동기화를 맞췄습니다. 임의 데이터 1만 건 비교 테스트 후 부하가 적은 RapidJSON을 최종 선택했습니다.',
      },
      {
        keyword: 'CI/CD · 로그 알림 & 클라이언트 툴',
        text: 'Windows NanoServer Docker·Azure 원클릭 배포, spdlog 일자별 로깅 + Sentry/Webhook(Tail 15줄) 크래시 알림, NavMesh 핫스왑, URP 스텐실·맵 에디터 툴을 구현했습니다.',
      },
    ],
    summary:
      '2인 협동 탈출 액션 게임의 분산 멀티플레이 서버와 배포·장애 확인 환경을 총괄 구현한 대표 프로젝트입니다. 전용 PC의 중앙 로비 서버가 접속을 받아 게임 서버가 포화되면 새 인스턴스를 동적으로 띄워 연결합니다. 고정 원형 버퍼로 TCP 패킷 처리 지연을 줄이고, Redis 60초 TTL 일회용 토큰 2차 검증과 UNIX 타임스탬프 기반 RTT/Offset 보정·데드레커닝을 적용했습니다.',
    metrics: ['RTT 14ms · Offset -6ms', 'Redis 60초 TTL 2차 검증', '1만 건 RapidJSON 벤치마크'],
    previewVariant: 'project-run',
    thumbnail: 'images/project-run-toon-result.webp',
    githubUrl: 'https://github.com/HighCaffeine/ProjectRun',
    extraGithubUrls: [
      { label: '서버', url: 'https://github.com/HighCaffeine/ProjectRunServer' },
    ],
    youtubeUrl: 'https://youtu.be/6oY7_JEU9KQ',
    notionUrl: '',
    details: {
      overview: [
        '2인 실시간 협동 탈출 액션 게임(청강문화산업대학교 졸업작품 1학기)의 분산 서버, 네트워크 동기화, 클라우드 배포, 클라이언트 코어 툴을 총괄 개발했습니다.',
        '전용 PC에 중앙 로비 서버와 DNS를 두어 하드코딩 IP 의존을 없앴습니다. 게임 서버 인원이 가득 차면 로비에서 새 게임 서버 인스턴스를 띄워 접속을 이어주는 구조로 만들었습니다.',
      ],
      techRationale: [
        {
          name: 'C++ & Windows IOCP',
          reason: '실시간 멀티플레이 패킷을 스레드 대기 없이 비동기 I/O로 처리해 지연 편차를 줄이려고 선택했습니다.',
        },
        {
          name: 'RapidJSON (vs nlohmann/json 1만 건 비교)',
          reason: '기믹·맵 데이터를 읽을 때 틱 레이트가 떨어지는 것을 막기 위해 임의 데이터 1만 건 파싱 테스트를 돌렸습니다. 속도와 메모리 할당량에서 앞선 RapidJSON으로 교체했습니다.',
        },
        {
          name: 'Redis (60초 TTL 일회용 토큰)',
          reason: '로비와 게임 서버 사이에서 2차 접속 토큰을 디스크 접근 없이 빠르게 확인하려고 도입했습니다. mt19937 난수 토큰을 60초 TTL(SETEX)로 넣고, 게임 서버 확인 즉시 DEL로 삭제해 재사용을 막았습니다.',
        },
        {
          name: 'Docker (Windows NanoServer) & Azure / GitHub Actions',
          reason: '로컬 PC와 클라우드 간 C++ 런타임·DLL(Sentry, RecastNavigation) 환경 차이를 없애고, Redis와 묶어 자동 배포하려고 사용했습니다.',
        },
        {
          name: 'spdlog · Sentry · Slack/Discord Webhook',
          reason: '서버를 오래 켜 둘 때 단일 로그 파일이 너무 커지지 않게 spdlog 일자별 로테이션을 뒀습니다. 크래시가 나면 Sentry 예외 수집과 최신 로그 Tail 15줄 Webhook 알림이 같이 전송돼 바로 원인을 찾도록 했습니다.',
        },
      ],
      architecture: [
        '로비-게임 분산 흐름: 클라이언트 DNS 접속 -> 중앙 로비 인증 및 여유 서버 확인 -> 포화 시 새 게임 서버 인스턴스 실행 -> 접속 주소 전달 및 인계',
        '원형 버퍼 패킷 엔진: TCP 스트림이 쪼개지거나 합쳐져 들어와도 고정 크기 버퍼를 재사용해 경계 단위로 조립·처리하고 동적 메모리 할당을 없앴습니다.',
        '2차 토큰 검증: 로비 승인 시 mt19937 난수 토큰을 Redis에 SETEX(60초 TTL) 저장 -> 게임 서버 접속 시 조회 후 즉시 DEL 삭제, 미인증 세션은 바로 연결을 끊었습니다.',
        {
          text: 'UNIX 타임스탬프 동기화: 패킷 절대 시각으로 RTT(14ms)와 Offset(-6ms)을 계산하고 클라이언트 보간·데드레커닝을 적용했습니다.',
          images: [
            {
              src: 'images/project-run-timesync.webp',
              caption: '로비 -> 게임 서버 핸드오버 토큰 및 TimeSync 실측 로그 (RTT 14ms, Offset -6ms)',
            },
          ],
        },
        '로그·크래시 추적: spdlog 일자별 로그 분리 -> 크래시 시 Sentry 예외 수집 + docker inspect 및 최신 로그 Tail 15줄 Slack/Discord Webhook 알림 연동',
        {
          text: '배포·맵 핫스왑 자동화: CMake POST_BUILD + PowerShell + GitHub Actions 원클릭 배포, docker cp로 이미지 재빌드 없이 런타임 NavMesh 교체',
          images: [
            {
              src: 'images/project-run-cicd.webp',
              caption: 'GitHub Actions Server CI/CD & Docker Push 파이프라인 및 DLL 종속성 해결 이력',
            },
          ],
        },
        {
          text: '클라이언트 코어/그래픽스: 인게임 맵 에디터 툴, URP Render Asset 스텐실 아웃라인, 툰 셰이더, 갓레이 최적화',
          images: [
            {
              src: 'images/project-run-editor.webp',
              caption: 'Unity 커스텀 기믹 배치 팔레트 및 MapEditorTool 제작 툴',
            },
            {
              src: 'images/project-run-toon-result.webp',
              caption: 'URP 툰 셰이더 및 스텐실 아웃라인 인게임 적용 결과',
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
          title: 'TCP 패킷 분절·병합과 반복 메모리 할당으로 인한 RTT 급증 해결',
          problem: '멀티플레이 테스트 중 RTT가 계속 쌓이면서 실시간 조작이 불가능할 정도로 지연이 커졌습니다.',
          cause: '처음에는 GC나 힙 할당만 의심했으나 실무자 피드백과 송수신 로그를 대조해 보니, 서버-클라이언트 간 패킷 처리 단위가 맞지 않고 수신부에서 매번 메모리를 새로 할당·복사하는 점이 병목이었습니다.',
          solution: '고정 크기 원형 버퍼를 도입해 버퍼 메모리를 재사용하고, 쪼개지거나 합쳐져 온 TCP 스트림을 패킷 경계에 맞춰 조립한 뒤 한 번에 넘기도록 고쳤습니다.',
          result: '불필요한 동적 할당이 사라지면서 RTT가 쌓이는 문제를 없앴고, 고정 버퍼 재사용만으로 실시간 지연이 크게 줄어드는 것을 직접 확인했습니다.',
        },
        {
          title: '로비 우회 접속 방지 및 지연 구간 위치 떨림 보정',
          problem: '패킷을 변조해 로비를 거치지 않고 게임 룸으로 바로 들어갈 수 있는 허점과, 지연이 튀는 구간에서 캐릭터 위치가 끊기는 현상이 나타났습니다.',
          cause: '게임 서버가 로비 통과 여부를 빠르게 확인할 토큰 저장소가 없었고, 단순 좌표 덮어쓰기로는 지연 편차를 메울 수 없었습니다.',
          solution: 'Redis 60초 TTL 일회용 토큰(mt19937 난수, 확인 즉시 삭제) 2차 인증을 붙이고, UNIX 타임스탬프로 RTT(14ms)/Offset(-6ms)을 구해 데드레커닝 보간을 적용했습니다.',
          result: '입장 지연을 늘리지 않고 무단 접속을 막았으며, 지연이 흔들리는 환경에서도 이동 화면이 부드럽게 유지됐습니다.',
        },
        {
          title: 'Azure 수동 배포 누락·크래시 인지 지연과 맵 수정 시 재빌드 비효율 해결',
          problem: 'C++ 실행 파일과 의존 DLL, NavMesh를 수동으로 올리다 파일이 빠지는 일이 잦았고, 로그가 한 파일에 쌓여 크래시 원인을 늦게 알게 됐습니다. 맵만 고쳐도 Docker 이미지를 통째로 다시 빌드해야 했습니다.',
          cause: '빌드·배포 자동화, 일자별 로그 분리·알림, 맵 데이터만 따로 갈아끼우는 경로가 없었습니다.',
          solution: 'CMake POST_BUILD + PowerShell + GitHub Actions 원클릭 배포와 docker cp 기반 NavMesh 핫스왑을 만들었습니다. 이어 spdlog 일자별 로그를 분리하고 크래시 직전 Tail 15줄을 Sentry와 Slack/Discord Webhook으로 보내도록 연동했습니다.',
          result: '배포 시간을 초 단위로 줄이고 날짜별 장애 추적이 쉬워졌습니다. 원격 서버에 직접 붙지 않아도 Webhook 알림과 로그 15줄만으로 바로 원인을 파악했습니다.',
        },
      ],
    },
  },
  {
    id: 'item-trade-server',
    category: 'core',
    categoryLabel: '수업 과제 · C++ 서버',
    title: '온라인 아이템 거래 서버',
    subtitle: 'Deque 메모리 사전 검사 & Redis MULTI/EXEC 기반 거래 서버',
    period: '2025.08 ~ 2025.12',
    status: '완료',
    role: '서버 설계 및 개발',
    tags: ['C++ IOCP', 'TCP/IP', 'Redis MULTI/EXEC', 'STL Deque'],
    oneLiner:
      '아이템 복사·증발과 패킷 변조를 막기 위해 메모리 사전 계산과 Redis 트랜잭션을 묶어 구현한 권위형 거래 서버입니다.',
    keyBullets: [
      {
        keyword: 'IOCP/TCP 권위형 상태 제어',
        text: '클라이언트의 거래 요청과 확정 패킷을 그대로 믿지 않고, 서버가 소유권과 거래 상태 전이를 직접 검증·통제했습니다.',
      },
      {
        keyword: 'Deque 메모리 사전 계산',
        text: '양쪽 확정 시 DB에 쓰기 전에 서버 메모리 Deque에 인벤토리를 복사해 교환 후 빈 슬롯이 남는지 먼저 돌려보고, 부족하면 DB 접근 전에 취소했습니다.',
      },
      {
        keyword: 'Redis MULTI/EXEC 일괄 반영',
        text: '사전 검사를 통과한 거래만 단일 트랜잭션으로 묶어 실행해 중간 장애 시 한쪽만 갱신되는 아이템 복사를 막았습니다.',
      },
    ],
    summary:
      '온라인 게임 거래에서 생기는 아이템 복사·증발과 패킷 변조를 막기 위해 만든 권위형 거래 서버입니다. 양쪽이 확정 패킷을 보내면 DB를 건드리기 전에 서버 메모리 Deque에서 교환 결과를 먼저 계산해 보고, 통과한 거래만 Redis MULTI/EXEC 단일 트랜잭션으로 반영했습니다.',
    metrics: ['DB 접근 전 100% 사전 차단', 'Redis MULTI/EXEC 원자성', '권위형 IOCP 거래 제어'],
    previewVariant: 'item-trade',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/CKOnlineGameProgramming',
    youtubeUrl: 'https://youtu.be/eQ0fqWbNnHA',
    notionUrl: '',
    details: {
      overview: [
        '여러 플레이어가 동시에 아이템을 거래할 때 패킷 변조, 인벤토리 공간 부족으로 인한 아이템 증발, 서버 장애 시 한쪽만 반영되는 아이템 복사 문제를 막는 거래 서버를 단독 구현했습니다.',
      ],
      techRationale: [
        {
          name: 'C++ IOCP & TCP/IP',
          reason: '동시에 들어오는 거래 패킷을 스레드 블로킹 없이 비동기로 처리하면서도 거래 단계 순서와 전달 신뢰성을 지키려고 사용했습니다.',
        },
        {
          name: 'C++ STL Deque 메모리 시뮬레이션',
          reason: 'DB에 쓰기 전에 서버 메모리에서 양쪽 인벤토리 교환 결과를 먼저 계산해, 롤백 비용 없이 슬롯 부족이나 잘못된 요청을 걸러내려고 적용했습니다.',
        },
        {
          name: 'Redis MULTI / EXEC Transaction',
          reason: '인메모리 DB의 빠른 응답 속도를 유지하면서 두 계정의 차감·지급 명령을 하나의 트랜잭션으로 묶어 한꺼번에 반영하려고 채택했습니다.',
        },
      ],
      architecture: [
        '권위형 거래 상태 머신: 클라이언트는 요청·확정 패킷만 보내고 실제 소유권 확인과 상태 전환은 서버가 전담했습니다.',
        '1차 메모리 검사: Redis에서 양쪽 인벤토리를 서버 메모리 Deque로 불러옴 -> 교환 후 빈 슬롯 여유 계산 -> 부족하면 DB 접근 없이 즉시 거래 취소',
        '2차 트랜잭션 반영: 1차 검사를 통과한 거래만 MULTI ~ EXEC 블록에 담아 양쪽 인벤토리 갱신을 한 번에 실행했습니다.',
      ],
      troubleshooting: [
        {
          title: '패킷 변조 및 인벤토리 슬롯 부족에 따른 아이템 증발 차단',
          problem: '클라이언트 판단을 믿거나 서버가 단순 중계만 하면 패킷을 조작해 아이템을 복사하거나 빈칸이 모자라 아이템이 증발할 수 있었습니다.',
          cause: 'DB에 차감·지급을 차례대로 쓰기 전에 교환 후 상태를 미리 확인하는 서버 메모리 단계가 없었습니다.',
          solution: '양측 확정 패킷을 받으면 Redis 인벤토리를 임시 Deque에 복사해 교환 완료 후 빈 슬롯을 먼저 계산하고, 공간이 모자라면 DB 접근 없이 바로 거래를 취소하게 만들었습니다.',
          result: '인벤토리 초과 오류와 패킷 변조 시도를 DB 접근 전 단계에서 100% 막았습니다.',
        },
        {
          title: '거래 도중 장애 시 한쪽만 갱신되는 데이터 불일치 방지',
          problem: 'A 유저 인벤토리에서 아이템을 뺀 직후 서버에 문제가 생기면 B 유저는 아이템을 받지 못하는 불일치가 날 수 있었습니다.',
          cause: '두 유저의 인벤토리 수정 쿼리가 따로 실행돼 둘 중 하나만 반영될 여지가 있었습니다.',
          solution: '사전 검사를 통과한 거래만 Redis MULTI 블록에 양쪽 갱신 명령을 모두 넣고 EXEC로 한꺼번에 실행하도록 구성했습니다.',
          result: '중간에 예외가 나더라도 양쪽 데이터가 같이 바뀌거나 아예 안 바뀌도록 안전장치를 갖췄습니다.',
        },
      ],
    },
  },
  {
    id: 'mocap-network-rd',
    category: 'core',
    categoryLabel: '외부 R&D · 네트워크',
    title: '모션캡쳐 네트워크 최적화 R&D',
    subtitle: 'MVN 바이너리 역직렬화 · Protobuf IDL · 비동기 UDP 수신 및 본 오프셋 보정',
    period: '2024.02 ~ 2025.07',
    status: '완료',
    role: '클라이언트·네트워크 프로그래머',
    tags: ['Unity C#', 'Async UDP', 'Binary Packet', 'Protobuf IDL', 'Xsens MVN'],
    oneLiner:
      '버추얼 라이브 방송용 모션 데이터를 끊김 없이 보내기 위해 최소한의 데이터만 남긴 패킷 구조와 비동기 UDP 수신·본 보정 파이프라인을 검증한 R&D입니다.',
    keyBullets: [
      {
        keyword: '최소 데이터 전송 & Protobuf IDL',
        text: 'Xsens MVN 압축 바이너리를 분석해 불필요한 필드를 뺀 경량 헤더를 재설계하고, Protobuf IDL 스키마로 패킷 크기를 줄였습니다.',
      },
      {
        keyword: '3단계 변환 & 비동기 UDP Task',
        text: '센서 -> 휴머노이드 변환 -> VRM 적용 3단계로 나누고, 매 프레임 직렬화·수신 처리를 비동기 Task로 빼서 지연을 줄였습니다(CancellationToken · Stopwatch RTT 측정).',
      },
      {
        keyword: 'Quaternion.Inverse 보정 & 세팅 툴',
        text: 'T포즈 기준 본·센서 위치와 회전값을 저장해 두고 Quaternion.Inverse로 현재 센서가 얼마나 이동·회전했는지 역산해 모델에 적용했습니다. BoneRebinder·SensorEditorWindow로 교체 세팅 시간을 줄였습니다.',
      },
    ],
    summary:
      '버추얼 라이브 방송에서 초당 수십 프레임씩 들어오는 Xsens 모션캡처 센서 데이터를 최소한의 데이터만 보내 지연 없이 동기화하려고 진행한 R&D 프로젝트입니다. MVN 바이너리 역직렬화, Protobuf IDL 경량화, 스트리머-중앙-카메라 3-Tier 구조 설계, 비동기 UDP 수신과 Quaternion.Inverse 본 보정 툴을 구현했습니다.',
    metrics: ['MVN 바이너리 · Protobuf IDL', '3-Tier 분산 아키텍처 기획', '논블로킹 UDP · RTT 계측'],
    previewVariant: 'mocap-rd',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/VirtualMotionCapture',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '버추얼 라이브 방송 환경에서 Xsens 모션캡처 센서 데이터를 빠르게 송수신하고, 서로 다른 리깅의 VRM 아바타에 바로 적용하기 위한 네트워크·툴 R&D를 진행했습니다.',
        '단일 클라이언트 실시간 동기화 프로토타입 검증을 마쳤으며, 설계한 Protobuf IDL 스키마와 스트리머-중앙-카메라 3-Tier 다중 송출 구조로 확장할 수 있게 모듈화했습니다.',
      ],
      techRationale: [
        {
          name: 'UDP Socket & Async Task (CancellationToken · Stopwatch)',
          reason: '지난 프레임을 다시 받는 것보다 지금 움직임을 바로 그리는 게 중요해 UDP를 선택했습니다. 메인 렌더링 루프가 멈추지 않게 수신·파싱을 비동기 Task로 뺐습니다.',
        },
        {
          name: 'MVN Binary Deserialization & Protobuf IDL',
          reason: '기본 패킷에 불필요한 데이터가 많아, 여러 클라이언트 송출에 맞춰 최소한의 데이터만 보내는 경량 헤더와 Protobuf 스키마를 설계·검증했습니다.',
        },
      ],
      architecture: [
        '패킷 처리: Xsens MVN 압축 바이너리 역직렬화 -> 불필요한 필드를 뺀 경량 커스텀 헤더 적용 -> 다중 송출용 Protobuf IDL 스키마 설계',
        '3-Tier 송출 구조: 스트리머(송출) -> 중앙 컨트롤(중계·제어) -> 다중 카메라(렌더링) 구조를 설계하고 단일 클라이언트 실시간 동기화로 먼저 검증했습니다.',
        '비동기 수신부: UdpClient + Async Task로 백그라운드 수신 큐를 분리하고, CancellationToken 종료 관리와 Stopwatch 실시간 RTT 측정을 붙였습니다.',
        '본 오프셋 보정 및 툴: T포즈 기준 본·센서 위치·회전값을 저장해 두고 Quaternion.Inverse로 현재 센서가 얼마나 이동·회전했는지 역산해 센서 -> 휴머노이드 변환 -> VRM 적용 3단계로 반영했습니다. wristDeadzone/pinchDeadzone 가상 짐벌(SelfieCamController), BoneRebinder·SensorEditorWindow 툴을 만들었습니다.',
      ],
      troubleshooting: [
        {
          title: '고빈도 UDP 모션 패킷 수신으로 인한 메인 스레드 프레임 저하 해결',
          problem: '초당 수십 프레임씩 쏟아지는 모션 패킷을 Unity 메인 스레드에서 직접 받고 풀다 보니 화면 프레임이 떨어졌습니다.',
          cause: '소켓 수신 대기와 바이너리 역직렬화가 메인 렌더링 루프를 가로막고 있었습니다.',
          solution: 'UdpClient 수신과 매 프레임 직렬화·역직렬화 처리를 비동기 Task로 빼고 CancellationToken으로 종료 시 정리되게 했습니다. Stopwatch로 RTT를 재면서 경량 헤더와 Protobuf IDL을 적용했습니다.',
          result: '네트워크 수신과 렌더링 스레드를 분리해 프레임이 안정적으로 유지됐고, 다중 카메라 송출로 넓힐 기반을 만들었습니다.',
        },
        {
          title: '좌표계 차이로 인한 관절 뒤틀림, 손 떨림 및 아바타 교체 병목 해결',
          problem: 'Xsens(오른손 좌표계) 데이터를 Unity(왼손 좌표계) 아바타에 바로 넣으면 관절이 뒤틀리고, 손의 미세한 떨림 때문에 카메라 화면이 흔들렸습니다. 아바타를 바꿀 때마다 Bone/BindPose를 수동으로 다시 맞춰야 했습니다.',
          cause: '엔진별 축 정의와 아바타 리깅 기준 차이가 보정되지 않았고, 떨림 필터와 씬 외부 저장 툴이 없었습니다.',
          solution: '좌표계 축을 변환한 뒤 T포즈 기준값을 저장해 Quaternion.Inverse로 회전·이동 차이를 역산해 적용했습니다. SelfieCamController(wristDeadzone/pinchDeadzone)로 미세 떨림을 걸러내고, BoneRebinder·SensorEditorWindow(JSON 저장)로 세팅값을 재사용하게 만들었습니다.',
          result: '아바타가 바뀌어도 관절이 자연스럽게 맞고 카메라 흔들림도 줄었으며, 아바타 교체 시 매번 다시 세팅하던 수작업을 없앴습니다.',
        },
      ],
    },
  },
  {
    id: 'coloring-nightmare',
    category: 'core',
    categoryLabel: '학기작 · 병렬 처리',
    title: 'Coloring Nightmare',
    subtitle: 'AsyncGPUReadback · Job System · Burst 병렬 처리 및 도안 유사도 판정 엔진',
    period: '2025.08 ~ 2025.12',
    status: '완료',
    role: 'TD / 시스템 프로그래밍',
    tags: ['Unity C#', 'Job System · Burst', 'AsyncGPUReadback', 'NativeArray'],
    oneLiner:
      '실시간 드로잉 픽셀 비교 시 화면이 멈추는 문제를 AsyncGPUReadback과 Job System·Burst 병렬 처리로 해결한 2D 액션 게임입니다.',
    keyBullets: [
      {
        keyword: '비동기 GPU 읽기 & 병렬 픽셀 비교',
        text: 'GPU RenderTexture -> AsyncGPUReadback -> NativeArray -> Job System + Burst 워커 스레드 흐름으로 픽셀을 나눠 비교해 프레임 끊김을 없앴습니다.',
      },
      {
        keyword: '2주 비교 검증 후 자카드 선택 & MVP',
        text: '1주 프로토타입 제작 후 2주 동안 코사인·자카드·다이스 유사도를 비교해 외곽과 면적 판별이 가장 잘 맞았던 자카드 방식을 선택했습니다. MVP와 고유 ID 테이블로 구조를 나눴습니다.',
      },
      {
        keyword: '물리 정점 축소 & 도안 에디터 툴',
        text: 'Douglas-Peucker 정점 축소와 EdgeCollider2D 전환으로 물리 비용을 줄이고, RGB->HSV 색상 판정과 그래픽 팀원용 커스텀 도안 툴을 개발했습니다.',
      },
    ],
    summary:
      '플레이어가 실시간으로 그린 도안을 판정해 무기를 만들어 싸우는 2D 액션 게임에서 핵심 시스템과 병렬 최적화를 맡았습니다. 2주 비교 테스트로 자카드 유사도를 고르고, AsyncGPUReadback + Job System·Burst 병렬 처리로 실시간 판정 끊김을 없앴습니다.',
    metrics: ['AsyncGPUReadback + Job/Burst', '2주 비교 검증 → 자카드 채택', 'Douglas-Peucker · EdgeCollider2D'],
    previewVariant: 'coloring-nightmare',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/ColoringNightmare',
    youtubeUrl: 'https://youtu.be/S8MezkMypk8',
    notionUrl: '',
    details: {
      overview: [
        '실시간 드로잉 픽셀 판정과 2D 물리 전투를 결합한 학기작에서, 무거운 픽셀 비교 연산을 비동기·병렬 파이프라인으로 옮기고 그래픽·기획 협업용 에디터 툴을 개발했습니다.',
      ],
      techRationale: [
        {
          name: 'AsyncGPUReadback + Job System + Burst + NativeArray',
          reason: 'ReadPixels 동기 읽기로 화면이 멈추는 문제와 메인 스레드 단일 루프 부하를 없애기 위해 비동기 회수와 무할당 NativeArray, 멀티스레드 병렬 처리를 적용했습니다.',
        },
        {
          name: '자카드 유사도 (2주 비교 검증)',
          reason: '1주 프로토타입 뒤 2주 동안 코사인·자카드·다이스 유사도를 실제 그림 데이터로 비교해 보니, 외곽선과 면적 차이를 가장 정확하게 구분한 방식이 자카드여서 최종 채택했습니다.',
        },
        {
          name: 'MVP 구조 & 데이터 테이블 ID 분리',
          reason: '판정·전투 로직과 화면 연출을 분리하고, 도안·무기·몬스터 데이터를 고유 ID 테이블로 쉽게 늘릴 수 있게 구성했습니다.',
        },
      ],
      architecture: [
        '비동기·병렬 판정 흐름: GPU RenderTexture -> AsyncGPUReadback(비동기 회수) -> NativeArray -> Job System + Burst 워커 스레드 병렬 비교 -> 자카드 일치율 계산',
        'MVP & ID 데이터 구조: Model/Presenter/View 역할 분리 및 고유 ID 테이블 매핑',
        '물리·정점 최적화: Douglas-Peucker 알고리즘으로 LineRenderer 정점 수를 줄이고 PolygonCollider2D를 EdgeCollider2D로 바꿨습니다.',
        '그래픽스·에디터 툴: 그래픽 팀원용 커스텀 도안 툴, RGB->HSV 색상 판정, 무기 Bounds 크기에 비례한 이펙트 스케일링, 공격 쿨타임과 타격·피격 이벤트 프레임 동기화',
      ],
      troubleshooting: [
        {
          title: '실시간 픽셀 유사도 판정 시 메인 스레드 멈춤 및 프레임 드랍 해결',
          problem: '그림을 다 그린 순간 텍스처 픽셀을 읽어 정답 도안과 비교할 때 화면이 눈에 띄게 멈칫거렸습니다.',
          cause: 'GPU 동기 읽기 대기(ReadPixels)와 메인 스레드 단일 루프에서 수만 픽셀을 한꺼번에 도는 계산이 겹쳤습니다.',
          solution: 'AsyncGPUReadback으로 GPU 대기를 없애고, NativeArray + Unity C# Job System + Burst Compiler 워커 스레드로 픽셀 비교를 나눠 처리하게 바꿨습니다.',
          result: '그림을 그리자마자 프레임 끊김 없이 바로 무기 판정이 나오도록 개선했습니다.',
        },
        {
          title: '드로잉 정점 과다·2D 물리 부하·벽 뚫음 및 중복 타격 버그 해결',
          problem: 'LineRenderer 정점이 너무 많이 찍혀 PolygonCollider2D 연산 비용이 커졌고, 몬스터가 벽을 뚫거나 한 번 휘두를 때 여러 번 맞는 버그가 생겼습니다.',
          cause: '마우스 좌표를 그대로 물리 메시에 넣었고, 충돌 처리와 애니메이션 공격 쿨타임·타격 프레임이 어긋나 있었습니다.',
          solution: 'Douglas-Peucker 정점 축소 후 EdgeCollider2D로 바꿔 물리 연산을 줄이고, 충돌 보정과 애니메이션 공격 쿨타임·타격 프레임을 정확히 맞췄습니다.',
          result: '전투 중 프레임 저하와 벽 뚫음·중복 타격 버그를 없앴고, Bounds 비례 이펙트와 RGB->HSV 색상 판정까지 안정적으로 동작하게 만들었습니다.',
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
    categoryLabel: '졸업작품 · 오디오·TA',
    awardLabel: '네오위즈 졸업작품 전시회 「Creative상」 수상 (2026)',
    title: 'Monster Hair Salon',
    subtitle:
      'Unity–FMOD 사운드 시스템(한글 연음 보이스·동적 UI 바인더) & 2.5D URP 라이팅·커스텀 셰이더 파이프라인',
    period: '2026.07 ~ 2026.12',
    status: '완료',
    role: '테크니컬 오디오 디렉터, TA',
    tags: [
      'Unity URP',
      'FMOD Studio',
      '5종 SoundDataSO · VCA',
      'Custom Shader · MPB',
      'Editor Snapshot · Addressables',
    ],
    summary:
      'Unity–FMOD 사운드 시스템(5종 SoundDataSO, 4채널 VCA, 스냅샷 덕킹)과 한글 연음·억양 기반 대사 보이스 생성기, 동적 UI 사운드 바인더를 만들었습니다. 여기에 TimeOfDay 2.5D 라이팅·커스텀 셰이더, 원본 씬 스냅샷 툴, Addressables RenderTexture 진단·복구까지 구현해 네오위즈 「Creative상」을 수상했습니다.',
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
        '2.5D 미용실 경영·전투 게임에서 사운드 디렉터와 테크니컬 아티스트를 맡아 SFX 제작·믹싱, Unity–FMOD 오디오 시스템, 2.5D URP 라이팅·커스텀 셰이더, 에디터 스냅샷 툴, 빌드 렌더링 복구까지 직접 구현했습니다. 이 작품으로 네오위즈 졸업작품 전시회 「Creative상」(2026)을 수상했습니다.',
      ],
      techRationale: [
        {
          name: 'FMOD Studio & VCA 라우팅 / 5종 SoundDataSO + 정적 계층',
          reason:
            'ToolSpeed, IsCutting, Regrow_Type, BossPhase, IsShadow 같은 게임 상태를 코드 수정 없이 파라미터·스냅샷·4채널 VCA(VCA_Master/BGM/SFX/UI)로 조절하고, Battle·BGM·HairSalon·UI·Voice 5종 SoundDataSO와 SoundManager/SoundEvents 계층으로 에셋과 로직을 분리하려고 적용했습니다.',
        },
        {
          name: 'ScriptableObject 프리셋 · TimeOfDayEditor & URP 커스텀 셰이더 · MaterialPropertyBlock',
          reason:
            'TimeOfDayLightPreset·TimeOfDayScheduleData·TimeOfDayEditor로 4단계 시간대와 방향·성급·전투 라이트를 에디터에서 바로 보며 맞출 수 있게 했고, M_LitRawImage_URP·SpriteSkewShadow.shader·WorldFogObject.shader·RendererFeatureToggle과 MaterialPropertyBlock으로 머티리얼 복제 없이 값을 바꾸려고 사용했습니다.',
        },
      ],
      architecture: [
        'Part 1 (사운드 시스템): 5대 카테고리 SFX·대사 제작 및 DAW 믹싱·마스터링, dialogueLayer·demonBossP3IaidoDuckSnapshot 스냅샷 덕킹, 한글 연음·억양 계산 대사 보이스 생성기(_dialogueGeneration 세대 토큰), UIButtonSoundBinder 동적 바인딩, CoGroggySlowMoAudio 테이프 스톱 & 15초 IaidoDuckWatchdogRoutine, HandleLoopSound 수명 관리',
        'Part 2 (2.5D 라이팅·셰이더 TA): TimeOfDayLightingController 시간대·영업·성급·전투 통합 제어, MaterialPropertyBlock 기반 갓레이·WindowLightCookie·SpriteSkewShadow·WorldFogObject 셰이더 파이프라인, EditorSceneSnapshot 원본 씬 복구 에디터 툴, MonsterCameraBinder 런타임 단일 RT 및 [BeautyDiag] 빌드 진단 로그 구현',
      ],
      troubleshooting: [
        {
          title: '[Audio] 씬 전환 오디오 누수 및 UI·전투 사운드 중첩 재생 해결',
          problem:
            '씬이 넘어갈 때 대사나 루프 소리가 남아서 재생되거나, 몬스타그램 UI 댓글/뒤로가기 및 전투 그로기·공격 구간에서 효과음이 겹쳐 나오고 SmartPhoneUI·DayClosingUIWidget에서 NullReferenceException이 발생했습니다.',
          cause:
            '씬 전환 시 FMOD 이벤트 인스턴스를 정리하는 위치가 흩어져 있었고, 타자기 지연 코루틴 취소 가드·그로기 중복 진입 차단·UI 널 체크가 빠져 있었습니다.',
          solution:
            'OnDestroy와 씬 전환 훅에서 BGM·루프 인스턴스를 한꺼번에 해제하고, 대사 세대 토큰(_dialogueGeneration)으로 이전 대사 코루틴을 취소했습니다. 그로기 알람 코루틴·핸들 초기화와 AHDSR 페이드아웃, UI 널 방어 코드를 추가했습니다.',
          result:
            '전시 빌드에서 씬 전환 오디오 잔류, 효과음 중첩, UI 예외를 모두 없앴습니다.',
        },
        {
          title: '[TA] Addressables 빌드 환경 미용 화면 RenderTexture 단절(검은 화면) 해결',
          problem:
            'Unity 에디터에서는 잘 나오던 미용 RawImage 화면이 Addressables 빌드에서만 검거나 흰 사각형으로 깨져 보였습니다.',
          cause:
            '씬과 Addressables 번들의 UI 프리팹(PF_UIManager)이 같은 BeautyRenderTexture 에셋을 각각 참조하다 보니, 빌드 런타임에 에셋이 두 개로 복제되어 미용 카메라와 RawImage가 서로 다른 텍스처를 바라보고 있었습니다.',
          solution:
            '정적 RT 에셋 참조를 빼고 MonsterCameraBinder가 런타임에 단일 RenderTexture(CurrentRT)를 만들어 해상도에 맞게 공유하도록 바꿨습니다. BeautyUIWidget에서는 RT 준비 전 RawImage를 꺼 흰 깜빡임을 막고, [BeautyDiag] 픽셀·카메라·프러스텀 진단 로그로 빌드에서 직접 확인했습니다.',
          result:
            '에디터와 Addressables 빌드, 창 해상도 변경 환경 모두에서 미용 화면이 끊기지 않고 정상 출력됐습니다.',
        },
        {
          title: '[TA] 인게임 저녁·밤 과노출 및 URP Global Volume Priority 충돌 해결',
          problem:
            '아트 디렉터가 잡은 밤 레퍼런스보다 인게임 밤 화면이 하얗게 날아갔고, 저녁 구간에서도 BaseObjects가 켜져 있는데 밤 톤으로 나와 버렸습니다.',
          cause:
            '밤 구간에 BaseObjects 실내 라이트와 nightObjects 라이트가 같이 켜져 빛이 과하게 합쳐졌고, 저녁에 뒤늦게 켜진 nightObjects 하위 URP Global Volume(GaruPostProcessing)이 BaseObjects Volume과 Priority가 같아 등록 순서상 저녁 톤을 덮어쓰고 있었습니다.',
          solution:
            'SyncBaseObjectsActive() 단일 진입점과 _isInitializingState 재귀 가드로 Evening은 병행, Night는 BaseObjects가 자동 소등되도록 정리했습니다. Global Volume Priority도 nightObjects(0) < BaseObjects(1) < GaryuObjects(2) < Combat(3+) 순으로 계층을 분리했습니다.',
          result:
            '수동 토글 없이 낮 -> 저녁 -> 밤 -> 전투 전 구간에서 아트 레퍼런스와 같은 라이팅 톤을 유지했습니다.',
        },
      ],
    },
    detailParts: [
      {
        id: 'technical-audio',
        badge: '',
        tabLabel: 'Part 1. 사운드 시스템',
        title: 'Part 1. 사운드 시스템',
        accent: 'blue',
        role: '테크니컬 오디오 디렉터 (사운드 제작·믹싱/마스터링, FMOD Studio 파이프라인, Unity C# 오디오 시스템)',
        overview: [
          '2.5D 미용실 경영·전투 게임에서 오디오 에셋과 게임 로직을 분리한 Unity–FMOD 파이프라인을 설계·구현했습니다.',
          '한글 연음·억양을 계산하는 대사 보이스 생성기와 동적 UI 사운드 자동 바인더, 전투 연출 연동 오디오 시스템까지 완성했습니다.',
        ],
        techRationale: [
          {
            name: 'FMOD Studio & VCA 라우팅',
            reason:
              'ToolSpeed, IsCutting, Regrow_Type, BossPhase, IsShadow 같은 게임 상태를 코드 하드코딩 없이 파라미터·스냅샷·4채널 VCA(VCA_Master/BGM/SFX/UI)로 제어하려고 선택했습니다.',
          },
          {
            name: 'ScriptableObject + 정적 파사드 분리 (SoundManager / SoundEvents / 5종 SoundDataSO)',
            reason:
              'Battle·BGM·HairSalon·UI·Voice 5개 카테고리의 EventReference를 데이터 에셋으로 빼고 정적 이벤트 계층(SoundEvents)으로 감싸, 코드 수정 없이 사운드 교체와 믹스 튜닝을 하도록 설계했습니다.',
          },
        ],
        architectureGroups: [
          {
            groupTitle: 'FMOD Studio — 사운드 제작 · 믹싱/마스터링 · 미들웨어',
            items: [
              {
                title: '사운드 제작 및 마스터링 파이프라인',
                description:
                  'Battle / BGM / Salon / UI / Dialogue 5대 기준으로 SFX·대사 소스를 만들고 DAW 믹싱·마스터링, 마스터 버스 리미터·LPF 음압 정리, 미사용 에셋(#unused) 제거로 뱅크 용량을 줄였습니다.',
              },
              {
                title: '스냅샷 덕킹 및 실시간 파라미터 연동',
                description:
                  '대사 출력(dialogueLayer)과 마왕 보스 3페이즈 발도술(demonBossP3IaidoDuckSnapshot) 구간에 스냅샷 덕킹을 걸어뒀습니다. ToolSpeed, IsCutting, Regrow_Type(Bone/Hair), Weight_type, Monster_Type, BossPhase, IsShadow, IsFollowerIncrease 파라미터와 AHDSR 엔벨로프를 연결했습니다.',
              },
            ],
          },
          {
            groupTitle: 'Unity 엔진 — C# 오디오 시스템 · 런타임 안전 처리',
            items: [
              {
                title: '한글 연음·억양 기반 대사 보이스 생성기',
                description:
                  '여성 음원 피치 변조로 자·모음 에셋을 나누고, DialogueLineBegin / DialogueTypeAt 훅에서 겹받침까지 계산하는 한글 연음 규칙(ApplyKoreanLiaison, JongToCho/JongRemain), 절 단위 억양 곡선(CalculateProsodyOffsets), 소프트 멈블, 거센/된소리 감압을 적용했습니다. 대사 스킵 시 지연 코루틴 오동작을 막는 세대 토큰(_dialogueGeneration)과 캐릭터별 레이어 분기를 구현했습니다.',
              },
              {
                title: '동적 UI 사운드 자동 바인더 (UIButtonSoundBinder)',
                description:
                  'ScrollRect·LayoutGroup 컨테이너에 ChildButtonWatcher(OnTransformChildrenChanged)를 붙여, 런타임에 새로 생기는 버튼과 좋아요 버튼도 수동 연결 없이 ButtonSoundRelay로 자동 연결했습니다.',
              },
              {
                title: '전역 슬로우 모션 테이프 스톱 & 워치독 방어',
                description:
                  'SoundManager.Update()에서 Time.timeScale이 0.001~0.85 구간에 0.08초 이상 머물면(일시정지·짧은 히트스톱 제외) CoGroggySlowMoAudio를 실행해 0.04초 타격감을 남긴 뒤 3차 곡선으로 BGM·타격음 피치를 감속·복구했습니다. 발도술 덕킹 스냅샷에는 15초 워치독(IaidoDuckWatchdogRoutine)을 둬 비정상 흐름에서도 소리가 계속 줄어든 채 멈추지 않게 했습니다.',
              },
              {
                title: '리소스 수명 관리',
                description:
                  'HandleLoopSound 딕셔너리로 지속형 루프 중복 재생을 막고 OnDestroy에서 일괄 해제하며, FMOD 공식 라이선스 스플래시(All Sequential)까지 연동했습니다.',
              },
            ],
          },
        ],
        troubleshooting: [
          {
            title: '씬 전환 오디오 누수 및 UI·전투 사운드 중첩 재생 해결',
            problem:
              '씬 전환 시 대사·루프 사운드가 남아서 재생되거나, 몬스타그램 UI 댓글/뒤로가기 및 전투 그로기·공격 구간에서 효과음이 겹쳐 나오고 SmartPhoneUI·DayClosingUIWidget에서 NullReferenceException이 발생했습니다.',
            cause:
              '씬 전환 시 활성 FMOD 이벤트 인스턴스를 해제하는 시점이 흩어져 있었고, 타자기 지연 코루틴 취소 가드·그로기 재진입 방어·UI 널 체크가 빠져 있었습니다.',
            solution:
              'OnDestroy와 씬 전환 훅에서 BGM·루프 인스턴스를 한꺼번에 해제하고, 대사 세대 토큰(_dialogueGeneration) 취소 처리, 그로기 알람 코루틴·핸들 초기화 및 AHDSR 페이드아웃, UI 널 방어 코드를 적용했습니다.',
            result:
              '전시 빌드 기준으로 씬 전환 오디오 잔류, 중복 재생, UI 예외를 모두 없앴습니다.',
          },
        ],
      },
      {
        id: 'urp-ta-rendering',
        badge: '',
        tabLabel: 'Part 2. 2.5D 라이팅·셰이더(TA)',
        title: 'Part 2. 2.5D 라이팅·셰이더(TA)',
        accent: 'emerald',
        role: '테크니컬 아티스트 (2.5D URP 라이팅, 커스텀 셰이더·머티리얼, 그림자·갓레이·월드 포그, 에디터 툴 제작)',
        overview: [
          '2.5D 미용실의 시간대 변화와 전투 전환을 자동으로 제어하는 ScriptableObject 기반 라이팅 컨트롤러와 갓레이·기울임 그림자·월드 포그 커스텀 셰이더를 구현했습니다.',
          '원본 씬을 건드리지 않고 확인하는 에디터 스냅샷 툴과 Addressables 빌드 검은 화면 진단·복구 기능까지 직접 만들었습니다.',
        ],
        techRationale: [
          {
            name: 'ScriptableObject 프리셋 & 커스텀 에디터 (TimeOfDayLightPreset / TimeOfDayScheduleData / TimeOfDayEditor)',
            reason:
              '아침·점심·저녁·밤 4단계 조명과 방향별(Diagonal/Down/Right)·성급·전투 라이트를 플레이 버튼을 누르지 않고 인스펙터에서 바로 확인·조절할 수 있게 분리했습니다.',
          },
          {
            name: 'URP 커스텀 셰이더 & MaterialPropertyBlock (M_LitRawImage_URP / SpriteSkewShadow.shader / WorldFogObject.shader / RendererFeatureToggle)',
            reason:
              '2.5D 배경과 2D 캐릭터의 조명 톤 차이를 줄이고, 머티리얼 인스턴스를 새로 복제하지 않으면서 갓레이·그림자·월드 포그·URP 렌더러 피처를 가볍게 제어하려고 적용했습니다.',
          },
        ],
        architectureGroups: [
          {
            items: [
              {
                title: '시간대·영업·전투·성급 통합 라이팅 컨트롤러 (TimeOfDayLightingController)',
                subItems: [
                  'Morning -> Noon -> Evening -> Night 전환 시 Directional Light, URP Global Volume(ColorAdjustments), Ambient/Fog를 보간하고 저녁 -> 밤 구간 일몰 궤적(LerpSunsetToNight)을 적용했습니다.',
                  '영업 시작 시 형광등 깜빡임 커브(FlickerThenLerp)와 점등 사운드를 연동하고 마감 시 자동 소등되게 구성했습니다. 실내 라이트 원본 광량(CachedIndoorLightInfo)을 저장해 두고 BaseObjects·성급 그룹(Star 0~3)·GaryuObjects·nightOnlyObjects·전투 타입(Normal/MidBoss/DemonBoss) 라이트를 겹침 없이 전환했습니다.',
                ],
              },
              {
                title: '2.5D 갓레이 · 그림자 · 월드 포그 셰이더 파이프라인',
                subItems: [
                  'MaterialPropertyBlock으로 갓레이 색상·알파·회전을 바꾸고 WindowLightCookie(Directional Light Cookie) 회전·UV 오프셋을 갓레이 각도와 맞췄습니다. 밤에는 달빛 갓레이로 바뀌고 전투 시 꺼지도록 구성했습니다.',
                  'SpriteSkewShadow.shader·BlobShadowFollowLight로 캐릭터 그림자를 동적 부착(풀링 재사용 대응)하고 글로벌 셰이더 변수(_BlobShadowParams, _FloorCookieWorldToUV, _FloorLightFactor)를 매 프레임 동기화했습니다. WorldFogObject.shader 공간 안개와 전투/미용 Cast Shadows 자동 분기까지 구현했습니다.',
                ],
              },
              {
                title: '아티스트 협업용 커스텀 에디터 & 원본 씬 스냅샷 복구 (TimeOfDayEditor)',
                description:
                  '에디터에서 시간대 프리셋·구간 전환(From->To)·전체 사이클·성급·전투 모드를 바로 미리 보기하고, 테스트 시작 시 EditorSceneSnapshot으로 원본 씬 상태를 백업해 종료 시 그대로 복구해 씬 Dirty 오염을 막았습니다.',
              },
              {
                title: '런타임 RenderTexture 바인딩 & 빌드 자동 진단 (MonsterCameraBinder / BeautyUIWidget)',
                description:
                  '정적 에셋 참조 대신 런타임에 단일 RenderTexture를 만들어 화면 해상도(Screen.width/height)에 맞춰 다시 생성하고 RawImage와 매 프레임 동기화했습니다. 빌드 검은 화면 추적용 [BeautyDiag] 진단 루틴(RT 픽셀 ReadPixels 샘플링, 카메라 프러스텀·URP 설정·레이어 렌더러 출력)을 넣었습니다.',
              },
            ],
          },
        ],
        troubleshooting: [
          {
            title: 'Addressables 빌드 환경 미용 화면 RenderTexture 단절(검은 화면) 해결',
            problem:
              'Unity 에디터에서는 잘 나오던 미용 RawImage 화면이 Addressables 빌드 환경에서만 검거나 흰 사각형으로 깨져 나왔습니다.',
            cause:
              '씬과 Addressables 번들의 UI 프리팹(PF_UIManager)이 같은 BeautyRenderTexture 에셋을 각각 참조해, 빌드 런타임에 에셋이 씬용·번들용 두 개로 복제되면서 카메라와 RawImage가 서로 다른 텍스처를 보고 있었습니다.',
            solution:
              '정적 RT 에셋 참조를 없애고 MonsterCameraBinder가 런타임에 단일 RenderTexture(CurrentRT)를 생성해 해상도 동기화를 맞추도록 변경했습니다. BeautyUIWidget에서는 RT 준비 전 RawImage를 끄고, [BeautyDiag] 진단 로그로 빌드 환경을 검증했습니다.',
            result:
              '에디터, Addressables 빌드, 창 해상도 변경 환경 모두에서 미용 화면이 정상 출력됐습니다.',
          },
          {
            title: '인게임 저녁·밤 과노출 및 URP Global Volume Priority 충돌 해결',
            problem:
              '아트 디렉터의 밤 레퍼런스보다 인게임 밤 화면이 하얗게 날아가고, 저녁 구간에 BaseObjects가 켜져 있는데도 밤 톤으로 출력되는 문제가 생겼습니다.',
            cause:
              '밤 구간에 BaseObjects 실내 라이트와 nightObjects 라이트가 겹쳐 광량이 과하게 합쳐졌고, 저녁에 뒤늦게 켜진 nightObjects 하위 URP Global Volume(GaruPostProcessing)이 BaseObjects Volume과 Priority가 같아 기존 저녁 Volume을 덮어쓰고 있었습니다.',
            solution:
              'SyncBaseObjectsActive() 단일 진입점과 _isInitializingState 재귀 방어 가드로 Evening은 병행, Night는 BaseObjects가 자동 소등되게 고쳤습니다. Global Volume Priority도 nightObjects(0) < BaseObjects(1) < GaryuObjects(2) < Combat(3+) 순으로 명확히 나눴습니다.',
            result:
              '수동 토글 없이 낮 -> 저녁 -> 밤 -> 전투 전 구간에서 아트 레퍼런스와 동일한 라이팅 톤을 유지했습니다.',
          },
        ],
      },
    ],
  },
  {
    id: 'smilegate-sandbox',
    category: 'award',
    categoryLabel: '산학 협력 · 수상',
    title: '스마일게이트 산학 협업',
    subtitle: '청강대-스마일게이트 산학 협력 「창의상」 수상작 (2인 팀 핵심 시스템 구현)',
    period: '2025.05 ~ 2025.07',
    status: '완료 · 창의상',
    role: '프로그래머, 기획',
    tags: ['산학 협력', '창의상 수상', '2인 팀 프로젝트', 'NDA 준수'],
    summary:
      '청강대-스마일게이트 산학 협력(2인 팀)에서 샌드박스 핵심 시스템을 맡아 「창의상」을 수상했습니다. 초반 제공된 개발 툴이 실행되지 않고 재설치를 반복하던 문제를 로컬 설치 경로 점검으로 원인을 찾아 현업 측에 공유하고 당일 개발을 재개했습니다.',
    metrics: ['스마일게이트 「창의상」 수상', '초기 개발 툴 블로커 원인 규명·정상화'],
    previewVariant: 'smilegate-sandbox',
    thumbnail: '',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '청강문화산업대학교 & 스마일게이트 산학 협력 과정으로 진행한 샌드박스 게임 개발 프로젝트입니다.',
        '기업 NDA를 지키는 범위 안에서 2인 팀으로 핵심 게임플레이 시스템 설계, 빠른 프로토타이핑, 반복 테스트를 맡아 「창의상」을 수상했습니다.',
      ],
      techRationale: [
        {
          name: '신속 프로토타이핑 & 모듈화 코어 설계',
          reason: '2개월이라는 짧은 협업 기간 동안 멘토링 피드백을 바로 코드에 반영하고, 2인 팀 리소스를 핵심 샌드박스 재미 검증에 집중하려고 구조를 단순하게 나눴습니다.',
        },
      ],
      architecture: [
        '2인 팀으로 역할을 나눠 핵심 샌드박스 상호작용 루프 설계 및 구현',
        '현업 멘토링 리뷰 주기에 맞춘 주 단위 플레이어블 빌드 검증 및 코드 정리',
      ],
      troubleshooting: [
        {
          title: '협업 초기 개발 툴 실행 불가·무한 재설치 루프 해결',
          problem: '프로젝트 초반 제공된 개발 툴이 로딩 중 멈추거나 실행되지 않고 재설치를 반복 요구해 착수가 막혔습니다.',
          cause: '버그 리포트 후 패치만 기다리지 않고 툴의 설치 파일과 로컬 폴더 구조를 직접 확인해 보니, 기본 실행 경로 대신 로컬 설치 경로 안쪽의 실제 설치 파일로 다시 설치해야 정상 초기화·실행되는 문제였습니다.',
          solution: '로컬 경로 재설치 절차와 재현 조건을 정리해 스마일게이트 측에 전달하고, 팀 개발 환경을 바로 복구했습니다.',
          result: '패치 대기 없이 당일 테스트와 개발을 재개해 2개월 일정의 초기 지연을 막았고, 완성도를 높여 「창의상」을 수상했습니다.',
        },
        {
          title: '단기 2인 팀 일정 내 핵심 재미 검증 및 완성도 확보',
          problem: '약 2개월 안에 2인 팀으로 기획과 플레이어블 완성도를 같이 끌어올려야 해 일정이 빠듯했습니다.',
          cause: '초기 범위를 너무 넓게 잡으면 핵심 샌드박스 기능 완성도가 떨어질 위험이 컸습니다.',
          solution: '핵심 상호작용 루프부터 먼저 구현해 매주 직접 플레이하며 멘토링 피드백을 바로 반영하는 방식으로 개발했습니다.',
          result: '핵심 시스템 완성도와 아이디어를 인정받아 최종 평가에서 「창의상」을 수상했습니다.',
        },
      ],
    },
  },
  {
    id: 'studio-automation',
    category: 'devops',
    categoryLabel: '운영 지원 · 자동화',
    title: '스튜디오 출퇴근·알림 자동화',
    subtitle: 'Ubuntu 24시간 Python/Discord 자동 예약 봇 & GAS 구글 서버 시간 출퇴근부',
    period: '2026.02 ~ 2026.08',
    status: '완료',
    role: '봇·자동화 시스템 개발 및 유지보수',
    tags: ['Python', 'Discord API', 'Ubuntu Linux', 'Google Apps Script'],
    summary:
      'Google Sheets에서 학번·이름 외 셀은 읽기 전용으로 잠그고 GAS 버튼을 누를 때만 구글 서버 시간이 찍히도록 만들어 임의 수정을 막았습니다. 실습실 예약도 Ubuntu 서버에서 24시간 도는 Python 봇과 Discord 알림으로 자동화해 수동 예약 누락을 없앴습니다.',
    metrics: ['매일 반복되던 수동 예약 완전 자동화 (예약 누락 방지)', '구글 서버 시간 동기화'],
    previewVariant: 'studio-automation',
    thumbnail: '',
    githubUrl: '',
    youtubeUrl: 'https://youtu.be/xoxlNollxUQ',
    notionUrl: '',
    details: {
      overview: [
        'Wak Ent. Story에서 Google Sheets를 다룬 경험을 바탕으로, 출퇴근 기록 임의 수정을 막는 GAS 시간 기록 시트와 24시간 실습실 자동 예약 봇을 만들어 운영했습니다.',
      ],
      techRationale: [
        {
          name: 'Ubuntu Linux + Python / Discord API',
          reason: '팀원 개인 PC가 꺼져 있어도 24시간 예약 봇이 돌아가야 하고, Discord 채널에서 예약 요청과 결과를 바로 확인하려고 선택했습니다.',
        },
        {
          name: 'Google Apps Script (GAS) & 셀 권한 잠금',
          reason: '별도 DB나 사내 망 분리 없이도 구글 서버 절대 시간과 읽기 전용 셀 잠금만으로 출퇴근 기록 조작을 막기 위해 도입했습니다.',
        },
      ],
      architecture: [
        'Ubuntu 24시간 Python 예약 봇 -> 웹 예약 요청 처리 -> Discord 채널 알림 전송',
        '학번·이름 외 전체 로그 셀 읽기 전용 잠금 -> GAS 버튼 클릭 시 구글 서버 시간 강제 기록',
      ],
      troubleshooting: [
        {
          title: '인프라 제약 환경에서의 수기 출퇴근부 임의 수정 방지',
          problem: '수기 출퇴근부는 학생이 직접 시간을 적다 보니 조작 가능성이 있었지만, 물리적 망 분리나 IP 제한 서버를 따로 둘 수 없었습니다.',
          cause: '클라이언트 로컬 시간과 자유 편집 셀 구조에서는 기록 신뢰도를 지킬 수 없었습니다.',
          solution: '식별자 외 모든 셀 쓰기 권한을 잠그고 GAS 버튼을 눌렀을 때만 구글 서버 시간으로 기록되게 바꿨습니다. 실사용자 피드백을 받아 버튼 동선도 다듬었습니다.',
          result: '추가 서버 비용 없이 임의 수정을 막고 제약 조건 안에서 안정적인 출퇴근 기록 구조를 만들었습니다.',
        },
        {
          title: '실습실 수동 예약 누락 및 매일 반복되는 수작업 제거',
          problem: '매일 직접 웹 예약 페이지에 들어가 신청해야 했고, 한 번이라도 놓치면 팀 작업 공간이 비는 문제가 있었습니다.',
          cause: '정기 운영 업무가 담당자 기억과 손작업에 매여 있었습니다.',
          solution: '예약 웹 요청 흐름을 분석해 Python 자동 예약 봇을 짜고 Ubuntu 서버에 24시간 올려 Discord 알림까지 연결했습니다.',
          result: '매일 반복되던 수동 예약을 자동화해 예약 누락을 없애고 팀원들이 개발에만 집중할 수 있게 했습니다.',
        },
      ],
    },
  },
  {
    id: 'pc-provisioning',
    category: 'devops',
    categoryLabel: '행정 지원 · 배포 자동화',
    title: '강의실 PC 자동 설치 도구',
    subtitle: 'Batch/PowerShell + config.txt 설정 분리 기반 실습실 PC 일괄 설치 자동화',
    period: '2026.01 ~ 2026.08',
    status: '완료',
    role: '실습실 배포 자동화 프로그램 개발',
    tags: ['Batch Script', 'PowerShell', 'config.txt 모듈화'],
    summary:
      '군 복무 시절 다룬 배치 스크립트·XML 자동화 경험을 발전시켜, 설치 목록을 config.txt로 분리한 강의실 PC 자동 설치 도구를 단독 개발했습니다. 시리얼 자동 입력, 예외 처리, 인수인계 매뉴얼까지 정리해 소프트웨어 설치 누락 0건을 달성했습니다.',
    metrics: ['소프트웨어 설치 누락 0건', 'config.txt 완전 모듈화'],
    previewVariant: 'pc-provisioning',
    thumbnail: '',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '군 복무 중 다룬 배치 스크립트·XML 자동화 경험을 실습실 배포 작업에 맞게 발전시켰습니다. 포맷 직후의 클린 Windows PC 수십 대에 강의실별 개발 툴과 OS 설정을 한 번에 설치하는 자동화 도구를 단독 개발했습니다.',
      ],
      techRationale: [
        {
          name: 'Windows Batch Script & PowerShell',
          reason: '별도 런타임을 깔지 않아도 클린 Windows에서 바로 실행되고, 프로그램 설치·시리얼 입력·OS 설정을 네이티브로 제어할 수 있어 선택했습니다.',
        },
        {
          name: 'config.txt 외부 설정 분리',
          reason: '학기나 강의실마다 바뀌는 소프트웨어 목록과 경로를 코드에서 빼두어 후임자가 스크립트를 고치지 않고도 유지보수할 수 있게 했습니다.',
        },
      ],
      architecture: [
        {
          text: '설정 분리형 설치 흐름: config.txt 읽기 -> 강의실별 설치 목록 로드 -> 순차 자동 설치 실행',
          images: [
            {
              src: 'images/pc-provisioning-config.webp',
              caption: '강의실별 소프트웨어 설치 구성을 코드와 분리한 config.txt 구조',
            },
          ],
        },
        '시리얼 자동 입력 및 예외 처리 + 차기 운영자용 인수인계 매뉴얼 정리',
      ],
      troubleshooting: [
        {
          title: '수십 대 강의실 PC 수작업 설치 시간과 누락 문제 해결',
          problem: '매 학기 수십 대 PC에 Visual Studio, Unity, 3ds Max 같은 무거운 툴을 일일이 설치하다 보니 시간이 오래 걸리고 빠지는 프로그램이 자주 생겼습니다.',
          cause: '강의실마다 다른 설치 목록과 시리얼 입력이 담당자 수작업과 스크립트 하드코딩에 의존하고 있었습니다.',
          solution: 'Batch/PowerShell 통합 설치 도구를 단독 개발하고 config.txt 설정 분리, 시리얼 자동 입력, 예외 처리, 인수인계 매뉴얼을 만들었습니다.',
          result: '대량 PC 세팅 시간을 크게 줄이고 소프트웨어 설치 누락 0건을 달성했습니다.',
        },
      ],
    },
  },
  {
    id: 'wak-ent-story',
    category: 'pipeline',
    categoryLabel: '외부 팀 · 데이터 파이프라인',
    title: 'Wak Ent. Story',
    subtitle: 'Google Sheets 이원화 자동화 파이프라인 · FSM/A* · R&D 오답노트',
    period: '2024.02 ~ 2025.07',
    status: '종료',
    role: '팀장 / 프로그래머 / 기획 총괄',
    tags: ['Unity C#', 'Google Sheets API', 'JSON Serialization', 'FSM · A*'],
    summary:
      '기획자 입력 시트와 인게임 로드 시트를 분리해 덮어쓰기 충돌을 막고, JSON 자동 변환과 FSM+A* 길찾기·Z-Fighting 렌더링 문제를 해결했습니다. 당시 정리한 코사인 유사도 실패 기록은 다음 작품 Coloring Nightmare의 병렬 처리 성공으로 이어졌습니다.',
    metrics: ['시트 이원화로 기획-개발 간 덮어쓰기 충돌 방지', 'R&D 오답노트 -> 차기작 해결'],
    previewVariant: 'wak-ent-story',
    thumbnail: '',
    githubUrl: 'https://github.com/HighCaffeine/WakEnt_Story',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '외부 팀에서 Unity 게임의 팀장 겸 프로그래머·기획 총괄을 맡아 협업 데이터 파이프라인, AI 길찾기, 렌더링 정리와 스코프·R&R 관리를 진행했습니다.',
      ],
      techRationale: [
        {
          name: 'Google Sheets 이원화 + JSON Serialization',
          reason: '기획자가 편하게 쓰는 스프레드시트 환경은 그대로 두면서 인게임 로드용 스키마를 물리적으로 분리해 JSON 변환 오류와 덮어쓰기 충돌을 막으려고 만들었습니다.',
        },
      ],
      architecture: [
        '기획자 입력 시트 -> 수식 자동 정리 -> 인게임 로드 시트 -> JSON 추출 -> Unity C# 구조체 자동 로드',
        'FSM 상태 기반 A* 경로 탐색 갱신 주기 최적화 및 깊이 정렬 기준 통일로 Z-Fighting 제거',
      ],
      troubleshooting: [
        {
          title: '단일 시트 공유로 인한 데이터 덮어쓰기 및 수동 파싱 오류 해결',
          problem: '기획자와 프로그래머가 같은 시트를 편집해 수동으로 옮기는 과정에서 오타, 변수명 불일치, 덮어쓰기가 자주 생겼습니다.',
          cause: '기획 편집 시트와 런타임 로드 스키마가 분리되지 않았고 수동 복붙 과정에 의존하고 있었습니다.',
          solution: '입력용·인게임용 시트를 나누고 수식 정리 -> JSON 자동 추출 -> Unity C# 역직렬화 파이프라인으로 연결했습니다.',
          result: '시트 이원화로 기획-개발 간 덮어쓰기와 수동 파싱 실수를 없앴습니다.',
        },
        {
          title: '초기 코사인 유사도 R&D 한계 분석 및 차기작 연계',
          problem: '초기 R&D로 시도한 코사인 유사도 방식은 모양 구분이 부정확하고 단일 스레드 처리 속도가 느렸습니다.',
          cause: '단일 지표에만 의존했고 메인 스레드에서 픽셀을 순서대로 계산하는 구조가 느렸습니다.',
          solution: '실패 원인을 오답노트로 정리해 두고, 후속작 Coloring Nightmare에서 자카드 유사도 채택과 AsyncGPUReadback + Job System/Burst 병렬 처리로 해결했습니다.',
          result: '당시 실패 원인을 정리해 둔 덕분에 다음 프로젝트에서 빠르게 구조를 개선할 수 있었고, 팀 역할과 일정 관리 기준도 잡았습니다.',
        },
      ],
    },
  },
  {
    id: 'exosister-audio',
    category: 'audio',
    categoryLabel: '외부 협업 · 오디오',
    title: 'Exosister',
    subtitle: '외부 팀 FMOD Studio 초기 아키텍처 구축 · 동시 재생/메모리 최적화 및 온보딩 인계',
    period: '2026.06 (4일)',
    status: '완료',
    role: 'FMOD 사운드 미들웨어 서포터',
    tags: ['Unity', 'FMOD Studio', 'Cakewalk', 'Audio Optimization'],
    summary:
      '외부 팀의 FMOD Studio 이벤트·파라미터 초기 구조를 4일 만에 잡아주고 동시 재생 수 제한과 압축 포맷 적용으로 메모리·버퍼 부하를 줄였습니다. 외부 사운드 팀이 직접 운영할 수 있게 가이드 문서까지 정리해 넘겼습니다.',
    metrics: ['4일 내 FMOD 구조 구축', '동시 재생·메모리 최적화'],
    previewVariant: 'exosister-audio',
    thumbnail: 'images/exosister-fmod-mixer.webp',
    githubUrl: '',
    youtubeUrl: '',
    notionUrl: '',
    details: {
      overview: [
        '오디오 미들웨어 연동 경험이 없던 외부 졸업작품 팀(퀼트베어 팀)을 도와 4일 동안 FMOD Studio 기본 구조 설계, 런타임 오디오 최적화, 운영 가이드 인계를 마쳤습니다.',
      ],
      techRationale: [
        {
          name: 'FMOD Studio & Cakewalk',
          reason: 'Unity 기본 AudioSource의 동적 제어 한계를 보완하고, 이벤트·파라미터 기반 믹싱과 메모리 압축 정책을 맞추려고 도입했습니다.',
        },
      ],
      architecture: [
        {
          text: '기획서 기반 BGM 전환·효과음 트리거·3D 거리 감쇄 FMOD Event/Parameter 초기 구조',
          images: [
            {
              src: 'images/exosister-fmod-mixer.webp',
              caption: 'FMOD Studio 버스(BGM/SFX/UI) · Return Reverb · VCA 믹서 구조',
            },
            {
              src: 'images/exosister-fmod-event.webp',
              caption: 'FMOD Saw_Combo 이벤트 타임라인 및 3D Spatializer 거리 감쇄 설정',
            },
          ],
        },
        '동시 재생 보이스 제한 + 용도별 압축 포맷 적용 + 사운드 겹침 방지 EQ/공간감 믹싱',
        '외부 사운드 인원이 혼자서 이벤트를 늘릴 수 있도록 FMOD 운영 가이드와 템플릿 인계',
      ],
      troubleshooting: [
        {
          title: '외부 팀 미들웨어 진입 장벽 및 오디오 리소스 성능 문제 단기 해소',
          problem: '외부 사운드 팀이 FMOD-Unity 연동 기준을 잡지 못해 제작이 밀리고 있었고, 비압축 에셋과 무제한 동시 재생으로 메모리·버퍼 부담이 우려됐습니다.',
          cause: '초기 단계에 이벤트 이름 규칙, 파라미터 규격, 보이스 제한, 압축 기준이 잡혀 있지 않았습니다.',
          solution: '4일 동안 핵심 FMOD 이벤트·파라미터, 3D 감쇄·EQ 프리셋, 동시 재생 제한·압축 기준을 직접 만들고 단계별 가이드를 문서로 넘겼습니다.',
          result: '짧은 기간 안에 FMOD 오디오 파이프라인을 가동하고 외부 팀이 스스로 이벤트를 추가·운영할 수 있게 했습니다.',
        },
      ],
    },
  },
];

export const DEEP_DIVES: DeepDiveItem[] = [
  {
    id: 'dd-distributed-lobby',
    tag: '분산 서버 · 토큰 인증',
    title: '분산 로비-게임 서버 & Redis TTL 2차 인증',
    projectRef: 'Project Run',
    diagramId: 'distributed-lobby-redis',
    summary:
      '전용 PC의 중앙 로비 서버와 DNS로 접속 주소를 분리하고 게임 서버가 가득 차면 새 인스턴스를 띄워 넘겨줍니다. 로비 승인 시 mt19937 난수 일회용 토큰을 Redis에 60초 TTL(SETEX)로 넣고, 게임 서버 확인 즉시 DEL로 삭제해 우회·중복 접속을 막았습니다.',
    highlights: [
      '로비 포화 시 새 게임 서버 인스턴스 동적 할당',
      'Redis SETEX 60초 TTL 저장 + 확인 즉시 DEL 삭제',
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
    tag: '원형 버퍼 · 파서 비교',
    title: 'TCP 원형 버퍼 & 1만 건 RapidJSON 벤치마크',
    projectRef: 'Project Run',
    diagramId: 'ring-buffer-rapidjson',
    summary:
      'TCP 스트림 분절·병합 처리 과정에서 매번 새 메모리를 할당하던 문제를 고정 크기 원형 버퍼(ReadIdx/WriteIdx) 재사용으로 없애 RTT가 쌓이는 병목을 막았습니다. JSON 파서도 임의 데이터 1만 건 비교 테스트 후 부하가 적은 RapidJSON으로 교체했습니다.',
    highlights: [
      '고정 원형 버퍼 재사용으로 반복 동적 할당 제거',
      'TCP 패킷 분절·병합 경계 조립 처리',
      '1만 건 비교 테스트 기반 RapidJSON 최종 채택',
    ],
  },
  {
    id: 'dd-trade-acid',
    tag: '권위형 거래 · 트랜잭션',
    title: '권위형 거래 서버 & Redis MULTI/EXEC 일괄 반영',
    projectRef: '온라인 아이템 거래 서버',
    diagramId: 'authoritative-trade-acid',
    summary:
      '클라이언트를 믿지 않는 C++ IOCP/TCP 권위형 거래 구조 위에 2단계 검증을 뒀습니다. 양측 확정 패킷을 받으면 DB에 쓰기 전에 서버 메모리 Deque에서 인벤토리 교환과 빈 슬롯을 먼저 계산해 보고, 통과한 거래만 Redis MULTI/EXEC 단일 트랜잭션으로 묶어 반영합니다.',
    highlights: [
      'Deque 서버 메모리 인벤토리 사전 교환 계산',
      '슬롯 부족·잘못된 요청 시 DB 접근 전 즉시 취소',
      'Redis MULTI/EXEC 일괄 실행으로 아이템 복사·증발 방지',
    ],
  },
  {
    id: 'dd-async-parallel',
    tag: '비동기 · 멀티스레드',
    title: 'AsyncGPUReadback & Job System/Burst 병렬 처리',
    projectRef: 'Coloring Nightmare',
    diagramId: 'async-gpu-job-burst',
    summary:
      '실시간 드로잉 픽셀 비교 시 동기 GPU 대기와 메인 스레드 부하로 화면이 멈추는 문제를 해결하기 위해, GPU RenderTexture -> AsyncGPUReadback -> NativeArray -> Job System + Burst 워커 스레드 순서로 자카드 유사도를 병렬 계산했습니다.',
    highlights: [
      'AsyncGPUReadback 비동기 GPU 텍스처 회수',
      'NativeArray + Job System/Burst 워커 스레드 병렬화',
      '2주 비교 검증(코사인·자카드·다이스) 후 자카드 채택',
    ],
  },
];

export const ALL_PROJECTS: ProjectItem[] = [...CORE_PROJECTS, ...ADDITIONAL_PROJECTS];
