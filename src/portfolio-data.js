const t = (ko, en) => ({ ko, en });
const use = (id, ko, en, source) => ({ id, usage: t(ko, en), source });
const rolePending = t(
  '세부 담당 역할은 확인 중입니다. 아래는 작업 공간에서 확인한 산출물 범위입니다.',
  'Individual responsibilities are being confirmed. The following describes artifacts found in the workspace.',
);
export const technologies = [
  {
    id: 'js',
    name: 'JavaScript',
    mark: 'JS',
    color: '#c98a00',
    group: 'web',
    description: t('웹 상호작용 · 서비스 로직', 'Web interactions · service logic'),
  },
  {
    id: 'canvas',
    name: 'Canvas 2D',
    mark: '△',
    color: '#2a7f8e',
    group: 'web',
    description: t('연결망 · 신호 시각화', 'Network · signal rendering'),
  },
  {
    id: 'vite',
    name: 'Vite',
    mark: 'ϟ',
    color: '#7358f5',
    group: 'web',
    description: t('개발 서버 · 정적 빌드', 'Development server · static build'),
  },
  {
    id: 'node',
    name: 'Node.js',
    mark: 'N',
    color: '#3c873a',
    group: 'backend',
    description: t('서비스 · 검증 도구', 'Services · verification tools'),
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    mark: 'PG',
    color: '#336791',
    group: 'backend',
    description: t('DB 환경 · 저장소 어댑터', 'Database environment · storage adapter'),
  },
  {
    id: 'docker',
    name: 'Docker Compose',
    mark: '▤',
    color: '#0db7ed',
    group: 'backend',
    description: t('환경 구성 · 서비스 연결', 'Environment · service configuration'),
  },
  {
    id: 'python',
    name: 'Python · FastAPI',
    mark: 'Py',
    color: '#3572a5',
    group: 'backend',
    description: t('FastAPI 엔진 · SOC 대시보드', 'FastAPI engine · SOC dashboard'),
  },
  {
    id: 'suricata',
    name: 'Suricata · Snort',
    mark: '≈',
    color: '#d94f3d',
    group: 'security',
    description: t('탐지 규칙 · 센서 설정', 'Detection rules · sensor configuration'),
  },
  {
    id: 'cisco',
    name: 'Cisco C3650 · TrusGuard',
    mark: '⛨',
    color: '#049fd9',
    group: 'security',
    description: t('VLAN · Trunk · NAT · 방화벽 정책', 'VLAN · Trunk · NAT · firewall policy'),
  },
  {
    id: 'wapples',
    name: 'WAPPLES WAF',
    mark: 'W',
    color: '#0f766e',
    group: 'security',
    description: t('Inline 웹 방화벽 · XSS/SQLi 대응', 'Inline WAF · XSS/SQLi mitigation'),
  },
  {
    id: 'elk',
    name: 'ELK · rsyslog · RAID-1',
    mark: '≡',
    color: '#00a39b',
    group: 'backend',
    description: t('중앙 로그 수집 · 색인 · Kibana 관제', 'Central logging · indexing · Kibana'),
  },
  {
    id: 'design',
    name: 'Security Design',
    mark: '◇',
    color: '#3d7e8a',
    group: 'security',
    description: t('경계 · 정책 · 검수 설계', 'Boundaries · policies · verification design'),
  },
  {
    id: 'markdown',
    name: 'Markdown',
    mark: 'M↓',
    color: '#475569',
    group: 'process',
    description: t('설계와 근거 기록', 'Design and evidence records'),
  },
  {
    id: 'codex',
    name: 'Codex',
    mark: '◎',
    color: '#5b5ce6',
    group: 'process',
    description: t(
      '리서치 · 설계 · 코딩 · 검수 지원',
      'Research · design · coding · review assistance',
    ),
  },
];

