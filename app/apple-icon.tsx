import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#2563EB',
          borderRadius: 36,
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 512 512"
          fill="none"
        >
          <path
            d="M256 80c-60 0-120 24-120 24v152c0 80 60 128 120 148 60-20 120-68 120-148V104s-60-24-120-24z"
            fill="white"
            opacity="0.95"
          />
          <path
            d="M230 300l-50-50 24-24 26 26 66-66 24 24z"
            fill="#2563EB"
          />
        </svg>
      </div>
    ),
    { ...size }
  )
}
