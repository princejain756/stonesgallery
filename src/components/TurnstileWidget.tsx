import { useEffect, useRef } from "react";

declare global {
  interface Window {
    turnstile?: any;
  }
}

type Props = {
  onVerify: (token: string) => void;
};

export default function TurnstileWidget({ onVerify }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const sitekey = import.meta.env.VITE_TURNSTILE_SITEKEY as string | undefined;

  useEffect(() => {
    if (!sitekey || !ref.current) return;

    const scriptId = "cf-turnstile-script";
    if (!document.getElementById(scriptId)) {
      const s = document.createElement("script");
      s.id = scriptId;
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }

    const interval = setInterval(() => {
      if (window.turnstile && ref.current) {
        window.turnstile.render(ref.current, {
          sitekey,
          callback: (token: string) => onVerify(token),
          theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
        });
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onVerify, sitekey]);

  if (!sitekey) return null;
  return <div ref={ref} className="mt-2" />;
}

