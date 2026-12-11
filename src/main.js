import '@fontsource-variable/inter';
import '@fontsource/noto-serif-kr/300.css';
import '@fontsource/noto-serif-kr/400.css';
import '@fontsource-variable/geist-mono';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles.css';
import './sky.css';
import './dual-persona.css';
import {
  site,
  copy,
  projects,
  principles,
  toolGroups,
  technologies,
  certifications,
  translate,
} from './content.js';
import { mountNetwork } from './modules/network-renderer.js';
import { mountContact } from './modules/contact.js';
import { mountAtmosphere } from './modules/atmosphere.js';
import { createKernelShell } from './modules/kernel-shell.js';
import { getTechIconSvg } from './modules/tech-icons.js';

let locale = 'ko';
try {
  locale = localStorage.getItem('studio-locale') === 'en' ? 'en' : 'ko';
} catch {}
const t = (value) => translate(value, locale);
const escape = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
  );
const translations = [];
const tx = (value) => {
  const id = translations.push(value) - 1;
  return `<span data-text="${id}">${escape(t(value))}</span>`;
};
const mark =
  '<svg class="brand-mark" viewBox="0 0 36 40" fill="none" aria-hidden="true"><path d="M18 2 33 10.5v19L18 38 3 29.5v-19Z" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="20" r="3.5" fill="currentColor"/></svg>';
const chevron =
  '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" stroke-width="1.2"/></svg>';
const arrow = '<span aria-hidden="true">↗</span>';
const local = (ko, en) => ({ ko, en });
const sky = (lazy = false) =>
  `<div class="sky-layer" aria-hidden="true"><img class="sky-image" src="/images/clear-sky.webp" srcset="/images/clear-sky-small.webp 768w, /images/clear-sky.webp 1536w" sizes="100vw" alt="" width="1536" height="1024" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></div>`;

function technologyNetwork(project) {
  return (
    '<div class="project-network" aria-hidden="true"><span class="network-hub">●</span>' +
    project.technologies
      .slice(0, 4)
      .map(
        (use) =>
          '<span class="network-leaf">' +
          escape(technologies.find((tech) => tech.id === use.id).name) +
          '</span>',
      )
      .join('') +
    '</div>'
  );
}
const streamArrowSvg =
  '<svg class="bp-stream-svg" viewBox="0 0 46 14" fill="none" aria-hidden="true">' +
  '<line class="bp-line-base" x1="0" y1="7" x2="37" y2="7"/>' +
  '<line class="bp-line-stream" x1="0" y1="7" x2="37" y2="7"/>' +
  '<polygon class="bp-arrow-head" points="36,3.2 45,7 36,10.8"/>' +
  '</svg>';

const PROJECT_METRICS = {
  aegis: ['AZURE 2VM · WAZUH', 'CIS 50%→75%', '5,622 TI EVENTS', 'CTEM 3/3 PATCHED'],
  mediq: ['700 CT SLICES', '148/148 TESTS'],
  infrastructure: ['24,817 ELK LOGS', 'INLINE WAF'],
  privacy: ['KOELECTRA 14.1MB', '462/462 TESTS', '1,131/1,131 AUDIT', 'FAIL-CLOSED 503'],
  studio: ['GEODESIC 3D', 'KERNEL SHELL'],
};

const PROJECT_ALERTS = {
  aegis: {
    level: 'info',
    code: 'VERIFIED',
    riskHop: 2,
    riskLabel: 'KERNEL EDL · TABLE INET AEGIS_EDL',
    msg: local(
      'Azure 실운영 · Red/Blue 리허설 PASS · CIS 50%→75% · CTEM 3/3 패치',
      'Azure live production · Red/Blue PASS · CIS 50%→75% · CTEM 3/3 patched',
    ),
  },
  mediq: {
    level: 'warn',
    code: 'AUDIT',
    riskHop: 1,
    riskLabel: 'CONSENT · SHORT-LIVED TOKEN GATE',
    msg: local(
      '합성 CT MVP/PoC · 10/19 종단 회귀·700장 전량 수신 후속 검증 대상',
      'Synthetic CT MVP/PoC · E2E regression & full 700-slice transfer pending',
    ),
  },
  infrastructure: {
    level: 'warn',
    code: 'AUDIT',
    riskHop: 3,
    riskLabel: 'SPAN FILTER 0 PKTS · WAF LAB SCOPE',
    msg: local(
      '실장비·ELK(24,817건)·WAF 증적 확보 · SPAN 필터 0 pkts 보완 대상',
      'Hardware, ELK (24,817 logs) & WAF verified · SPAN filter 0 pkts review',
    ),
  },
  privacy: {
    level: 'warn',
    code: 'AUDIT',
    riskHop: 2,
    riskLabel: 'FAIL-CLOSED · 2,048-TOK >500MS',
    msg: local(
      '합성 풀스택 462/462·30분 부하 PASS · 동시 장문 500ms·외부 품질평가 미결',
      'Synthetic full-stack 462/462 & 30m load PASS · 2,048-tok >500ms & ext review pending',
    ),
  },
  studio: {
    level: 'info',
    code: 'NOTICE',
    riskHop: 3,
    riskLabel: 'DISCONNECTED ENDPOINT',
    msg: local('연락 폼 전송 엔드포인트 미연동', 'Contact form delivery endpoint disconnected'),
  },
};

function projectBlueprint(project) {
  const bp = project.blueprint;
  if (!bp || !bp.nodes?.length) return '';
  const first = bp.nodes[0];
  const alert = PROJECT_ALERTS[project.id];
  return (
    `<div class="arch-blueprint" data-blueprint="${project.id}">` +
    `<div class="blueprint-header">` +
    `<span class="blueprint-title">${tx(copy.blueprintTitle)}</span>` +
    `<div class="blueprint-header-right">` +
    `<span class="blueprint-beacon">[${escape(bp.beacon.code)} · ${escape(bp.beacon.ip)} · ${escape(bp.beacon.proto)}]</span>` +
    `<button type="button" class="bp-fire-btn" data-fire-packet="${project.id}">${tx(copy.firePacket)}</button>` +
    `<button type="button" class="bp-pulse-btn" data-pulse-beacon="${project.id}">◉ PULSE DOME</button>` +
    `</div>` +
    `</div>` +
    `<div class="blueprint-flow" role="list">` +
    bp.nodes
      .map((node, idx) => {
        const edge = bp.edges[idx]
          ? `<div class="blueprint-connector is-active-edge" data-bp-edge="${idx}" aria-hidden="true"><span class="connector-proto">${escape(bp.edges[idx])}</span>${streamArrowSvg}</div>`
          : '';
        const isRisk = alert && alert.riskHop === idx;
        return (
          `<button type="button" role="listitem" class="blueprint-node ${idx === 0 ? 'is-selected is-active-path' : ''} ${isRisk ? 'is-risk-node' : ''}" data-bp-project="${project.id}" data-bp-node="${idx}" aria-pressed="${idx === 0}">` +
          `<span class="bp-step-head"><span class="bp-tier">${escape(node.tier)}</span><span class="bp-hop">HOP 0${idx + 1}</span></span>` +
          `<strong class="bp-label">${escape(node.label)}</strong>` +
          `<small class="bp-meta">${escape(node.meta)}</small>` +
          (isRisk ? `<span class="bp-risk-badge">! ${escape(alert.riskLabel)}</span>` : '') +
          `</button>` +
          edge
        );
      })
      .join('') +
    `</div>` +
    `<div class="blueprint-inspector" aria-live="polite">` +
    `<span class="inspector-badge" data-bp-badge="${project.id}">HOP 01 · ${escape(first.tier)} · ${escape(first.label)}</span>` +
    `<p data-bp-detail="${project.id}">${tx(first.detail)}</p>` +
    `</div>` +
    `</div>`
  );
}

