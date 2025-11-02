import Logo from '@/components/Logo'
import DownloadButtons from '@/components/DownloadButtons'

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-5xl w-full space-y-8">
        <header className="text-center">
          <h1 className="text-4xl md:text-6xl font-black drop-shadow-glow">LandZone</h1>
          <p className="text-brand-200/90 mt-2">Minecraft Szerver ? Modern Egyedi Log?</p>
        </header>

        <section className="glass rounded-2xl p-6 md:p-10 shadow-2xl">
          <Logo />
          <div className="mt-6 flex items-center justify-center">
            <DownloadButtons />
          </div>
        </section>

        <footer className="text-center text-sm text-brand-200/70">
          K?sz?tve: LandZone ? Egyedi, modern Minecraft hangulat.
        </footer>
      </div>
    </main>
  )
}
