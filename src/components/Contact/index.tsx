"use client";

import { useState } from "react";
import { Mail, Send, Loader2, CheckCircle2, Clock, Globe2, MapPin } from "lucide-react";
import Highlight from "../SectionTitle/Highlight";
import type { Dictionary } from "@/i18n";
import SectionTitle from "../SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-hot-toast";

type Status = "idle" | "loading" | "success" | "error";

const LINKEDIN_URL = "https://www.linkedin.com/in/diego-torres-developer";

// Sin correo a la vista: los bots lo recogen para spam. Se contacta por el formulario o LinkedIn.
const INFO_ICONS = { location: MapPin, work: Globe2, response: Clock } as const;

export default function Contact({ t }: { t: Dictionary["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      website: formData.get("website"),
    };
    const sendEmail = async () => {
      try {
        const res = await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || t.failed);
        }
        setStatus("success");
      } catch (error) {
        setStatus("error");
        throw error; // para que el aviso muestre el error y no "enviado"
      }
    };
    toast.promise(sendEmail(), {
      loading: t.toastLoading,
      success: t.toastSuccess,
      error: (err: { message: string }) => `${t.toastError}: ${err.message}`,
    });
  }

  return (
    <section id="contact" className="flex w-full max-w-6xl flex-col gap-10">
      <SectionTitle
        icon={Mail}
        eyebrow={t.eyebrow}
        title={<Highlight text={t.title} />}
        description={t.description}
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <ul className="surface flex flex-col gap-5 p-6">
        {t.info.map((item) => {
          const Icon = INFO_ICONS[item.key as keyof typeof INFO_ICONS] ?? Mail;
          return (
            <li key={item.key} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                <Icon size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-white/50">{item.label}</span>
                <span className="block font-medium text-white">{item.value}</span>
              </span>
            </li>
          );
        })}
      </ul>

      {status === "success" ? (
        <div className="surface flex items-center gap-3 p-6 text-emerald-200">
          <CheckCircle2 size={20} />
          <p className="text-sm">
            {t.successBefore} <br />
            {t.successAfter}
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="surface flex flex-col gap-4 p-6"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm text-white/70">
                {t.name}
              </label>
              <Input
                id="name"
                name="name"
                required
                placeholder={t.namePlaceholder}
                className="rounded-xl border-white/10 bg-black/30 text-white placeholder:text-white/30 focus-visible:ring-amber-400/40"
              />
            </div>
            <div className="hidden">
              <label htmlFor="website">website</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm text-white/70">
                {t.email}
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder={t.emailPlaceholder}
                className="rounded-xl border-white/10 bg-black/30 text-white placeholder:text-white/30 focus-visible:ring-amber-400/40"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-sm text-white/70">
              {t.message}
            </label>
            <Textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder={t.messagePlaceholder}
              className="resize-none rounded-xl border-white/10 bg-black/30 text-white placeholder:text-white/30 focus-visible:ring-amber-400/40"
            />
          </div>

          {status === "error" && (
            <p className="text-xs text-red-400">
              {t.errorBefore}
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="underline">
                LinkedIn
              </a>
              {t.errorAfter}
            </p>
          )}

          <Button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 h-11 w-fit gap-2 rounded-xl bg-brand px-6 font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:brightness-110"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                {t.sending}
              </>
            ) : (
              <>
                <Send size={16} />
                {t.send}
              </>
            )}
          </Button>
        </form>
      )}
      </div>
    </section>
  );
}