function projectGallery(project) {
  const slides = project.images?.length ? project.images : project.image ? [project.image] : [];
  if (!slides.length) return '';
  const first = slides[0];
  const total = String(slides.length).padStart(2, '0');
  const thumbs =
    slides.length > 1
      ? `<div class="gallery-thumbs" role="tablist" aria-label="${escape(project.title)} screenshots">` +
        slides
          .map(
            (slide, idx) =>
              `<button type="button" class="gallery-thumb${idx === 0 ? ' is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-gallery-project="${project.id}" data-gallery-index="${idx}">` +
              `<span class="gallery-thumb-frame"><img src="${escape(slide.src)}" alt="" loading="lazy" decoding="async" /></span>` +
              `<span class="gallery-thumb-meta"><span class="gallery-thumb-num">${String(idx + 1).padStart(2, '0')}</span><span class="gallery-thumb-label">${tx(slide.label || local(`화면 ${idx + 1}`, `Screen ${idx + 1}`))}</span></span>` +
              `</button>`,
          )
          .join('') +
        `</div>`
      : '';
  const navBtns =
    slides.length > 1
      ? `<div class="gallery-stage-controls">` +
        `<button type="button" class="gallery-nav-btn" data-gallery-step="-1" data-gallery-target="${project.id}" aria-label="Previous screenshot">‹</button>` +
        `<button type="button" class="gallery-nav-btn" data-gallery-step="1" data-gallery-target="${project.id}" aria-label="Next screenshot">›</button>` +
        `</div>`
      : '';
  return (
    `<div class="project-gallery" data-gallery="${project.id}" data-active-index="0">` +
    `<figure class="actual-preview">` +
    `<div class="gallery-stage">` +
    `<div class="gallery-stage-bar">` +
    `<span class="gallery-counter" data-gallery-counter="${project.id}">01 / ${total}</span>` +
    (first.label
      ? `<span class="gallery-stage-label" data-gallery-label="${project.id}">${tx(first.label)}</span>`
      : '') +
    navBtns +
    `</div>` +
    `<img src="${escape(first.src)}" alt="${escape(t(first.alt))}" data-gallery-main="${project.id}" loading="lazy" decoding="async" />` +
    `</div>` +
    `<figcaption data-gallery-caption="${project.id}">${tx(first.caption)}</figcaption>` +
    `</figure>` +
    thumbs +
    `</div>`
  );
}

function projectDetail(project) {
  const fields = [
    [local('문제 · 목표', 'Problem · Goal'), project.objective],
    [local('본인 역할', 'My role'), project.role],
    [local('구현 과정', 'Implementation'), project.implementation],
    [local('확인된 결과', 'Verified scope'), project.result],
  ];
  return (
    '<div class="project-detail evidence-detail">' +
    projectGallery(project) +
    projectBlueprint(project) +
    '<div class="project-story">' +
    fields
      .map(([label, value]) => '<div><h4>' + tx(label) + '</h4><p>' + tx(value) + '</p></div>')
      .join('') +
    '</div><aside class="project-context"><p class="eyebrow">CONNECTIONS</p><ul class="project-tech-list">' +
    project.technologies
      .map(
        (use) =>
          '<li><button type="button" class="text-link" data-select-tech="' +
          use.id +
          '">' +
          escape(technologies.find((tech) => tech.id === use.id).name) +
          '</button><p>' +
          tx(use.usage) +
          '</p></li>',
      )
      .join('') +
    '</ul>' +
    (project.timeline.length
      ? '<ol class="project-timeline">' +
        project.timeline
          .map(
            (step) =>
              '<li><time>' +
              escape(step.date) +
              '</time><h4>' +
              tx(step.title) +
              '</h4><p>' +
              tx(step.body) +
              '</p></li>',
          )
          .join('') +
        '</ol>'
      : '') +
    '</aside>' +
    (project.links.length
      ? '<div class="project-links">' +
        project.links
          .map((link) => {
            const attrs = link.download
              ? ` download="${escape(link.download)}"`
              : link.external || /^https?:\/\//.test(link.url)
                ? ' target="_blank" rel="noopener noreferrer"'
                : '';
            const icon = link.download ? '<span aria-hidden="true">↓</span>' : arrow;
            return (
              '<a class="text-link" href="' +
              escape(link.url) +
              '"' +
              attrs +
              '>' +
              tx(link.label) +
              ' ' +
              icon +
              '</a>'
            );
          })
          .join('') +
        '</div>'
      : '') +
    '</div>'
  );
}

let opsMode = 'cloud';
try {
  opsMode = localStorage.getItem('studio-ops-mode') === 'soc' ? 'soc' : 'cloud';
} catch {}
document.documentElement.dataset.opsMode = opsMode;

let xraySplit = opsMode === 'soc' ? 0 : 100;
document.documentElement.style.setProperty('--xray-split', `${xraySplit}%`);

const sectionTitle = (label, title) =>
  `<div class="section-heading"><p class="eyebrow">${label}</p><h2>${tx(title)}</h2></div>`;