export const certifications = [
  {
    id: 'cert-eip',
    code: 'CERT-EIP',
    name: t('정보처리기사', 'Engineer Information Processing'),
    category: t('국가기술자격 · SW/시스템', 'National Technical · SW & Systems'),
    domain: 'SYSTEM',
  },
  {
    id: 'cert-eis',
    code: 'CERT-EIS',
    name: t('정보보안기사', 'Engineer Information Security'),
    category: t('국가기술자격 · 정보보안', 'National Technical · InfoSec'),
    domain: 'SECURITY',
  },
  {
    id: 'cert-isrm',
    code: 'CERT-ISRM',
    name: t('ISRM', 'ISRM'),
    category: t('정보보안 위험관리', 'InfoSec Risk Management'),
    domain: 'SECURITY',
    issuer: t('한국방송통신전파진흥원 (KCA)', 'Korea Communications Agency (KCA)'),
    issued: '2026.11.20',
  },
  {
    id: 'cert-cppg',
    code: 'CERT-CPPG',
    name: t('CPPG', 'CPPG'),
    category: t('개인정보관리사 · 개인정보보호', 'Privacy Protection General'),
    domain: 'PRIVACY',
  },
  {
    id: 'cert-adsp',
    code: 'CERT-ADSP',
    name: t('ADsP', 'ADsP'),
    category: t('국가공인 · 데이터분석 준전문가', 'Data Analytics Semi-Professional'),
    domain: 'DATA',
    issuer: t('한국데이터산업진흥원 (KDATA)', 'Korea Data Agency (KDATA)'),
    issued: '2026.11.20',
  },
  {
    id: 'cert-net2',
    code: 'CERT-NET2',
    name: t('네트워크관리사 2급', 'Network Administrator Lv.2'),
    category: t('국가공인 · 네트워크 인프라', 'Network Infrastructure'),
    domain: 'NETWORK',
    issuer: t('한국정보통신자격협회 (ICQA)', 'ICQA'),
    issued: '2026.06.23',
  },
  {
    id: 'cert-linux2',
    code: 'CERT-LNX2',
    name: t('리눅스마스터 2급', 'Linux Master Lv.2'),
    category: t('국가공인 · 리눅스 시스템', 'Linux System Admin'),
    domain: 'LINUX',
    issuer: t('한국정보통신진흥협회 (KAIT)', 'KAIT'),
    issued: '2026.10.02',
  },
  {
    id: 'cert-az900',
    code: 'CERT-AZ900',
    name: t('AZ-900', 'AZ-900'),
    category: t('Azure 클라우드 기초', 'Azure Fundamentals'),
    domain: 'CLOUD',
    issuer: t('Microsoft', 'Microsoft'),
    issued: '2026.06.19',
  },
  {
    id: 'cert-history1',
    code: 'CERT-KH1',
    name: t('한국사능력검정 1급', 'Korean History Test Lv.1'),
    category: t('국가인증 · 1급', 'National Certification · Lv.1'),
    domain: 'GENERAL',
    issuer: t('국사편찬위원회', 'National Institute of Korean History'),
    issued: '2014.06.10',
  },
];
export const projects = [
  {
    id: 'aegis',
    title: 'Aegis · SOC Platform',
    categories: t('보안관제 · 클라우드 실운영 · 자율 차단 · AI 보안', 'SOC operations · cloud production · autonomous EDL · AI security'),
    status: t('클라우드 실운영 · 28쪽 실측 증적', 'Cloud production · 28p live evidence'),
    summary: t(
      '로컬 4VM 관제 랩과 실제 인터넷 운영 서버(Azure Highpass)·격리 허니팟을 3단 보안 경계로 연결하고, Wazuh SIEM·커널 EDL 무인 차단·무중단 CIS 하드닝·AI 보안까지 전면 구축한 실운영 SOC 플랫폼입니다.',
      'A production SOC platform connecting a local 4-VM lab, an internet-facing Azure Highpass server, and an isolated honeypot across a 3-tier boundary—combining Wazuh SIEM, autonomous kernel EDL blocking, zero-downtime CIS hardening, and AI security.',
    ),
    objective: t(
      '외부에 공개된 의료정보 교류 플랫폼(Highpass)을 24시간 실시간 관제하면서, 관제 인프라(SIEM·대시보드)는 인터넷에 노출하지 않고 실제 인터넷 스캐너·봇 공격을 선제 차단하는 실무형 보안 관제 체계를 만드는 것이 목표였습니다. 실시간 차단은 결정론적 Fast-Path에, 사건 요약·브리핑은 비동기 Slow-Path AI에 분리해 지연과 오차단 위험을 함께 통제하고자 했습니다.',
      'The objective was to monitor an internet-facing medical exchange platform (Highpass) around the clock without exposing the SIEM or SOC console, proactively blocking real internet scanners and bots. Deterministic Fast-Path enforcement is separated from asynchronous Slow-Path AI briefings to eliminate latency and false-block risks.',
    ),
    role: t(
      '네트워크·클라우드 3단 분리 설계, Azure 2VM(Highpass 7종 컨테이너 HTTPS + Outbound DENY 격리 허니팟) 배포, SQLite TI(GeoIP/ASN) 및 커널 nftables EDL 무인 차단 엔진, 암호화 SSH 역방향 터널·Wazuh 4.14.7 커스텀 룰(100160~100165), 무중단 CIS Ubuntu 24.04 하드닝, 4대 축 통합 관제 콘솔(FastAPI)과 화이트리스트 방화벽 CLI, CTEM 자가 보안 감사 및 AI 보안 게이트웨이까지 전 과정을 단독 구축했습니다.',
      'Built end to end: 3-tier network/cloud isolation, Azure 2-VM deployment (7-container Highpass HTTPS stack + Outbound-DENY honeypot), SQLite TI (GeoIP/ASN) and atomic nftables EDL blocking, encrypted SSH reverse tunnel with Wazuh 4.14.7 custom rules (100160–100165), zero-downtime CIS Ubuntu 24.04 hardening, 4-pillar FastAPI SOC console with shell-free firewall CLI, CTEM self-audit, and AI security gateway.',
    ),
    implementation: t(
      '공개 운영 서버(prod-highpass-01)와 격리 허니팟(vm-aegis-honeypot)을 Azure 리소스 그룹·NSG·SSH 키로 완전 분리하고, 허니팟은 Outbound Internet DENY(NSG Prio 400)로 2차 경유지 악용을 원천 차단했습니다. 30초 단방향 SSH Pull로 수집한 공격자 IP를 SQLite WAL TI에 영구 적재한 뒤, 보호 자산 화이트리스트(CIDR/IPv6 정규화) 검증과 원격 nft -c 문법 검사를 거쳐 격리 커널 테이블(table inet aegis_edl)에 원자적으로 푸시합니다. 사설 SOC는 암호화 SSH 역방향 터널(1514/1515)로 Wazuh 경보와 CIS SCA를 수신하고, 127.0.0.1:8878 4대 축 콘솔(SOC Dashboard · Deception SOC · AI for Sec · Sec for AI)과 OS 셸 없는 방화벽 CLI로 실시간 관제·대응합니다.',
      'Separated the production web server (prod-highpass-01) and decoy honeypot (vm-aegis-honeypot) across isolated Azure resource groups, NSGs, and SSH keys, enforcing Outbound Internet DENY on the honeypot. A 30-second unidirectional SSH pull ingests attacker IPs into SQLite WAL TI, validates against a canonical CIDR/IPv6 protected-asset whitelist, syntax-checks with nft -c, and atomically applies blocks to table inet aegis_edl. The private SOC receives Wazuh alerts and CIS SCA telemetry over an encrypted SSH reverse tunnel (1514/1515) and exposes a loopback-only 4-pillar console (127.0.0.1:8878) with a shell-free firewall CLI.',
    ),
    result: t(
      '2026-12-02 Red/Blue 라이브 방어 리허설에서 7/7 컨테이너 Healthy(HTTP 200 · TLS D-89), SQLite TI 누적 5,622건·57개 외부 공격자 IP 영구 적재, 외부 공격자 자동·수동 커널 영구 차단(MANUAL_PERM · counter packets 2 bytes 120 drop), Wazuh Agent ID 003 Active 및 Rule 100161/100162 2초 내 실시간 탐지를 실측 검증했습니다. 또한 무중단 CIS Ubuntu 24.04 하드닝으로 Wazuh SCA 점수를 50%→75%(+84 Pass)로 끌어올리고, CTEM 6단계 자가 보안 감사(run-1→run-2)에서 리드 3/3 전원 패치(회귀 테스트 90건 통과·8/8 커버리지)와 AI TLS DLP(36.68~41.98ms)·Prompt Canary 403 차단을 완료했습니다.',
      'In the Dec 2, 2026 live Red/Blue defense rehearsal, verified 7/7 healthy production containers (HTTP 200, TLS D-89), 5,622 accumulated TI events across 57 external attacker IPs, automated and manual permanent kernel drops (table inet aegis_edl, counter packets 2 bytes 120 drop), and real-time Wazuh Rule 100161/100162 detection within 2 seconds. Zero-downtime CIS Ubuntu 24.04 hardening raised Wazuh SCA from 50% to 75% (+84 Pass), CTEM self-audit patched 3/3 leads (90 regression tests passed, 8/8 coverage), and AI gateway controls verified <50ms TLS DLP and HTTP 403 Prompt Canary blocking.',
    ),
    sources: ['SOC-01', 'SOC-02', 'AEGIS-PDF-20261202'],
    technologies: [
      use(
        'python',
        '4대 축 통합 관제 콘솔(FastAPI · 127.0.0.1:8878), SQLite TI, 커널 EDL 동기화 엔진, OS 셸 없는 방화벽 CLI 및 CTEM·AI 보안 게이트웨이를 구현했습니다.',
        'Built the 4-pillar FastAPI SOC console (127.0.0.1:8878), SQLite TI store, atomic EDL sync engine, shell-free firewall CLI, and CTEM/AI security gateway.',
        'AEGIS-PDF-20261202',
      ),
      use(
        'suricata',
        '로컬 4VM 스테이징 랩(Suricata 8.0.6 · Snort 3)과 Wazuh 4.14.7 SIEM 커스텀 룰(100160~100165)로 웹 탐침·인젝션·허니팟 침입을 실시간 탐지합니다.',
        'Detects web probes, injections, and honeypot intrusions in real time across the local 4-VM Dual-IDS lab (Suricata 8.0.6, Snort 3) and Wazuh 4.14.7 custom rules (100160–100165).',
        'AEGIS-PDF-20261202',
      ),
      use(
        'docker',
        'Azure prod-highpass-01(Caddy HTTPS·API·PostgreSQL·Orthanc mTLS·OHIF 등 7종 컨테이너)와 격리 허니팟·Wazuh/ELK 스택을 컨테이너로 운영합니다.',
        'Operates the 7-container Azure Highpass production stack (Caddy HTTPS, API, PostgreSQL, Orthanc mTLS, OHIF) alongside isolated honeypot and Wazuh/ELK containers.',
        'AEGIS-PDF-20261202',
      ),
      use(
        'elk',
        'Wazuh 4.14.7 SIEM·ELK 8.19.20·SQLite WAL TI로 5,622건 이상의 실측 공격자 로그와 EV-LIVE-01~05 실증 원장을 통합 집계합니다.',
        'Aggregates 5,622+ live attacker events and EV-LIVE-01~05 verification ledgers across Wazuh 4.14.7 SIEM, ELK 8.19.20, and SQLite WAL TI.',
        'AEGIS-PDF-20261202',
      ),
      use(
        'design',
        '공개 웹·격리 허니팟·사설 SOC 3단 경계, Fast-Path/Slow-Path 분리, 무중단 CIS 하드닝(50%→75%)과 CTEM 6단계 자가 감사를 설계·검증했습니다.',
        'Designed and verified the 3-tier boundary, Fast/Slow-Path separation, zero-downtime CIS hardening (50%→75%), and 6-stage CTEM self-audit.',
        'AEGIS-PDF-20261202',
      ),
    ],
    timeline: [
      {
        date: '2026-11',
        title: t('로컬 4VM 관제 랩 및 Dual-IDS·SIEM 기반 구축', 'Local 4-VM SOC lab, Dual-IDS & SIEM baseline'),
        body: t(
          'Suricata 8.0.6, Snort 3, ELK 8.19.20, Wazuh 4.14.7과 4대 축 통합 관제 콘솔(FastAPI)의 기본 탐지·대응 파이프라인을 구축했습니다.',
          'Built the core detection and response pipeline across Suricata 8.0.6, Snort 3, ELK 8.19.20, Wazuh 4.14.7, and the FastAPI SOC console.',
        ),
        source: 'AEGIS-PDF-20261202',
      },
      {
        date: '2026-12-01',
        title: t('Azure 2VM 실운영 배포 · 커널 EDL 무인 차단 · CIS 75% 하드닝', 'Azure 2-VM production deploy, kernel EDL & CIS 75%'),
        body: t(
          'Highpass 7종 컨테이너 HTTPS 배포, Outbound DENY 격리 허니팟과 table inet aegis_edl 자동 차단, 암호화 SSH 역방향 터널 및 무중단 CIS 하드닝(50%→75%)을 완료했습니다.',
          'Deployed the 7-container Highpass HTTPS stack, Outbound-DENY honeypot with atomic nftables EDL blocking, encrypted SSH reverse tunnel, and zero-downtime CIS hardening (50%→75%).',
        ),
        source: 'AEGIS-PDF-20261202',
      },
      {
        date: '2026-12-02',
        title: t('Red/Blue 라이브 리허설 · CTEM 3/3 패치 · 28쪽 포트폴리오 정리', 'Live Red/Blue rehearsal, CTEM 3/3 patches & 28p report'),
        body: t(
          'Wazuh 100161/100162 실시간 탐지, 커널 DROP 실측, CTEM 자가 감사 리드 3/3 해소(회귀 테스트 90건 통과)와 AI 보안 게이트웨이 검증을 마치고 28쪽 PDF로 정리했습니다.',
          'Completed live Wazuh 100161/100162 detection, kernel DROP proofs, CTEM 3/3 remediation (90 regression tests), AI gateway verification, and compiled the 28-page PDF portfolio.',
        ),
        source: 'AEGIS-PDF-20261202',
      },
    ],
    links: [],
    image: null,
  },
  {
    id: 'mediq',
    title: 'Medi Q',
    categories: t('의료영상 보안 · 환자 동의 플랫폼', 'Medical imaging security · consent platform'),
    status: t('합성 데이터 MVP / PoC · 65쪽 증적', 'Synthetic-data MVP/PoC · 65p evidence'),
    summary: t(
      '환자가 병원을 옮길 때 CD를 직접 들고 가지 않아도, 공유할 병원·기간·검사를 직접 선택하고 의료진이 서버 검증을 거쳐 승인된 영상만 열람하도록 만든 의료영상 공유 플랫폼입니다.',
      'A patient-consent medical imaging platform where patients choose which hospital, timeframe, and exams to share—replacing physical CD transfers with server-verified access.',
    ),
    objective: t(
      '병원을 옮길 때마다 환자가 직접 CD를 발급받아 운반하고 등록해야 하는 번거로움을 줄이면서도, 내 의료영상이 누구에게 언제까지 공유되는지 환자가 직접 통제하고 열람 이력까지 확인할 수 있는 안전한 공유 구조를 만드는 것이 목표였습니다.',
      'The goal was to remove the friction of carrying physical CDs between hospitals while letting patients control who sees their scans, for how long, and transparently review access history afterward.',
    ),
    role: t(
      '서비스 기획부터 환자·의료진·보안 운영자 화면 설계, Microsoft Entra ID 인증, 동의 기반 접근통제(RBAC/ABAC)·단기 토큰·DPoP 서명 검증, Orthanc PACS 연동, WireGuard·TLS·LUKS2/AES-GCM 보호, Azure 보안 구성과 65쪽 검증 보고서 작성까지 전 과정을 단독으로 수행했습니다.',
      'Handled the entire project end to end: product design, patient/clinician/SOC interfaces, Microsoft Entra ID login, consent-based RBAC/ABAC and short-lived DPoP tokens, Orthanc PACS integration, WireGuard/TLS/LUKS2/AES-GCM protection, Azure security setup, and the 65-page verification report.',
    ),
    implementation: t(
      '환자가 웹·모바일 건강지갑에서 받을 병원과 검사 범위, 공유 기간을 고르면 일회용 접수 QR이 발급됩니다. QR 자체에는 영상이나 권한을 넣지 않고 접수 참조값만 담아, 의료진이 스캔한 뒤에도 서버가 동의 상태와 소속 병원·범위를 다시 확인하고 짧은 수명의 단기 열람 토큰을 발급하도록 설계했습니다. 원본 영상은 A병원 PACS에 두고 WireGuard 사설 터널과 TLS·mTLS로 B병원 게이트웨이에 전달하며, 저장 암호화(LUKS2), 파일 해시(SHA-256) 대조, 보안 관제 대시보드와 건강도우미(RAG)까지 하나의 플랫폼으로 연결했습니다.',
      'Patients select the receiving hospital, exam scope, and duration in their health wallet to generate a one-time intake QR containing only a reference ID—never the image or permission itself. After scanning, the server re-verifies consent, hospital, and scope before issuing a short-lived viewing token. Original scans stay in Hospital A PACS and travel to Hospital B over WireGuard and TLS/mTLS, paired with LUKS2 storage encryption, SHA-256 integrity checks, a security operations dashboard, and a RAG-based health assistant.',
    ),
    result: t(
      '합성 복부 CT(700장) 환경에서 범위 밖 영상 거부, 동의 철회 시 키 해제 차단, QR 발급·접수 추적, 단기 토큰·DPoP 위변조 거부, TLS 1.3 및 LUKS2·AES-GCM·SHA-256 동일성 검증, 19,383건 관제 로그 집계와 Node 단위 테스트 148/148·통합 검증 14/14 통과를 확인했습니다. 다만 10월 19일 종단 회귀 시험의 병원 경로 타임아웃, 700장 전량 수신·전체 원본 저장소 암호화·실제 DR 승격 등 아직 실행하지 않은 항목은 후속 검증 범위로 분명히 구분해 두었습니다.',
      'Verified out-of-scope blocking, key-release denial after consent revocation, QR ticket tracing, short-lived DPoP rejection tests, TLS 1.3 and LUKS2/AES-GCM/SHA-256 file parity, 19,383 SOC log events, 148/148 Node unit tests, and 14/14 integration checks using synthetic CT data. Unverified boundaries—including the Oct 19 hospital-path timeout, full 700-slice transfer, full source-disk encryption, and live DR promotion—are explicitly marked as next-phase verification.',
    ),
    sources: ['MEDIQ-01', 'MEDIQ-02', 'MEDIQ-PDF-20261123'],
    technologies: [
      use(
        'node',
        '동의 정책 판정, 일회용 QR 접수, 단기 열람 토큰·DPoP 서명 검증과 148개 단위 테스트를 구현했습니다.',
        'Implemented consent policy checks, one-time QR intake, short-lived DPoP token verification, and 148 unit tests.',
        'MEDIQ-PDF-20261123',
      ),
      use(
        'postgres',
        '동의·정책·감사 로그를 저장하고 TLS 1.3 강제, RLS 접근통제, 타 리전 읽기 전용 복제를 검증했습니다.',
        'Stored consent, policy, and audit records with enforced TLS 1.3, RLS access control, and cross-region read-only replication.',
        'MEDIQ-PDF-20261123',
      ),
      use(
        'docker',
        '병원 A/B 게이트웨이, Orthanc PACS, PostgreSQL과 암호화 저장 볼륨을 컨테이너 환경으로 분리 구성했습니다.',
        'Containerized Hospital A/B gateways, Orthanc PACS, PostgreSQL, and isolated encrypted storage volumes.',
        'MEDIQ-01',
      ),
      use(
        'js',
        '환자용 건강지갑(웹·모바일 PWA), 의료진 QR 접수·CT 단면 뷰어, 보안 관제 상황판 화면을 구현했습니다.',
        'Built the patient health wallet (web/mobile PWA), clinician QR intake and CT viewer, and security operations console.',
        'MEDIQ-02',
      ),
      use(
        'design',
        '환자 동의·접근통제·기밀성·무결성·감사 요구사항(FR-001~041)과 65쪽 증적·한계 구분 체계를 설계했습니다.',
        'Designed consent, access control, confidentiality, integrity, and audit requirements (FR-001~041) with 65 pages of scoped evidence.',
        'MEDIQ-PDF-20261123',
      ),
    ],
    timeline: [
      {
        date: '2026-10-14',
        title: t('B병원 PACS 보관 확인과 파일 해시 대조', 'Hospital B PACS storage & SHA-256 parity'),
        body: t(
          '합성 복부 CT 파일이 B병원 PACS에 보관되고 재조회했을 때 기준 SHA-256 해시와 완전히 일치하는 것을 확인했습니다.',
          'Verified that a synthetic abdominal CT instance stored and re-queried on Hospital B PACS matched the original SHA-256 hash.',
        ),
        source: 'MEDIQ-PDF-20261123',
      },
      {
        date: '2026-10-20',
        title: t('TLS 1.3 · WireGuard · RAG 복구 및 타 리전 복제 점검', 'TLS 1.3, WireGuard, RAG recovery & replica check'),
        body: t(
          'DB TLS 1.3 연결과 비TLS 차단, WireGuard 터널 핸드셰이크, 모델 작업자 복구 뒤 실제 RAG 응답, 타 리전 대기 DB 복제 상태를 점검했습니다.',
          'Checked DB TLS 1.3 enforcement, WireGuard handshakes, worker recovery with live RAG generation, and cross-region standby DB replication.',
        ),
        source: 'MEDIQ-PDF-20261123',
      },
      {
        date: '2026-11-23',
        title: t('격리 암호화 실증(LUKS2·AES-GCM)과 65쪽 최종 보고서 정리', 'Isolated LUKS2/AES-GCM proof & 65-page report'),
        body: t(
          '새 LUKS2 암호화 볼륨 저장과 AES-256-GCM 암호문 전송·변조 거부 시험을 마치고, 확인한 성과와 남은 검증 경계를 65쪽 PDF로 정리했습니다.',
          'Completed isolated LUKS2 volume and AES-256-GCM tamper-rejection proofs and compiled verified results and open boundaries into the 65-page PDF.',
        ),
        source: 'MEDIQ-PDF-20261123',
      },
    ],
    links: [],
    image: null,
  },
  {
    id: 'infrastructure',
    title: 'DMZ · VLAN Security Architecture',
    categories: t('네트워크 · 방화벽 · WAF · ELK', 'Network · firewall · WAF · ELK'),
    status: t('전면 구축 · 실장비·ELK·WAF 증적', 'Full lab build · hardware, ELK & WAF evidence'),
    summary: t(
      '외부에 공개되는 웹 서비스와 내부 업무망·서버를 안전하게 나누고, 방화벽·스위치·웹 방화벽·중앙 로그 분석까지 실제 장비로 처음부터 끝까지 구축한 프로젝트입니다.',
      'Built an end-to-end corporate network security environment on real hardware—separating public web services from internal staff and core servers with firewalls, WAF, and central log analysis.',
    ),
    objective: t(
      '외부 사용자가 접속하는 웹사이트가 침해되더라도 내부 직원 PC나 핵심 데이터베이스까지 피해가 번지지 않도록 구역을 확실히 나누는 것이 목표였습니다. 꼭 필요한 통신만 열어 두고, 누가 언제 어떤 요청을 보냈는지 한곳에서 추적할 수 있는 안전한 회사 네트워크를 직접 만들어 보고자 했습니다.',
      'The goal was to ensure that even if a public-facing website is compromised, attackers cannot reach internal staff devices or core databases. I set out to build a segmented company network where only necessary traffic is allowed and every security event can be traced in one place.',
    ),
    role: t(
      '네트워크 설계부터 실제 시스코 스위치·트러스가드 방화벽 설정, 웹·DB 서버 구축, 중앙 로그 저장소와 ELK 대시보드 연동, 와플스 웹 방화벽(WAF) 실습, 그리고 157쪽 분량의 검증 문서 작성까지 전 과정을 단독으로 담당했습니다.',
      'I handled the entire build end to end: designing the network layout, configuring real Cisco switches and a TrusGuard firewall, deploying the web and database servers, connecting central logging and ELK dashboards, running a WAPPLES WAF lab, and documenting all 157 pages of verification evidence.',
    ),
    implementation: t(
      '먼저 시스코 스위치로 관리자·일반 직원·서버 구역을 나누고, 트러스가드 방화벽을 중앙에 두어 외부·공개 웹(DMZ)·내부망 사이의 길목을 통제했습니다. 공개 게시판 웹 서버는 필요한 데이터베이스 포트만 암호화(TLS)해 연결하고, DB 서버 자체에도 방화벽 규칙을 한 번 더 걸어 이중으로 보호했습니다. 모든 장비와 서버의 로그는 이중화 디스크(RAID-1)가 달린 중앙 로그 서버로 모아 ELK 대시보드에서 한눈에 볼 수 있게 만들었고, 별도 실습 환경에서 웹 방화벽(WAPPLES)을 붙여 XSS·SQL 인젝션 같은 웹 공격 차단 흐름까지 함께 구성했습니다.',
      'First, I segmented admin, staff, and server zones on Cisco switches and placed a TrusGuard firewall at the boundary to control traffic between the outside world, the public DMZ web server, and internal networks. The web board only connects to the database over an encrypted port, backed by host-level iptables rules on the database itself. All device and server logs flow into a RAID-1 central log server visualized in ELK, and in a dedicated lab environment I added a WAPPLES WAF to inspect and block web attacks like XSS and SQL injection.',
    ),
    result: t(
      '설정만 해 두고 끝내지 않고, 허용해야 할 통신은 잘 통하고 막아야 할 접근은 실제로 차단되는지 하나씩 확인했습니다. 스위치와 방화벽 간 통신, 웹 서버의 DB 접속 허용과 비인가 SSH 차단, 디스크 이중화 정상 동작, 약 2만 4천여 건의 중앙 로그 수집과 대시보드 집계 오류 보완, 웹 방화벽의 XSS 차단 기록(HTTP 403)까지 실제 화면으로 검증했습니다. 다만 포트 미러링(SPAN) 구간에서 목표 패킷이 0건으로 잡힌 부분과 별도 환경에서 진행한 WAF 실습 범위는 한계로 분명히 구분해 남겨 두었습니다.',
      'Rather than stopping at configuration, I tested both what should work and what must be blocked. I verified switch-to-firewall connectivity, allowed web-to-DB queries alongside blocked SSH attempts, healthy RAID-1 storage, ~24,800 ingested ELK logs (fixing a dashboard counting bug along the way), and real HTTP 403 XSS blocks on the WAF. I also transparently noted where the SPAN target filter captured zero packets and kept the separate WAF lab scope distinct.',
    ),
    sources: ['INFRA-01', 'INFRA-PDF-20261123'],
    technologies: [
      use(
        'cisco',
        '스위치로 사내 구역(관리자·직원·서버)을 나누고, 방화벽에서 필요한 통신만 허용하도록 경계 정책을 설정했습니다.',
        'Segmented internal zones (admin, staff, servers) on Cisco switches and enforced boundary policies on the firewall.',
        'INFRA-PDF-20261123',
      ),
      use(
        'wapples',
        '웹 서버 앞단에서 XSS·SQL 인젝션 같은 악성 웹 요청을 걸러내고, 실제 403 차단 기록을 확인했습니다.',
        'Filtered malicious web requests like XSS and SQL injection in front of the web tier and verified real HTTP 403 blocks.',
        'INFRA-PDF-20261123',
      ),
      use(
        'elk',
        '디스크 장애에 대비한 RAID-1 저장소에 장비·서버 로그를 모으고, 보안 담당자만 볼 수 있는 대시보드를 만들었습니다.',
        'Collected device and server logs onto RAID-1 storage and built a role-restricted ELK dashboard for security staff.',
        'INFRA-PDF-20261123',
      ),
      use(
        'design',
        '요구사항마다 설정 근거와 허용·차단 확인 기준을 짝지어, 누구나 따라 검증할 수 있도록 정리했습니다.',
        'Paired every requirement with configuration rationale and allow/deny test criteria so anyone can follow and verify.',
        'INFRA-01',
      ),
    ],
    timeline: [
      {
        date: '2026-09-17',
        title: t('사내 구역 분리와 방화벽 길목 구축', 'Internal segmentation & firewall boundary'),
        body: t(
          '시스코 스위치로 관리자·직원·서버 구역을 나누고, 트러스가드 방화벽에 주소 변환(NAT)과 기본 차단 규칙을 적용해 장비 간 통신을 확인했습니다.',
          'Separated admin, staff, and server zones on Cisco switches, applied NAT and default-deny rules on TrusGuard, and verified link connectivity.',
        ),
        source: 'INFRA-PDF-20261123',
      },
      {
        date: '2026-10-08',
        title: t('웹·DB 보안 연동과 중앙 로그 대시보드 완성', 'Secure web/DB link & central ELK dashboard'),
        body: t(
          '웹 게시판과 DB를 암호화 연결로 묶고, 이중화 디스크(RAID-1)에 모인 약 2만 4천 건의 로그가 Kibana에 정확히 집계되도록 수식을 바로잡았습니다.',
          'Connected the web board and database over TLS, gathered ~24,800 logs onto RAID-1 storage, and fixed Kibana aggregation formulas for accurate reporting.',
        ),
        source: 'INFRA-PDF-20261123',
      },
      {
        date: '2026-11-23',
        title: t('웹 방화벽(WAF) 실습과 157쪽 최종 기록 정리', 'WAF lab & 157-page final portfolio'),
        body: t(
          '별도 실습 환경에서 WAPPLES 웹 방화벽의 공격 탐지·차단 기록을 대조하고, 전체 구축 과정과 확인 화면을 한 권의 최종 PDF로 묶었습니다.',
          'Reviewed WAPPLES WAF detection and blocking logs in a separate lab environment and compiled the full build and evidence screens into a 157-page PDF.',
        ),
        source: 'INFRA-PDF-20261123',
      },
    ],
    links: [],
    image: null,
  },
  {
    id: 'privacy',
    title: 'Privacy Filter',
    categories: t(
      '의료 개인정보 보호 · AI 경량화 · Highpass MediQ 연계',
      'Medical PII protection · AI quantization · Highpass MediQ',
    ),
    status: t(
      '풀스택 연계 · 35쪽 비운영 합성 증적',
      'Full-stack integration · 35p synthetic evidence',
    ),
    summary: t(
      'GPU 없는 의료기관 폐쇄망 환경에서 한국어 의료 특화 KoELECTRA(ONNX INT8 · 14.13MB)와 결정론적 규칙·KCD-8 온톨로지·Fail-Closed 사후 검증을 결합해 개인정보를 보호하고, Highpass MediQ(PostgreSQL·Orthanc PACS)와 직접 연계한 의료보안 엔진입니다.',
      'A medical privacy protection engine built for GPU-less closed hospital networks—combining a fine-tuned Korean medical KoELECTRA (ONNX INT8, 14.13 MB), deterministic rules, KCD-8 ontology, and Fail-Closed post-verification, integrated directly with Highpass MediQ (PostgreSQL & Orthanc PACS).',
    ),
    objective: t(
      '의료기관 폐쇄망의 CPU 제약 환경에서 한국어 임상 텍스트와 DICOM 메타데이터의 개인정보를 정밀하게 탐지하되, 진료(필수 식별자 유지)·연구(가명·일반화)·외부 AI(전면 마스킹) 목적에 따라 차등 보호하고, 장애·위조·감사 실패 시에도 원문을 남기지 않고 안전하게 차단(Fail-Closed)하는 체계를 구축하는 것이 목표였습니다.',
      'The objective was to accurately protect PII in Korean clinical text and DICOM metadata on CPU-only air-gapped hospital networks—applying purpose-based policies across treatment, research, and external AI while enforcing Fail-Closed blocking without raw-text leakage during faults, tampering, or audit failures.',
    ),
    role: t(
      '보안 아키텍처 설계, OpenAI Privacy Filter 로컬 비교 검증 및 한국어 의료 KoELECTRA 파인튜닝·ONNX INT8 경량화, 15개 핵심 모듈(6,870줄) FastAPI 엔진·5-Tab 웹 워크벤치 구현, 비루트 OCI 컨테이너(UID 10001) 빌드, Highpass MediQ(HS256 10요소 요청 바인딩·승인 Registry·내구성 SQLite↔PG 감사 큐) 연계와 35쪽 증적 정리까지 전 과정을 단독 수행했습니다.',
      'Executed end to end: security architecture design, local benchmarking against OpenAI Privacy Filter, KoELECTRA fine-tuning and ONNX INT8 quantization, 15 core FastAPI modules (6,870 LOC) and 5-tab workbench UI, non-root OCI packaging (UID 10001), Highpass MediQ integration (HS256 10-field request binding, approved-use registry, durable SQLite-to-PG audit queue), and the 35-page evidence portfolio.',
    ),
    implementation: t(
      'OpenAI Privacy Filter를 동일 CPU(4스레드) 환경에서 로컬 비교군으로 실측한 뒤, 한국어 의무기록 합성 3,000건(17 BIO 라벨)으로 KoELECTRA-Small-v3를 파인튜닝하고 ONNX INT8(56.2MB→14.13MB · -73.7%, SHA-256 검증)로 경량화했습니다. 1차 탐지(KoELECTRA + YAML 규칙 v1.7.1 + KCD-8 의학 사전) 뒤 SpanMerger·PolicyEngine·Transform(태그 마스킹·HMAC-SHA256 가명화·연령/지역 일반화)을 거쳐 Verification v1.6.1·ResidualGuard v1.1.1로 잔존 개인정보를 재검증합니다. Highpass MediQ와는 30초 HS256 JWT 및 10요소 SHA-256 요청 바인딩(highpass-pf-http/1)으로 연결해 승인 Registry를 사전 검증하고, 동기 감사 파일 쓰기 실패 시 503 차단, DB 장애 시 원문을 저장하지 않는 SQLite WAL 큐 적재 후 PostgreSQL 영수증(database_audit_receipts)과 1:1 대사합니다.',
      'Benchmarked OpenAI Privacy Filter locally on 4 CPU threads, then fine-tuned KoELECTRA-Small-v3 on 3,000 synthetic Korean clinical notes (17 BIO labels) and quantized it to ONNX INT8 (56.2 MB→14.13 MB, -73.7%, SHA-256 verified). Detection (KoELECTRA + YAML rules v1.7.1 + KCD-8 ontology) flows through SpanMerger, purpose-based PolicyEngine, Transform (tagging, HMAC-SHA256 pseudonymization, generalization), and Verification v1.6.1 + ResidualGuard v1.1.1 post-audit. Connected to Highpass MediQ via highpass-pf-http/1 with 30s HS256 JWTs, 10-field SHA-256 request binding, pre-call Registry checks, 503 guards on sync audit failure, and a raw-text-free SQLite WAL queue reconciled 1:1 against PostgreSQL receipts.',
    ),
    result: t(
      '2026-12-07 비운영 합성 재검증 기준 PF 전체 회귀 462/462 통과(브랜치 커버리지 90.75% · Ruff 0 errors), Highpass HTTP 계약 30/30, 내구성 감사 큐 풀스택 47/47, Highpass·PG·Orthanc·PF 풀스택 연동·감사 장애 503 차단 41/41·92/92, 비루트 OCI 무캐시 재빌드(70파일·35패키지 일치) 84/84를 확인했습니다. 30분 혼합 부하(21,219건 · PF 경유 p95 186.69ms) 및 DB 4회 강제 복구에서 장애 감사·PG 영수증 1,131/1,131건 누락·중복 0건을 달성했고, 단문 50 RPS(53.4~55.7 RPS)를 충족했습니다. 다만 동시 장문(2,048토큰) 500ms 목표 미달(2,145ms), 외부 독립 품질 평가(48문서 인계·대기), 미검증 DICOM 바이너리 반출 409 차단, 60분 복구·HA·운영 승인은 심의 게이트 미결/비검증 경계로 투명하게 구분해 두었습니다.',
      'As of the Dec 7, 2026 synthetic baseline, verified 462/462 PF regression tests (90.75% branch coverage, Ruff 0 errors), 30/30 Highpass HTTP contract checks, 47/47 durable audit queue tests, 41/41 full-stack Highpass/PG/Orthanc/PF integration and 92/92 audit-failure 503 checks, and 84/84 non-root OCI no-cache rebuild checks (70 files, 35 pinned packages). A 30-minute mixed load test (21,219 requests, 186.69 ms p95) with 4 forced DB recoveries reconciled 1,131/1,131 audit receipts with zero loss/duplication, and short-text load met 50 RPS (53.4–55.7 RPS). Open decision-gate boundaries—concurrent long-text 2,048-token latency exceeding 500 ms (2,145 ms), pending 48-document external quality review, HTTP 409 DICOM binary export block, and unverified 60-min recovery/HA/production approval—are explicitly separated.',
    ),
    sources: ['PRIVACY-01', 'PRIVACY-PDF-20261207'],
    technologies: [
      use(
        'python',
        'KoELECTRA-Small ONNX INT8(14.13MB), YAML 규칙 v1.7.1, KCD-8 의학 사전, Verification v1.6.1·ResidualGuard v1.1.1 및 5-Tab FastAPI 웹 워크벤치를 구현했습니다.',
        'Built the FastAPI engine with KoELECTRA-Small ONNX INT8 (14.13 MB), YAML rules v1.7.1, KCD-8 medical ontology, Verification v1.6.1 + ResidualGuard v1.1.1, and 5-tab workbench.',
        'PRIVACY-PDF-20261207',
      ),
      use(
        'node',
        'Highpass MediQ 주 서버(Node.js 24)와 Privacy HTTP Bridge(30초 HS256 JWT · 10요소 요청 바인딩 · 승인 Registry) 및 SQLite WAL 내구성 감사 큐를 연계 구현했습니다.',
        'Integrated Highpass MediQ (Node.js 24), the Privacy HTTP Bridge (30s HS256 JWT, 10-field request binding, approved-use Registry), and the durable SQLite WAL audit queue.',
        'PRIVACY-PDF-20261207',
      ),
      use(
        'postgres',
        'PostgreSQL 16 동의·제한 토큰·감사 체인(audit_logs)과 장애 복구 후 SQLite 큐 대사용 수신 영수증(database_audit_receipts) 1,131건 일치를 검증했습니다.',
        'Operated PostgreSQL 16 consent/token/audit chains (audit_logs) and verified 1,131/1,131 reconciliation with database_audit_receipts after forced DB recoveries.',
        'PRIVACY-PDF-20261207',
      ),
      use(
        'docker',
        '비루트 UID 10001·고정 35패키지·오프라인 Multi-stage OCI 컨테이너(PF)와 PostgreSQL·Orthanc PACS 풀스택 격리 환경을 구성했습니다.',
        'Packaged the offline multi-stage non-root OCI container (UID 10001, 35 pinned packages) alongside isolated PostgreSQL 16 and Orthanc PACS containers.',
        'PRIVACY-PDF-20261207',
      ),
      use(
        'design',
        '탐지·정책(진료/연구/외부AI)·사후검증(Fail-Closed) 경계 분리, DICOM PS 3.15 PoC 409 차단 및 책임자 심의 게이트 기준을 설계했습니다.',
        'Designed separated detection, purpose-based policy, and Fail-Closed post-verification layers, HTTP 409 DICOM export blocking, and formal decision-gate boundaries.',
        'PRIVACY-01',
      ),
    ],
    timeline: [
      {
        date: '2026-11',
        title: t('AI 모델 비교 실측 · KoELECTRA ONNX INT8 경량화', 'AI model benchmark & KoELECTRA ONNX INT8 quantization'),
        body: t(
          'OpenAI Privacy Filter 로컬 CPU HTTP 비교 실측 후, 한국어 의무기록 합성 3,000건으로 KoELECTRA-Small을 파인튜닝해 ONNX INT8(14.13MB · -73.7% · F1 1.0000 일치)로 양자화하고 SHA-256 무결성 가드를 적용했습니다.',
          'Benchmarked OpenAI Privacy Filter locally on CPU, then fine-tuned KoELECTRA-Small on 3,000 synthetic Korean clinical records and quantized to ONNX INT8 (14.13 MB, -73.7%, F1 1.0000 parity) with SHA-256 integrity checks.',
        ),
        source: 'PRIVACY-PDF-20261207',
      },
      {
        date: '2026-12-03',
        title: t('하이브리드 탐지 · Fail-Closed 검증 · Zero-Trust OCI', 'Hybrid detection, Fail-Closed guard & Zero-Trust OCI'),
        body: t(
          'YAML 규칙 v1.7.1, KCD-8 의학 사전, Verification v1.6.1·ResidualGuard v1.1.1을 결합해 영문 의뢰문 잔존(3→0건)을 해소하고, HS256 10요소 요청 바인딩 및 비루트 UID 10001 오프라인 OCI 재빌드(84/84 PASS)를 검증했습니다.',
          'Combined YAML rules v1.7.1, KCD-8 ontology, and Verification v1.6.1 + ResidualGuard v1.1.1 (eliminating 3→0 English referral residuals), verified HS256 10-field binding and non-root UID 10001 OCI rebuild (84/84 PASS).',
        ),
        source: 'PRIVACY-PDF-20261207',
      },
      {
        date: '2026-12-07',
        title: t('Highpass MediQ 풀스택 연계 · 30분 부하·DB 복구 · 35쪽 포트폴리오', 'Highpass MediQ full-stack, 30m load/DB recovery & 35p report'),
        body: t(
          'Highpass·PG·Orthanc·PF 풀스택 실연동(41/41·92/92), 30분 부하 21,219건·DB 4회 복구(1,131건 영수증 누락·중복 0건), 5-Tab 웹 워크벤치 실증을 마치고 35쪽 PDF로 정리했습니다.',
          'Completed full-stack Highpass/PG/Orthanc/PF integration (41/41, 92/92), 30-minute load (21,219 reqs) with 4 DB recoveries (1,131 receipts reconciled), 5-tab workbench verification, and compiled the 35-page PDF.',
        ),
        source: 'PRIVACY-PDF-20261207',
      },
    ],
    links: [],
    image: null,
  },
  {
    id: 'studio',
    title: 'Blue House Kernel',
    categories: t('웹 · 인터랙션', 'Web · interaction'),
    status: t('로컬 구현', 'Local implementation'),
    summary: t(
      '작업의 실제 상태를 기록하고, 살아 움직이는 연결망으로 탐색하는 개인 홈페이지입니다.',
      'A personal website connecting an animated network with an evidence-based view of ongoing work.',
    ),
    objective: t(
      '아이보리·명조·여백의 시각 언어를 유지하며 실제 작업을 소개하는 것.',
      'Present real work with an ivory palette, serif headings and generous whitespace.',
    ),
    role: t(
      '디자인 방향과 동작 요구사항 정의, 포트폴리오 범위 지정. Codex가 구현과 검수를 지원합니다.',
      'Defined the design direction, interaction requirements and portfolio scope. Codex assists implementation and verification.',
    ),
    implementation: t(
      'Canvas 연결망, 제한된 신호 분기·감쇠, 프로젝트와 기술의 통합 데이터 구조, 한·영 전환과 반응형 화면.',
      'Canvas network, bounded signal branching and decay, a shared project/technology data model, bilingual and responsive views.',
    ),
    result: t(
      '현재 보고 있는 로컬 홈페이지입니다. 연락 폼은 전송 서비스에 연결하지 않았습니다.',
      'This local website is the implementation. The contact form is not connected to a delivery service.',
    ),
    sources: ['STUDIO-01'],
    technologies: [
      use(
        'canvas',
        '현재 노드 좌표를 기준으로 신호·꼬리·연결선 렌더링',
        'Signals, trails and edges rendered from current node coordinates',
        'STUDIO-01',
      ),
      use(
        'js',
        '아코디언·언어 전환·기술별 프로젝트 탐색',
        'Accordions, localization and technology-to-project navigation',
        'STUDIO-01',
      ),
      use(
        'vite',
        '개발 미리보기와 정적 배포 빌드 생성',
        'Local development preview and static production build',
        'STUDIO-01',
      ),
      use(
        'codex',
        '자료 조사·설계 정리·코드 작성·브라우저 검수 지원',
        'Source research, design documentation, coding and browser verification assistance',
        'STUDIO-01',
      ),
    ],
    timeline: [
      {
        date: '2026-09-28',
        title: t('시각 기준과 첫 구현', 'Visual baseline and first implementation'),
        body: t(
          '아이보리 배경, 명조 제목, 프로젝트 아코디언과 반응형 화면을 구성했습니다.',
          'Established the ivory palette, serif headings, project accordions and responsive layout.',
        ),
        source: 'STUDIO-01',
      },
      {
        date: '2026-09-29',
        title: t('연결망과 콘텐츠의 근거', 'Network motion and grounded content'),
        body: t(
          '신호 전파를 추가하고 예시 프로젝트를 읽기 가능한 작업 자료로 교체했습니다.',
          'Added signal propagation and replaced sample projects with accessible work evidence.',
        ),
        source: 'STUDIO-01',
      },
    ],
    links: [{ label: t('현재 홈페이지', 'This website'), url: '#top' }],
    image: null,
  },
];
const aegis = projects.find((project) => project.id === 'aegis');
aegis.links.push(
  {
    label: t('실운영 포트폴리오 PDF 다운로드 (28쪽)', 'Download Production Portfolio PDF (28p)'),
    url: '/docs/aegis-soc-portfolio.pdf',
    download: 'Aegis_SOC_보안관제_실운영_포트폴리오_김범희.pdf',
  },
  {
    label: t('PDF 새 탭에서 보기', 'View PDF in new tab'),
    url: '/docs/aegis-soc-portfolio.pdf',
    external: true,
  },
  {
    label: t('프로젝트 저장소', 'Project repository'),
    url: 'https://github.com/sureasdufo1-hue/Aegis',
    external: true,
  },
);
aegis.images = [
  {
    src: '/images/aegis-soc-dashboard.jpg',
    label: t('SOC 대시보드 · 도넛 & 흐름 그래프', 'SOC Dashboard · Donut & Timeline'),
    alt: t(
      'Aegis SOC Midnight War Room 다크 모드 실시간 대시보드 — 위험도 요약 원형 도넛(60건), 최근 15분 시간대별 보안 기록 흐름 그래프, 최근 차단 IP(80.94.92.179) 및 실시간 로그',
      'Aegis SOC Midnight War Room dark-mode dashboard showing severity donut (60 events), 15-minute timeline chart, recent blocked IP (80.94.92.179), and live event stream',
    ),
    caption: t(
      'Midnight War Room 다크 모드 SOC 대시보드 (1832×1004). 위험도 요약 원형 도넛(60건) · 최근 15분 시간대별 흐름 그래프 · 차단 이력 100건(최근 차단 80.94.92.179)과 실시간 수집 로그를 한눈에 관제합니다.',
      'Midnight War Room dark-mode SOC dashboard (1832×1004): severity donut (60 events), 15-minute timeline graph, 100 cumulative blocks (latest 80.94.92.179), and live log stream.',
    ),
  },
  {
    src: '/images/aegis-soc-alerts.jpg',
    label: t('실시간 경보 · 자동 상관분석', 'Live Alerts · Auto-Correlation'),
    alt: t(
      'Aegis SOC Midnight War Room 실시간 공개 웹 자산 경보 및 자동 상관분석 사건 화면 (80.94.92.179, 85.155.14.61, 2.57.121.25 커널 EDL 선제 차단)',
      'Aegis SOC Midnight War Room live public-asset alerts and auto-correlated incidents showing automated kernel EDL blocks',
    ),
    caption: t(
      'Midnight War Room 실시간 경보·자동 상관분석 사건 화면 (2000×1180). Azure 허니팟 탐지 공격자를 Highpass 운영 서버 커널 방화벽(table inet aegis_edl)에 선제 차단한 실측 화면입니다.',
      'Midnight War Room live alerts & linked incidents (2000×1180): external attackers caught on the Azure honeypot are automatically blocked in the Highpass kernel firewall (table inet aegis_edl).',
    ),
  },
  {
    src: '/images/aegis-soc-assets.jpg',
    label: t('3단 운영 자산 · 통합 보안 상태', '3-Tier Assets · Integrated Status'),
    alt: t(
      'Aegis SOC 실시간 공개 운영 자산 및 통합 보안 결과 — prod-highpass-01(HTTP 200 · 7/7), vm-aegis-honeypot(Outbound DENY), soc-wazuh-manager(Reverse Tunnel)',
      'Aegis SOC integrated 3-tier asset status across prod-highpass-01, vm-aegis-honeypot, and soc-wazuh-manager',
    ),
    caption: t(
      '실시간 공개 운영 자산·통합 보안 결과 (2000×1088). Azure 메인 운영 서버(7/7 Healthy · TLS D-89), 격리 허니팟(30초 Pull), 사설 Wazuh SIEM 역방향 터널 상태를 한 화면에서 관제합니다.',
      'Integrated 3-tier live asset status (2000×1088): monitoring Azure Highpass production (7/7 Healthy, TLS D-89), isolated honeypot (30s Pull), and private Wazuh SIEM reverse tunnel.',
    ),
  },
];
aegis.image = aegis.images[0];
const infra = projects.find((project) => project.id === 'infrastructure');
infra.links.push(
  {
    label: t('최종 증적 PDF 다운로드 (157쪽 · 11MB)', 'Download Final Evidence PDF (157p · 11MB)'),
    url: '/docs/dmz-vlan-waf-infra-portfolio.pdf',
    download: '인프라보안구축PJ_김범희_WAF_구성도_장비사진_최종.pdf',
  },
  {
    label: t('PDF 새 탭에서 보기', 'View PDF in new tab'),
    url: '/docs/dmz-vlan-waf-infra-portfolio.pdf',
    external: true,
  },
);
infra.images = [
  {
    src: '/images/infra-topology.png',
    label: t('네트워크 · 보안 구성도', 'Network · Security Topology'),
    alt: t(
      'DMZ·VLAN 네트워크 보안 인프라 장비 배치와 통신 경로 구성도 (TrusGuard 50B, WAPPLES-4600, Cisco C3650, WEB·DB·LOG·ELK)',
      'DMZ/VLAN network security infrastructure topology diagram (TrusGuard 50B, WAPPLES-4600, Cisco C3650, WEB/DB/LOG/ELK)',
    ),
    caption: t(
      '실제 구축 구성도 (최종 증적 PDF 20쪽 · 2026-11-23). TrusGuard 50B · Cisco C3650 L2/L3 · DMZ WEB · VLAN 30 DB/LOG·ELK · SPAN 및 별도 WAF(WAPPLES-4600) 확장 위치.',
      'Actual build topology (Final evidence PDF p.20 · Nov 23, 2026): TrusGuard 50B, Cisco C3650 L2/L3, DMZ WEB, VLAN 30 DB/LOG·ELK, SPAN, and WAPPLES-4600 WAF placement.',
    ),
  },
  {
    src: '/images/infra-cisco-switch.png',
    label: t('Cisco C3650 · L2/L3 실장비', 'Cisco C3650 · L2/L3 Hardware'),
    alt: t(
      'Cisco Catalyst 3650 L2 스위치 2대 및 L3 스위치 1대 실장비 구성과 VLAN 10·20·30 역할표',
      'Cisco Catalyst 3650 two L2 switches and one L3 switch hardware setup and VLAN 10/20/30 role table',
    ),
    caption: t(
      'Cisco Catalyst 3650 실장비 구성 (최종 증적 PDF 25쪽). L2 스위치 2대(VLAN 10·20·30 단말·서버 분리)와 L3 스위치 1대(SVI 게이트웨이 · FW .40.1 경로 · 미러링) 역할 분담.',
      'Cisco Catalyst 3650 physical switch architecture (PDF p.25): two L2 access switches (VLAN 10/20/30) and one L3 core switch handling SVI routing, firewall uplink, and SPAN.',
    ),
  },
  {
    src: '/images/infra-elk-kibana.png',
    label: t('ELK · Kibana 중앙 로그 관제', 'ELK · Kibana Central Logging'),
    alt: t(
      'ELK Kibana Data View(logs-*) 및 보안 관제 대시보드 목록 실증 화면',
      'ELK Kibana Data View (logs-*) and central security dashboard list verification screen',
    ),
    caption: t(
      '중앙 로그 분석 ELK · Kibana 실증 화면 (최종 증적 PDF 125쪽). RAID-1 중앙 로그 서버에 수집된 약 2만 4천 건의 장비·서버 이벤트를 Data View와 대시보드로 추적합니다.',
      'Central ELK/Kibana verification screen (PDF p.125): tracking ~24,800 firewall, switch, and server events stored on RAID-1 via unified Data Views and dashboards.',
    ),
  },
];
infra.image = infra.images[0];
const mediq = projects.find((project) => project.id === 'mediq');
mediq.links.push(
  {
    label: t('Medi Q 최종 보고서 PDF 다운로드 (65쪽)', 'Download Medi Q Final Report PDF (65p)'),
    url: '/docs/mediq-platform-portfolio.pdf',
    download: 'MediQ_프로젝트_그림설명_확장본_20261123.pdf',
  },
  {
    label: t('PDF 새 탭에서 보기', 'View PDF in new tab'),
    url: '/docs/mediq-platform-portfolio.pdf',
    external: true,
  },
);
mediq.images = [
  {
    src: '/images/mediq-architecture.png',
    label: t('동의 · 영상 전달 구성도', 'Consent · Delivery Architecture'),
    alt: t(
      'Medi Q 동의·권한 관리와 병원 간 영상 전달 경로 구성도 (환자 · Entra ID · Control API · PostgreSQL · Key Vault · 병원 A/B PACS)',
      'Medi Q consent, authorization, and inter-hospital imaging delivery architecture diagram',
    ),
    caption: t(
      '실제 구축 구성도 (Medi Q 최종 보고서 15쪽 · 2026-11-23). 상단의 동의·권한 확인과 하단의 WireGuard·mTLS 기반 병원 간 영상 전달 경로.',
      'Actual architecture diagram (Medi Q final report p.15 · Nov 23, 2026) showing consent/authorization control and WireGuard/mTLS inter-hospital imaging delivery.',
    ),
  },
  {
    src: '/images/mediq-qr-intake.png',
    label: t('환자 QR 발급 · 의료진 접수', 'Patient QR · Clinician Intake'),
    alt: t(
      'Medi Q 환자 건강지갑 일회용 QR 발급 화면과 의료진 QR 접수·서버 동의 검증 화면',
      'Medi Q patient wallet one-time QR issuance and clinician QR intake verification UI',
    ),
    caption: t(
      '환자 일회용 QR 발급 및 의료진 접수 화면 (최종 보고서 21쪽). QR에는 영상이나 권한이 아닌 접수 참조값만 담아 서버가 동의 상태·소속 병원·범위를 재검증합니다.',
      'Patient one-time QR ticket & clinician intake UI (Report p.21): QR holds only a reference ID while the server re-verifies consent, hospital, and exam scope.',
    ),
  },
  {
    src: '/images/mediq-soc-report.png',
    label: t('보안 관제실 · 사건 보고서', 'SOC Console · Incident Report'),
    alt: t(
      'Medi Q 보안 관제실 상황판(접근 결과 도넛·시간별 신호) 및 선택 사건·기간 PDF 보고서 화면',
      'Medi Q security operations console and incident/period PDF report with charts',
    ),
    caption: t(
      'Medi Q 보안 관제실과 사건·기간 보고서 (최종 보고서 25쪽). 접근 허용·거부 분포 도넛 그래프와 거부 사유 집계(토큰 만료 등)를 보고서 PDF로 출력합니다.',
      'Medi Q security console & incident report (Report p.25): visualizing allow/deny distributions and denial reasons with one-click PDF export.',
    ),
  },
];
mediq.image = mediq.images[0];
const privacy = projects.find((project) => project.id === 'privacy');
privacy.links.push(
  {
    label: t('완성 포트폴리오 PDF 다운로드 (35쪽)', 'Download Complete Portfolio PDF (35p)'),
    url: '/docs/privacy-filter-portfolio.pdf',
    download: '의료보안_PrivacyFilter_Highpass_MediQ_완성포트폴리오_김범희.pdf',
  },
  {
    label: t('PDF 새 탭에서 보기', 'View PDF in new tab'),
    url: '/docs/privacy-filter-portfolio.pdf',
    external: true,
  },
);
privacy.images = [
  {
    src: '/images/privacy-architecture.png',
    label: t('심층 방어 파이프라인 · 책임 경계', 'Defense-in-Depth · Boundary'),
    alt: t(
      'Highpass MediQ와 Privacy Filter Engine(OCI UID 10001) 간 심층 방어 파이프라인과 책임 경계 구성도 (HS256 JWT, KoELECTRA INT8 ONNX, YAML 규칙 v1.7.1, KCD-8, SpanMerger, PolicyEngine, Transform, Fail-Closed 사후 검증)',
      'Defense-in-depth pipeline and responsibility boundary between Highpass MediQ and Privacy Filter Engine (HS256 JWT, KoELECTRA INT8 ONNX, YAML rules v1.7.1, KCD-8, SpanMerger, PolicyEngine, Transform, Fail-Closed post-verification)',
    ),
    caption: t(
      'Highpass MediQ ↔ Privacy Filter 심층 방어 흐름 (완성 포트폴리오 7쪽 · 2026-12-07). Highpass가 동의·권한·승인 Registry·PACS를 담당하고, Privacy Filter가 Zero-Trust 게이트·하이브리드 탐지·목적별 변환·Fail-Closed 사후 검증을 수행합니다.',
      'Highpass MediQ ↔ Privacy Filter defense-in-depth flow (Portfolio p.7 · Dec 7, 2026): Highpass owns consent, Registry, and PACS while Privacy Filter executes Zero-Trust auth, hybrid detection, purpose-based transforms, and Fail-Closed verification.',
    ),
  },
  {
    src: '/images/privacy-workbench.png',
    label: t('5-Tab 웹 워크벤치 · 실시간 시뮬레이터', '5-Tab Workbench · Simulator'),
    alt: t(
      'Privacy Filter 5-Tab 모듈형 웹 워크벤치 및 Clinical Redaction Hero 목적별(진료·연구·외부 AI) 실시간 먹칠 시뮬레이터 화면',
      'Privacy Filter 5-tab modular web workbench and Clinical Redaction Hero purpose-based live redaction simulator',
    ),
    caption: t(
      'Clinical Redaction Hero 및 5-Tab 워크벤치 실증 (완성 포트폴리오 29쪽). 진료·연구·외부 AI 전환 시 동일 임상 차트의 성명·병록번호·주민번호·연락처가 정책에 따라 유지·가명화·마스킹으로 즉시 전환됩니다.',
      'Clinical Redaction Hero & 5-tab workbench UI (Portfolio p.29): switching between treatment, research, and external AI immediately toggles identifier retention, pseudonymization, and redaction under KCD-8 protection.',
    ),
  },
  {
    src: '/images/privacy-audit-dashboard.png',
    label: t('무원문 보안 감사 · 모니터링 대시보드', 'Zero-Raw Audit Dashboard'),
    alt: t(
      'Privacy Filter 보안 감사·모니터링 대시보드 — 총 처리 요청, Fail-Closed 차단 비율, 평균 지연(115.79 ms), 목적별 분포 및 원문 미포함 차단 피드',
      'Privacy Filter security audit and monitoring dashboard showing total requests, Fail-Closed block rate, mean latency (115.79 ms), purpose breakdown, and raw-content-free block feed',
    ),
    caption: t(
      '무원문 보안 감사·모니터링 대시보드 (완성 포트폴리오 35쪽). 총 요청, Fail-Closed 차단 비율, 평균 처리 지연, 목적별 트래픽 분포와 환자 원문·인증 토큰을 저장하지 않는 차단 인시던트 피드를 조회합니다.',
      'Zero-raw-content security audit dashboard (Portfolio p.35): tracks request totals, Fail-Closed block rates, latency, traffic by purpose, and an incident feed storing zero patient text or tokens.',
    ),
  },
];
privacy.image = privacy.images[0];

