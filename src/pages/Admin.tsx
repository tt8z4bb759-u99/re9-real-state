import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';
import {
  Plus,
  LogOut,
  ArrowLeft,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  Star,
  MapPin,
  Building2,
  Inbox,
  Loader2,
  Eye,
  BedDouble,
  Bath,
  Maximize2,
} from 'lucide-react';
import { toast } from 'sonner';
import type { Lead, Property, PropertyStatus } from '@/types/database';
import {
  supabase,
  isSupabaseConfigured,
  fetchProperties,
  updateProperty,
  deleteProperty,
  fetchLeads,
} from '@/integrations/supabase/client';
import { formatPrice, formatArea } from '@/utils/formatters';
import { BrandLogo } from '@/components/BrandLogo';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminKpiCards } from '@/components/admin/AdminKpiCards';
import { PropertyFormModal } from '@/components/admin/PropertyFormModal';
import { LeadsTable } from '@/components/admin/LeadsTable';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type StatusFilter = 'todas' | PropertyStatus;
type AdminTab = 'inventory' | 'requests';

const DEMO_SESSION_KEY = 're9_admin_demo_mode';

const STATUS_OPTIONS: { value: PropertyStatus; label: string }[] = [
  { value: 'activa', label: 'Activa' },
  { value: 'pausada', label: 'Pausada' },
  { value: 'vendida', label: 'Vendida' },
];

