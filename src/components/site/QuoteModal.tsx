import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  X, ShieldCheck, Heart, Home, Umbrella, HandHeart, HelpCircle,
  ArrowLeft, ArrowRight, Check, Phone, Mail, MessageSquare, Clock,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { submitQuoteRequest } from "@/lib/leads.functions";
import { sendLeadToPhp } from "@/lib/php-api";

const schema = z.object({
  insurance_type: z.string().min(2),
  full_name: z.string().trim().min(2, "Nom requis").max(120),
  email: z.string().trim().email("Email invalide"),
  phone: z.string().trim().min(6, "Téléphone requis").max(32),
  age: z.string().optional(),
  city: z.string().trim().max(80).optional(),
  postal_code: z
    .string()
    .trim()
    .max(5)
    .optional()
    .refine((v) => !v || /^[0-9]{4,5}$/.test(v), "Code postal invalide"),
  age_bracket: z.string().optional(),
  family_status: z.string().optional(),
  current_insurer: z.string().trim().max(80).optional(),
  budget_max: z.string().optional(),
  preferred_contact: z.enum(["phone", "email", "sms", "whatsapp"]).optional(),
  preferred_time: z.string().optional(),
  coverage_priorities: z.array(z.string()).optional(),
  message: z.string().trim().max(2000).optional(),
  gdpr_consent: z.literal(true, {
    errorMap: () => ({ message: "Veuillez accepter pour continuer" }),
  }),
  marketing_consent: z.boolean().optional(),
});
type FormVals = z.infer<typeof schema>;

const INSURANCE_TYPES = [
  { value: "Mutuelle santé senior", label: "Mutuelle santé", icon: Heart },
  { value: "Assurance emprunteur", label: "Emprunteur", icon: Home },
  { value: "Prévoyance & obsèques", label: "Prévoyance", icon: Umbrella },
  { value: "Assurance dépendance", label: "Dépendance", icon: HandHeart },
  { value: "Autre", label: "Autre besoin", icon: HelpCircle },
];

const AGE_BRACKETS = [
  "- de 55 ans", "55 - 59 ans", "60 - 64 ans", "65 - 69 ans",
  "70 - 74 ans", "75 - 79 ans", "80 ans et +",
];

const FAMILY = ["Célibataire", "En couple", "Marié(e) / Pacsé(e)", "Veuf(ve)"];

const PRIORITIES = [
  "Hospitalisation", "Optique", "Dentaire",
  "Audioprothèse", "Médecines douces", "Spécialistes",
];

const CONTACT = [
  { value: "phone", label: "Appel", icon: Phone },
  { value: "sms", label: "SMS", icon: MessageSquare },
  { value: "email", label: "Email", icon: Mail },
  { value: "whatsapp", label: "WhatsApp", icon: MessageSquare },
];

const TIMES = ["Matin (9h - 12h)", "Midi (12h - 14h)", "Après-midi (14h - 18h)", "Soir (18h - 20h)"];

const STEP_TITLES = ["Votre profil", "Vos besoins", "Vos coordonnées"];

