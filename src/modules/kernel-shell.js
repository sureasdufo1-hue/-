// Blue House Kernel — Interactive Linux Shell & Virtual Filesystem Engine
// Pure stateful engine that emits structured output lines and invokes UI actions.

const KERNEL_RELEASE = '6.8.0-sec-hardened';
const KERNEL_HOST = 'blue-house-kernel';

const COMMAND_NAMES = [
  'help',
  'man',
  'uname',
  'neofetch',
  'fastfetch',
  'dmesg',
  'uptime',
  'top',
  'ps',
  'pwd',
  'ls',
  'll',
  'cd',
  'cat',
  'ip',
  'ifconfig',
  'ss',
  'netstat',
  'iptables',
  'tcpdump',
  'systemctl',
  'ping',
  'traceroute',
  'trace',
  'fire',
  'xray',
  'split',
  'soc',
  'cloud',
  'mitigate',
  'whoami',
  'id',
  'status',
  'history',
  'date',
  'echo',
  'sudo',
  'rm',
  'clear',
  'cls',
];

function formatUptime(ms) {
  const totalSec = Math.max(1, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, '0')}m`;
  if (mins > 0) return `${mins} min, ${secs}s`;
  return `${secs}s`;
}

function normalizePath(cwd, target) {
  if (!target || target === '~') return '/home/architect';
  let raw = target;
  if (raw.startsWith('~/')) raw = '/home/architect/' + raw.slice(2);
  else if (!raw.startsWith('/')) raw = `${cwd}/${raw}`;
  const parts = [];
  for (const seg of raw.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') parts.pop();
    else parts.push(seg);
  }
  return '/' + parts.join('/');
}

function projectFileName(project) {
  return project.id === 'privacy' ? `${project.id}.spec` : `${project.id}.conf`;
}

export function createKernelShell({ projects = [], technologies = [], copy = {}, t = (v) => String(v ?? ''), actions = {} } = {}) {
  const startedAt = Date.now();
  let cwd = '/home/architect';
  const history = [];
  let tcpdumpActive = false;

  const getState = () => ({
    opsMode: 'cloud',
    xraySplit: 62,
    defenseCount: 0,
    ackedCount: 0,
    stats: {},
    ...(actions.getState ? actions.getState() : {}),
  });

  function resolveProject(query) {
    const q = (query || '').toLowerCase().trim().replace(/\.(conf|spec)$/, '');
    if (!q) return null;
    return (
      projects.find(
        (p) =>
          p.id.toLowerCase().startsWith(q) ||
          p.title.toLowerCase().includes(q) ||
          p.blueprint?.beacon?.code?.toLowerCase().includes(q),
      ) || null
    );
  }

  function buildVfs() {
    const st = getState();
    const projectEntries = {};
    for (const p of projects) {
      const fname = projectFileName(p);
      const bp = p.blueprint;
      const hops = bp?.nodes
        ? bp.nodes.map((n, i) => `  HOP_0${i + 1} [${n.tier}] ${n.label} (${n.meta})`).join('\n')
        : '';
      projectEntries[fname] = {
        type: 'file',
        projectId: p.id,
        content: [
          `# ${p.title} (${p.id})`,
          `STATUS   = ${t(p.status)}`,
          `CATEGORY = ${t(p.categories)}`,
          bp?.beacon ? `BEACON   = ${bp.beacon.code} (${bp.beacon.ip} / ${bp.beacon.proto})` : null,
          `SUMMARY  = ${t(p.summary)}`,
          hops ? `\n[TOPOLOGY]\n${hops}` : null,
        ]
          .filter(Boolean)
          .join('\n'),
      };
    }

    return {
      '/': {
        type: 'dir',
        children: ['home', 'etc', 'var', 'proc'],
      },
      '/home': {
        type: 'dir',
        children: ['architect'],
      },
      '/home/architect': {
        type: 'dir',
        children: ['README.md', '.env', 'projects'],
      },
      '/home/architect/README.md': {
        type: 'file',
        content: [
          'Blue House Kernel — Network & Medical InfoSec Studio',
          '----------------------------------------------------',
          t(copy.profile).replace(/\n/g, ' '),
          '',
          'Quick commands:',
          '  ls projects/           Browse architecture dossiers',
          '  cat projects/aegis.conf  Inspect & open project panel',
          '  ip a / ss -tulnp       Inspect virtual interfaces & ports',
          '  tcpdump -i eth0        Stream live 3D dome packets',
          '  systemctl start soc-ops  Enter Night SOC Command mode',
        ].join('\n'),
      },
      '/home/architect/.env': {
        type: 'file',
        content: [
          'KERNEL_ENV=production-hardened',
          'ZERO_TRUST_POLICY=ENFORCED',
          'DICOM_GATEWAY_KEY=[REDACTED // CLEARANCE LV.2 REQUIRED]',
          'SURICATA_API_TOKEN=[REDACTED // CLEARANCE LV.2 REQUIRED]',
        ].join('\n'),
      },
      '/home/architect/projects': {
        type: 'dir',
        children: Object.keys(projectEntries),
      },
      ...Object.fromEntries(
        Object.entries(projectEntries).map(([name, entry]) => [`/home/architect/projects/${name}`, entry]),
      ),
      '/etc': {
        type: 'dir',
        children: ['security'],
      },
      '/etc/security': {
        type: 'dir',
        children: ['posture.conf', 'iptables.rules'],
      },
      '/etc/security/posture.conf': {
        type: 'file',
        content: [
          '[L2-L7 NETWORK]   Cisco C3650 VLAN/ACL · TrusGuard 50B · WAPPLES-4600 WAF · Suricata IDS',
          '[CLOUD & RUNTIME] Docker Compose Mesh · FastAPI · Node.js · PostgreSQL',
          '[MEDICAL/PRIVACY] Orthanc DICOM · Consent TTL Token · PII Masking Pipeline',
          '[VERIFICATION]    Deterministic Simulation · Lab/Field Boundary Audit',
        ].join('\n'),
      },
      '/etc/security/iptables.rules': {
        type: 'file',
        content: [
          '*filter',
          ':INPUT DROP [0:0]',
          ':FORWARD DROP [0:0]',
          ':OUTPUT ACCEPT [0:0]',
          '-A INPUT -i lo -j ACCEPT',
          '-A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT',
          '-A INPUT -p tcp --dport 443 -m comment --comment "MEDIQ-GW TLS1.3+DPoP" -j ACCEPT',
          '-A INPUT -p tcp --dport 8443 -s 10.10.0.0/16 -m comment --comment "AEGIS-IDS MGMT" -j ACCEPT',
          `# Blocked dome anomalies this session: ${String(st.defenseCount).padStart(2, '0')}`,
          'COMMIT',
        ].join('\n'),
      },
      '/var': {
        type: 'dir',
        children: ['log'],
      },
      '/var/log': {
        type: 'dir',
        children: ['soc'],
      },
      '/var/log/soc': {
        type: 'dir',
        children: ['alerts.log'],
      },
      '/var/log/soc/alerts.log': {
        type: 'file',
        content: projects
          .map((p) => `[AUDIT] ${p.id.toUpperCase().padEnd(14)} ${p.blueprint?.beacon?.ip ?? '0.0.0.0'}  ${t(p.status)}`)
          .join('\n'),
      },
      '/proc': {
        type: 'dir',
        children: ['version', 'uptime'],
      },
      '/proc/version': {
        type: 'file',
        content: `Linux version ${KERNEL_RELEASE} (architect@${KERNEL_HOST}) (gcc 13.2.0, Zero-Trust Hardened) #1 SMP PREEMPT_DYNAMIC`,
      },
      '/proc/uptime': {
        type: 'file',
        content: `${((Date.now() - startedAt) / 1000).toFixed(2)} ${(((Date.now() - startedAt) / 1000) * 0.94).toFixed(2)}`,
      },
    };
  }

  function displayCwd() {
    if (cwd === '/home/architect') return '~';
    if (cwd.startsWith('/home/architect/')) return '~/' + cwd.slice('/home/architect/'.length);
    return cwd;
  }

  function getPrompt() {
    const st = getState();
    const user = st.defenseCount >= 3 ? 'root' : 'architect';
    const sigil = st.defenseCount >= 3 ? '#' : '$';
    return `${user}@${KERNEL_HOST}:${displayCwd()}${sigil}`;
  }

  function execute(rawInput) {
    const input = String(rawInput ?? '').trim();
    if (!input) return { lines: [], clear: false, prompt: getPrompt() };

    history.push(input);
    const lines = [];
    const push = (text, kind = 'info') => lines.push({ text, kind });
    const st = getState();
    const vfs = buildVfs();

    const tokens = input.split(/\s+/);
    const cmd = tokens[0].toLowerCase();
    const args = tokens.slice(1);
    const argStr = args.join(' ');

    if (cmd === 'clear' || cmd === 'cls') {
      return { lines: [], clear: true, prompt: getPrompt() };
    }

    if (cmd === 'help' || cmd === '?') {
      push('Blue House Kernel — Linux & Telemetry Command Reference', 'system');
      push('  [SYSTEM]   uname -a | neofetch | dmesg | uptime | ps | whoami | status', 'info');
      push('  [FILES]    pwd | ls [-la] [dir] | cd <dir> | cat <file>', 'info');
      push('  [NET/SEC]  ip a | ss -tulnp | iptables -L | tcpdump -i eth0 | mitigate', 'info');
      push('  [TOPOLOGY] ping <proj> | traceroute <proj> | fire <proj>', 'info');
      push('  [DISPLAY]  systemctl start|stop soc-ops | xray <0-100> | soc | cloud', 'info');
      push('  Tip: Press Tab for autocomplete, ↑/↓ for command history, ESC to close.', 'muted');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'man') {
      const topic = (args[0] || '').toLowerCase();
      if (!topic) {
        push('What manual page do you want? Try: man tcpdump, man systemctl, man cat', 'muted');
      } else {
        push(`BLUE-HOUSE-KERNEL(1)          Manual: ${topic}`, 'system');
        push(`  Type "${topic}" directly in this shell. Use "help" for all supported commands.`, 'info');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'uname') {
      const flag = args[0] || '-s';
      if (flag === '-a') {
        push(`Linux ${KERNEL_HOST} ${KERNEL_RELEASE} #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux`, 'success');
      } else if (flag === '-r') {
        push(KERNEL_RELEASE, 'success');
      } else if (flag === '-n') {
        push(KERNEL_HOST, 'success');
      } else {
        push('Linux', 'success');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'neofetch' || cmd === 'fastfetch') {
      const art = [
        `    /\\      architect@${KERNEL_HOST}`,
        `   /  \\     -------------------------`,
        `  | () |    OS     : Blue House Kernel Linux (${KERNEL_RELEASE})`,
        `   \\  /     Mode   : ${st.opsMode.toUpperCase()} (X-Ray Split ${st.xraySplit}%)`,
        `    \\/      Uptime : ${formatUptime(Date.now() - startedAt)}`,
        `            Dossier: ${projects.length} projects · ${technologies.length} tools`,
        `            Defense: ${String(st.defenseCount).padStart(2, '0')} blocked (Clearance LV.${st.defenseCount >= 3 ? '2' : '1'})`,
        `            Network: eth0 10.10.0.1/24 · wg0 10.20.4.8/32`,
      ];
      art.forEach((line, idx) => push(line, idx === 0 ? 'system' : idx === 2 ? 'success' : 'info'));
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'dmesg') {
      const bootLogs = [
        '[    0.000000] Linux version 6.8.0-sec-hardened (blue-house-kernel)',
        '[    0.142108] security: Zero-Trust LSM initialized (enforce=1)',
        '[    0.318442] net: Geodesic 3D topology dome mounted on eth0 (MTU 1500)',
        '[    0.502911] suricata-ids: 6 project beacons registered on 802.1Q trunk',
        '[    0.784209] orthanc-gw: DICOM consent TTL gate & DPoP verifier ready',
        `[    1.012400] persona-ctl: Active display profile = ${st.opsMode.toUpperCase()} (split=${st.xraySplit}%)`,
      ];
      bootLogs.forEach((l) => push(l, 'muted'));
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'uptime') {
      const now = new Date().toTimeString().slice(0, 8);
      const sigs = st.stats?.active ?? 0;
      const load = (sigs / Math.max(1, st.stats?.capacity ?? 72)).toFixed(2);
      push(` ${now} up ${formatUptime(Date.now() - startedAt)},  1 user,  load average: ${load}, 0.14, 0.08`, 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'top' || cmd === 'ps') {
      push('PID   USER       STAT  CPU%  MEM%  COMMAND', 'system');
      push('  1   root       Ss     0.1   0.4  /sbin/init --zero-trust', 'info');
      push(` 42   neteng     Sl     1.8   2.1  dome-renderer --signals=${st.stats?.active ?? 0}/${st.stats?.capacity ?? 72}`, 'info');
      push('108   soc-ops    S      0.6   1.4  suricata -i eth0 -c /etc/suricata/suricata.yaml', 'info');
      push('204   mediq      S      0.4   1.9  orthanc-dicom-gw --dpop --ttl=300s', 'info');
      push(`512   architect  R+     0.2   0.5  -bhksh (${displayCwd()})`, 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'pwd') {
      push(cwd, 'info');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'ls' || cmd === 'll') {
      const showAll = cmd === 'll' || args.some((a) => a.startsWith('-') && a.includes('a'));
      const longFmt = cmd === 'll' || args.some((a) => a.startsWith('-') && a.includes('l'));
      const pathArg = args.find((a) => !a.startsWith('-'));
      const targetPath = normalizePath(cwd, pathArg || '.');
      const node = vfs[targetPath];
      if (!node) {
        push(`ls: cannot access '${pathArg}': No such file or directory`, 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      if (node.type === 'file') {
        push(targetPath.split('/').pop(), 'info');
        return { lines, clear: false, prompt: getPrompt() };
      }
      const items = node.children.filter((name) => showAll || !name.startsWith('.'));
      if (longFmt) {
        items.forEach((name) => {
          const child = vfs[targetPath === '/' ? `/${name}` : `${targetPath}/${name}`];
          const isDir = child?.type === 'dir';
          const perm = isDir ? 'drwxr-xr-x' : name.startsWith('.') ? '-rw-------' : '-rw-r--r--';
          const size = isDir ? '4096' : String(child?.content?.length ?? 128).padStart(4, ' ');
          push(`${perm}  1 architect neteng ${size}  ${name}${isDir ? '/' : ''}`, isDir ? 'system' : 'info');
        });
      } else {
        const formatted = items
          .map((name) => {
            const child = vfs[targetPath === '/' ? `/${name}` : `${targetPath}/${name}`];
            return child?.type === 'dir' ? `${name}/` : name;
          })
          .join('   ');
        push(formatted || '(empty)', 'info');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'cd') {
      const targetPath = normalizePath(cwd, args[0] || '~');
      const node = vfs[targetPath];
      if (!node) {
        push(`cd: no such file or directory: ${args[0]}`, 'error');
      } else if (node.type !== 'dir') {
        push(`cd: not a directory: ${args[0]}`, 'error');
      } else {
        cwd = targetPath;
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'cat') {
      const targetArg = args[0];
      if (!targetArg) {
        push('cat: missing file operand. Try: cat README.md or cat projects/aegis.conf', 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      const targetPath = normalizePath(cwd, targetArg);
      const node = vfs[targetPath];
      if (!node) {
        push(`cat: ${targetArg}: No such file or directory`, 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      if (node.type === 'dir') {
        push(`cat: ${targetArg}: Is a directory`, 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      node.content.split('\n').forEach((line) => {
        push(line, line.includes('[REDACTED') ? 'error' : line.startsWith('#') ? 'system' : 'info');
      });
      if (node.projectId) {
        actions.emitProject?.(node.projectId);
        actions.openProject?.(node.projectId, { scroll: false });
        push(`[KERNEL] Opened project dossier "${node.projectId}" & pulsed beacon on dome.`, 'success');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'ip' || cmd === 'ifconfig') {
      const sub = (args[0] || 'a').toLowerCase();
      if (sub.startsWith('r')) {
        push('default via 10.10.0.1 dev eth0 proto static', 'info');
        push('10.10.0.0/24 dev eth0 proto kernel scope link src 10.10.0.12', 'info');
        push('10.20.4.0/24 dev wg0 scope link src 10.20.4.8  # MediQ PACS Tunnel', 'success');
        push('192.168.10.0/24 dev vlan10-dmz scope link  # TrusGuard 50B DMZ', 'info');
      } else {
        push('1: lo: <LOOPBACK,UP> mtu 65536 state UNKNOWN  inet 127.0.0.1/8', 'muted');
        push('2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500 state UP  inet 10.10.0.12/24', 'success');
        push('3: vlan10-dmz@eth0: <UP> mtu 1500 state UP  inet 192.168.10.1/24 (802.1Q)', 'info');
        push('4: wg0: <POINTOPOINT,NOARP,UP> mtu 1420 state UNKNOWN  inet 10.20.4.8/32 (WireGuard)', 'info');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'ss' || cmd === 'netstat') {
      push('Netid  State   Local Address:Port   Process', 'system');
      push('tcp    LISTEN  0.0.0.0:443          users:(("mediq-gw",pid=204))     TLS1.3+DPoP', 'success');
      push('tcp    LISTEN  10.10.0.12:8443      users:(("aegis-soc",pid=108))    Suricata API', 'info');
      push('tcp    LISTEN  127.0.0.1:5432       users:(("postgres",pid=188))     Consent Ledger', 'info');
      push('udp    UNCONN  0.0.0.0:51820        users:(("wireguard",pid=77))     PACS Mesh', 'info');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'iptables') {
      if (argStr.toUpperCase().includes('DROP')) {
        actions.mitigate?.();
        push('[IPTABLES] Rule appended: -A INPUT -j DROP -> Zero-Trust Defense Wave broadcast!', 'success');
        return { lines, clear: false, prompt: getPrompt() };
      }
      push('Chain INPUT (policy DROP)', 'system');
      push('target     prot opt source       destination  comment', 'muted');
      push('ACCEPT     tcp  --  0.0.0.0/0    0.0.0.0/0    tcp dpt:443 /* MEDIQ-GW TLS1.3 */', 'info');
      push('ACCEPT     tcp  --  10.10.0.0/16 0.0.0.0/0    tcp dpt:8443 /* AEGIS-IDS */', 'info');
      push(`DROP       all  --  ANOMALY_SET  0.0.0.0/0    /* blocked=${String(st.defenseCount).padStart(2, '0')} pkts */`, 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'tcpdump') {
      if (argStr.toLowerCase().includes('stop') || tcpdumpActive) {
        tcpdumpActive = false;
        actions.setTcpdump?.(false);
        push('[TCPDUMP] Capture stopped on eth0.', 'muted');
      } else {
        tcpdumpActive = true;
        actions.setTcpdump?.(true);
        push('tcpdump: listening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes', 'system');
        push('[LIVE] Streaming 3D dome packets... (type "tcpdump stop" or run again to halt)', 'muted');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'systemctl') {
      const sub = (args[0] || 'status').toLowerCase();
      const unit = (args[1] || 'soc-ops').toLowerCase();
      if (sub === 'start' && unit.includes('soc')) {
        actions.setOpsMode?.('soc');
        push('● soc-ops.service - Blue House Night SOC Command Room', 'system');
        push('   Active: active (running) — CRT telemetry & rulers online.', 'success');
      } else if (sub === 'stop' && unit.includes('soc')) {
        actions.setOpsMode?.('cloud');
        push('○ soc-ops.service — stopped. Returned to Daylight Atelier (CLOUD).', 'success');
      } else if (sub === 'restart') {
        actions.mitigate?.();
        push(`[SYSTEMD] Restarted ${unit}.service — synchronized dome beacons.`, 'success');
      } else {
        push(`● blue-house-kernel.target — active (${st.opsMode.toUpperCase()} mode)`, 'system');
        push(`  ├─ soc-ops.service         ${st.opsMode === 'soc' ? 'active (running)' : 'inactive (standby)'}`, 'info');
        push('  ├─ dome-topology.service   active (running)', 'success');
        push('  └─ suricata-ids.service    active (monitoring eth0)', 'success');
      }
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'xray' || cmd === 'split') {
      const pct = argStr === '' ? 50 : Number(argStr);
      if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
        push('xray: pass a percentage between 0 and 100 (e.g. xray 50).', 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      actions.setXraySplit?.(pct);
      push(`[OK] X-Ray split curtain positioned at ${Math.round(pct)}% (Day ← | → Night SOC).`, 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'fire') {
      const target = resolveProject(argStr || projects[0]?.id);
      if (!target) {
        push(`fire: unknown target "${argStr}". Try: aegis, mediq, infra, privacy, studio`, 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      actions.fireProject?.(target.id);
      push(`[FIRE] Launching 4-hop live packet simulation on ${target.title}...`, 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'soc' || cmd === 'night') {
      const next = st.opsMode === 'soc' ? 'cloud' : 'soc';
      actions.setOpsMode?.(next);
      push(`[OK] Visual telemetry mode switched to: ${next.toUpperCase()}`, 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'cloud' || cmd === 'day') {
      actions.setOpsMode?.('cloud');
      push('[OK] Visual telemetry mode switched to: CLOUD (Daylight Atelier)', 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'mitigate') {
      actions.mitigate?.();
      push('[DEFENSE WAVE] Zero-Trust ACL & IDS mitigation pulse broadcast across all dome beacons.', 'success');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'whoami' || cmd === 'id') {
      const uid = st.defenseCount >= 3 ? 'uid=0(root) gid=0(kernel-sec)' : 'uid=1000(architect) gid=1000(neteng)';
      push(`${uid} groups=soc-ops,cloud-topology,medical-infosec,zero-trust`, 'success');
      if (cmd === 'whoami') push(`Focus : ${t(copy.profile).replace(/\n/g, ' ')}`, 'info');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'status') {
      const stats = st.stats || {};
      push(
        `[TELEMETRY] mode=${st.opsMode.toUpperCase()} | split=${st.xraySplit}% | active_signals=${stats.active ?? 0}/${stats.capacity ?? 72} | peak=${stats.peak ?? 0} | arrived=${stats.arrived ?? 0} | blocked=${st.defenseCount}`,
        'system',
      );
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'ping') {
      const target = resolveProject(argStr || projects[0]?.id);
      if (!target) {
        push(`ping: unknown host "${argStr}". Try: aegis, mediq, infra, privacy, studio`, 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      const beacon = target.blueprint?.beacon;
      push(`PING ${beacon.code} (${beacon.ip}) 56(84) bytes of data via ${beacon.proto}:`, 'info');
      push(`64 bytes from ${beacon.ip}: icmp_seq=1 ttl=64 time=0.38 ms`, 'success');
      push(`64 bytes from ${beacon.ip}: icmp_seq=2 ttl=64 time=0.31 ms`, 'success');
      actions.emitProject?.(target.id);
      actions.openProject?.(target.id, { scroll: false });
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'traceroute' || cmd === 'trace') {
      const target = resolveProject(argStr || projects[0]?.id);
      if (!target) {
        push(`traceroute: unknown target "${argStr}". Try: aegis, mediq, infra, privacy, studio`, 'error');
        return { lines, clear: false, prompt: getPrompt() };
      }
      const bp = target.blueprint;
      push(`traceroute to ${target.title} [${bp.beacon.code} / ${bp.beacon.ip}], ${bp.nodes.length} hops max:`, 'system');
      bp.nodes.forEach((node, idx) => {
        const proto = bp.edges[idx] ? ` ──(${bp.edges[idx]})──▶` : ' [TERMINUS]';
        push(`  ${idx + 1}  [${node.tier}] ${node.label} (${node.meta})  ${(0.24 + idx * 0.19).toFixed(2)} ms${proto}`, 'success');
        push(`      └─ ${t(node.detail)}`, 'muted');
      });
      actions.emitProject?.(target.id);
      actions.openProject?.(target.id, { scroll: false });
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'history') {
      history.slice(-12).forEach((entry, i) => push(`  ${String(i + 1).padStart(2, ' ')}  ${entry}`, 'muted'));
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'date') {
      push(new Date().toString(), 'info');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'echo') {
      push(argStr, 'info');
      return { lines, clear: false, prompt: getPrompt() };
    }

    if (cmd === 'sudo' || cmd === 'rm') {
      const full = input.toLowerCase();
      if (full.includes('rm -rf') || full.includes('rm -fr')) {
        actions.triggerGlitch?.();
        actions.mitigate?.();
        push('[DENIED] Zero-Trust Kernel Protection: Read-only filesystem.', 'error');
        push('[SOC-ALERT] Destructive syscall blocked & incident logged to /var/log/soc/alerts.log', 'system');
        return { lines, clear: false, prompt: getPrompt() };
      }
      if (full.includes('su')) {
        if (st.defenseCount >= 3) {
          push('[GRANTED] Clearance LV.2 verified. Elevated kernel session active.', 'success');
        } else {
          push(
            `Permission denied (publickey). Intercept ${3 - st.defenseCount} more red dome anomaly(s) to unlock LV.2.`,
            'error',
          );
        }
        return { lines, clear: false, prompt: getPrompt() };
      }
      push(`sudo: "${argStr || '...'}" is not in the zero-trust sudoers whitelist.`, 'error');
      return { lines, clear: false, prompt: getPrompt() };
    }

    push(`bhksh: command not found: "${cmd}". Type "help" for available commands.`, 'error');
    return { lines, clear: false, prompt: getPrompt() };
  }

  function autocomplete(rawInput) {
    const value = String(rawInput ?? '');
    const parts = value.split(/\s+/);
    if (parts.length <= 1) {
      const prefix = (parts[0] || '').toLowerCase();
      if (!prefix) return { completed: value, matches: [] };
      const matches = COMMAND_NAMES.filter((c) => c.startsWith(prefix));
      if (matches.length === 1) return { completed: matches[0] + ' ', matches };
      return { completed: value, matches };
    }

    const cmd = parts[0].toLowerCase();
    const last = parts[parts.length - 1];
    const head = parts.slice(0, -1).join(' ');

    if (['ping', 'traceroute', 'trace', 'fire'].includes(cmd)) {
      const matches = projects.map((p) => p.id).filter((id) => id.startsWith(last.toLowerCase()));
      if (matches.length === 1) return { completed: `${head} ${matches[0]}`, matches };
      return { completed: value, matches };
    }

    if (['ls', 'll', 'cd', 'cat'].includes(cmd)) {
      const vfs = buildVfs();
      const slashIdx = last.lastIndexOf('/');
      const dirPart = slashIdx >= 0 ? last.slice(0, slashIdx + 1) : '';
      const basePart = slashIdx >= 0 ? last.slice(slashIdx + 1) : last;
      const dirPath = normalizePath(cwd, dirPart || '.');
      const dirNode = vfs[dirPath];
      if (dirNode?.type === 'dir') {
        const matches = dirNode.children.filter((name) => name.startsWith(basePart));
        if (matches.length === 1) {
          const fullChild = dirPath === '/' ? `/${matches[0]}` : `${dirPath}/${matches[0]}`;
          const suffix = vfs[fullChild]?.type === 'dir' ? '/' : '';
          return { completed: `${head} ${dirPart}${matches[0]}${suffix}`, matches };
        }
        return { completed: value, matches };
      }
    }

    return { completed: value, matches: [] };
  }

  return {
    execute,
    autocomplete,
    getPrompt,
    getHistory: () => history,
    isTcpdumpActive: () => tcpdumpActive,
    stopTcpdump: () => {
      tcpdumpActive = false;
    },
  };
}
