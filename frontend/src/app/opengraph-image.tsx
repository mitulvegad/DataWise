import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const alt = 'DataWise — Smart data. Smarter decisions.';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#F7F6F2',
        padding: '64px 72px',
        color: '#242522',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            backgroundColor: '#4169E1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: '22px',
            fontWeight: 700,
          }}
        >
          DW
        </div>
        <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em' }}>
          DataWise
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '880px' }}>
        <div
          style={{
            fontSize: '72px',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: '#141513',
          }}
        >
          One platform. Every insight.
        </div>
        <div style={{ fontSize: '28px', lineHeight: 1.4, color: '#62655F' }}>
          Transform everyday CSV and Excel spreadsheets into interactive dashboards, explainable
          business insights, and sales forecasts.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '2px solid #E2E0D9',
          paddingTop: '24px',
          fontSize: '20px',
          color: '#62655F',
        }}
      >
        <span>Smart data. Smarter decisions.</span>
        <span style={{ color: '#4169E1', fontWeight: 600 }}>Explore live demo</span>
      </div>
    </div>,
    size,
  );
}
