import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  AlertCircle,
  Lock,
  Mail,
  Loader2,
  ShieldCheck,
  Eye,
} from 'lucide-react';
import { toast } from 'sonner';
import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
import { BrandLogo } from '@/components/BrandLogo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AdminLoginProps {
  onEnterDemoMode?: () => void;
}

export function AdminLogin({ onEnterDemoMode }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!isSupabaseConfigured || !supabase) {
      setErrorMessage(
        'El acceso con credenciales no está activo en este momento. Utiliza el modo vista previa para explorar el panel.'
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Por favor ingresa tu correo electrónico y contraseña.');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      });

      if (error) {
        const message =
          error.message === 'Invalid login credentials'
            ? 'Credenciales incorrectas. Verifica tu correo y contraseña.'
            : error.message;
        setErrorMessage(message);
        toast.error(message);
        return;
      }

      toast.success('Sesión iniciada correctamente.');
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo iniciar sesión. Intenta nuevamente.';
      setErrorMessage(message);
      toast.error(message);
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
              Acceso exclusivo para asesores de RE9 Real Estate.
            </p>
          </div>

          <div className="h-px w-full bg-[#E5E7EB] mb-6" />

          {/* Friendly Preview Mode Notice (ONLY shown when auth connection is not configured) */}
          {!isSupabaseConfigured && (
            <div className="mb-6 rounded-xl border border-[#C68B2C]/30 bg-[#C68B2C]/5 p-4">
              <div className="flex items-start gap-3">
                <Eye className="h-4 w-4 text-[#C68B2C] mt-0.5 shrink-0" />
                <div className="space-y-2 flex-1">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#2B2B2B]">
                    Vista previa administrativa disponible
                  </p>
                  <p className="text-xs leading-relaxed text-[#666666]">
                    Explora y gestiona el inventario de propiedades y solicitudes de propietarios en modo vista previa.
                  </p>
                  {onEnterDemoMode && (
                    <Button
                      type="button"
                      size="sm"
                      className="w-full mt-1"
                      onClick={onEnterDemoMode}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Entrar en modo vista previa
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Email / Password Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Correo electrónico</Label>
              <div className="relative">
                <Mail className="h-4 w-4 text-[#666666]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  placeholder="asesor@re9realestate.mx"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitting || !isSupabaseConfigured}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin-password">Contraseña</Label>
              <div className="relative">
                <Lock className="h-4 w-4 text-[#666666]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting || !isSupabaseConfigured}
                  className="pl-10"
                  required
                />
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
              variant="charcoal"
              className="w-full h-11 text-sm"
              disabled={submitting || !isSupabaseConfigured}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verificando acceso...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Iniciar Sesión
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