document.querySelector('#app').innerHTML = `
  <div class="soc-boot-glitch" id="soc-boot-glitch" aria-hidden="true"></div>
  <div class="soc-rulers" id="soc-rulers" aria-hidden="true">
    <div class="soc-ruler-top"><span>000</span><span>X:160</span><span>X:320</span><span>X:480</span><span>X:640</span><span>X:800</span><span>X:960</span><span>X:1120</span><span>MAX</span></div>
    <div class="soc-ruler-left"></div>
  </div>
  <header class="site-header" id="site-header">
    <div class="container header-inner">
      <a class="brand" href="#top" aria-label="${escape(site.brand)}">${mark}<span>${escape(site.brand)}</span></a>
      <button type="button" class="soc-alert-counter" id="soc-alert-counter" title="Jump to next unacknowledged SOC alert">
        <span class="soc-alert-dot" aria-hidden="true"></span>
        <span id="soc-alert-count-text">${projects.length} ALERTS</span>
      </button>
      <nav aria-label="Section navigation">${[
        ['work', 'Work'],
        ['stack', 'Stack'],
        ['about', 'About'],
        ['toolkit', 'Tools'],
        ['contact', 'Contact'],
      ]
        .map(([id, label]) => `<a href="#${id}" data-nav="${id}">${label}</a>`)
        .join('')}</nav>
      <div class="header-controls">
        <button type="button" class="ops-mode-button" id="ops-mode-toggle" aria-pressed="${opsMode === 'soc'}" title="Switch Daylight Editorial / Night SOC Mode">
          <span class="ops-dot" aria-hidden="true"></span>
          <span id="ops-mode-label">${opsMode === 'soc' ? 'SOC OPS' : 'DAY'}</span>
        </button>
        <div class="locale-switch" role="group" aria-label="Language"><button type="button" data-locale="ko" aria-pressed="${locale === 'ko'}">KO</button><button type="button" data-locale="en" aria-pressed="${locale === 'en'}">EN</button></div>
      </div>
    </div>
  </header>
  <main id="top">
    <section class="hero" id="hero" aria-labelledby="hero-title">
      <div class="hero-sticky" id="hero-sticky" data-atmosphere>
        ${sky()}
        <div class="hero-xray-night-bg" aria-hidden="true"></div>
        <div class="network-wrap" aria-hidden="true"><canvas id="network"></canvas></div>
        <div class="hero-layer hero-layer-day">
          <span class="hero-kicker">${tx(copy.dayKicker)}</span>
          <div class="hero-wordmark">${mark}<span class="wordmark-rule"></span><h1 id="hero-title" class="hero-kinetic-title">${escape(site.brand)}</h1></div>
          <p class="hero-subcopy">${tx(site.heroIntro)}</p>
        </div>
        <div class="hero-layer hero-layer-night" aria-hidden="true">
          <span class="hero-kicker"><span class="hero-night-alert-dot"></span>${tx(copy.nightKicker)}</span>
          <div class="hero-wordmark">${mark}<span class="wordmark-rule"></span><div class="hero-kinetic-title">[${escape(site.brand)}]</div></div>
          <p class="hero-subcopy">${tx(copy.nightSubcopy)}</p>
          <div class="hero-night-telemetry-chips"><span>▲ ALERT · UNVERIFIED_NET</span><span>▲ EXPOSED · :8443 / :5432</span><span class="chip-warn">● PII_SURFACE: AUDIT</span></div>
        </div>
        <div class="xray-presets" role="group" aria-label="X-Ray Split Presets">
          <button type="button" data-xray-preset="100" class="${xraySplit >= 95 ? 'is-active' : ''}">DAY</button>
          <button type="button" data-xray-preset="50" class="${xraySplit > 5 && xraySplit < 95 ? 'is-active' : ''}">X-RAY</button>
          <button type="button" data-xray-preset="0" class="${xraySplit <= 5 ? 'is-active' : ''}">SOC</button>
        </div>
        <div class="xray-divider ${xraySplit >= 98 || xraySplit <= 2 ? 'is-hidden' : ''}" id="xray-divider">
          <button type="button" class="xray-handle" id="xray-handle" role="slider" aria-label="Drag X-Ray split curtain between Day Museum and Night SOC" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${xraySplit}">
            <span class="xray-handle-arrows" aria-hidden="true">◄</span>
            <span>X-RAY</span>
            <span class="xray-handle-arrows" aria-hidden="true">►</span>
          </button>
        </div>
        <div class="hero-kernel-dock" id="hero-kernel-dock">
          <div class="kernel-drawer" id="kernel-drawer" role="region" aria-label="Blue House Kernel Live Shell" hidden>
            <div class="kernel-drawer-head">
              <div class="kernel-drawer-title">
                <span class="cli-dot" aria-hidden="true"></span>
                <strong>BLUE-HOUSE-KERNEL // LIVE SHELL</strong>
                <span class="kernel-tcpdump-badge" id="kernel-tcpdump-badge" hidden>● TCPDUMP eth0</span>
              </div>
              <div class="kernel-drawer-actions">
                <button type="button" class="kernel-mini-btn" data-kernel-cmd="clear">CLEAR</button>
                <button type="button" class="kernel-mini-btn" id="kernel-drawer-close" aria-label="Close kernel shell">ESC ✕</button>
              </div>
            </div>
            <div class="kernel-chips" aria-label="Quick Linux commands">
              <button type="button" data-kernel-cmd="uname -a">uname -a</button>
              <button type="button" data-kernel-cmd="neofetch">neofetch</button>
              <button type="button" data-kernel-cmd="ls projects">ls projects</button>
              <button type="button" data-kernel-cmd="ip a">ip a</button>
              <button type="button" data-kernel-cmd="ss -tulnp">ss -tulnp</button>
              <button type="button" data-kernel-cmd="tcpdump -i eth0">tcpdump</button>
              <button type="button" data-kernel-cmd="systemctl start soc-ops">soc-ops</button>
              <button type="button" data-kernel-cmd="help">help</button>
            </div>
            <div class="kernel-output" id="kernel-output" role="log" aria-live="polite"></div>
          </div>
          <div class="hero-packet-hud" id="hero-packet-hud">
            <div class="kernel-status-strip" aria-live="off">
              <span class="hud-iface">CAP: eth0</span>
              <span class="hud-defense-pill" id="hud-defense-pill"><span class="hud-defense-dot" aria-hidden="true"></span><span>${tx(copy.defenseLabel)}:</span><strong id="defense-count">00</strong></span>
              <span class="hud-trace" id="packet-log-line">${tx(copy.anomalyHint)}</span>
              <button type="button" class="hud-mitigate-btn" id="hero-mitigate-btn">MITIGATE</button>
            </div>
            <form class="kernel-prompt-row" id="kernel-inline-form">
              <label for="kernel-inline-input" class="kernel-prompt" id="kernel-inline-prompt">architect@blue-house-kernel:~$</label>
              <input id="kernel-inline-input" type="text" autocomplete="off" spellcheck="false" placeholder="uname -a · ls projects · ip a · tcpdump -i eth0 · help (Tab 자동완성)" />
              <button type="button" class="kernel-toggle-btn" id="kernel-drawer-toggle" aria-expanded="false" aria-controls="kernel-drawer" title="Toggle Kernel Shell">▲ SHELL</button>
            </form>
          </div>
        </div>
      </div>
    </section>
    <section class="section" id="work"><div class="container">
      ${sectionTitle('WORK', copy.work)}
      <div class="project-list">${projects.map((project, i) => {
        const alert = PROJECT_ALERTS[project.id];
        const metrics = PROJECT_METRICS[project.id] || [];
        return `<article class="project" data-project="${project.id}" data-alert-level="${alert?.level || 'info'}"><h3><button class="project-toggle" id="toggle-${project.id}" aria-expanded="false" aria-controls="panel-${project.id}" type="button"><span class="project-number">${String(i + 1).padStart(2, '0')}</span><span class="project-heading"><span class="project-meta"><span class="status-dot" aria-hidden="true"></span>${tx(project.categories)}${project.blueprint?.beacon ? `<span class="project-beacon-pill">[${escape(project.blueprint.beacon.code)} · ${escape(project.blueprint.beacon.proto)}]</span>` : ''}</span><span class="project-title">${escape(project.title)}</span><span class="project-summary">${tx(project.summary)}</span>${metrics.length ? `<span class="project-metric-row">${metrics.map((m) => `<span class="project-metric-chip">${escape(m)}</span>`).join('')}</span>` : ''}${alert ? `<span class="soc-alert-pill" data-level="${alert.level}"><span class="soc-alert-code">${alert.code}</span><span>//</span><span>${tx(alert.msg)}</span></span>` : ''}</span><span class="project-chevron">${chevron}</span></button></h3>${technologyNetwork(project)}<div class="project-panel" id="panel-${project.id}" role="region" aria-labelledby="toggle-${project.id}" inert><div class="project-panel-clip">${projectDetail(project)}</div></div></article>`;
      }).join('')}</div>
      <p class="draft-note">${tx(copy.draft)}</p>
    </div></section>
    <section class="section" id="stack"><div class="container">${sectionTitle('STACK', copy.stack)}<div class="principles">${principles.map((item, i) => {
      const specs = ['ARCH-01 // TOPOLOGY & BOUNDARIES', 'ARCH-02 // AUTOMATION & TOOLING', 'ARCH-03 // ITERATIVE VERIFICATION'];
      return `<article class="principle-card"><div class="principle-head"><span class="item-number">0${i + 1}</span><span class="principle-spec">${specs[i] || 'ARCH-SPEC'}</span></div><h3>${tx(item.title)}</h3><p>${tx(item.body)}</p></article>`;
    }).join('')}</div></div></section>
    <section class="section" id="about"><div class="container">${sectionTitle('ABOUT', copy.about)}<div class="about-grid"><div class="about-lead"><div class="profile-portrait-row"><button type="button" class="profile-portrait-frame" id="profile-portrait" aria-label="${escape(t(local('프로필 미소 영상 재생', 'Play live profile portrait')))}"><video class="profile-portrait-video" id="profile-portrait-video" muted playsinline preload="metadata" poster="/images/profile-poster.webp" width="480" height="600"><source src="/images/profile-smile.webm" type="video/webm"></video><img class="profile-portrait-smile-fallback" src="/images/profile-smile.webp" alt="" aria-hidden="true" width="480" height="600" loading="lazy" decoding="async"><span class="profile-live-badge" aria-hidden="true"><span class="profile-live-dot"></span>LIVE</span></button><div class="profile-portrait-meta"><p class="eyebrow profile-role-tag">SECURITY ARCHITECT · SEOUL</p><p class="muted profile-portrait-note">${tx(copy.profileNote)}</p><p class="profile-portrait-hint">${tx(local('마우스를 올리거나 클릭하면 미소 영상이 재생됩니다', 'Hover or click to play live portrait'))}</p></div></div><p class="about-intro">${tx(copy.profile)}</p></div><div class="profile-facts"><p class="eyebrow">SECURITY &amp; ARCHITECTURE POSTURE</p><dl class="posture-matrix"><div class="posture-layer"><dt><span class="posture-idx">L01</span>L2–L7 NETWORK</dt><dd>Cisco C3650 VLAN/ACL · TrusGuard 50B · WAPPLES-4600 WAF · Suricata IDS</dd></div><div class="posture-layer"><dt><span class="posture-idx">L02</span>CLOUD &amp; RUNTIME</dt><dd>Docker Compose Mesh · FastAPI · Node.js · PostgreSQL</dd></div><div class="posture-layer"><dt><span class="posture-idx">L03</span>MEDICAL &amp; PRIVACY</dt><dd>Orthanc DICOM · Consent TTL Token · PII Masking Pipeline</dd></div><div class="posture-layer"><dt><span class="posture-idx">L04</span>VERIFICATION</dt><dd>Deterministic Simulation · Lab/Field Boundary Audit</dd></div></dl></div></div><div class="certifications-block" id="certifications"><div class="cert-block-head"><p class="eyebrow">CERTIFICATIONS · CREDENTIALS</p><span class="cert-count">${String(certifications.length).padStart(2, '0')} VERIFIED</span></div><ul class="cert-grid">${certifications.map((cert) => `<li><button type="button" class="cert-card" id="${cert.id}" data-cert-pulse="${cert.id}"><span class="cert-card-top"><span class="cert-diamond" aria-hidden="true">◇</span><span class="cert-domain">${escape(cert.domain)}</span><span class="cert-code">${escape(cert.code)}</span></span><strong class="cert-name">${tx(cert.name)}</strong><span class="cert-category">${tx(cert.category)}</span>${cert.issuer || cert.issued ? `<span class="cert-issuer-row">${cert.issuer ? `<span class="cert-issuer">${tx(cert.issuer)}</span>` : ''}${cert.issued ? `<span class="cert-issued">${tx(local('취득', 'Issued'))} ${escape(cert.issued)}</span>` : ''}</span>` : ''}</button></li>`).join('')}</ul><p class="draft-note cert-privacy-note">${tx(local('개인정보보호를 위해 자격증 실물 사본 파일은 공개 웹에 게시하지 않고 발급기관·취득일만 표기했습니다. 증빙 사본은 채용 지원 또는 이메일 요청 시 별도 제출합니다.', 'For privacy protection, certificate PDF copies are not hosted publicly; only issuing bodies and issue dates are listed. Verified copies are provided upon request.'))}</p></div></div></section>
    <section class="section" id="toolkit"><div class="container">${sectionTitle('TOOLS', copy.toolkit)}<div class="tool-groups">${toolGroups.map((group) => `<div class="tool-group"><h3>${tx(group.label)}<small>${String(group.items.length).padStart(2, '0')}</small></h3><ul class="tool-grid" style="--columns:${Math.min(group.items.length, 4)}">${group.items.map((tool) => `<li><button type="button" class="tech-button" data-tech="${tool.id}" aria-pressed="false" aria-controls="technology-detail"><span class="tool-logo tool-logo-svg" style="--tool-color:${tool.color}" aria-hidden="true">${getTechIconSvg(tool.id)}</span><div><strong>${escape(tool.name)}</strong><span>${tx(tool.description)}</span></div></button></li>`).join('')}</ul></div>`).join('')}</div><p class="draft-note">${tx(copy.toolsNote)}</p><div id="technology-detail" class="technology-detail" role="region" aria-labelledby="technology-title" hidden tabindex="-1"></div></div></section>
    <section class="section contact-section" id="contact" data-atmosphere>${sky(true)}<div class="container"><div class="section-heading"><p class="eyebrow">CONTACT</p></div><div class="contact-card"><div class="contact-top"><h2>${tx(copy.contactTitle)}</h2><form id="contact-form" novalidate><div class="soc-contact-alert" role="note"><strong>DIRECT // MAILTO</strong><span>${tx(local('sureasdufo@gmail.com 으로 직접 연결됩니다. 보내기를 누르거나 SHA-256 서명 패킷을 복사해 전달하세요.', 'Direct mailto linked to sureasdufo@gmail.com. Submit to open your mail app or copy the SHA-256 signed packet.'))}</span></div><div class="tls-handshake-bar" aria-live="polite"><span class="tls-badge" id="tls-badge">PORT 443</span><span id="tls-state-text">IDLE · AWAITING CLIENT_HELLO</span></div><label for="email">EMAIL <span>*</span></label><div class="email-row"><input id="email" type="email" name="email" placeholder="you@example.com" autocomplete="email" required aria-describedby="contact-status contact-note"><button class="send-button" type="submit">${tx(copy.send)}</button></div><div class="message-field" inert><div><label for="message">MESSAGE</label><textarea id="message" name="message" rows="4" maxlength="5000"></textarea><div class="crypto-footer"><div class="crypto-meta"><span id="payload-digest">SHA-256: e3b0c44298fc1c149afbf4c8…b855</span><span id="payload-bytes">0 B</span></div><button type="button" class="copy-packet-button" id="copy-signed-packet">${tx(copy.copyPacket)}</button></div></div></div><p id="contact-status" role="status" aria-live="polite"></p></form></div><div class="contact-bottom"><p id="contact-note">${tx(copy.contactNote)}</p><div class="social-links">${site.socialLinks.map((link) => `<a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${escape(link.label)} ${arrow}</a>`).join('')}${!site.socialLinks.length ? `<span class="contact-symbol" aria-hidden="true">${mark}</span>` : ''}</div></div></div></div></section>
  </main>
  <aside class="soc-telemetry-dock" id="soc-telemetry-dock" aria-label="SOC Live Latency and Packet Dump">
    <div class="dock-head"><span>SOC // LATENCY WAVE</span><span id="dock-rtt">0.34 ms</span></div>
    <svg class="dock-wave" viewBox="0 0 260 36" preserveAspectRatio="none" aria-hidden="true"><path id="dock-wave-path" d="M0 18 L260 18"/></svg>
    <div class="dock-dump" id="dock-dump">
      <span>[00:00:01] 10.10.1.12:8443 -> AEGIS-IDS TLS1.3 OK</span>
      <span>[00:00:02] 10.20.4.08:443 -> MEDIQ-GW DPoP_VERIFY</span>
      <span>[00:00:03] 192.168.10.1 -> DMZ-FW01 802.1Q PASS</span>
    </div>
  </aside>
  <footer class="site-footer"><div class="container"><div class="footer-brand-meta"><span>© ${new Date().getFullYear()} ${escape(site.brand)}</span><div class="clock-block"><time id="clock"></time><span>${tx(site.clockCity)}</span></div></div><button type="button" class="footer-cli-hint" id="footer-cli-btn">&gt;_ ${tx(copy.cliHint)}</button><a href="#top" aria-label="Back to top">↑ TOP</a></div></footer>
  <div class="cli-backdrop" id="cli-modal" role="dialog" aria-modal="true" aria-labelledby="cli-title" hidden>
    <div class="cli-window">
      <div class="cli-header">
        <div class="cli-title-wrap"><span class="cli-dot"></span><strong id="cli-title">STUDIO-SEC-CLI // TELEMETRY &amp; TOPOLOGY SHELL</strong></div>
        <button type="button" class="cli-close" id="cli-close" aria-label="Close CLI">ESC ✕</button>
      </div>
      <div class="cli-chips" aria-label="Quick commands">
        <button type="button" data-cli-cmd="help">help</button>
        <button type="button" data-cli-cmd="uname -a">uname -a</button>
        <button type="button" data-cli-cmd="neofetch">neofetch</button>
        <button type="button" data-cli-cmd="ls projects">ls projects</button>
        <button type="button" data-cli-cmd="ip a">ip a</button>
        <button type="button" data-cli-cmd="ss -tulnp">ss -tulnp</button>
        <button type="button" data-cli-cmd="tcpdump -i eth0">tcpdump</button>
        <button type="button" data-cli-cmd="mitigate">mitigate</button>
      </div>
      <div class="cli-output" id="cli-output" role="log" aria-live="polite"></div>
      <form class="cli-input-row" id="cli-form">
        <label for="cli-input" class="cli-prompt" id="cli-modal-prompt">architect@blue-house-kernel:~$</label>
        <input id="cli-input" type="text" autocomplete="off" spellcheck="false" placeholder="Type uname -a, ls projects, cat projects/aegis.conf, ip a, tcpdump -i eth0, help..." />
      </form>
    </div>
  </div>`;

