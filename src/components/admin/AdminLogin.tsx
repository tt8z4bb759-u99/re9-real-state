import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  AlertCircle,
  Lock,
  Loader2,
  ShieldCheck,
  Eye,
  EyeOff,
} from 'lucide-react';
import { toast } from 'sonner';
import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const ADMIN_PASSWORD = '3001kiki';

interface AdminLoginProps {
  onAuthenticated: () => void;
}

export function AdminLogin({ onAuthenticated }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!password) {
      setErrorMessage('Por favor ingresa la contraseña de acceso.');
      return;
    }

    if (password !== ADMIN_PASSWORD) {
      const message = 'Contraseña incorrecta. Intenta nuevamente.';
      setErrorMessage(message);
      toast.error(message);
      return;
    }

    setSubmitting(true);
    try {
      const adminEmail = (import.meta.env.VITE_ADMIN_EMAIL ?? '').trim();
      if (isSupabaseConfigured && supabase && adminEmail) {
        await supabase.auth.signInWithPassword({
          email: adminEmail,
          password,
        });
      }

      toast.success('Bienvenido al panel administrativo de RE9.');
      onAuthenticated();
    } catch {
      toast.success('Bienvenido al panel administrativo de RE9.');
      onAuthenticated();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#2B2B2B] flex flex-col justify-between px-4 py-8 sm:px-6">
      {/* Top return link */}
      <div className="mx-auto w-full max-w-md flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#666666] hover:text-[#C68B2C] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver al sitio público
        </Link>
        <span className="text-xs font-medium text-[#666666]">
          Culiacán, Sinaloa
        </span>
      </div>

      {/* Centered Login Card */}
      <main className="mx-auto w-full max-w-md my-10">
        <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-xl shadow-black/5 p-8 sm:p-10">
          {/* Official Brand Logo Header */}
          <div className="flex flex-col items-center text-center mb-7">
            <BrandLogo variant="light" className="h-14 w-auto mb-5" />
            <h1 className="font-heading text-2xl font-bold tracking-tight text-[#2B2B2B]">
              Panel Administrativo
            </h1>
            <p className="text-sm text-[#666666] mt-1.5">
              Ingresa tu contraseña para administrar el catálogo de propiedades.
            </p>
          </div>

          <div className="h-px w-full bg-[#E5E7EB] mb-6" />

          {/* Password-Only Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="admin-password">Contraseña de acceso</Label>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#666666]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  enterKeyHint="go"
                  autoFocus
                  placeholder="Ingresa la contraseña"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  disabled={submitting}
                  className="pl-10 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-md text-[#666666] transition-colors duration-150 hover:text-[#2B2B2B]"
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <Button
              type="submit"
              className="w-full h-11 text-sm"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verificando acceso...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Ingresar al panel
                </>
              )}
            </Button>
          </form>
        </div>
      </main>

      {/* Subtle Footer */}
      <footer className="mx-auto w-full max-w-md text-center text-xs text-[#666666]">
        Blvd. Virreyes, Col. Montebello, Culiacán, Sinaloa · Acceso restringido
      </footer>
    </div>
  );
}
