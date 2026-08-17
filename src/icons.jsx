const S = ({ children, size = 20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
)

export const IconMenu = p => <S {...p}><path d="M4 7h16M4 12h16M4 17h16" /></S>
export const IconClose = p => <S {...p}><path d="M6 6l12 12M18 6L6 18" /></S>
export const IconGlobe = p => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" /></S>
export const IconStar = p => <S fill="currentColor" stroke="none" {...p}><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" /></S>
export const IconPin = p => <S {...p}><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></S>
export const IconChevronDown = p => <S {...p}><path d="M6 9l6 6 6-6" /></S>
export const IconChevronLeft = p => <S {...p}><path d="M15 6l-6 6 6 6" /></S>
export const IconChevronRight = p => <S {...p}><path d="M9 6l6 6-6 6" /></S>
export const IconArrowUp = p => <S {...p}><path d="M12 19V5M5 12l7-7 7 7" /></S>
export const IconArrowRight = p => <S {...p}><path d="M5 12h14M13 6l6 6-6 6" /></S>
export const IconCalendar = p => <S {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></S>
export const IconUsers = p => <S {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4.5-6.2" /></S>
export const IconTag = p => <S {...p}><path d="M20.6 13.4L12 22l-9-9V4h9l8.6 8.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.5" /></S>
export const IconRuler = p => <S {...p}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></S>
export const IconBed = p => <S {...p}><path d="M3 7v11M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-8v6" /><circle cx="6.5" cy="10.5" r="1.5" /></S>
export const IconWave = p => <S {...p}><path d="M2 7c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0M2 13c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0M2 19c2.5-2.5 5-2.5 7.5 0s5 2.5 7.5 0" /></S>
export const IconDroplet = p => <S {...p}><path d="M12 2s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /></S>
export const IconDumbbell = p => <S {...p}><path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11" /></S>
export const IconCrown = p => <S {...p}><path d="M4 17L3 7l5 4 4-6 4 6 5-4-1 10z" /><path d="M4 20h16" /></S>
export const IconSmile = p => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M8.5 14.5s1.2 1.8 3.5 1.8 3.5-1.8 3.5-1.8M9 9.5h.01M15 9.5h.01" /></S>
export const IconBriefcase = p => <S {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></S>
export const IconCar = p => <S {...p}><path d="M3 16l1.5-5A2 2 0 0 1 6.4 9.5h11.2a2 2 0 0 1 1.9 1.5L21 16M5 16h14v3h-2l-.5-1.5h-9L7 19H5z" /><path d="M3 13h18" /></S>
export const IconBell = p => <S {...p}><path d="M4 17h16M12 5a7 7 0 0 1 7 7v3H5v-3a7 7 0 0 1 7-7zM12 3v2M2 20h20" /></S>
export const IconClock = p => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></S>
export const IconSend = p => <S {...p}><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" /></S>
export const IconCheck = p => <S {...p}><path d="M4 12.5l5 5L20 6.5" /></S>
export const IconMinus = p => <S {...p}><path d="M5 12h14" /></S>
export const IconPlus = p => <S {...p}><path d="M12 5v14M5 12h14" /></S>
export const IconPhone = p => <S {...p}><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></S>
export const IconMail = p => <S {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></S>
export const IconSparkle = p => <S {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" /></S>
export const IconInstagram = p => <S {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></S>
export const IconFacebook = p => <S {...p}><path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></S>
export const IconXSocial = p => <S {...p}><path d="M4 4l16 16M20 4l-6.5 8M4 20l6.5-8" /></S>
export const IconYoutube = p => <S {...p}><rect x="2.5" y="6" width="19" height="12" rx="3" /><path d="M10 9.5v5l4.5-2.5z" /></S>