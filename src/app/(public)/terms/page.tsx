import { FileText } from "lucide-react";

export const metadata = { title: "Termini di Servizio – StackForge" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <FileText className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Termini di Servizio</h1>
          <p className="text-sm text-muted-foreground">Ultimo aggiornamento: marzo 2026</p>
        </div>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">1. Accettazione dei termini</h2>
          <p>
            Utilizzando StackForge accetti integralmente i presenti Termini di Servizio. Se non sei d&apos;accordo
            con uno qualsiasi dei termini, ti preghiamo di non utilizzare la piattaforma.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">2. Descrizione del servizio</h2>
          <p>
            StackForge è una piattaforma di formazione per sviluppatori web che offre corsi, esercizi, quiz e
            progetti guidati. Il servizio è disponibile in versione gratuita (Free) e a pagamento (Pro).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">3. Account utente</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Devi avere almeno 16 anni per registrarti</li>
            <li>Sei responsabile di mantenere la riservatezza delle credenziali del tuo account</li>
            <li>Non è consentita la condivisione dell&apos;account con terzi</li>
            <li>StackForge si riserva il diritto di sospendere o cancellare account che violino questi termini</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">4. Proprietà intellettuale</h2>
          <p>
            Tutti i contenuti della piattaforma (corsi, testi, codice di esempio, video, loghi) sono di proprietà
            di StackForge o dei rispettivi autori e sono protetti dal diritto d&apos;autore. È vietata la
            riproduzione, distribuzione o modifica senza autorizzazione scritta.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">5. Condotta dell&apos;utente</h2>
          <p>È vietato:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Caricare o condividere contenuti offensivi, illegali o che violino diritti di terzi</li>
            <li>Tentare di compromettere la sicurezza della piattaforma</li>
            <li>Utilizzare strumenti automatizzati per accedere o raccogliere dati dalla piattaforma</li>
            <li>Fare spam o inviare comunicazioni non richieste ad altri utenti</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">6. Pagamenti e rimborsi</h2>
          <p>
            I piani a pagamento vengono fatturati su base mensile o annuale. Puoi cancellare l&apos;abbonamento in
            qualsiasi momento; il servizio resterà attivo fino alla fine del periodo già pagato. Non sono previsti
            rimborsi per il periodo residuo, salvo diversa previsione di legge.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">7. Limitazione di responsabilità</h2>
          <p>
            StackForge non garantisce che il servizio sia privo di interruzioni o errori. In nessun caso saremo
            responsabili per danni indiretti, incidentali o consequenziali derivanti dall&apos;uso della
            piattaforma.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">8. Modifiche ai termini</h2>
          <p>
            Ci riserviamo il diritto di modificare questi termini in qualsiasi momento. Continueremo a notificare
            le modifiche significative via email. L&apos;uso continuato della piattaforma dopo le modifiche
            costituisce accettazione dei nuovi termini.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">9. Legge applicabile</h2>
          <p>
            I presenti termini sono regolati dalla legge italiana. Per qualsiasi controversia è competente il
            Foro di Milano.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">10. Contatti</h2>
          <p>
            Per qualsiasi domanda relativa a questi termini contattaci a{" "}
            <a href="mailto:legal@stackforge.dev" className="text-primary hover:underline">
              legal@stackforge.dev
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
