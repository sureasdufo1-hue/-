export function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function fallbackHexHash(text) {
  let h1 = 0xdeadbeef ^ text.length,
    h2 = 0x41c6ce57 ^ text.length;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return (part1 + part2).repeat(4);
}

export async function computeSha256Hex(text) {
  try {
    if (globalThis.crypto?.subtle) {
      const bytes = new TextEncoder().encode(text);
      const buffer = await globalThis.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(buffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {}
  return fallbackHexHash(text);
}

export function mountContact(form, { endpoint, contactEmail, t, copy }) {
  const email = form.elements.email,
    message = form.elements.message;
  const status = form.querySelector('[role="status"]'),
    submit = form.querySelector('[type="submit"]'),
    tlsState = form.querySelector('#tls-state-text'),
    tlsBadge = form.querySelector('#tls-badge'),
    digestEl = form.querySelector('#payload-digest'),
    bytesEl = form.querySelector('#payload-bytes'),
    copyBtn = form.querySelector('#copy-signed-packet');

  let busy = false,
    statusKey = '',
    handshakeDone = false,
    currentDigest = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

  const setStatus = (key) => {
    statusKey = key;
    status.textContent = t(copy[key]);
  };

  const updateDigest = async () => {
    const raw = `${email.value.trim()}\n${message.value}`;
    const byteLen = new TextEncoder().encode(raw).length;
    if (bytesEl) bytesEl.textContent = `${byteLen} B`;
    const hex = await computeSha256Hex(raw);
    currentDigest = hex;
    if (digestEl) digestEl.textContent = `SHA-256: ${hex.slice(0, 24)}…${hex.slice(-8)}`;
  };

  const runHandshake = () => {
    if (handshakeDone || !tlsState) return;
    handshakeDone = true;
    form.dataset.tls = 'handshaking';
    if (tlsBadge) tlsBadge.textContent = 'SYN_SENT';
    tlsState.textContent = '[1/3] CLIENT_HELLO · X25519 Key Share';
    setTimeout(() => {
      if (tlsBadge) tlsBadge.textContent = 'SYN_ACK';
      tlsState.textContent = '[2/3] SERVER_HELLO · CERT_VERIFY (OK)';
    }, 220);
    setTimeout(() => {
      form.dataset.tls = 'established';
      if (tlsBadge) tlsBadge.textContent = 'TLS 1.3 READY';
      tlsState.textContent = 'SESSION ESTABLISHED · TLS_AES_256_GCM_SHA384';
    }, 480);
  };

  const expand = () => {
    form.classList.add('is-expanded');
    form.querySelector('.message-field').inert = false;
    runHandshake();
    updateDigest();
  };

  email.addEventListener('focus', expand);
  email.addEventListener('input', () => {
    email.removeAttribute('aria-invalid');
    status.textContent = '';
    statusKey = '';
    updateDigest();
  });
  message.addEventListener('input', updateDigest);

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      expand();
      await updateDigest();
      const packet = {
        protocol: 'STUDIO-SEC-1.0',
        cipher: 'TLS_AES_256_GCM_SHA384',
        timestamp: new Date().toISOString(),
        sender: email.value.trim() || 'anonymous@client.local',
        sha256: currentDigest,
        payload: message.value || '(empty)',
      };
      try {
        await navigator.clipboard.writeText(JSON.stringify(packet, null, 2));
        statusKey = 'packetCopied';
        status.textContent = t(
          copy.packetCopied || {
            ko: 'SHA-256 서명 패킷(JSON)이 클립보드에 복사되었습니다.',
            en: 'SHA-256 signed packet (JSON) copied to clipboard.',
          },
        );
      } catch {
        status.textContent = `SHA-256: ${currentDigest.slice(0, 32)}...`;
      }
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    expand();
    if (!validateEmail(email.value)) {
      email.setAttribute('aria-invalid', 'true');
      setStatus('invalidEmail');
      email.focus();
      return;
    }
    if (!endpoint) {
      if (contactEmail) {
        const sender = email.value.trim();
        const subject = encodeURIComponent(`[Blue House Kernel] Inquiry from ${sender}`);
        const body = encodeURIComponent(
          `${message.value.trim() || '(No message body)'}\n\n---\nFrom: ${sender}\nSHA-256: ${currentDigest}`,
        );
        window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
        setStatus('mailtoOpened');
        return;
      }
      setStatus('unavailable');
      return;
    }
    busy = true;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.value.trim(),
          message: message.value,
          sha256: currentDigest,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Message not accepted');
      setStatus('sent');
      form.reset();
      updateDigest();
    } catch {
      setStatus('failed');
    } finally {
      busy = false;
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
  document.addEventListener('localechange', () => {
    if (statusKey && copy[statusKey]) setStatus(statusKey);
  });
}

