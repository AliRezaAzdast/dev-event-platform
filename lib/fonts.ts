import localFont from 'next/font/local'


export const martianMonoFont = localFont({
    src: [
      {
        path: '../public/fonts/Martian_Mono/MartianMono-VariableFont_wdth.ttf',  // ← relative to public/
        weight: '400',
        style: 'normal',
      },
      // add more if you have italic, light, etc.
    ],
    variable: '--font-martian-mono',   // ← this is key — creates a CSS var
    display: 'swap',
    // fallback: ['sans-serif'], // optional but good
  });

  export const schibstedGroteskFont = localFont({
    src: [
      {
        path: '../public/fonts/Schibsted_Grotesk/SchibstedGrotesk-VariableFont_wght.ttf',  // ← relative to public/
        weight: '400',
        style: 'normal',
      },
      // add more if you have italic, light, etc.
    ],
    variable: '--font-schibsted-grotesk',   // ← this is key — creates a CSS var
    display: 'swap',
    // fallback: ['sans-serif'], // optional but good
  });