document.title = site.brand;
if (!site.isDraft) {
  document.querySelector('meta[name="robots"]')?.remove();
  document.querySelectorAll('.draft-note').forEach((note) => (note.hidden = true));
}

const packetLogLine = document.querySelector('#packet-log-line');
const hudBox = document.querySelector('#hero-packet-hud');
function logPacketTrace(pkt) {
  if (!packetLogLine) return;
  packetLogLine.textContent = `[${pkt.type}] ${pkt.ip} -> ${pkt.code} (${pkt.proto}, ttl=64, ${pkt.branches} hops, ${pkt.rtt}ms)`;
  hudBox?.classList.remove('is-pulsing');
  void hudBox?.offsetWidth;
  hudBox?.classList.add('is-pulsing');
}

const domeBeacons = [
  ...projects
    .filter((p) => p.blueprint?.beacon)
    .map((p) => ({
      id: p.id,
      kind: 'project',
      label: p.title,
      ...p.blueprint.beacon,
    })),
  ...certifications.map((c, idx) => ({
    id: c.id,
    kind: 'cert',
    code: c.code,
    label: t(c.name),
    meta: t(c.category),
    ip: `CERT.${String(idx + 1).padStart(2, '0')} · ${c.domain}`,
    proto: 'CREDENTIAL',
  })),
];