export function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [demoMode, setDemoMode] = useState<boolean>(() => {
    if (isSupabaseConfigured) return false;
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(DEMO_SESSION_KEY) === 'true';
  });

  const [properties, setProperties] = useState<Property[]>([]);
  const [ownerRequests, setOwnerRequests] = useState<Lead[]>([]);
  const [dataLoading, setDataLoading] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('inventory');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todas');

  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [deletingTarget, setDeletingTarget] = useState<Property | null>(null);
  const [deletingBusy, setDeletingBusy] = useState<boolean>(false);
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  // Strict session subscription when auth is configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (mounted) {
          setSession(data.session ?? null);
          setAuthLoading(false);
        }
      })
      .catch(() => {
        if (mounted) {
          setSession(null);
          setAuthLoading(false);
        }
      });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (mounted) {
          setSession(nextSession ?? null);
          setAuthLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const isAuthorized = isSupabaseConfigured ? Boolean(session) : demoMode;

  const loadDashboardData = useCallback(async () => {
    setDataLoading(true);
    try {
      const [propsData, requestsData] = await Promise.all([
        fetchProperties({ includeAll: true }),
        fetchLeads(),
      ]);
      setProperties(propsData);
      setOwnerRequests(requestsData);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo cargar la información del panel.';
      toast.error(message);
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthorized) {
      void loadDashboardData();
    }
  }, [isAuthorized, loadDashboardData]);

  const handleEnterDemoMode = () => {
    if (isSupabaseConfigured) return;
    window.sessionStorage.setItem(DEMO_SESSION_KEY, 'true');
    setDemoMode(true);
    toast.success('Modo vista previa activado.');
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
      setSession(null);
      toast.success('Sesión cerrada.');
    } else {
      window.sessionStorage.removeItem(DEMO_SESSION_KEY);
      setDemoMode(false);
      toast.success('Saliste del modo vista previa.');
    }
  };

  const handleOpenCreate = () => {
    setEditingProperty(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (property: Property) => {
    setEditingProperty(property);
    setFormOpen(true);
  };

  const handlePropertySaved = (saved: Property, isNew: boolean) => {
    setProperties((prev) =>
      isNew
        ? [saved, ...prev]
        : prev.map((item) => (item.id === saved.id ? saved : item))
    );
  };

  const handleQuickStatusChange = async (
    property: Property,
    nextStatus: PropertyStatus
  ) => {
    if (property.status === nextStatus) return;

    const previousStatus = property.status;
    setUpdatingStatusId(property.id);

    setProperties((prev) =>
      prev.map((item) =>
        item.id === property.id ? { ...item, status: nextStatus } : item
      )
    );

    try {
      const updated = await updateProperty(property.id, { status: nextStatus });
      setProperties((prev) =>
        prev.map((item) => (item.id === property.id ? updated : item))
      );
      const labelMap: Record<PropertyStatus, string> = {
        activa: 'Activa',
        pausada: 'Pausada',
        vendida: 'Vendida',
      };
      toast.success(
        `«${property.title}» marcada como ${labelMap[nextStatus]}.`
      );
    } catch (err) {
      setProperties((prev) =>
        prev.map((item) =>
          item.id === property.id ? { ...item, status: previousStatus } : item
        )
      );
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo actualizar el estatus.';
      toast.error(message);
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTarget) return;
    setDeletingBusy(true);
    try {
      await deleteProperty(deletingTarget.id);
      setProperties((prev) =>
        prev.filter((item) => item.id !== deletingTarget.id)
      );
      toast.success(`Propiedad «${deletingTarget.title}» eliminada.`);
      setDeletingTarget(null);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'No se pudo eliminar la propiedad.';
      toast.error(message);
    } finally {
      setDeletingBusy(false);
    }
  };

  const statusCounts = useMemo(() => {
    return {
      todas: properties.length,
      activa: properties.filter((p) => p.status === 'activa').length,
      pausada: properties.filter((p) => p.status === 'pausada').length,
      vendida: properties.filter((p) => p.status === 'vendida').length,
    };
  }, [properties]);

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return properties.filter((property) => {
      if (statusFilter !== 'todas' && property.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return (
        property.title.toLowerCase().includes(query) ||
        property.zone.toLowerCase().includes(query) ||
        property.operation.toLowerCase().includes(query) ||
        property.property_type.toLowerCase().includes(query) ||
        property.city.toLowerCase().includes(query)
      );
    });
  }, [properties, searchQuery, statusFilter]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center gap-3 text-[#2B2B2B]">
        <Loader2 className="h-6 w-6 animate-spin text-[#C68B2C]" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
          Verificando acceso...
        </p>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <AdminLogin
        onEnterDemoMode={
          isSupabaseConfigured ? undefined : handleEnterDemoMode
        }
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#2B2B2B]">
      {/* Sticky Pure White Header with Official RE9 BrandLogo */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-[#FFFFFF]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link to="/" className="shrink-0" aria-label="Ir al inicio">
              <BrandLogo variant="light" className="h-10 w-auto" />
            </Link>
            <div className="hidden md:block h-6 w-px bg-[#E5E7EB]" />
            <div className="hidden md:flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#666666] truncate">
                {session?.user?.email
                  ? session.user.email
                  : 'Panel Administrativo'}
              </span>
              {!isSupabaseConfigured && (
                <Badge variant="amber">
                  <Eye className="h-3 w-3" />
                  Vista Previa
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              <Link to="/">
                <ArrowLeft className="h-3.5 w-3.5" />
                Volver al sitio público
              </Link>
            </Button>

            <Button size="sm" onClick={handleOpenCreate}>
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Nueva Propiedad</span>
              <span className="sm:hidden">Nueva</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => void handleSignOut()}
              title="Cerrar sesión"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Cerrar sesión</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Heading & Refresh */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Link
              to="/"
              className="sm:hidden inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#666666] hover:text-[#C68B2C] mb-3"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver al sitio público
            </Link>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C68B2C] mb-1">
              RE9 Tres Ríos Real Estate · Culiacán
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#2B2B2B]">
              Gestión de Propiedades
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => void loadDashboardData()}
              disabled={dataLoading}
            >
              <RefreshCw
                className={cn('h-3.5 w-3.5', dataLoading && 'animate-spin')}
              />
              Actualizar
            </Button>
          </div>
        </div>

        {/* Live KPIs */}
        <AdminKpiCards properties={properties} leads={ownerRequests} />

        {/* Navigation Tabs: Inventario vs Solicitudes de Propietarios */}
        <div className="flex items-center gap-2 border-b border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => setActiveTab('inventory')}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors -mb-px',
              activeTab === 'inventory'
                ? 'border-[#C68B2C] text-[#2B2B2B]'
                : 'border-transparent text-[#666666] hover:text-[#2B2B2B]'
            )}
          >
            <Building2 className="h-4 w-4" />
            Inventario
            <span className="rounded-md bg-[#2B2B2B]/10 px-1.5 py-0.5 text-[10px] tabular-nums">
              {properties.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('requests')}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors -mb-px',
              activeTab === 'requests'
                ? 'border-[#C68B2C] text-[#2B2B2B]'
                : 'border-transparent text-[#666666] hover:text-[#2B2B2B]'
            )}
          >
            <Inbox className="h-4 w-4" />
            Solicitudes de Propietarios
            <span className="rounded-md bg-[#C68B2C]/15 text-[#9A6A1D] px-1.5 py-0.5 text-[10px] tabular-nums">
              {ownerRequests.length}
            </span>
          </button>
        </div>

        {/* Tab 1: Inventory Table */}
        {activeTab === 'inventory' ? (
          <section className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
            {/* Search & Status Filter Pills */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-4 border-b border-[#E5E7EB] bg-[#F8F9FA]">
              <div className="relative w-full lg:max-w-sm">
                <Search className="h-4 w-4 text-[#666666]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por título, zona, operación o tipo..."
                  className="pl-9 h-9 text-xs bg-[#FFFFFF]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { key: 'todas', label: 'Todas' },
                    { key: 'activa', label: 'Activa' },
                    { key: 'pausada', label: 'Pausada' },
                    { key: 'vendida', label: 'Vendida' },
                  ] as { key: StatusFilter; label: string }[]
                ).map((pill) => {
                  const active = statusFilter === pill.key;
                  return (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => setStatusFilter(pill.key)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                        active
                          ? 'border-[#C68B2C] bg-[#C68B2C] text-white'
                          : 'border-[#E5E7EB] bg-[#FFFFFF] text-[#666666] hover:border-[#C68B2C] hover:text-[#2B2B2B]'
                      )}
                    >
                      <span>{pill.label}</span>
                      <span
                        className={cn(
                          'text-[10px] tabular-nums px-1.5 py-0.5 rounded',
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F8F9FA] text-[#666666]'
                        )}
                      >
                        {statusCounts[pill.key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {dataLoading && properties.length === 0 ? (
              <div className="py-16 flex flex-col items-center justify-center gap-2 text-sm text-[#666666]">
                <Loader2 className="h-5 w-5 animate-spin text-[#C68B2C]" />
                Cargando inventario de propiedades...
              </div>
            ) : filteredProperties.length === 0 ? (
              <div className="py-16 px-6 text-center">
                <Building2 className="h-8 w-8 text-[#666666]/40 mx-auto mb-3" />
                <p className="font-heading text-lg font-bold text-[#2B2B2B]">
                  {properties.length === 0
                    ? 'Tu inventario está vacío'
                    : 'No se encontraron propiedades'}
                </p>
                <p className="text-xs text-[#666666] mt-1 mb-5">
                  {properties.length === 0
                    ? 'Publica tu primera propiedad para comenzar a gestionar el catálogo de RE9.'
                    : 'Ajusta el término de búsqueda o cambia el filtro de estatus.'}
                </p>
                {properties.length === 0 && (
                  <Button size="sm" onClick={handleOpenCreate}>
                    <Plus className="h-4 w-4" />
                    Agregar primera propiedad
                  </Button>
                )}
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="hidden lg:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                        <th className="py-3.5 px-5">Propiedad</th>
                        <th className="py-3.5 px-3">Operación / Tipo</th>
                        <th className="py-3.5 px-3">Precio</th>
                        <th className="py-3.5 px-3">Estatus</th>
                        <th className="py-3.5 px-5 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB]">
                      {filteredProperties.map((property) => {
                        const cover = property.cover_image || property.images[0];
                        const isUpdatingStatus = updatingStatusId === property.id;
                        const displayArea =
                          property.construction_area > 0
                            ? formatArea(property.construction_area)
                            : property.land_area > 0
                              ? formatArea(property.land_area)
                              : '';

                        return (
                          <tr
                            key={property.id}
                            className="hover:bg-[#F8F9FA] transition-colors align-middle"
                          >
                            {/* Cover + Title + Zone */}
                            <td className="py-4 px-5 max-w-md">
                              <div className="flex items-center gap-3.5">
                                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F8F9FA] border border-[#E5E7EB]">
                                  {cover ? (
                                    <img
                                      src={cover}
                                      alt={property.title}
                                      className="h-full w-full object-cover"
                                      loading="lazy"
                                    />
                                  ) : (
                                    <div className="h-full w-full flex items-center justify-center text-[#666666]/40">
                                      <Building2 className="h-5 w-5" />
                                    </div>
                                  )}
                                  {property.is_featured && (
                                    <span
                                      title="Propiedad Destacada"
                                      className="absolute top-1 left-1 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#C68B2C] text-white shadow-sm"
                                    >
                                      <Star className="h-3 w-3 fill-current" />
                                    </span>
                                  )}
                                </div>

                                <div className="min-w-0">
                                  <p className="font-semibold text-sm text-[#2B2B2B] truncate">
                                    {property.title}
                                  </p>
                                  <p className="text-xs text-[#666666] flex items-center gap-1 mt-0.5">
                                    <MapPin className="h-3 w-3 text-[#C68B2C] shrink-0" />
                                    <span className="truncate">
                                      {property.zone}, {property.city}
                                    </span>
                                  </p>
                                  <div className="flex items-center gap-3 mt-1.5 text-[11px] text-[#666666] tabular-nums">
                                    {property.bedrooms > 0 && (
                                      <span className="inline-flex items-center gap-1">
                                        <BedDouble className="h-3 w-3" />
                                        {property.bedrooms}
                                      </span>
                                    )}
                                    {property.bathrooms > 0 && (
                                      <span className="inline-flex items-center gap-1">
                                        <Bath className="h-3 w-3" />
                                        {property.bathrooms}
                                      </span>
                                    )}
                                    {displayArea && (
                                      <span className="inline-flex items-center gap-1">
                                        <Maximize2 className="h-3 w-3" />
                                        {displayArea}
                                      </span>
                                    )}
                                    {property.is_featured && (
                                      <span className="text-[#C68B2C] font-semibold">
                                        · Destacada
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Operation & Property Type */}
                            <td className="py-4 px-3 whitespace-nowrap">
                              <div className="flex flex-col items-start gap-1.5">
                                <Badge
                                  variant={
                                    property.operation === 'Venta'
                                      ? 'default'
                                      : 'charcoal'
                                  }
                                >
                                  {property.operation}
                                </Badge>
                                <span className="text-xs text-[#666666]">
                                  {property.property_type}
                                </span>
                              </div>
                            </td>

                            {/* Formatted Price */}
                            <td className="py-4 px-3 whitespace-nowrap">
                              <p className="text-sm font-bold text-[#2B2B2B] tabular-nums">
                                {formatPrice(property.price, property.currency)}
                              </p>
                              <p className="text-[11px] text-[#666666]">
                                {property.operation === 'Renta'
                                  ? 'Mensual'
                                  : 'Precio de lista'}
                              </p>
                            </td>

                            {/* 1-Click Status Switcher */}
                            <td className="py-4 px-3 whitespace-nowrap">
                              <div
                                role="group"
                                aria-label={`Cambiar estatus de ${property.title}`}
                                className="inline-flex rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-0.5"
                              >
                                {STATUS_OPTIONS.map((option) => {
                                  const active = property.status === option.value;
                                  return (
                                    <button
                                      key={option.value}
                                      type="button"
                                      disabled={isUpdatingStatus}
                                      onClick={() =>
                                        void handleQuickStatusChange(
                                          property,
                                          option.value
                                        )
                                      }
                                      className={cn(
                                        'px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all',
                                        active &&
                                          option.value === 'activa' &&
                                          'bg-emerald-600 text-white shadow-sm',
                                        active &&
                                          option.value === 'pausada' &&
                                          'bg-[#C68B2C] text-white shadow-sm',
                                        active &&
                                          option.value === 'vendida' &&
                                          'bg-[#2B2B2B] text-white shadow-sm',
                                        !active &&
                                          'text-[#666666] hover:text-[#2B2B2B]'
                                      )}
                                    >
                                      {option.label}
                                    </button>
                                  );
                                })}
                              </div>
                            </td>

                            {/* Clean Row Actions: Edit + Delete */}
                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleOpenEdit(property)}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  Editar
                                </Button>

                                <Button
                                  type="button"
                                  variant="outline"
                                  size="icon"
                                  title="Eliminar propiedad"
                                  className="hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                                  onClick={() => setDeletingTarget(property)}
                                >
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Cards */}
                <div className="lg:hidden divide-y divide-[#E5E7EB]">
                  {filteredProperties.map((property) => {
                    const cover = property.cover_image || property.images[0];
                    const isUpdatingStatus = updatingStatusId === property.id;

                    return (
                      <div key={property.id} className="p-4 space-y-4">
                        <div className="flex gap-3.5">
                          <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F8F9FA] border border-[#E5E7EB]">
                            {cover ? (
                              <img
                                src={cover}
                                alt={property.title}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center text-[#666666]/40">
                                <Building2 className="h-5 w-5" />
                              </div>
                            )}
                            {property.is_featured && (
                              <span className="absolute top-1 left-1 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#C68B2C] text-white">
                                <Star className="h-3 w-3 fill-current" />
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                              <Badge
                                variant={
                                  property.operation === 'Venta'
                                    ? 'default'
                                    : 'charcoal'
                                }
                              >
                                {property.operation}
                              </Badge>
                              <Badge variant="secondary">
                                {property.property_type}
                              </Badge>
                            </div>
                            <h3 className="font-semibold text-sm text-[#2B2B2B] line-clamp-2">
                              {property.title}
                            </h3>
                            <p className="text-xs text-[#666666] flex items-center gap-1 mt-0.5">
                              <MapPin className="h-3 w-3 text-[#C68B2C] shrink-0" />
                              {property.zone}, {property.city}
                            </p>
                            <p className="text-sm font-bold text-[#2B2B2B] tabular-nums mt-1">
                              {formatPrice(property.price, property.currency)}
                            </p>
                          </div>
                        </div>

                        {/* Mobile 1-Click Status Switcher */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                            Estatus
                          </span>
                          <div className="inline-flex rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] p-0.5">
                            {STATUS_OPTIONS.map((option) => {
                              const active = property.status === option.value;
                              return (
                                <button
                                  key={option.value}
                                  type="button"
                                  disabled={isUpdatingStatus}
                                  onClick={() =>
                                    void handleQuickStatusChange(
                                      property,
                                      option.value
                                    )
                                  }
                                  className={cn(
                                    'px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all',
                                    active &&
                                      option.value === 'activa' &&
                                      'bg-emerald-600 text-white',
                                    active &&
                                      option.value === 'pausada' &&
                                      'bg-[#C68B2C] text-white',
                                    active &&
                                      option.value === 'vendida' &&
                                      'bg-[#2B2B2B] text-white',
                                    !active && 'text-[#666666]'
                                  )}
                                >
                                  {option.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Mobile Action Buttons: Edit + Delete */}
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenEdit(property)}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Editar
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="text-red-700 border-red-200 hover:bg-red-50"
                            onClick={() => setDeletingTarget(property)}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Eliminar
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        ) : (
          /* Tab 2: Solicitudes de Propietarios */
          <LeadsTable leads={ownerRequests} loading={dataLoading} />
        )}
      </main>

      {/* Create / Edit Property Modal */}
      <PropertyFormModal
        open={formOpen}
        onOpenChange={setFormOpen}
        property={editingProperty}
        onSaved={handlePropertySaved}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deletingTarget)}
        onOpenChange={(open) => {
          if (!open && !deletingBusy) {
            setDeletingTarget(null);
          }
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Eliminar propiedad</DialogTitle>
            <DialogDescription>
              ¿Estás seguro de que deseas eliminar permanentemente{' '}
              <span className="font-semibold text-[#2B2B2B]">
                «{deletingTarget?.title}»
              </span>
              ? Esta acción no se puede deshacer.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="outline"
              disabled={deletingBusy}
              onClick={() => setDeletingTarget(null)}
            >
              Cancelar
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={deletingBusy}
              onClick={() => void handleConfirmDelete()}
            >
              {deletingBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Eliminando...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4" />
                  Sí, eliminar
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Admin;
