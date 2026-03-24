import { Shield } from "lucide-react";

export const metadata = { title: "Privacy Policy – StackForge" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <Shield className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">Ultimo aggiornamento: marzo 2026</p>
        </div>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8 text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">1. Titolare del trattamento</h2>
          <p>
            StackForge è il titolare del trattamento dei dati personali raccolti tramite questa piattaforma.
            Per qualsiasi richiesta relativa alla privacy puoi contattarci all&apos;indirizzo:{" "}
            <a href="mailto:privacy@stackforge.dev" className="text-primary hover:underline">
              privacy@stackforge.dev
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">2. Dati raccolti</h2>
          <p>Raccogliamo i seguenti dati personali:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Nome e indirizzo email (al momento della registrazione)</li>
            <li>Dati di accesso tramite provider OAuth (GitHub, Google) se scegli questa modalità</li>
            <li>Progressi nei corsi, quiz, esercizi e progetti</li>
            <li>Dati di utilizzo della piattaforma (pagine visitate, tempo di sessione)</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">3. Finalità del trattamento</h2>
          <p>I tuoi dati vengono utilizzati per:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Gestire il tuo account e fornire i servizi della piattaforma</li>
            <li>Tracciare i tuoi progressi di apprendimento</li>
            <li>Inviarti comunicazioni di servizio (ad es. conferma email, reset password)</li>
            <li>Migliorare la piattaforma tramite analisi aggregate e anonimizzate</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">4. Base giuridica</h2>
          <p>
            Il trattamento si basa sul contratto per la fornitura del servizio (art. 6(1)(b) GDPR) e, ove
            applicabile, sul tuo consenso esplicito (art. 6(1)(a) GDPR).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">5. Conservazione dei dati</h2>
          <p>
            I tuoi dati vengono conservati per tutta la durata del tuo account e per un periodo massimo di 12
            mesi successivi alla cancellazione, salvo obblighi di legge diversi.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">6. I tuoi diritti</h2>
          <p>Ai sensi del GDPR hai il diritto di:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Accedere ai tuoi dati personali</li>
            <li>Rettificarli se inesatti</li>
            <li>Richiederne la cancellazione ("diritto all'oblio")</li>
            <li>Opporti al trattamento o richiederne la limitazione</li>
            <li>Richiedere la portabilità dei dati</li>
          </ul>
          <p>
            Per esercitare questi diritti scrivi a{" "}
            <a href="mailto:privacy@stackforge.dev" className="text-primary hover:underline">
              privacy@stackforge.dev
            </a>
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">7. Cookie</h2>
          <p>
            Utilizziamo cookie tecnici necessari al funzionamento della piattaforma (sessione, preferenze tema).
            Non utilizziamo cookie di profilazione di terze parti.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">8. Modifiche a questa policy</h2>
          <p>
            Ci riserviamo il diritto di aggiornare questa policy. Le modifiche sostanziali verranno notificate
            via email agli utenti registrati.
          </p>
        </section>
      </div>
    </div>
  );
}