function teleportToProject(projectId) {
  const button = document.querySelector('#toggle-' + projectId);
  if (!button) return;
  if (button.getAttribute('aria-expanded') !== 'true') button.click();
  const article = button.closest('.project');
  article?.classList.remove('is-teleported');
  void article?.offsetWidth;
  article?.classList.add('is-teleported');
  button.scrollIntoView({ block: 'start', behavior: 'smooth' });
  button.focus({ preventScroll: true });
}

function teleportToCert(certId) {
  const card = document.getElementById(certId);
  if (!card) return;
  card.classList.remove('is-teleported');
  void card.offsetWidth;
  card.classList.add('is-teleported');
  card.scrollIntoView({ block: 'center', behavior: 'smooth' });
  card.focus({ preventScroll: true });
}

let defenseCount = 0;
let onTcpdumpPacket = null;
const defenseCountEl = document.querySelector('#defense-count');
const defensePillEl = document.querySelector('#hud-defense-pill');
const disposeNetwork = mountNetwork(document.querySelector('#network'), {
  beacons: domeBeacons,
  getSplitRatio: () => xraySplit / 100,
  onPacket: (pkt) => {
    logPacketTrace(pkt);
    pushDockDump(`[${pkt.type}] ${pkt.ip} -> ${pkt.code}`);
    onTcpdumpPacket?.(pkt);
  },
  onBeaconClick: (beacon) => {
    if (!beacon?.id) return;
    if (beacon.kind === 'cert') teleportToCert(beacon.id);
    else teleportToProject(beacon.id);
  },
  onAnomalyNeutralized: (count) => {
    defenseCount = count;
    if (defenseCountEl) defenseCountEl.textContent = String(count).padStart(2, '0');
    if (count >= 3 && defensePillEl && !defensePillEl.classList.contains('is-unlocked')) {
      defensePillEl.classList.add('is-unlocked');
      if (packetLogLine) packetLogLine.textContent = t(copy.clearanceUnlocked);
    }
  },
});
const disposeAtmosphere = mountAtmosphere();
if (import.meta.hot)
  import.meta.hot.dispose(() => {
    disposeNetwork();
    disposeAtmosphere();
  });

// Feature 1: Dual-Persona Split (Daylight Museum vs. Night SOC Command + 0.35s Boot Glitch)
const opsToggleBtn = document.querySelector('#ops-mode-toggle');
const opsModeLabel = document.querySelector('#ops-mode-label');
const xrayDivider = document.querySelector('#xray-divider');
const xrayHandle = document.querySelector('#xray-handle');
const heroSticky = document.querySelector('#hero-sticky');
const xrayPresetBtns = [...document.querySelectorAll('[data-xray-preset]')];

function setXraySplit(pct) {
  xraySplit = Math.max(0, Math.min(100, Math.round(pct)));
  document.documentElement.style.setProperty('--xray-split', `${xraySplit}%`);
  xrayHandle?.setAttribute('aria-valuenow', String(xraySplit));
  xrayDivider?.classList.toggle('is-hidden', xraySplit >= 98 || xraySplit <= 2);
  xrayPresetBtns.forEach((btn) => {
    const val = Number(btn.dataset.xrayPreset);
    const active =
      (val === 100 && xraySplit >= 95) ||
      (val === 0 && xraySplit <= 5) ||
      (val === 50 && xraySplit > 5 && xraySplit < 95);
    btn.classList.toggle('is-active', active);
  });
  disposeNetwork.syncTheme?.();
}

let glitchTimer = 0;
function triggerBootGlitch() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.body.classList.remove('is-mode-glitching');
  void document.body.offsetWidth;
  document.body.classList.add('is-mode-glitching');
  clearTimeout(glitchTimer);
  glitchTimer = setTimeout(() => document.body.classList.remove('is-mode-glitching'), 260);
}

function setOpsMode(nextMode, { syncCurtain = true } = {}) {
  const prev = opsMode;
  opsMode = nextMode === 'soc' ? 'soc' : 'cloud';
  document.documentElement.dataset.opsMode = opsMode;
  opsToggleBtn.setAttribute('aria-pressed', String(opsMode === 'soc'));
  opsModeLabel.textContent = opsMode === 'soc' ? 'SOC OPS' : 'DAY';
  if (prev !== opsMode) triggerBootGlitch();
  if (syncCurtain) setXraySplit(opsMode === 'soc' ? 0 : 100);
  try {
    localStorage.setItem('studio-ops-mode', opsMode);
  } catch {}
  disposeNetwork.syncTheme?.();
  logPacketTrace({
    type: opsMode === 'soc' ? 'SOC_COMMAND_BOOT' : 'DAYLIGHT_ATELIER',
    ip: opsMode === 'soc' ? 'RULERS+HUD_ONLINE' : 'KINETIC_EDITORIAL',
    code: opsMode === 'soc' ? 'NIGHT-SOC' : 'DAY-MUSEUM',
    proto: 'PERSONA_SHIFT',
    branches: 6,
    rtt: '0.12',
  });
}
opsToggleBtn.addEventListener('click', () => {
  setOpsMode(opsMode === 'soc' ? 'cloud' : 'soc');
});

// Draggable X-Ray Split Curtain Controls
let draggingXray = false;
function updateXrayFromClientX(clientX) {
  if (!heroSticky) return;
  const rect = heroSticky.getBoundingClientRect();
  const ratio = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
  setXraySplit(ratio);
}
xrayHandle?.addEventListener('pointerdown', (event) => {
  draggingXray = true;
  xrayHandle.classList.add('is-dragging');
  xrayHandle.setPointerCapture?.(event.pointerId);
  event.stopPropagation();
});
xrayHandle?.addEventListener('pointermove', (event) => {
  if (!draggingXray) return;
  updateXrayFromClientX(event.clientX);
});
const endXrayDrag = () => {
  draggingXray = false;
  xrayHandle?.classList.remove('is-dragging');
};
xrayHandle?.addEventListener('pointerup', endXrayDrag);
xrayHandle?.addEventListener('pointercancel', endXrayDrag);
xrayHandle?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    setXraySplit(xraySplit - 5);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    setXraySplit(xraySplit + 5);
  }
});
xrayPresetBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = Number(btn.dataset.xrayPreset);
    setXraySplit(val);
    if (val === 0 && opsMode !== 'soc') setOpsMode('soc', { syncCurtain: false });
    if (val === 100 && opsMode !== 'cloud') setOpsMode('cloud', { syncCurtain: false });
  });
});

