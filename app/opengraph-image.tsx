import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#EDEAE2',
        color: '#11110F',
        padding: '64px 72px',
        fontFamily: 'system-ui, sans-serif',
        border: '1px solid rgba(17,17,15,0.14)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '18px',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#2F3BFF',
        }}
      >
        <span>WAYPOINT 00 // THE ROUTE</span>
        <span style={{ color: '#66655E' }}>MDEV.CO.IN</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div
          style={{
            fontSize: '150px',
            fontWeight: 800,
            lineHeight: 0.88,
            letterSpacing: '-0.04em',
          }}
        >
          DEV
        </div>
        <div
          style={{
            fontSize: '36px',
            fontWeight: 600,
            letterSpacing: '-0.02em',
          }}
        >
          M. Devanand Rao — Software & AI Builder
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(17,17,15,0.16)',
          paddingTop: '24px',
          fontSize: '20px',
          color: '#66655E',
        }}
      >
        <span>Curious by default. Builder by habit.</span>
        <span style={{ color: '#11110F' }}>ORBIT · RideRentLink · Android · AI/ML</span>
      </div>
    </div>,
    { ...size }
  );
}
