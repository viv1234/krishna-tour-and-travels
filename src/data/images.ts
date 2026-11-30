/** Builds an optimised Unsplash image URL (auto WebP/AVIF, cropped to width). */
export const unsplash = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`

export const images = {
  heroTaj: '1524492412937-b28074a5d7da',
  agra: '1564507592333-c60657eea523',
  tajArch: '1548013146-72479768bada',
  jaipur: '1477587458883-47145ed94245',
  delhi: '1587474260584-136574528ed5',
  manali: '1626621341517-bbf3d9990a23',
  himalaya: '1571401835393-8c5f35328320',
  mountainsClouds: '1506905925346-21bda4d32df4',
  mountainsForest: '1605649487212-47bdab064df7',
  kedarnath: '1612438214708-f428a707dd4e',
  openRoad: '1469854523086-cc02fe5d8800',
  carInterior: '1600320254374-ce2d293c324e',
  suvRoad: '1533473359331-0135ef1b58bf',
  suvSnow: '1519641471654-76ce0107ad1b',
  hatchback: '1549317661-bd32c8ce0db2',
  van: '1464219789935-c2d9d9aba644',
  coach: '1544620347-c4fd4a3d5957',
  airplane: '1529074963764-98f45c47344b',
  wedding: '1519741497674-611481863552',
  office: '1497366216548-37526070297c',
  friendsSunset: '1511895426328-dc8714191300',
  traveller: '1527631746610-bca00a040d60',
  mapPlanning: '1488646953014-85cb44e25828',
} as const