// Live SOC Latency Waveform + Packet Dump HUD
const dockWavePath = document.querySelector('#dock-wave-path');
const dockRttEl = document.querySelector('#dock-rtt');
const dockDumpEl = document.querySelector('#dock-dump');
function pushDockDump(line) {
  if (!dockDumpEl) return;
  const row = document.createElement('span');
  const stamp = new Date().toTimeString().slice(0, 8);
  row.textContent = `[${stamp}] ${line}`;
  dockDumpEl.prepend(row);
  while (dockDumpEl.children.length > 3) dockDumpEl.lastElementChild.remove();
}
let wavePhase = 0;
setInterval(() => {
  if (document.hidden || opsMode !== 'soc' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  wavePhase += 0.65;
  const pts = [];
  for (let i = 0; i <= 26; i++) {
    const x = i * 10;
    const spike = Math.sin(i * 0.7 + wavePhase) * 8 + Math.cos(i * 1.9 - wavePhase * 1.3) * 4;
    const y = Math.max(4, Math.min(32, 18 + spike));
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  if (dockWavePath) dockWavePath.setAttribute('d', pts.join(' '));
  if (dockRttEl) dockRttEl.textContent = `${(0.24 + Math.abs(Math.sin(wavePhase)) * 0.31).toFixed(2)} ms`;
}, 420);

document.querySelector('#hero-mitigate-btn')?.addEventListener('click', () => {
  disposeNetwork.mitigate?.();
});

const activePacketTimers = new Map();
function fireBlueprintPacket(projectId) {
  const container = document.querySelector(`.arch-blueprint[data-blueprint="${projectId}"]`);
  const project = projects.find((p) => p.id === projectId);
  if (!container || !project?.blueprint?.nodes?.length) return;
  const existing = activePacketTimers.get(projectId);
  if (existing) existing.forEach((id) => clearTimeout(id));
  const nodes = [...container.querySelectorAll('.blueprint-node')];
  const edges = [...container.querySelectorAll('.blueprint-connector')];
  const fireBtn = container.querySelector('[data-fire-packet]');
  const badge = container.querySelector(`[data-bp-badge="${projectId}"]`);
  const detail = container.querySelector(`[data-bp-detail="${projectId}"]`);
  fireBtn?.classList.add('is-firing');
  if (fireBtn) fireBtn.textContent = t(copy.firingPacket);
  disposeNetwork.emitProject?.(projectId);
  const timers = [];
  project.blueprint.nodes.forEach((node, idx) => {
    const timer = setTimeout(() => {
      nodes.forEach((btn, i) => {
        btn.classList.toggle('is-packet-hit', i === idx);
        btn.classList.toggle('is-selected', i === idx);
        btn.classList.toggle('is-active-path', i <= idx);
        btn.setAttribute('aria-pressed', String(i === idx));
      });
      edges.forEach((edge, i) => {
        edge.classList.toggle('is-active-edge', i <= idx);
      });
      if (badge) badge.textContent = `HOP 0${idx + 1} · ${node.tier} · ${node.label} [PASS ✓]`;
      if (detail) detail.textContent = t(node.detail);
    }, idx * 520);
    timers.push(timer);
  });
  const finish = setTimeout(() => {
    nodes.forEach((btn) => btn.classList.remove('is-packet-hit'));
    fireBtn?.classList.remove('is-firing');
    if (fireBtn) fireBtn.textContent = t(copy.firePacket);
  }, project.blueprint.nodes.length * 520 + 480);
  timers.push(finish);
  activePacketTimers.set(projectId, timers);
}

let selectedTechnology = null;
function renderTechnology() {
  const panel = document.querySelector('#technology-detail');
  if (!selectedTechnology) return;
  const tech = technologies.find((item) => item.id === selectedTechnology);
  panel.hidden = false;
  panel.innerHTML =
    '<h3 id="technology-title">' +
    escape(tech.name) +
    '</h3><p>' +
    escape(t(local('프로젝트에서 사용한 방식', 'How it is used in projects'))) +
    '</p><ul>' +
    projects
      .filter((project) => project.technologies.some((use) => use.id === tech.id))
      .map(
        (project) =>
          '<li><button type="button" class="text-link" data-open-project="' +
          project.id +
          '">' +
          escape(project.title) +
          ' ↗</button><p>' +
          escape(t(project.technologies.find((use) => use.id === tech.id).usage)) +
          '</p><small>' +
          escape(t(project.status)) +
          '</small></li>',
      )
      .join('') +
    '</ul>';
  document
    .querySelectorAll('[data-tech]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.tech === selectedTechnology)),
    );
}

// Feature 3: Interactive Blueprint Node Selection + Packet Simulator + Redaction Reveal
document.addEventListener('click', (event) => {
  const redactedEl = event.target.closest('.redacted');
  if (redactedEl) {
    redactedEl.classList.toggle('is-revealed');
    return;
  }

  const fireBtn = event.target.closest('[data-fire-packet]');
  if (fireBtn) {
    fireBlueprintPacket(fireBtn.dataset.firePacket);
    return;
  }

  const pulseBtn = event.target.closest('[data-pulse-beacon]');
  if (pulseBtn) {
    const projectId = pulseBtn.dataset.pulseBeacon;
    disposeNetwork.emitProject?.(projectId);
    scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const certPulseBtn = event.target.closest('[data-cert-pulse]');
  if (certPulseBtn) {
    disposeNetwork.emitProject?.(certPulseBtn.dataset.certPulse);
    scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const bpButton = event.target.closest('[data-bp-node]');
  if (bpButton) {
    const projectId = bpButton.dataset.bpProject;
    const nodeIdx = Number(bpButton.dataset.bpNode);
    const project = projects.find((p) => p.id === projectId);
    const node = project?.blueprint?.nodes?.[nodeIdx];
    if (node) {
      const container = bpButton.closest('.arch-blueprint');
      container.querySelectorAll('.blueprint-node').forEach((btn, idx) => {
        btn.classList.toggle('is-selected', idx === nodeIdx);
        btn.classList.toggle('is-active-path', idx <= nodeIdx);
        btn.setAttribute('aria-pressed', String(idx === nodeIdx));
      });
      container.querySelectorAll('.blueprint-connector').forEach((edge, idx) => {
        edge.classList.toggle('is-active-edge', idx < nodeIdx || nodeIdx === 0);
      });
      const badge = container.querySelector(`[data-bp-badge="${projectId}"]`);
      const detail = container.querySelector(`[data-bp-detail="${projectId}"]`);
      if (badge) badge.textContent = `HOP 0${nodeIdx + 1} · ${node.tier} · ${node.label}`;
      if (detail) detail.textContent = t(node.detail);
      disposeNetwork.emitProject?.(projectId);
    }
    return;
  }

  const galleryThumb = event.target.closest('[data-gallery-project]');
  if (galleryThumb) {
    setProjectGallerySlide(
      galleryThumb.dataset.galleryProject,
      Number(galleryThumb.dataset.galleryIndex),
    );
    return;
  }

  const galleryStep = event.target.closest('[data-gallery-step]');
  if (galleryStep) {
    const projectId = galleryStep.dataset.galleryTarget;
    const container = document.querySelector(`.project-gallery[data-gallery="${projectId}"]`);
    const project = projects.find((p) => p.id === projectId);
    const slides = project?.images?.length ? project.images : project?.image ? [project.image] : [];
    if (container && slides.length > 1) {
      const current = Number(container.dataset.activeIndex || 0);
      const step = Number(galleryStep.dataset.galleryStep || 0);
      const next = (current + step + slides.length) % slides.length;
      setProjectGallerySlide(projectId, next);
    }
    return;
  }

  const tech = event.target.closest('[data-tech],[data-select-tech]');
  if (tech) {
    selectedTechnology = tech.dataset.tech || tech.dataset.selectTech;
    renderTechnology();
    const panel = document.querySelector('#technology-detail');
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
  const link = event.target.closest('[data-open-project]');
  if (link) {
    const button = document.querySelector('#toggle-' + link.dataset.openProject);
    if (button.getAttribute('aria-expanded') !== 'true') button.click();
    button.scrollIntoView({ block: 'start', behavior: 'instant' });
    button.focus({ preventScroll: true });
  }
});

function setProjectGallerySlide(projectId, nextIdx) {
  const container = document.querySelector(`.project-gallery[data-gallery="${projectId}"]`);
  const project = projects.find((p) => p.id === projectId);
  const slides = project?.images?.length ? project.images : project?.image ? [project.image] : [];
  if (!container || !slides.length) return;
  const idx = Math.max(0, Math.min(slides.length - 1, nextIdx));
  const slide = slides[idx];
  container.dataset.activeIndex = String(idx);
  const mainImg = container.querySelector(`[data-gallery-main="${projectId}"]`);
  if (mainImg) {
    mainImg.src = slide.src;
    mainImg.alt = t(slide.alt);
  }
  const counter = container.querySelector(`[data-gallery-counter="${projectId}"]`);
  if (counter) {
    counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }
  const labelEl = container.querySelector(`[data-gallery-label="${projectId}"]`);
  if (labelEl && slide.label) labelEl.textContent = t(slide.label);
  const captionEl = container.querySelector(`[data-gallery-caption="${projectId}"]`);
  if (captionEl) captionEl.textContent = t(slide.caption);
  container.querySelectorAll('[data-gallery-project]').forEach((btn) => {
    const active = Number(btn.dataset.galleryIndex) === idx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function refreshBlueprintDetails() {
  document.querySelectorAll('.arch-blueprint').forEach((container) => {
    const projectId = container.dataset.blueprint;
    const selectedBtn = container.querySelector('.blueprint-node.is-selected');
    const nodeIdx = Number(selectedBtn?.dataset.bpNode || 0);
    const project = projects.find((p) => p.id === projectId);
    const node = project?.blueprint?.nodes?.[nodeIdx];
    const detail = container.querySelector(`[data-bp-detail="${projectId}"]`);
    if (node && detail) detail.textContent = t(node.detail);
  });
}

function applyLocale() {
  document.documentElement.lang = locale;
  document
    .querySelectorAll('[data-text]')
    .forEach((el) => (el.textContent = t(translations[Number(el.dataset.text)])));
  document
    .querySelectorAll('[data-locale]')
    .forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.locale === locale)),
    );
  document.querySelector('#message').placeholder = t(copy.messagePlaceholder);
  document.querySelector('.skip-link').textContent = t(copy.skip);
  document.querySelectorAll('.project-gallery').forEach((gallery) => {
    setProjectGallerySlide(gallery.dataset.gallery, Number(gallery.dataset.activeIndex || 0));
  });
  document.querySelectorAll('.project-lead-preview img').forEach((image) => {
    const projectId = image.closest('[data-project]')?.dataset.project;
    const project = projects.find((item) => item.id === projectId);
    if (project?.image) image.alt = t(project.image.alt);
  });
  refreshBlueprintDetails();
  renderTechnology();
  for (const beacon of domeBeacons) {
    if (beacon.kind === 'cert') {
      const cert = certifications.find((c) => c.id === beacon.id);
      if (cert) {
        beacon.label = t(cert.name);
        beacon.meta = t(cert.category);
      }
    }
  }
  disposeNetwork.syncTheme?.();
  document.dispatchEvent(new Event('localechange'));
}
document.querySelectorAll('[data-locale]').forEach((button) =>
  button.addEventListener('click', () => {
    locale = button.dataset.locale;
    try {
      localStorage.setItem('studio-locale', locale);
    } catch {}
    applyLocale();
  }),
);
applyLocale();

const ackedAlerts = new Set();
const alertCounterBtn = document.querySelector('#soc-alert-counter');
const alertCountText = document.querySelector('#soc-alert-count-text');
function syncAlertCounter() {
  const remaining = projects.length - ackedAlerts.size;
  if (alertCountText) {
    alertCountText.textContent = remaining > 0 ? `${remaining} ALERTS` : 'ALL ACK ✓';
  }
  alertCounterBtn?.classList.toggle('is-clear', remaining === 0);
}
alertCounterBtn?.addEventListener('click', () => {
  const next = projects.find((p) => !ackedAlerts.has(p.id)) || projects[0];
  if (next) teleportToProject(next.id);
});

document.querySelectorAll('.project-toggle').forEach((button) =>
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(expanded));
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    panel.inert = !expanded;
    const article = panel.closest('.project');
    article.classList.toggle('is-open', expanded);
    if (expanded && opsMode === 'soc') {
      const pid = article.dataset.project;
      if (pid && !ackedAlerts.has(pid)) {
        ackedAlerts.add(pid);
        article.classList.add('is-acked');
        syncAlertCounter();
        pushDockDump(`[ACK] ${pid.toUpperCase()} alert inspected`);
      }
    }
  }),
);

// Feature 5: Integrated Blue House Kernel Shell (Hero Inline Drawer + Global Command Modal)
const cliModal = document.querySelector('#cli-modal');
const cliOutput = document.querySelector('#cli-output');
const cliForm = document.querySelector('#cli-form');
const cliInput = document.querySelector('#cli-input');
const cliModalPrompt = document.querySelector('#cli-modal-prompt');

const kernelDock = document.querySelector('#hero-kernel-dock');
const kernelDrawer = document.querySelector('#kernel-drawer');
const kernelOutput = document.querySelector('#kernel-output');
const kernelInlineForm = document.querySelector('#kernel-inline-form');
const kernelInlineInput = document.querySelector('#kernel-inline-input');
const kernelInlinePrompt = document.querySelector('#kernel-inline-prompt');
const kernelDrawerToggle = document.querySelector('#kernel-drawer-toggle');
const kernelDrawerClose = document.querySelector('#kernel-drawer-close');
const kernelTcpdumpBadge = document.querySelector('#kernel-tcpdump-badge');

const outputContainers = [kernelOutput, cliOutput].filter(Boolean);
let cliHistoryIdx = -1;
let kernelInitialized = false;

function appendKernelLine(text, kind = 'info') {
  for (const container of outputContainers) {
    const line = document.createElement('div');
    line.className = `cli-line cli-${kind}`;
    line.textContent = text;
    container.append(line);
    while (container.children.length > 140) container.firstElementChild.remove();
    container.scrollTop = container.scrollHeight;
  }
}

function clearKernelOutput() {
  for (const container of outputContainers) container.innerHTML = '';
}

function syncKernelPrompts(promptText) {
  if (kernelInlinePrompt) kernelInlinePrompt.textContent = promptText;
  if (cliModalPrompt) cliModalPrompt.textContent = promptText;
}

const kernelShell = createKernelShell({
  projects,
  technologies,
  copy,
  t,
  actions: {
    getState: () => ({
      opsMode,
      xraySplit,
      defenseCount,
      ackedCount: ackedAlerts.size,
      stats: disposeNetwork.getStats ? disposeNetwork.getStats() : {},
    }),
    setOpsMode: (mode) => setOpsMode(mode),
    setXraySplit: (pct) => setXraySplit(pct),
    mitigate: () => disposeNetwork.mitigate?.(),
    emitProject: (projectId) => disposeNetwork.emitProject?.(projectId),
    openProject: (projectId, { scroll = true } = {}) => {
      const btn = document.querySelector(`#toggle-${projectId}`);
      if (!btn) return;
      if (btn.getAttribute('aria-expanded') !== 'true') btn.click();
      if (scroll) {
        btn.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    },
    fireProject: (projectId) => {
      closeCliModal();
      setKernelDrawerOpen(false);
      teleportToProject(projectId);
      setTimeout(() => fireBlueprintPacket(projectId), 350);
    },
    triggerGlitch: () => triggerBootGlitch(),
    setTcpdump: (active) => {
      if (kernelTcpdumpBadge) kernelTcpdumpBadge.hidden = !active;
    },
  },
});

onTcpdumpPacket = (pkt) => {
  if (!kernelShell.isTcpdumpActive()) return;
  const stamp = new Date().toTimeString().slice(0, 8);
  appendKernelLine(
    `${stamp} IP ${pkt.ip} > ${pkt.code}: ${pkt.proto} [${pkt.type}], ttl 64, hops ${pkt.branches}, rtt ${pkt.rtt}ms`,
    'muted',
  );
};

function initKernelGreeting() {
  if (kernelInitialized) return;
  kernelInitialized = true;
  appendKernelLine('Blue House Kernel 6.8.0-sec-hardened — Live Topology & Linux Shell', 'system');
  appendKernelLine(
    t(
      local(
        '리눅스 명령어를 입력하거나 위 칩을 클릭하세요 (uname -a, neofetch, ls projects, ip a, tcpdump -i eth0, help).',
        'Type a Linux command or click a chip above (uname -a, neofetch, ls projects, ip a, tcpdump -i eth0, help).',
      ),
    ),
    'muted',
  );
}

function setKernelDrawerOpen(open, { focus = false } = {}) {
  if (!kernelDrawer) return;
  if (open) initKernelGreeting();
  kernelDrawer.hidden = !open;
  kernelDock?.classList.toggle('is-open', open);
  if (kernelDrawerToggle) {
    kernelDrawerToggle.setAttribute('aria-expanded', String(open));
    kernelDrawerToggle.textContent = open ? '▼ HIDE' : '▲ SHELL';
  }
  if (open && focus) kernelInlineInput?.focus();
}

function openCliModal() {
  initKernelGreeting();
  cliModal.hidden = false;
  cliInput.focus();
}

function closeCliModal() {
  cliModal.hidden = true;
}

function openSmartCli() {
  const heroVisible = scrollY < innerHeight * 0.55;
  if (heroVisible && kernelDrawer) {
    setKernelDrawerOpen(true, { focus: true });
  } else {
    openCliModal();
  }
}

function runKernelCommand(raw, { source = 'inline' } = {}) {
  const input = String(raw ?? '').trim();
  if (!input) return;
  if (source === 'inline') setKernelDrawerOpen(true);
  else initKernelGreeting();

  const currentPrompt = kernelShell.getPrompt();
  appendKernelLine(`${currentPrompt} ${input}`, 'cmd');

  const result = kernelShell.execute(input);
  cliHistoryIdx = kernelShell.getHistory().length;
  if (result.clear) {
    clearKernelOutput();
  } else {
    for (const entry of result.lines) {
      appendKernelLine(entry.text, entry.kind);
    }
  }
  syncKernelPrompts(result.prompt);
}

function bindShellInput(inputEl, source) {
  inputEl?.addEventListener('keydown', (event) => {
    const history = kernelShell.getHistory();
    if (event.key === 'Tab') {
      event.preventDefault();
      const { completed, matches } = kernelShell.autocomplete(inputEl.value);
      if (completed !== inputEl.value) {
        inputEl.value = completed;
      } else if (matches.length > 1) {
        if (source === 'inline') setKernelDrawerOpen(true);
        appendKernelLine(matches.join('   '), 'muted');
      }
      return;
    }
    if (event.key === 'ArrowUp' && history.length) {
      event.preventDefault();
      cliHistoryIdx = Math.max(0, cliHistoryIdx - 1);
      inputEl.value = history[cliHistoryIdx] || '';
    } else if (event.key === 'ArrowDown' && history.length) {
      event.preventDefault();
      cliHistoryIdx = Math.min(history.length, cliHistoryIdx + 1);
      inputEl.value = history[cliHistoryIdx] || '';
    } else if (event.key === 'c' && event.ctrlKey && kernelShell.isTcpdumpActive()) {
      event.preventDefault();
      runKernelCommand('tcpdump stop', { source });
    }
  });
}

bindShellInput(kernelInlineInput, 'inline');
bindShellInput(cliInput, 'modal');

kernelInlineForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = kernelInlineInput.value;
  kernelInlineInput.value = '';
  runKernelCommand(value, { source: 'inline' });
});

kernelDrawerToggle?.addEventListener('click', () => {
  const nextOpen = kernelDrawer.hidden;
  setKernelDrawerOpen(nextOpen, { focus: nextOpen });
});
kernelDrawerClose?.addEventListener('click', () => setKernelDrawerOpen(false));

document.querySelectorAll('[data-kernel-cmd]').forEach((chip) => {
  chip.addEventListener('click', () => {
    runKernelCommand(chip.dataset.kernelCmd, { source: 'inline' });
    kernelInlineInput?.focus();
  });
});

document.querySelector('#cli-trigger')?.addEventListener('click', openSmartCli);
document.querySelector('#footer-cli-btn')?.addEventListener('click', openCliModal);
document.querySelector('#cli-close')?.addEventListener('click', closeCliModal);
cliModal?.addEventListener('click', (event) => {
  if (event.target === cliModal) closeCliModal();
});
document.querySelectorAll('[data-cli-cmd]').forEach((chip) => {
  chip.addEventListener('click', () => {
    runKernelCommand(chip.dataset.cliCmd, { source: 'modal' });
    cliInput.focus();
  });
});
cliForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = cliInput.value;
  cliInput.value = '';
  runKernelCommand(value, { source: 'modal' });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!cliModal.hidden) {
      event.preventDefault();
      closeCliModal();
      return;
    }
    if (kernelDrawer && !kernelDrawer.hidden) {
      event.preventDefault();
      setKernelDrawerOpen(false);
      kernelInlineInput?.blur();
      return;
    }
  }
  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || document.activeElement?.isContentEditable;
  if ((event.key === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !isTyping)) {
    event.preventDefault();
    if (!cliModal.hidden) closeCliModal();
    else openSmartCli();
  }
});

