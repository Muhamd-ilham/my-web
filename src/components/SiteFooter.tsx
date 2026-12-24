import Link from 'next/link';

export default function SiteFooter() {
  return (
    <div className="legal-footer">
      <div className="legal-footer__inner">
        <div className="legal-footer__left">
          <div className="legal-footer__copy">
            <p>© 2026 mhmdilham.my.id</p>
            <p>Ditulis oleh Muhammad Ilham</p>
            <p>Seluruh isi situs ini adalah curhatan dari lubuk hati yang paling dalam</p>
          </div>
        </div>

        <div className="legal-footer__links">
          <div className="legal-footer__group">
            <span className="legal-footer__link-item">
              <Link href="/terms">Aturan Pakai</Link>
            </span>
            <div className="legal-footer__divider" />
            <span className="legal-footer__link-item">
              <Link href="/policy">Kebijakan Privasi</Link>
            </span>
          </div>

          <div className="legal-footer__divider legal-footer__divider--desktop-only" />

          <div className="legal-footer__group">
            <span className="legal-footer__link-item">
              <Link href="/kontak">Kontak Kami</Link>
            </span>
            <div className="legal-footer__divider" />
            <span className="legal-footer__link-item">
              <Link href="/accessibility">Info Aksesibilitas Web</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
