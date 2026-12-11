export function EvidenceGraphic({ kind }: { kind: number }) {
  return (
    <svg
      className="evidence-graphic"
      viewBox="0 0 360 132"
      role="img"
      aria-label={
        [
          'Sample comparison of an open and secured loading bay',
          'Sample position and geofence',
          'Fictional signature specimen',
          'Completed sample inspection fields',
        ][kind]
      }
    >
      <g stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinejoin="round">
        {kind === 0 ? (
          [false, true].map((done, i) => (
            <g key={i} transform={'translate(' + (i * 177 + 5) + ' 10)'}>
              <rect x="1" y="1" width="166" height="110" rx="4" stroke="var(--border-strong)" />
              <path d="m11 69 50-38h71l25 23M28 56v36h117V48M51 89V57h54v32M10 92h145" />
              {[0, 1, 2, 3].map((n) => (
                <path key={n} d={'M55 ' + (62 + n * 6) + 'h46'} />
              ))}
              {done ? (
                <>
                  <path d="M32 96h103m-95-3v7m86-7v7" strokeWidth="4" />
                  <path d="m125 24 6 6 12-14" />
                </>
              ) : (
                <path d="m120 29 13 12m-12 0 12-13" stroke="var(--warning)" />
              )}
              <text x="12" y="18">
                {done ? 'AFTER' : 'BEFORE'}
              </text>
            </g>
          ))
        ) : kind === 1 ? (
          <>
            <rect x="25" y="17" width="310" height="98" rx="4" stroke="var(--border)" />
            <path d="M30 90 104 38l152 61 67-44" stroke="var(--border-strong)" strokeWidth="8" />
            <circle cx="180" cy="67" r="42" strokeDasharray="5 4" />
            <circle cx="195" cy="60" r="9" fill="var(--primary)" fillOpacity=".2" />
            <circle cx="195" cy="60" r="3" fill="currentColor" />
          </>
        ) : kind === 2 ? (
          <>
            <path d="M51 101h256" stroke="var(--border-strong)" />
            <path
              strokeWidth="2.8"
              d="M73 87q17-51 49-49 10 7-31 52 39-40 41-29-10 32 14 8 2 26 22 4 4-7 7 8 16 4 43-29-23 46 9 25 20-11 43-9"
            />
            <text x="54" y="120">
              SAMPLE SIGNATURE
            </text>
          </>
        ) : (
          <>
            {['Site checked', 'Hazards reviewed', 'Handover recorded'].map((label, i) => (
              <g key={label} transform={'translate(36 ' + (21 + 34 * i) + ')'}>
                <rect width="18" height="18" rx="2" />
                <path d="m3 9 4 4 8-9" />
                <text x="29" y="14">
                  {label}
                </text>
              </g>
            ))}
          </>
        )}
      </g>
    </svg>
  );
}
