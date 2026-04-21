export const metadata = {
  title: "AI Voiceover Generator | Scripturi pentru TikTok & Meta Ads",
  description:
    "Generează scripturi voice-over profesionale pentru TikTok Ads și Facebook Ads, optimizate pentru ElevenLabs. 3 variante în 10 secunde.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