const projectBlueprints = {
  aegis: {
    beacon: { code: 'AEGIS-SOC', ip: '20.222.125.133:443', proto: 'WAZUH+EDL' },
    nodes: [
      {
        id: 'azure-edge',
        tier: 'PUBLIC · AZURE',
        label: 'Highpass & Honeypot',
        meta: '7 Containers · Outbound DENY',
        detail: t(
          'Azure 공개 운영 서버(Caddy HTTPS · TLS D-89)와 Outbound DENY 격리 허니팟(Cowrie · /mcp · Ollama)을 별도 리소스 그룹으로 완전 분리합니다.',
          'Completely isolates the Azure Highpass production server (Caddy HTTPS, TLS D-89) from the Outbound-DENY honeypot (Cowrie, /mcp, Ollama).',
        ),
      },
      {
        id: 'tunnel-ti',
        tier: 'INGEST · TI',
        label: 'Reverse Tunnel & TI DB',
        meta: 'SSH 1514/1515 · SQLite WAL',
        detail: t(
          '외부 포트 개방 없이 암호화 SSH 역방향 터널과 30초 단방향 Pull로 5,622건·57개 외부 공격자 IP(GeoIP/ASN)를 영구 적재합니다.',
          'Ingests 5,622+ events and 57 attacker IPs (GeoIP/ASN) into SQLite WAL via encrypted SSH reverse tunnel and 30s unidirectional pull with zero exposed SOC ports.',
        ),
      },
      {
        id: 'siem-edl',
        tier: 'SIEM · KERNEL',
        label: 'Wazuh & Kernel EDL',
        meta: 'Rules 100160–165 · nftables',
        detail: t(
          'Wazuh 4.14.7 실시간 탐지(2초 내)와 보호 자산 화이트리스트 검증 후 table inet aegis_edl 커널 방화벽에 원자적 차단(47.83ms)을 적용합니다.',
          'Combines real-time Wazuh 4.14.7 detection (<2s) with protected-asset validation and atomic nftables blocking (table inet aegis_edl, 47.83ms).',
        ),
      },
      {
        id: 'soc-console',
        tier: 'OPS · AI SEC',
        label: '4-Pillar SOC & AI Sec',
        meta: '127.0.0.1:8878 · CIS 75%',
        detail: t(
          'Midnight War Room 4대 축 콘솔(위험도·시간대별 그래프), OS 셸 없는 방화벽 CLI, 무중단 CIS 하드닝(50%→75%) 및 CTEM·Prompt Canary를 통합 운영합니다.',
          'Unifies the Midnight War Room 4-pillar console, shell-free firewall CLI, zero-downtime CIS hardening (50%→75%), CTEM self-audit, and Prompt Canary DLP.',
        ),
      },
    ],
    edges: ['SSH Reverse / 30s Pull', 'nft -c Atomic Push', 'Fast/Slow-Path Split'],
  },
  mediq: {
    beacon: { code: 'MEDIQ-GW', ip: '10.20.4.08:443', proto: 'DICOM-DPoP' },
    nodes: [
      {
        id: 'patient-wallet',
        tier: 'PATIENT',
        label: 'Patient Health Wallet',
        meta: 'Entra ID · 1-Time QR',
        detail: t(
          '환자가 받을 병원, 검사 범위, 공유 기간을 직접 고르면 일회용 접수 QR이 만들어집니다. QR에는 영상이나 열람 권한이 아닌 접수 참조값만 담깁니다.',
          'Patients pick the receiving hospital, exam scope, and duration to issue a one-time intake QR containing only a reference ID—never the scan or permission itself.',
        ),
      },
      {
        id: 'control-api',
        tier: 'CONTROL',
        label: 'Control API · Policy',
        meta: 'RBAC/ABAC · 5m DPoP',
        detail: t(
          '의료진이 QR을 접수하면 서버가 동의 상태와 소속 병원·검사 범위를 다시 확인한 뒤, 짧은 수명의 단기 열람 토큰과 DPoP 서명을 검증합니다.',
          'Once clinicians scan the QR, the server re-verifies consent, hospital affiliation, and scope before issuing short-lived DPoP-bound viewing tokens.',
        ),
      },
      {
        id: 'gateway-tunnel',
        tier: 'TUNNEL',
        label: 'Hospital A↔B Gateway',
        meta: 'WireGuard · mTLS · GCM',
        detail: t(
          'A병원 PACS에 있는 원본 영상을 WireGuard 사설 터널과 TLS·mTLS로 B병원 게이트웨이에 전달하며, 전송 구간은 AES-256-GCM으로 보호합니다.',
          'Delivers approved scans from Hospital A PACS to Hospital B Gateway over a WireGuard tunnel and TLS/mTLS, protected with AES-256-GCM.',
        ),
      },
      {
        id: 'pacs-audit',
        tier: 'PACS / SOC',
        label: 'Orthanc PACS · Audit',
        meta: 'LUKS2 · SHA-256 · SOC',
        detail: t(
          '암호화된 저장소(LUKS2)와 SHA-256 파일 해시 대조로 무결성을 확인하고, 누가 언제 어떤 영상을 요청했는지 보안 관제 화면에 기록합니다.',
          'Verifies file parity with SHA-256 on LUKS2 encrypted storage and logs every access or denial event for the security operations console.',
        ),
      },
    ],
    edges: ['1-Time QR Ticket', '5m DPoP Token', 'WireGuard / DICOMweb'],
  },
  infrastructure: {
    beacon: { code: 'DMZ-FW01', ip: '10.10.70.214:443', proto: 'TRUSGUARD+WAF' },
    nodes: [
      {
        id: 'perimeter-wan',
        tier: 'EDGE / FW',
        label: 'TrusGuard 50B',
        meta: 'EXT .70.214 · SNAT/DNAT',
        detail: t(
          '외부·공개 웹(DMZ)·내부망 사이의 관문 역할을 합니다. 허용된 웹 요청과 직원 외부 통신만 통과시키고 나머지는 기본 차단하며, 방화벽 관리 화면은 보안 담당자 PC에서만 열리도록 막았습니다.',
          'Acts as the main gatekeeper between external traffic, the public DMZ web server, and internal networks—enforcing default-deny rules and limiting admin access to a single security workstation.',
        ),
      },
      {
        id: 'dmz-zone',
        tier: 'DMZ / WAF',
        label: 'WAPPLES-4600 · WEB',
        meta: '172.16.10.10 · Inline WAF',
        detail: t(
          '외부 사용자가 접속하는 공개 게시판 웹 서버(DMZ)와 웹 방화벽 실습 구간입니다. 허용된 웹 요청 안에 숨어 들어오는 XSS·SQL 인젝션 공격을 한 번 더 걸러내도록 구성했습니다.',
          'Houses the public-facing web board in the DMZ alongside the WAPPLES WAF lab, adding an application-layer shield that catches XSS and SQL injection inside normal web traffic.',
        ),
      },
      {
        id: 'internal-vlan',
        tier: 'CORE L2/L3',
        label: 'Cisco C3650 L2·L3',
        meta: 'VLAN 10·20·30 · SVI ACL',
        detail: t(
          '시스코 L2·L3 스위치로 관리자, 일반 직원, 서버 구역을 논리적으로 분리했습니다. 일반 직원 PC가 서버 구역에 임의로 접근하지 못하도록 스위치 단계에서도 접근 제어(ACL)를 걸었습니다.',
          'Uses Cisco L2/L3 switches to logically separate admin, staff, and server zones, enforcing switch-level ACLs so regular staff PCs cannot directly reach internal servers.',
        ),
      },
      {
        id: 'core-servers',
        tier: 'SERVER / SOC',
        label: 'MySQL DB · RAID-1 ELK',
        meta: '.30.2 DB · .30.3 ELK · SPAN',
        detail: t(
          '핵심 데이터베이스와 중앙 로그 분석 서버가 모여 있는 보호 구역입니다. 디스크 이중화(RAID-1)로 로그 유실을 막고, 약 2만 4천 건의 이벤트를 Kibana 대시보드에서 추적할 수 있게 구성했습니다.',
          'The protected server enclave hosting the MySQL database and RAID-1 central log server, enabling security staff to trace ~24,800 collected events inside a restricted Kibana dashboard.',
        ),
      },
    ],
    edges: ['DNAT .164 / WAF', 'TCP 3306 / L3 .40.2', 'Syslog 514 / SPAN'],
  },
  privacy: {
    beacon: { code: 'PRIV-MASK', ip: '127.0.0.1:8000', proto: 'HS256+ONNX' },
    nodes: [
      {
        id: 'highpass-bridge',
        tier: 'AUTH · REGISTRY',
        label: 'Highpass Bridge & JWT',
        meta: 'HS256 30s · 10-Field Bind',
        detail: t(
          'Highpass MediQ 서버가 승인 사용처 Registry·동의 상태를 사전 검증한 뒤, 30초 만료 HS256 JWT와 10요소 SHA-256 request_binding으로 Privacy Filter를 호출합니다.',
          'Highpass MediQ pre-verifies consent and the approved-use Registry, then calls Privacy Filter with a 30s HS256 JWT and 10-field SHA-256 request_binding.',
        ),
      },
      {
        id: 'hybrid-detector',
        tier: 'DETECT · ONNX',
        label: 'KoELECTRA + Rules + KCD-8',
        meta: 'INT8 14.13MB · v1.7.1',
        detail: t(
          '경량 KoELECTRA ONNX INT8(14.13MB · SHA-256 검증) 문맥 탐지, YAML 규칙 v1.7.1, KCD-8 의학 온톨로지를 병렬 결합하고 SpanMerger로 민감도 계층 충돌을 정규화합니다.',
          'Combines quantized KoELECTRA ONNX INT8 (14.13 MB, SHA-256 verified), YAML rules v1.7.1, and KCD-8 medical ontology in parallel, resolving overlaps via SpanMerger.',
        ),
      },
      {
        id: 'policy-transform',
        tier: 'POLICY · GUARD',
        label: 'PolicyEngine & ResidualGuard',
        meta: 'v1.6.1 · Fail-Closed 503',
        detail: t(
          '진료·연구(HMAC-SHA256 가명화·일반화)·외부 AI 목적별 변환 후 Verification v1.6.1과 ResidualGuard v1.1.1로 재탐지하며, 잔존·모델 장애 시 본문 없는 503으로 차단합니다.',
          'Applies treatment/research/external-AI transforms and re-audits via Verification v1.6.1 + ResidualGuard v1.1.1, returning a bodyless 503 on residual PII or model faults.',
        ),
      },
      {
        id: 'durable-audit',
        tier: 'AUDIT · RECONCILE',
        label: 'SQLite WAL ↔ PG Receipt',
        meta: '0 Raw Text · 1,131/1,131',
        detail: t(
          '동기 감사 파일 쓰기 실패 시 즉시 503 차단하며, DB 장애 중에는 원문을 미저장하는 SQLite WAL 큐에 기록한 뒤 복구 시 PostgreSQL 영수증과 1:1 대사(1,131건 누락·중복 0건)합니다.',
          'Blocks with 503 on synchronous audit write failure; during DB outages, logs minimal metadata to a raw-text-free SQLite WAL queue and reconciles 1:1 with PostgreSQL receipts (1,131/1,131).',
        ),
      },
    ],
    edges: ['HS256 / 10-Field Bind', 'SpanMerger / Policy', 'Sync Audit / PG Queue'],
  },
  studio: {
    beacon: { code: 'EDGE-STUDIO', ip: '127.0.0.1:5173', proto: 'TLS-1.3-GCM' },
    nodes: [
      {
        id: 'source-ledger',
        tier: 'EVIDENCE',
        label: 'Verified Source Ledger',
        meta: 'Bilingual Schema',
        detail: t(
          '실제 산출물과 검증 기록만 분리하여 관리하는 포트폴리오 데이터 원장.',
          'Evidence-backed data ledger strictly separating verified artifacts from pending scope.',
        ),
      },
      {
        id: 'signal-engine',
        tier: 'SIMULATION',
        label: 'Geodesic Signal Engine',
        meta: 'Deterministic PRNG',
        detail: t(
          '단위 구면 메쉬 위에서 5-hop 감쇠·분기를 계산하는 결정론적 신호 시뮬레이터.',
          'Deterministic signal simulator computing 5-hop decay and branching over a unit geodesic mesh.',
        ),
      },
      {
        id: 'canvas-hud',
        tier: 'RENDER',
        label: 'Canvas 2D + SOC HUD',
        meta: '60fps · Reduced-Motion',
        detail: t(
          '주간 클라우드 모드와 야간 SOC 관제 모드를 지원하는 하드웨어 가속 렌더러.',
          'Hardware-accelerated renderer supporting both Daylight Cloud and Night SOC Threat-Hunt modes.',
        ),
      },
      {
        id: 'sec-cli',
        tier: 'INTERFACE',
        label: 'CLI & Crypto Contact',
        meta: 'SHA-256 · Command',
        detail: t(
          '엔지니어용 명령 팔레트(ping/traceroute)와 실시간 SHA-256 패킷 서명 인터페이스.',
          'Interactive engineer CLI palette and live SHA-256 cryptographic packet signing interface.',
        ),
      },
    ],
    edges: ['Data Binding', 'Float32 State', 'DOM / Canvas'],
  },
};

for (const project of projects) {
  project.blueprint = projectBlueprints[project.id];
}

const groups = {
  web: t('웹 · 시각화', 'Web · Visualization'),
  backend: t('서비스 · 환경', 'Services · Environments'),
  security: t('보안 · 설계', 'Security · Design'),
  process: t('문서 · AI 지원', 'Documentation · AI assistance'),
};
export const toolGroups = Object.entries(groups).map(([id, label]) => ({
  label,
  items: technologies
    .filter((tech) => tech.group === id)
    .map((tech) => ({ ...tech, color: tech.color || '#3d7e8a' })),
}));

