const paths = {
  screen: <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 5h4" /></>,
  battery: <><rect x="2" y="7" width="17" height="10" rx="3" /><path d="M22 10.5v3M11 9l-2.5 3.5h4L10 16" /></>,
  back: <><rect x="6" y="2" width="12" height="20" rx="3" /><circle cx="10" cy="6.5" r="1.5" /><circle cx="10" cy="11" r="1.5" /></>,
  camera: <><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><circle cx="12" cy="13" r="4" /></>,
  port: <><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5" /></>,
  speaker: <><path d="M4 9v6h4l5 5V4L8 9z" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12" /></>,
  diag: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4M8.5 11h1.5l1-2.5 1.5 5 1-2.5h1" /></>,
  fan: <><circle cx="12" cy="12" r="2" /><path d="M12 10c-1-4 1-7 4-6s2 5-2 7M14 13c4 1 5 4 3 6s-5 0-5-5M10 13c-3 3-7 3-7 0s3-5 7-2" /></>,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M2 19h20" /></>,
  usb: <><path d="M12 21V3m-3 3 3-3 3 3M12 15l-5-3V9M12 12l5-3V8" /><circle cx="7" cy="8" r="1.5" /><path d="M15.5 6h3v3h-3z" /></>,
  network: <><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="3" y="16" width="6" height="5" rx="1" /><rect x="15" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M6 16v-4h12v4" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  support: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><path d="M4 14h3v5H6a2 2 0 0 1-2-2zM20 14h-3v5h1a2 2 0 0 0 2-2z" /></>,
  buyout: <><circle cx="12" cy="12" r="9" /><path d="M10 17V7h3.5a3 3 0 0 1 0 6H8.5M8.5 15.5H13" /></>,
  discount: <><path d="m6 18 12-12" /><circle cx="7.5" cy="7.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.5 3 8.500 7 10 4-1.500 7-5.500 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M10 20v-6h4v6" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
}

export default function Icon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
