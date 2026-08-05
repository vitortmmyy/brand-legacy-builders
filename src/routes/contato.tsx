import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Mail, MessageCircle, Instagram, MapPin } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { contactSchema, formatWhatsapp } from "../lib/contact-schema";
import { submitContact } from "../lib/contact.functions";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — WEZZEN SPORTS™" },
      { name: "description", content: "Vamos conversar sobre o próximo passo da sua carreira. Aplique para uma sessão de diagnóstico." },
      { property: "og:title", content: "Contato — WEZZEN SPORTS™" },
      { property: "og:description", content: "Aplique para uma sessão de diagnóstico com a WEZZEN SPORTS." },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: ContatoPage,
});

const schema = contactSchema;


const FAQ = [
  { q: "Qual o tempo de resposta?", a: "Respondemos aplicações em até 24h úteis." },
  { q: "Vocês têm agenda aberta?", a: "Trabalhamos com número limitado de projetos simultâneos por trimestre." },
  { q: "Aceitam atletas internacionais?", a: "Sim, atendemos globalmente em português, inglês, espanhol e francês." },
];

function ContatoPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [errorMsg, setErrorMsg] = useState("");
  const send = useServerFn(submitContact);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[String(issue.path[0])] = issue.message;
      }
      setErrors(errs);
      setStatus("idle");
      return;
    }
    setErrors({});
    setErrorMsg("");
    setStatus("loading");
    try {
      await send({ data: parsed.data });
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setErrorMsg("Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.");
      setStatus("error");
    }
  };


  return (
    <div>
      <section className="py-32 border-b border-white/[0.06]">
        <div className="container-editorial">
          <Reveal>
            <div className="eyebrow">{"\n"}</div>
            <h1 className="mt-6 text-[clamp(36px,6vw,84px)] font-light leading-[1.02] tracking-[-0.035em] text-balance max-w-4xl">
              Vamos conversar sobre o próximo passo da sua carreira.
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              Aplicações analisadas individualmente. Se houver fit, agendamos uma sessão de diagnóstico confidencial.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-editorial grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-8">
            <Reveal>
              <div className="glass-panel p-8">
                <div className="eyebrow">CONTATO</div>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-center gap-4">
                    <Mail size={16} className="text-muted-foreground" />
                    <a href="mailto:wezzendesign@gmail.com" className="hover:text-foreground text-muted-foreground">wezzendesign@gmail.com</a>
                  </li>
                  <li className="flex items-center gap-4">
                    <MessageCircle size={16} className="text-muted-foreground" />
                    <a href="https://wa.me/5500000000000" className="hover:text-foreground text-muted-foreground">WhatsApp{"\u00a0"} -{"\u00a0"} Fale Conosco</a>
                  </li>
                  <li className="flex items-center gap-4">
                    <Instagram size={16} className="text-muted-foreground" />
                    <a href="https://instagram.com" className="hover:text-foreground text-muted-foreground">@wezzen.sports</a>
                  </li>
                  <li className="flex items-center gap-4">
                    <MapPin size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">São Paulo · Atendimento global</span>
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="glass-panel overflow-hidden aspect-[4/3] relative">
                <div className="absolute inset-0 grid place-items-center text-subtle text-xs tracking-[0.3em] uppercase">
                  Mapa · São Paulo
                </div>
                <div className="absolute inset-0" style={{
                  backgroundImage: "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.06), transparent 40%), radial-gradient(circle at 70% 60%, rgba(255,255,255,0.04), transparent 40%)",
                }} />
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal>
              <form onSubmit={onSubmit} className="glass-panel p-8 md:p-10 space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <Field name="nome" label="Nome" error={errors.nome} />
                  <Field name="email" label="E-mail" type="email" error={errors.email} />
                  <Field name="whatsapp" label="WhatsApp (com DDD)" placeholder="11 91234-5678" mask="whatsapp" error={errors.whatsapp} />
                  <Field name="esporte" label="Esporte / Modalidade" error={errors.esporte} />
                </div>
                <Field name="objetivo" label="Objetivo principal" error={errors.objetivo} />
                <Field name="mensagem" label="Mensagem" textarea error={errors.mensagem} />

                <div className="flex items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-subtle max-w-xs">Ao enviar você concorda com nossa Política de Privacidade.</p>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary disabled:opacity-60"
                  >
                    {status === "loading" ? "Enviando..." : status === "success" ? "Aplicação enviada" : "Enviar aplicação"}
                    <ArrowRight size={14} />
                  </button>
                </div>
                {status === "success" && (
                  <p className="text-sm text-muted-foreground">
                    Obrigado. Recebemos sua aplicação e retornaremos em até 48h úteis.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm text-destructive">{errorMsg}</p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-white/[0.06]">
        <div className="container-editorial grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="eyebrow">FAQ</div>
            <h2 className="mt-4 text-3xl md:text-4xl font-light tracking-[-0.03em]">Antes de enviar.</h2>
          </div>
          <div className="md:col-span-8 space-y-4">
            {FAQ.map((f) => (
              <div key={f.q} className="glass-panel p-6">
                <div className="text-lg font-medium">{f.q}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  name, label, type = "text", textarea = false, error, placeholder, mask,
}: {
  name: string; label: string; type?: string; textarea?: boolean; error?: string; placeholder?: string; mask?: "whatsapp";
}) {
  const base =
    "w-full bg-transparent border-b outline-none py-3 text-base placeholder:text-subtle transition-colors";
  const state = error
    ? " border-destructive text-destructive focus:border-destructive placeholder:text-destructive/60"
    : " border-white/10 focus:border-white/50";
  const onInput = mask === "whatsapp"
    ? (e: React.FormEvent<HTMLInputElement>) => {
        e.currentTarget.value = formatWhatsapp(e.currentTarget.value);
      }
    : undefined;
  return (
    <label className="block">
      <span className={"eyebrow" + (error ? " text-destructive" : "")}>{label}</span>
      <div className="mt-2">
        {textarea ? (
          <textarea name={name} rows={4} placeholder={placeholder} aria-invalid={!!error} className={base + state + " resize-none"} />
        ) : (
          <input name={name} type={type} placeholder={placeholder} aria-invalid={!!error} onInput={onInput} className={base + state} />
        )}
      </div>
      {error && <span className="mt-2 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
