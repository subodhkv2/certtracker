import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #1e40af 100%)',
          padding: '60px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              background: 'white',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#2563eb',
            }}
          >
            CT
          </div>
          <span
            style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: 'white',
            }}
          >
            CertTracker
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontSize: '56px',
              fontWeight: 'bold',
              color: 'white',
              lineHeight: 1.2,
              marginBottom: '20px',
            }}
          >
            Never Get Fined for an Expired Certification Again
          </div>
          <div
            style={{
              fontSize: '24px',
              color: '#bfdbfe',
              lineHeight: 1.5,
            }}
          >
            Simple certification tracking for trucking, construction, healthcare, and food service. Automatic reminders. Audit-ready reports.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            marginTop: '20px',
          }}
        >
          <div
            style={{
              background: 'white',
              color: '#1e3a8a',
              padding: '12px 28px',
              borderRadius: '8px',
              fontSize: '20px',
              fontWeight: 'bold',
            }}
          >
            Start Free 14-Day Trial
          </div>
          <span
            style={{
              fontSize: '18px',
              color: '#93c5fd',
            }}
          >
            Starting at $49/month
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
