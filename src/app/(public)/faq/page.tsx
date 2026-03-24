import { HelpCircle, MessageSquare } from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = { title: "FAQ – StackForge" };

const faqs = [
  {
    category: "Generale",
    items: [
      {
        q: "Cos'è StackForge?",
        a: "StackForge è una piattaforma di apprendimento per sviluppatori web che vuole diventare Full Stack. Offre corsi strutturati, esercizi pratici, quiz, progetti reali, roadmap di apprendimento e certificati per dimostrare le tue competenze.",
      },
      {
        q: "StackForge è gratuito?",
        a: "Sì, puoi registrarti gratuitamente e accedere a una parte significativa dei contenuti. Alcuni corsi avanzati e funzionalità premium possono richiedere un abbonamento. Controlla la pagina dei prezzi per i dettagli aggiornati.",
      },
      {
        q: "A chi è rivolto StackForge?",
        a: "StackForge è pensato per chi vuole imparare lo sviluppo web, sia partendo da zero che migliorando competenze esistenti. Abbiamo percorsi adatti a principianti assoluti, sviluppatori intermedi e professionisti che vogliono approfondire tecnologie specifiche.",
      },
    ],
  },
  {
    category: "Corsi e Apprendimento",
    items: [
      {
        q: "Come sono strutturati i corsi?",
        a: "Ogni corso è diviso in lezioni video accompagnate da testo e codice di esempio. Al termine di ogni sezione trovi quiz di verifica e esercizi pratici. Il progresso viene salvato automaticamente così puoi riprendere da dove hai lasciato.",
      },
      {
        q: "Posso seguire i corsi al mio ritmo?",
        a: "Assolutamente sì. Non ci sono scadenze o classi da seguire in tempo reale. Puoi accedere ai contenuti quando vuoi e progredire al ritmo che ti è più comodo.",
      },
      {
        q: "I corsi vengono aggiornati?",
        a: "Sì, i nostri corsi vengono aggiornati regolarmente per riflettere le ultime versioni delle tecnologie e le best practice del settore. Se un corso viene aggiornato, riceverai una notifica.",
      },
      {
        q: "Ci sono prerequisiti per iniziare?",
        a: "I corsi di livello principiante non richiedono conoscenze pregresse. I corsi intermedi e avanzati indicano chiaramente i prerequisiti consigliati nella loro descrizione.",
      },
    ],
  },
  {
    category: "Certificati",
    items: [
      {
        q: "Come si ottengono i certificati?",
        a: "I certificati si ottengono completando tutti i moduli di un corso e superando il quiz finale con un punteggio minimo. Ogni certificato è associato a un ID univoco verificabile.",
      },
      {
        q: "I certificati StackForge sono riconosciuti dalle aziende?",
        a: "I nostri certificati sono riconoscibili come prova di competenze acquisite e possono essere condivisi su LinkedIn. Tuttavia, come per ogni certificazione online, il loro peso varia da azienda ad azienda. Il portfolio di progetti reali rimane il segnale più forte.",
      },
    ],
  },
  {
    category: "Account e Privacy",
    items: [
      {
        q: "Come posso eliminare il mio account?",
        a: "Puoi richiedere l'eliminazione del tuo account dalle Impostazioni > Account > Elimina account. I tuoi dati verranno rimossi entro 30 giorni come previsto dalla nostra Privacy Policy.",
      },
      {
        q: "Come vengono trattati i miei dati?",
        a: "I tuoi dati sono trattati nel rispetto del GDPR. Non vendiamo i tuoi dati a terzi e li usiamo esclusivamente per fornirti il servizio e migliorare la piattaforma. Leggi la nostra Privacy Policy per tutti i dettagli.",
      },
      {
        q: "Posso usare StackForge con Google o GitHub?",
        a: "Sì, puoi registrarti e accedere usando il tuo account Google o GitHub tramite OAuth. In questo caso non sarà necessario creare una password separata.",
      },
    ],
  },
  {
    category: "Supporto",
    items: [
      {
        q: "Come posso contattare il supporto?",
        a: "Puoi contattarci via email all'indirizzo support@stackforge.dev oppure aprire una discussione nel server Discord della community. Di solito rispondiamo entro 24-48 ore lavorative.",
      },
      {
        q: "Ho trovato un bug, come lo segnalo?",
        a: "Puoi segnalare bug tramite il nostro GitHub Issues oppure scrivendoci direttamente. Apprezziamo molto il feedback della community per migliorare la piattaforma.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <HelpCircle className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">FAQ</h1>
          <p className="text-muted-foreground">Domande frequenti su StackForge</p>
        </div>
      </div>

      <p className="text-muted-foreground mt-2 mb-12">
        Non trovi la risposta che cerchi?{" "}
        <Link href="/community" className="text-primary hover:underline">
          Chiedi alla community
        </Link>{" "}
        o contattaci a{" "}
        <a href="mailto:support@stackforge.dev" className="text-primary hover:underline">
          support@stackforge.dev
        </a>
      </p>

      {/* FAQ Sections */}
      <div className="space-y-10">
        {faqs.map((section) => (
          <div key={section.category}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              {section.category}
            </h2>
            <Accordion type="multiple" className="space-y-2">
              {section.items.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`${section.category}-${i}`}
                  className="border rounded-xl px-4 data-[state=open]:border-primary/50"
                >
                  <AccordionTrigger className="text-sm font-medium text-left hover:no-underline py-4">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-4">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 p-6 rounded-2xl border bg-card/50 text-center">
        <MessageSquare className="h-8 w-8 text-primary mx-auto mb-3" />
        <h3 className="font-semibold mb-2">Hai ancora dubbi?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          La community StackForge è sempre pronta ad aiutarti.
        </p>
        <Link
          href="/community"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Vai alla Community →
        </Link>
      </div>
    </div>
  );
}
