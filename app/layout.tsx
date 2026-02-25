// app/layout.tsx
import localFont from 'next/font/local'
import './globals.css'

// Configuramos la fuente local
const kiaSignature = localFont({
  src: [
    {
      path: './_fonts/KiaSignatureOTFLight.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: './_fonts/KiaSignatureOTFRegular.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: './_fonts/KiaSignatureOTFBold.otf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-kia' // Definimos una variable CSS
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={kiaSignature.variable}>
      <body>{children}</body>
    </html>
  )
}