const clock = document.querySelector('#clock');
const updateClock = () => {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
};
updateClock();
setInterval(() => {
  if (!document.hidden) updateClock();
}, 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateClock();
});

const navItems = [...document.querySelectorAll('[data-nav]')];
const sections = navItems.map((link) => document.getElementById(link.dataset.nav));
let scrollFrame = 0;
function updateNavigation() {
  scrollFrame = 0;
  document.querySelector('#site-header').classList.toggle('is-scrolled', scrollY > 24);
  const heroProgress = Math.max(0, Math.min(1, scrollY / Math.max(1, innerHeight * 0.9)));
  document.documentElement.style.setProperty('--hero-p', heroProgress.toFixed(3));
  const kineticShift = Math.sin(scrollY * 0.0022) * 14;
  document.documentElement.style.setProperty('--kinetic-x', `${kineticShift.toFixed(1)}px`);
  let active = '';
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= innerHeight * 0.34) active = section.id;
  }
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 8) active = 'contact';
  navItems.forEach((link) => {
    const selected = link.dataset.nav === active;
    link.classList.toggle('is-active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener(
  'scroll',
  () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation);
  },
  { passive: true },
);
addEventListener('resize', updateNavigation);
updateNavigation();
mountContact(document.querySelector('#contact-form'), {
  endpoint: site.contactEndpoint,
  contactEmail: site.contactEmail,
  t,
  copy,
});

