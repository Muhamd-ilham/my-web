'use client';

import { useState, type FormEvent } from 'react';

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1'
).replace(/\/$/, '');

type Props = {
  instagramUrl: string;
  contactEmail?: string;
};

export function ContactForm({ instagramUrl, contactEmail }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Diskusi / Ngobrol');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('err');
      setFeedback('Lengkapi nama, email, dan isi pesan dulu sebelum mengirim.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch(`${API_BASE}/contacts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      setStatus('ok');
      setFeedback('Pesan sudah terkirim. Terima kasih sudah menghubungi!');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('err');
      setFeedback(
        'Form belum tersambung ke endpoint backend atau server sedang tidak aktif. Kamu bisa langsung kirim pesan lewat DM Instagram atau email.'
      );
    }
  };

  const mailtoHref = contactEmail
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(
        `[${subject}] dari ${name || 'Pengunjung'}`
      )}&body=${encodeURIComponent(message)}`
    : '';

  return (
    <form className="sp-form-card" onSubmit={handleSubmit} noValidate>
      <h2 className="sp-section-heading">Kirim Pesan</h2>

      {status === 'ok' && (
        <div className="sp-alert sp-alert--ok" role="status">
          {feedback}
        </div>
      )}

      {status === 'err' && (
        <div className="sp-alert sp-alert--err" role="alert">
          <div>{feedback}</div>
          <div className="sp-alert-actions">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sp-alert-link"
            >
              DM Instagram @milhm24
            </a>
            {mailtoHref && (
              <a href={mailtoHref} className="sp-alert-link">
                Kirim via Email
              </a>
            )}
          </div>
        </div>
      )}

      <div className="sp-form-grid" style={{ marginBottom: 16 }}>
        <div className="sp-field">
          <label htmlFor="cf-name" className="sp-label">
            Nama
          </label>
          <input
            id="cf-name"
            type="text"
            className="sp-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama kamu"
            required
          />
        </div>

        <div className="sp-field">
          <label htmlFor="cf-email" className="sp-label">
            Email
          </label>
          <input
            id="cf-email"
            type="email"
            className="sp-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            required
          />
        </div>
      </div>

      <div className="sp-field">
        <label htmlFor="cf-subject" className="sp-label">
          Topik
        </label>
        <select
          id="cf-subject"
          className="sp-select"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          <option value="Diskusi / Ngobrol">Diskusi / Ngobrol</option>
          <option value="Kerja Sama / Freelance">Kerja Sama / Freelance</option>
          <option value="Tanya Artikel / Kode">Tanya Artikel / Kode</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>

      <div className="sp-field">
        <label htmlFor="cf-message" className="sp-label">
          Pesan
        </label>
        <textarea
          id="cf-message"
          className="sp-textarea"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tulis pesan atau detail singkat di sini..."
          required
        />
      </div>

      <button
        type="submit"
        className="sp-submit-btn"
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'MENGIRIM...' : 'KIRIM PESAN'}
      </button>
    </form>
  );
}
