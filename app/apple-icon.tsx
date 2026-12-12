import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#EDEAE2',
        color: '#11110F',
        fontSize: '96px',
        fontWeight: 800,
        letterSpacing: '-0.05em',
        position: 'relative',
      }}
    >
      <span>D</span>
      <div
        style={{
          position: 'absolute',
          top: '22px',
          right: '22px',
          width: '16px',
          height: '16px',
          borderRadius: '999px',
          backgroundColor: '#2F3BFF',
        }}
      />
    </div>,
    { ...size }
  );
}