export function QuoteModal({
  open,
  onOpenChange,
  defaultType = "Mutuelle santé senior",
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  defaultType?: string;
}) {
  const submit = useServerFn(submitQuoteRequest);
  const navigate = useNavigate();
  const [step, setStep] = React.useState(0);
  const [communes, setCommunes] = React.useState<Array<{ code: string; nom: string; codesPostaux: string[] }>>([]);
  const recoveredRef = React.useRef(false);
  const stepHeadingRef = React.useRef<HTMLHeadingElement>(null);

  // Move focus to the current step's heading on step change so screen-reader
  // and keyboard users land at the start of the new content.
  React.useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => stepHeadingRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [step, open]);
  const {
    register, handleSubmit, reset, watch, setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormVals>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: { insurance_type: defaultType, coverage_priorities: [], gdpr_consent: false as unknown as true, marketing_consent: true },
  });

  React.useEffect(() => {
    if (open) {
      setStep(0);
      reset({ insurance_type: defaultType, coverage_priorities: [], gdpr_consent: false as unknown as true, marketing_consent: true });
    }
  }, [open, defaultType, reset]);

  React.useEffect(() => {
    if (open) recoveredRef.current = false;
  }, [open]);

  const watchedPostal = watch("postal_code");

  // Postal code autocomplete via the free French government geo API
  React.useEffect(() => {
    const code = (watchedPostal ?? "").trim();
    if (!/^[0-9]{5}$/.test(code)) {
      setCommunes([]);
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://geo.api.gouv.fr/communes?codePostal=${code}&fields=nom,code,codesPostaux&format=json`,
          { signal: ctrl.signal },
        );
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data)) {
          setCommunes(data);
          if (data.length === 1) {
            setValue("city", data[0].nom);
            setCommunes([]);
          }
        }
      } catch {
        /* ignore network/abort */
      }
    }, 250);
    return () => {
      ctrl.abort();
      clearTimeout(t);
    };
  }, [watchedPostal, setValue]);

  // Exit-intent recovery: on mobile, re-open the wizard once if the user tries
  // to leave (back navigation / tab hidden) while mid-form.
  React.useEffect(() => {
    if (!open) return;
    const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches;
    if (!isMobile) return;

    history.pushState({ quoteModal: true }, "");
    const onPopState = () => {
      if (recoveredRef.current) return;
      recoveredRef.current = true;
      history.pushState({ quoteModal: true }, "");
      onOpenChange(true);
      toast("Ne partez pas si vite ! Terminez votre devis en 1 minute.");
    };
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, [open, onOpenChange]);



  const selectedType = watch("insurance_type");
  const selectedAge = watch("age_bracket");
  const selectedFamily = watch("family_status");
  const selectedPriorities = watch("coverage_priorities") ?? [];
  const selectedContact = watch("preferred_contact");
  const selectedTime = watch("preferred_time");

  const togglePriority = (c: string) => {
    const set = new Set(selectedPriorities);
    set.has(c) ? set.delete(c) : set.add(c);
    setValue("coverage_priorities", Array.from(set));
  };

  const goNext = async () => {
    if (step === 0 && !selectedType) {
      setValue("insurance_type", defaultType);
    }
    setStep((s) => Math.min(s + 1, 2));
  };
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: FormVals) => {
    try {
      const ageNum = data.age && data.age.trim() !== "" ? Number(data.age) : undefined;
      const budgetNum = data.budget_max && data.budget_max.trim() !== "" ? Number(data.budget_max) : undefined;
      const source_page = typeof window !== "undefined" ? window.location.pathname : undefined;
      const referrer = typeof document !== "undefined" ? document.referrer || undefined : undefined;
      const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
      const payload = {
        ...data,
        age: Number.isFinite(ageNum) ? (ageNum as number) : undefined,
        budget_max: Number.isFinite(budgetNum) ? (budgetNum as number) : undefined,
        source_page,
        referrer,
        utm_source: params?.get("utm_source") || undefined,
        utm_medium: params?.get("utm_medium") || undefined,
        utm_campaign: params?.get("utm_campaign") || undefined,
      };
      const res = await submit({ data: payload });
      const phpResult = await sendLeadToPhp({
        full_name: data.full_name,
        phone: data.phone,
        email: data.email,
        age: Number.isFinite(ageNum) ? (ageNum as number) : undefined,
        marital_status: data.family_status,
        city: data.city,
        postal_code: data.postal_code,
        insurance_type: data.insurance_type,
        current_insurer: data.current_insurer,
        budget_max: Number.isFinite(budgetNum) ? (budgetNum as number) : undefined,
        preferred_contact: data.preferred_contact,
        preferred_time: data.preferred_time,
        coverage_priorities: data.coverage_priorities,
        message: data.message,
        source_page,
        referrer,
        utm_source: params?.get("utm_source") || undefined,
        utm_medium: params?.get("utm_medium") || undefined,
        utm_campaign: params?.get("utm_campaign") || undefined,
      });
      if (res?.ok && phpResult.success) {
        toast.success("Merci pour votre soumission. Votre demande a bien été reçue.");
        onOpenChange(false);
        reset();
        if (typeof window !== "undefined") {
          if (typeof navigate === 'function') {
            // attempt SPA navigation first
            navigate('/thankyou');
            // ensure navigation happens in cases where router prevents it
            setTimeout(() => { if (window.location.pathname !== '/thankyou') window.location.assign('/thankyou'); }, 250);
          } else {
            window.location.assign('/thankyou');
          }
        }
      } else if (res?.ok) {
        toast.error(phpResult.error ?? "Le lead a été enregistré localement, mais l'envoi vers l'admin a échoué.");
      } else {
        toast.error(res?.error ?? "Une erreur est survenue.");
      }
    } catch {
      toast.error("Erreur réseau. Merci de réessayer.");
    }
  };

  const progress = ((step + 1) / 3) * 100;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-navy/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby="quote-modal-desc"
          className="fixed inset-x-0 bottom-0 z-[101] w-full rounded-t-3xl bg-background p-5 shadow-elegant max-h-[94vh] overflow-y-auto sm:left-1/2 sm:top-1/2 sm:inset-x-auto sm:bottom-auto sm:w-[95vw] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:p-8 sm:max-h-[92vh]"
        >
          <Dialog.Title className="sr-only">Demander un devis gratuit</Dialog.Title>
          <Dialog.Description id="quote-modal-desc" className="sr-only">
            Formulaire en 3 étapes pour recevoir un devis d'assurance gratuit. Utilisez les boutons Continuer et Retour pour naviguer entre les étapes.
          </Dialog.Description>
          <button
            onClick={() => onOpenChange(false)}
            aria-label="Fermer la fenêtre de devis"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold leading-tight sm:text-xl">Devis gratuit en 2 minutes</h2>
              <p className="text-sm text-muted-foreground">Un conseiller vous rappelle sous 24h.</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
              <h3
                ref={stepHeadingRef}
                tabIndex={-1}
                aria-live="polite"
                className="outline-none"
              >
                Étape {step + 1} sur 3 · {STEP_TITLES[step]}
              </h3>
              <span aria-hidden="true">{Math.round(progress)}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={step + 1}
              aria-valuemin={1}
              aria-valuemax={3}
              aria-valuetext={`Étape ${step + 1} sur 3 : ${STEP_TITLES[step]}`}
              className="h-2 w-full overflow-hidden rounded-full bg-muted"
            >
              <div className="h-full rounded-full bg-gradient-primary transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>


          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* keep values mounted across steps */}
            <input type="hidden" {...register("insurance_type")} />

            {/* STEP 1 — Profile */}
            <div className={step === 0 ? "space-y-5" : "hidden"}>
              <div>
                <p id="grp-type" className="mb-2 text-sm font-semibold">Quel type d'assurance recherchez-vous ?</p>
                <div role="group" aria-labelledby="grp-type" className="grid grid-cols-2 gap-2.5">
                  {INSURANCE_TYPES.map((t) => {
                    const Icon = t.icon;
                    const active = selectedType === t.value;
                    return (
                      <button
                        type="button"
                        key={t.value}
                        aria-pressed={active}
                        onClick={() => setValue("insurance_type", t.value)}
                        className={`flex items-center gap-2.5 rounded-2xl border-2 p-3 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active ? "border-primary bg-primary/5 text-primary" : "border-input hover:border-primary/40"
                        }`}
                      >
                        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${active ? "bg-gradient-primary text-primary-foreground" : "bg-muted text-foreground/70"}`}>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p id="grp-age" className="mb-2 text-sm font-semibold">Votre tranche d'âge <span className="font-normal text-muted-foreground">(optionnel)</span></p>
                <div role="group" aria-labelledby="grp-age" className="flex flex-wrap gap-2">
                  {AGE_BRACKETS.map((a) => {
                    const active = selectedAge === a;
                    return (
                      <button
                        type="button"
                        key={a}
                        aria-pressed={active}
                        onClick={() => setValue("age_bracket", active ? "" : a)}
                        className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active ? "border-primary bg-primary/5 text-primary" : "border-input hover:border-primary/40"
                        }`}
                      >
                        {a}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>


            {/* STEP 2 — Needs */}
            <div className={step === 1 ? "space-y-5" : "hidden"}>
              <div>
                <p id="grp-priorities" className="mb-2 text-sm font-semibold">Vos priorités de couverture <span className="font-normal text-muted-foreground">(plusieurs choix)</span></p>
                <div role="group" aria-labelledby="grp-priorities" className="flex flex-wrap gap-2">
                  {PRIORITIES.map((c) => {
                    const active = selectedPriorities.includes(c);
                    return (
                      <button
                        type="button"
                        key={c}
                        aria-pressed={active}
                        onClick={() => togglePriority(c)}
                        className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active ? "border-primary bg-primary/5 text-primary" : "border-input hover:border-primary/40"
                        }`}
                      >
                        {active && <Check className="h-4 w-4" aria-hidden="true" />}
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p id="grp-family" className="mb-2 text-sm font-semibold">Votre situation <span className="font-normal text-muted-foreground">(optionnel)</span></p>
                <div role="group" aria-labelledby="grp-family" className="flex flex-wrap gap-2">
                  {FAMILY.map((f) => {
                    const active = selectedFamily === f;
                    return (
                      <button
                        type="button"
                        key={f}
                        aria-pressed={active}
                        onClick={() => setValue("family_status", active ? "" : f)}
                        className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active ? "border-primary bg-primary/5 text-primary" : "border-input hover:border-primary/40"
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>
              </div>


              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Input
                    placeholder="Code postal"
                    aria-label="Code postal"
                    aria-invalid={!!errors.postal_code}
                    aria-describedby={errors.postal_code ? "postal-error" : undefined}
                    aria-autocomplete="list"
                    aria-expanded={communes.length > 0}
                    aria-controls="postal-suggestions"
                    role="combobox"
                    inputMode="numeric"
                    maxLength={5}
                    autoComplete="postal-code"
                    value={watch("postal_code") ?? ""}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "").slice(0, 5);
                      setValue("postal_code", v, { shouldValidate: true });
                    }}
                  />
                  {communes.length > 0 && (
                    <ul
                      id="postal-suggestions"
                      role="listbox"
                      aria-label="Communes correspondantes"
                      className="absolute z-10 mt-1 max-h-44 w-full overflow-y-auto rounded-xl border border-input bg-popover shadow-elegant"
                    >
                      {communes.map((c) => (
                        <li key={c.code} role="option" aria-selected={false}>
                          <button
                            type="button"
                            onClick={() => {
                              setValue("city", c.nom);
                              setValue("postal_code", c.codesPostaux[0] ?? watch("postal_code"), { shouldValidate: true });
                              setCommunes([]);
                            }}
                            className="block w-full px-3 py-2 text-left text-sm hover:bg-accent focus-visible:outline-none focus-visible:bg-accent"
                          >
                            {c.nom}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <Input placeholder="Ville" aria-label="Ville" autoComplete="address-level2" {...register("city")} />
                <Input placeholder="Mutuelle actuelle" aria-label="Mutuelle actuelle" {...register("current_insurer")} />
                <Input placeholder="Budget max / mois (€)" aria-label="Budget maximum par mois en euros" type="number" min={0} {...register("budget_max")} />
              </div>
              {errors.postal_code && <p id="postal-error" role="alert" className="text-xs text-destructive">{errors.postal_code.message as string}</p>}
            </div>


            {/* STEP 3 — Contact */}
            <div className={step === 2 ? "space-y-3" : "hidden"}>
              <p className="text-sm font-semibold">Où pouvons-nous vous envoyer votre devis ?</p>
              <Input placeholder="Nom complet *" aria-label="Nom complet (obligatoire)" autoComplete="name" {...register("full_name")} aria-invalid={!!errors.full_name} aria-describedby={errors.full_name ? "err-name" : undefined} />
              {errors.full_name && <p id="err-name" role="alert" className="-mt-1 text-xs text-destructive">{errors.full_name.message as string}</p>}
              <Input placeholder="Téléphone *" aria-label="Téléphone (obligatoire)" type="tel" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-phone" : undefined} />
              {errors.phone && <p id="err-phone" role="alert" className="-mt-1 text-xs text-destructive">{errors.phone.message as string}</p>}
              <Input placeholder="Email *" aria-label="Email (obligatoire)" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
              {errors.email && <p id="err-email" role="alert" className="-mt-1 text-xs text-destructive">{errors.email.message as string}</p>}

              <div>
                <p id="grp-contact" className="mb-2 text-xs font-medium text-foreground/70">Comment préférez-vous être contacté(e) ?</p>
                <div role="group" aria-labelledby="grp-contact" className="grid grid-cols-4 gap-2">
                  {CONTACT.map((c) => {
                    const Icon = c.icon;
                    const active = selectedContact === c.value;
                    return (
                      <button
                        type="button"
                        key={c.value}
                        aria-pressed={active}
                        onClick={() => setValue("preferred_contact", active ? undefined : (c.value as FormVals["preferred_contact"]))}
                        className={`flex flex-col items-center gap-1 rounded-xl border-2 px-1 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active ? "border-primary bg-primary/5 text-primary" : "border-input hover:border-primary/40"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p id="grp-time" className="mb-2 flex items-center gap-1.5 text-xs font-medium text-foreground/70"><Clock className="h-3.5 w-3.5" aria-hidden="true" /> Créneau préféré</p>
                <div role="group" aria-labelledby="grp-time" className="flex flex-wrap gap-2">
                  {TIMES.map((t) => {
                    const active = selectedTime === t;
                    return (
                      <button
                        type="button"
                        key={t}
                        aria-pressed={active}
                        onClick={() => setValue("preferred_time", active ? "" : t)}
                        className={`rounded-full border-2 px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active ? "border-primary bg-primary/5 text-primary" : "border-input hover:border-primary/40"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Textarea placeholder="Un message ? (optionnel)" aria-label="Votre message (optionnel)" rows={2} {...register("message")} />

              <label className="flex items-start gap-2 text-xs text-foreground/80">
                <input type="checkbox" {...register("gdpr_consent")} aria-invalid={!!errors.gdpr_consent} aria-describedby={errors.gdpr_consent ? "err-gdpr" : undefined} className="mt-0.5 h-4 w-4 rounded border-input" />
                <span>
                  J'accepte d'être recontacté(e) et que mes données soient traitées pour
                  ma demande de devis, conformément à la politique de confidentialité. *
                </span>
              </label>
              {errors.gdpr_consent && (
                <p id="err-gdpr" role="alert" className="text-xs text-destructive">{errors.gdpr_consent.message as string}</p>
              )}
              <label className="flex items-start gap-2 text-xs text-foreground/70">
                <input type="checkbox" {...register("marketing_consent")} className="mt-0.5 h-4 w-4 rounded border-input" />
                <span>Je souhaite recevoir des conseils et offres adaptés par email.</span>
              </label>

            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3 pt-1">
              {step > 0 && (
                <Button type="button" variant="outline" size="lg" onClick={goBack} className="shrink-0" aria-label="Revenir à l'étape précédente">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour
                </Button>
              )}
              {step < 2 ? (
                <Button type="button" variant="premium" size="lg" onClick={goNext} className="flex-1" aria-label="Passer à l'étape suivante">
                  Continuer <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : (
                <Button type="submit" variant="premium" size="lg" className="flex-1" disabled={isSubmitting}>
                  {isSubmitting ? "Envoi…" : "Recevoir mon devis gratuit"}
                </Button>
              )}
            </div>

            <p className="text-center text-xs text-muted-foreground">
              🔒 Données 100% confidentielles · Sans engagement
            </p>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

// React context for global access
const QuoteCtx = React.createContext<{ open: (t?: string) => void } | null>(null);
export const useQuote = () => {
  const c = React.useContext(QuoteCtx);
  if (!c) throw new Error("useQuote must be inside QuoteProvider");
  return c;
};

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [type, setType] = React.useState("Mutuelle santé senior");
  return (
    <QuoteCtx.Provider value={{ open: (t) => { if (t) setType(t); setOpen(true); } }}>
      {children}
      <QuoteModal open={open} onOpenChange={setOpen} defaultType={type} />
    </QuoteCtx.Provider>
  );
}