// Restore section targets after the font metrics settle on direct hash visits.
if (location.hash) {
  document.fonts.ready.then(() => {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    target?.scrollIntoView({ behavior: 'instant' });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add('has-entered');
        revealObserver.unobserve(entry.target);
      }
  },
  { threshold: 0.12 },
);
document
  .querySelectorAll('.section-heading,.project-story > div')
  .forEach((element) => revealObserver.observe(element));

// Interactive Live Portrait: plays subtle smile once on scroll-in and on hover/click
(() => {
  const frame = document.querySelector('#profile-portrait');
  const video = document.querySelector('#profile-portrait-video');
  if (!frame || !video) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let fallbackTimer = 0;
  let hasPlayedOnEnter = false;
  let videoBroken = false;

  const triggerFallbackSmile = () => {
    clearTimeout(fallbackTimer);
    frame.classList.add('is-fallback-smile', 'is-playing');
    fallbackTimer = window.setTimeout(() => {
      frame.classList.remove('is-fallback-smile', 'is-playing');
    }, 2400);
  };

  const playPortrait = ({ fromUser = false } = {}) => {
    if (reducedMotionQuery.matches) {
      if (fromUser) triggerFallbackSmile();
      return;
    }
    if (videoBroken) {
      triggerFallbackSmile();
      return;
    }
    if (!video.paused && !video.ended && video.currentTime > 0.15) return;
    try {
      video.currentTime = 0;
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          if (fromUser) triggerFallbackSmile();
        });
      }
    } catch {
      if (fromUser) triggerFallbackSmile();
    }
  };

  video.addEventListener('play', () => frame.classList.add('is-playing'));
  video.addEventListener('ended', () => {
    frame.classList.remove('is-playing');
    video.currentTime = 0;
  });
  video.addEventListener('pause', () => {
    if (video.ended || video.currentTime === 0) frame.classList.remove('is-playing');
  });
  video.addEventListener('error', () => {
    videoBroken = true;
  });

  frame.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') playPortrait({ fromUser: true });
  });
  frame.addEventListener('click', () => playPortrait({ fromUser: true }));

  const portraitObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !hasPlayedOnEnter) {
          hasPlayedOnEnter = true;
          playPortrait({ fromUser: false });
          portraitObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.45 },
  );
  portraitObserver.observe(frame);
})();


