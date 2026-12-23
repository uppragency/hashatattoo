import { NextResponse } from "next/server";
import { rpc } from "@/lib/supabase-rpc";
import { BUSINESS } from "@/lib/legal";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function notify(service: string, placement: string, idea: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Hasha Tattoo <cereri@hasha-tattoo.ro>",
        to: [process.env.NOTIFY_EMAIL || BUSINESS.email],
        subject: `Cerere nouă: ${service}`,
        html: `<p><strong>Serviciu:</strong> ${esc(service)}</p><p><strong>Zonă:</strong> ${esc(placement || "nespecificat")}</p><p><strong>Idee:</strong><br>${esc(idea).replace(/\n/g, "<br>")}</p><p>Vezi toate cererile în /admin.</p>`,
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.error("[requests] email failed", res.status);
    return res.ok;
  } catch (e) {
    console.error("[requests] email failed", e);
    return false;
  }
}

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "x";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 5) {
    console.warn("[requests] rate limit", ip);
    return NextResponse.json({ ok: false }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    console.warn("[requests] invalid json");
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (typeof b.hp === "string" && b.hp) {
    console.warn("[requests] honeypot filled, request dropped");
    return NextResponse.json({ ok: true });
  }
  const service = String(b.service ?? "").trim().slice(0, 40);
  const placement = String(b.placement ?? "").trim().slice(0, 80);
  const idea = String(b.idea ?? "").trim().slice(0, 600);
  if (!["tatuaj", "piercing", "consultație"].includes(service) || !idea) {
    console.warn("[requests] invalid payload", service);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  /* Baza de date si emailul sunt independente: daca una pica, cererea ajunge totusi la studio prin cealalta. */
  const [saved, sent] = await Promise.all([
    rpc("submit_request", { p_service: service, p_placement: placement, p_idea: idea }).then(
      () => true,
      (e) => {
        console.error("[requests] save failed", service, e);
        return false;
      },
    ),
    notify(service, placement, idea),
  ]);
  console.log("[requests]", service, "saved:", saved, "email:", sent);
  return saved || sent ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false }, { status: 502 });
}
