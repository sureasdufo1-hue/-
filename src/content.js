export { projects, toolGroups, technologies, certifications } from './portfolio-data.js';
// Portfolio data is derived from the source ledger. No contact data is sent
// anywhere until an endpoint is explicitly configured in site.contactEndpoint.
const text = (ko, en) => ({ ko, en });

export const site = {
  brand: 'Blue House Kernel',
  isDraft: false,
  timezone: 'Asia/Seoul',
  clockCity: text('서울', 'Seoul'),
  heroIntro: text(
    '기술을 이해하고, 더 나은 연결을 만듭니다.\n프로젝트와 생각을 이곳에 기록합니다.',
    'Understanding technology. Building better connections.\nA collection of projects, ideas, and things in progress.',
  ),
  contactEndpoint: null,
  contactEmail: 'sureasdufo@gmail.com',
  socialLinks: [{ label: 'sureasdufo@gmail.com', url: 'mailto:sureasdufo@gmail.com' }],
};

export const copy = {
  skip: text('본문으로 건너뛰기', 'Skip to content'),
  draft: text(
    '진행 상태는 확인된 작업 자료를 기준으로 표시합니다.',
    'Statuses reflect the available project evidence.',
  ),
  work: text('프로젝트', 'Selected work'),
  stack: text('일하는 방식', 'How I work'),
  about: text('프로필', 'A little about me'),
  toolkit: text('기술스택', 'Tools of the trade'),
  sample: text('예시', 'Sample'),
  preview: text('프로젝트 구성 예시', 'Illustrative project preview'),
  details: text('프로젝트 소개', 'Project overview'),
  visit: text('프로젝트 열기', 'Visit project'),
  fields: text('분야', 'Focus'),
  location: text('거점', 'Location'),
  credentials: text('경력 · 자격', 'Experience'),
  pending: text('작성 예정', 'To be added'),
  profile: text(
    '네트워크와 의료정보 보안을 중심으로,\n설계와 구현 사이의 과정을 기록합니다.',
    'Exploring network and medical information security.\nDocumenting the path from design to implementation.',
  ),
  profileNote: text(
    '완성된 결과와 진행 중인 실험을 함께 소개합니다.',
    'Completed work and ongoing experiments, presented together.',
  ),
  toolsNote: text(
    '기술을 선택하면 실제 사용한 프로젝트와 사용 범위를 볼 수 있습니다.',
    'Select a technology to explore projects and the scope of its use.',
  ),
  contactTitle: text(
    '함께 만들고 싶은 것이 있다면\n편하게 연락 주세요.',
    'Have something in mind?\nLet’s make it happen.',
  ),
  send: text('보내기', 'Send'),
  messagePlaceholder: text(
    '어떤 일을 함께 해 보고 싶은지 적어 주세요.',
    'Tell me what you would like to work on.',
  ),
  contactNote: text(
    'sureasdufo@gmail.com 으로 직접 연락하거나, 위 폼에서 보내기를 눌러 메일 앱으로 전송할 수 있습니다.',
    'Reach out directly at sureasdufo@gmail.com or submit the form above to compose in your mail client.',
  ),
  mailtoOpened: text(
    '메일 앱이 열렸습니다. sureasdufo@gmail.com 으로 전송을 완료해 주세요.',
    'Opened your mail client addressed to sureasdufo@gmail.com.',
  ),
  unavailable: text(
    '연락 서비스 준비 중입니다. 입력한 내용은 전송되지 않았습니다.',
    'Contact is not connected yet. Your message has not been sent.',
  ),
  invalidEmail: text('올바른 이메일 주소를 입력해 주세요.', 'Please enter a valid email address.'),
  sending: text('전송 중…', 'Sending…'),
  sent: text('메시지가 접수되었습니다. 감사합니다.', 'Your message was received. Thank you.'),
  failed: text(
    '전송하지 못했습니다. 입력한 내용은 유지됩니다. 다시 시도해 주세요.',
    'Could not send. Your message is saved in the form. Please try again.',
  ),
  footer: text('작게 만들고, 꾸준히 다듬습니다.', 'Made with care. Always a work in progress.'),
  inspect: text('프로젝트 보기', 'Explore the work'),
  sampleData: text('설명용 예시 데이터', 'Illustrative sample data'),
  copyPacket: text('서명 패킷 복사 (JSON)', 'Copy Signed Packet (JSON)'),
  packetCopied: text(
    'SHA-256 서명 패킷(JSON)이 클립보드에 복사되었습니다.',
    'SHA-256 signed packet (JSON) copied to clipboard.',
  ),
  blueprintTitle: text('아키텍처 토폴로지 · 데이터 흐름', 'ARCHITECTURE TOPOLOGY · DATA FLOW'),
  blueprintHint: text(
    '노드를 선택하면 해당 계층의 보안·설계 역할을 확인할 수 있습니다.',
    'Select a node to inspect its architectural and security role.',
  ),
  cliHint: text(
    '/ 또는 Ctrl+K로 엔지니어 터미널 열기',
    'Press / or Ctrl+K for Engineer CLI',
  ),
  dossierRef: text('보안 감사 서류철 // 공개 열람본', 'SECURITY AUDIT DOSSIER // DECLASSIFIED'),
  redactOn: text('기밀 마스킹 ON', 'PII MASK: ON'),
  redactOff: text('전체 기밀 해제', 'DECLASSIFIED'),
  firePacket: text('▶ 패킷 발사 테스트', '▶ FIRE TEST PACKET'),
  firingPacket: text('전송 추적 중…', 'TRACING HOPS…'),
  defenseLabel: text('위협 차단', 'BLOCKED'),
  anomalyHint: text(
    '돔의 붉은 이상 노드를 클릭해 차단하세요',
    'Click pulsing red anomaly on the dome to intercept',
  ),
  clearanceUnlocked: text(
    '★ CLEARANCE LV.2 해금 · 3회 연속 위협 차단 완료!',
    '★ CLEARANCE LV.2 UNLOCKED · 3 ANOMALIES INTERCEPTED!',
  ),
  dayKicker: text('EXHIBITION NO. 01 · 낮의 미술관', 'EXHIBITION NO. 01 · DAYLIGHT ATELIER'),
  nightKicker: text('SOC-CMD // 00:00:00 · 밤의 관제실', 'SOC-CMD // LIVE TELEMETRY · NIGHT OPS'),
  nightSubcopy: text(
    '[NET_BOUNDARY: 802.1Q / DMZ / SURICATA] · [MEDICAL_PRIVACY: DICOM / TTL_TOKEN]\n좌우 커튼을 드래그해 낮의 에디토리얼과 밤의 관제실을 실시간으로 겹쳐 보세요.',
    '[NET_BOUNDARY: 802.1Q / DMZ / SURICATA] · [MEDICAL_PRIVACY: DICOM / TTL_TOKEN]\nDrag the X-Ray curtain left or right to sweep between Daylight Atelier and Night SOC.',
  ),
};

export const principles = [
  {
    title: text('구조부터 생각하기', 'Structure first'),
    body: text(
      '작은 기능 하나도 전체 흐름 안에서 바라봅니다. 먼저 이해하고, 다음으로 설계합니다.',
      'Look at each detail in the context of the whole. Understand first, then design.',
    ),
  },
  {
    title: text('도구와 함께 만들기', 'Build with tools'),
    body: text(
      '좋은 도구로 반복을 줄이고, 판단이 필요한 곳에 시간을 씁니다.',
      'Use good tools to reduce repetition and make room for thoughtful decisions.',
    ),
  },
  {
    title: text('만들고, 다시 살펴보기', 'Make, then refine'),
    body: text(
      '아이디어를 빠르게 형태로 만들고, 직접 사용하며 조금씩 다듬습니다.',
      'Give ideas a tangible form, use them, and keep improving the details.',
    ),
  },
];

export function translate(value, locale = 'ko') {
  return typeof value === 'object' && value !== null
    ? (value[locale] ?? value.ko ?? '')
    : String(value ?? '');
}
