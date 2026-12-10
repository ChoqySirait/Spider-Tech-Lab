import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Spider-Tech Lab — Personal Portfolio of Choqy Pananda Sirait';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(path.join(process.cwd(), 'public', 'LogoChoqy.png'));
  const logoDataUri = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0B1120 0%, #1C0D1B 52%, #0D1527 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoDataUri}
            alt="Spider-Tech Lab Logo"
            width={220}
            height={75}
            style={{ objectFit: 'contain' }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 22px',
              borderRadius: '999px',
              border: '2px solid rgba(244, 63, 94, 0.6)',
              backgroundColor: 'rgba(14, 22, 40, 0.85)',
              color: '#FDA4AF',
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            SPIDER-TECH LAB
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
            }}
          >
            Choqy Pananda Sirait
          </div>
          <div
            style={{
              width: 140,
              height: 6,
              borderRadius: '999px',
              background: 'linear-gradient(90deg, #E11D48 0%, #60A5FA 100%)',
            }}
          />
          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              lineHeight: 1.4,
              color: '#E2E8F0',
              maxWidth: '920px',
            }}
          >
            Information Systems Student at IT Del — Fullstack Web Development, Systems Analysis &amp; UI/UX Design
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(244, 63, 94, 0.3)',
            paddingTop: '24px',
            fontSize: 20,
            color: '#93C5FD',
            fontWeight: 700,
          }}
        >
          <span>Portfolio • Resume • Certifications • Contact</span>
          <span style={{ color: '#FDA4AF' }}>Classic Suit &amp; Symbiote Themes</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
