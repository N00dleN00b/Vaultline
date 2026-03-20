import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type Status = "loading" | "valid" | "already" | "invalid" | "success" | "error";

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!token) { setStatus("invalid"); return; }

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

    fetch(`${supabaseUrl}/functions/v1/handle-email-unsubscribe?token=${token}`, {
      headers: { apikey: anonKey },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.valid === false && data.reason === "already_unsubscribed") setStatus("already");
        else if (data.valid) setStatus("valid");
        else setStatus("invalid");
      })
      .catch(() => setStatus("invalid"));
  }, [token]);

  const handleConfirm = async () => {
    if (!token) return;
    try {
      const { error } = await supabase.functions.invoke("handle-email-unsubscribe", {
        body: { token },
      });
      if (error) throw error;
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-vl-navy-deep flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white/[0.04] border border-white/10 rounded-xl p-10 text-center">
        <p className="text-primary text-2xl mb-2">🛡</p>
        <h1 className="text-xl font-bold text-white mb-4">VaultLine Security</h1>

        {status === "loading" && <p className="text-white/50">Verifying…</p>}

        {status === "valid" && (
          <>
            <p className="text-white/60 mb-6 text-sm">
              Click below to unsubscribe from future emails.
            </p>
            <button
              onClick={handleConfirm}
              className="w-full h-11 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all"
            >
              Confirm Unsubscribe
            </button>
          </>
        )}

        {status === "success" && (
          <p className="text-white/60 text-sm">
            You've been unsubscribed. You will no longer receive emails from us.
          </p>
        )}

        {status === "already" && (
          <p className="text-white/60 text-sm">You are already unsubscribed.</p>
        )}

        {status === "invalid" && (
          <p className="text-destructive text-sm">
            This unsubscribe link is invalid or has expired.
          </p>
        )}

        {status === "error" && (
          <p className="text-destructive text-sm">
            Something went wrong. Please try again later.
          </p>
        )}
      </div>
    </div>
  );
}
