import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, Plus, X, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import type {
  Property,
  PropertyCurrency,
  PropertyInsert,
  PropertyOperation,
  PropertyStatus,
  PropertyType,
} from '@/types/database';
import {
  createProperty,
  updateProperty,
} from '@/integrations/supabase/client';
import {
  CULIACAN_ZONES,
  COMMON_AMENITIES,
  formatPrice,
} from '@/utils/formatters';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ImageManager } from '@/components/admin/ImageManager';
import { cn } from '@/lib/utils';

interface PropertyFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property: Property | null;
  onSaved: (saved: Property, isNew: boolean) => void;
}

interface FormState {
  title: string;
  description: string;
  operation: PropertyOperation;
  property_type: PropertyType;
  price: string;
  currency: PropertyCurrency;
  city: string;
  zone: string;
  bedrooms: string;
  bathrooms: string;
  half_bathrooms: string;
  land_area: string;
  construction_area: string;
  parking_spaces: string;
  amenities: string[];
  images: string[];
  cover_image: string;
  status: PropertyStatus;
  is_featured: boolean;
}

const DEFAULT_FORM_STATE: FormState = {
  title: '',
  description: '',
  operation: 'Venta',
  property_type: 'Casa',
  price: '',
  currency: 'MXN',
  city: 'Culiacán',
  zone: 'Tres Ríos',
  bedrooms: '3',
  bathrooms: '3',
  half_bathrooms: '1',
  land_area: '',
  construction_area: '',
  parking_spaces: '2',
  amenities: [],
  images: [],
  cover_image: '',
  status: 'activa',
  is_featured: false,
};

function propertyToFormState(property: Property): FormState {
  return {
    title: property.title,
    description: property.description,
    operation: property.operation,
    property_type: property.property_type,
    price: property.price ? String(property.price) : '',
    currency: property.currency,
    city: property.city || 'Culiacán',
    zone: property.zone || '',
    bedrooms: String(property.bedrooms ?? 0),
    bathrooms: String(property.bathrooms ?? 0),
    half_bathrooms: String(property.half_bathrooms ?? 0),
    land_area: property.land_area ? String(property.land_area) : '',
    construction_area: property.construction_area
      ? String(property.construction_area)
      : '',
    parking_spaces: String(property.parking_spaces ?? 0),
    amenities: Array.isArray(property.amenities) ? [...property.amenities] : [],
    images: Array.isArray(property.images) ? [...property.images] : [],
    cover_image: property.cover_image || property.images?.[0] || '',
    status: property.status,
    is_featured: Boolean(property.is_featured),
  };
}

export function PropertyFormModal({
  open,
  onOpenChange,
  property,
  onSaved,
}: PropertyFormModalProps) {
  const isEditing = Boolean(property);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM_STATE);
  const [customAmenity, setCustomAmenity] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(property ? propertyToFormState(property) : DEFAULT_FORM_STATE);
      setCustomAmenity('');
    }
  }, [open, property]);

  const updateField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((item) => item !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleAddCustomAmenity = () => {
    const trimmed = customAmenity.trim();
    if (!trimmed) return;
    if (
      form.amenities.some(
        (item) => item.toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      setCustomAmenity('');
      return;
    }
    setForm((prev) => ({
      ...prev,
      amenities: [...prev.amenities, trimmed],
    }));
    setCustomAmenity('');
  };

  const parsedPrice = Number(form.price) || 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.title.trim()) {
      toast.error('Ingresa el título de la propiedad.');
      return;
    }
    if (!form.zone.trim()) {
      toast.error('Indica la zona en Culiacán (ej. Tres Ríos, Montebello).');
      return;
    }
    if (parsedPrice <= 0) {
      toast.error('Ingresa un precio válido mayor a cero.');
      return;
    }

    const coverImage =
      form.cover_image && form.images.includes(form.cover_image)
        ? form.cover_image
        : form.images[0] || '';

    const payload: PropertyInsert = {
      title: form.title.trim(),
      description: form.description.trim(),
      operation: form.operation,
      property_type: form.property_type,
      price: parsedPrice,
      currency: form.currency,
      city: form.city.trim() || 'Culiacán',
      zone: form.zone.trim(),
      bedrooms: Math.max(0, parseInt(form.bedrooms, 10) || 0),
      bathrooms: Math.max(0, parseFloat(form.bathrooms) || 0),
      half_bathrooms: Math.max(0, parseInt(form.half_bathrooms, 10) || 0),
      land_area: Math.max(0, parseFloat(form.land_area) || 0),
      construction_area: Math.max(0, parseFloat(form.construction_area) || 0),
      parking_spaces: Math.max(0, parseInt(form.parking_spaces, 10) || 0),
      amenities: form.amenities,
      images: form.images,
      cover_image: coverImage,
      status: form.status,
      is_featured: form.is_featured,
    };

    setSaving(true);
    try {
      if (property) {
        const updated = await updateProperty(property.id, payload);
        toast.success('Propiedad actualizada correctamente.');
        onSaved(updated, false);
      } else {
        const created = await createProperty(payload);
        toast.success('Propiedad publicada en el catálogo.');
        onSaved(created, true);
      }
      onOpenChange(false);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Ocurrió un error al guardar la propiedad.';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const customAmenitiesSelected = form.amenities.filter(
    (item) => !COMMON_AMENITIES.includes(item)
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[92vh] overflow-y-auto p-0 gap-0 bg-[#FFFFFF]">
        <DialogHeader className="sticky top-0 z-10 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E5E7EB] px-6 py-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C68B2C]">
            <span>Inventario RE9 Real Estate</span>
          </div>
          <DialogTitle className="text-2xl">
            {isEditing ? 'Editar Propiedad' : 'Nueva Propiedad'}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Actualiza los datos comerciales, especificaciones técnicas y galería fotográfica.'
              : 'Completa la ficha para publicar una nueva casa, departamento, terreno o local.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="px-6 py-6 space-y-8">
          {/* Section 1: Commercial Info */}
          <section className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#C68B2C] border-b border-[#E5E7EB] pb-2">
              1. Información Comercial
            </h3>

            <div className="space-y-2">
              <Label htmlFor="prop-title">Título de la propiedad *</Label>
              <Input
                id="prop-title"
                placeholder="Ej. Residencia Contemporánea con Alberca en Tres Ríos"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Operación *</Label>
                <Select
                  value={form.operation}
                  onValueChange={(val) =>
                    updateField('operation', val as PropertyOperation)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Operación" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Venta">Venta</SelectItem>
                    <SelectItem value="Renta">Renta</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Tipo de inmueble *</Label>
                <Select
                  value={form.property_type}
                  onValueChange={(val) =>
                    updateField('property_type', val as PropertyType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Casa">Casa</SelectItem>
                    <SelectItem value="Departamento">Departamento</SelectItem>
                    <SelectItem value="Terreno">Terreno</SelectItem>
                    <SelectItem value="Local Comercial">
                      Local Comercial
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-price">Precio *</Label>
                <Input
                  id="prop-price"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="14500000"
                  value={form.price}
                  onChange={(e) => updateField('price', e.target.value)}
                  className="tabular-nums"
                  required
                />
                {parsedPrice > 0 && (
                  <p className="text-xs text-[#C68B2C] font-semibold tabular-nums">
                    {formatPrice(parsedPrice, form.currency)}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Divisa *</Label>
                <Select
                  value={form.currency}
                  onValueChange={(val) =>
                    updateField('currency', val as PropertyCurrency)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Divisa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MXN">MXN (Pesos)</SelectItem>
                    <SelectItem value="USD">USD (Dólares)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="prop-description">Descripción</Label>
              <Textarea
                id="prop-description"
                rows={4}
                placeholder="Describe la distribución, acabados, entorno y principales atractivos de la propiedad..."
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
              />
            </div>
          </section>

          {/* Section 2: Location in Culiacán */}
          <section className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#C68B2C] border-b border-[#E5E7EB] pb-2">
              2. Ubicación
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="prop-city">Ciudad</Label>
                <Input
                  id="prop-city"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Culiacán"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-zone">Zona / Colonia *</Label>
                <Input
                  id="prop-zone"
                  list="culiacan-zones-datalist"
                  value={form.zone}
                  onChange={(e) => updateField('zone', e.target.value)}
                  placeholder="Tres Ríos, Montebello, La Primavera..."
                  required
                />
                <datalist id="culiacan-zones-datalist">
                  {CULIACAN_ZONES.map((z) => (
                    <option key={z} value={z} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Quick-select Culiacán Zone Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-[#666666] mr-1">
                Zonas en Culiacán:
              </span>
              {CULIACAN_ZONES.map((zoneOption) => {
                const active = form.zone === zoneOption;
                return (
                  <button
                    key={zoneOption}
                    type="button"
                    onClick={() => updateField('zone', zoneOption)}
                    className={cn(
                      'rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors',
                      active
                        ? 'border-[#C68B2C] bg-[#C68B2C] text-white'
                        : 'border-[#E5E7EB] bg-[#F8F9FA] text-[#2B2B2B] hover:border-[#C68B2C] hover:text-[#C68B2C]'
                    )}
                  >
                    {zoneOption}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Section 3: Technical Specs */}
          <section className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#C68B2C] border-b border-[#E5E7EB] pb-2">
              3. Especificaciones Técnicas
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="space-y-2">
                <Label htmlFor="prop-bedrooms">Recámaras</Label>
                <Input
                  id="prop-bedrooms"
                  type="number"
                  min="0"
                  value={form.bedrooms}
                  onChange={(e) => updateField('bedrooms', e.target.value)}
                  className="tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-bathrooms">Baños</Label>
                <Input
                  id="prop-bathrooms"
                  type="number"
                  min="0"
                  step="0.5"
                  value={form.bathrooms}
                  onChange={(e) => updateField('bathrooms', e.target.value)}
                  className="tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-half-bath">Medios baños</Label>
                <Input
                  id="prop-half-bath"
                  type="number"
                  min="0"
                  value={form.half_bathrooms}
                  onChange={(e) => updateField('half_bathrooms', e.target.value)}
                  className="tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-land">Terreno (m²)</Label>
                <Input
                  id="prop-land"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="450"
                  value={form.land_area}
                  onChange={(e) => updateField('land_area', e.target.value)}
                  className="tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-construction">Construcción (m²)</Label>
                <Input
                  id="prop-construction"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="380"
                  value={form.construction_area}
                  onChange={(e) =>
                    updateField('construction_area', e.target.value)
                  }
                  className="tabular-nums"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="prop-parking">Estacionam.</Label>
                <Input
                  id="prop-parking"
                  type="number"
                  min="0"
                  value={form.parking_spaces}
                  onChange={(e) => updateField('parking_spaces', e.target.value)}
                  className="tabular-nums"
                />
              </div>
            </div>
          </section>

          {/* Section 4: Amenities */}
          <section className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#C68B2C] border-b border-[#E5E7EB] pb-2">
              4. Amenidades
            </h3>

            <div className="flex flex-wrap gap-2">
              {COMMON_AMENITIES.map((amenity) => {
                const selected = form.amenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className={cn(
                      'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                      selected
                        ? 'border-[#2B2B2B] bg-[#2B2B2B] text-white'
                        : 'border-[#E5E7EB] bg-[#FFFFFF] text-[#2B2B2B] hover:border-[#C68B2C]'
                    )}
                  >
                    {amenity}
                  </button>
                );
              })}

              {customAmenitiesSelected.map((amenity) => (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#C68B2C] bg-[#C68B2C]/15 px-3 py-1.5 text-xs font-semibold text-[#9A6A1D]"
                >
                  {amenity}
                  <X className="h-3 w-3" />
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 max-w-md">
              <Input
                value={customAmenity}
                onChange={(e) => setCustomAmenity(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCustomAmenity();
                  }
                }}
                placeholder="Agregar amenidad personalizada (ej. Cava, Cine privado)"
                className="h-9 text-xs"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9 shrink-0"
                onClick={handleAddCustomAmenity}
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar
              </Button>
            </div>
          </section>

          {/* Section 5: Publication Status & Switches */}
          <section className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#C68B2C] border-b border-[#E5E7EB] pb-2">
              5. Visibilidad y Estatus
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Activa Switch */}
              <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                <div className="space-y-0.5 pr-3">
                  <Label htmlFor="switch-activa" className="cursor-pointer">
                    Propiedad Activa
                  </Label>
                  <p className="text-xs text-[#666666]">
                    Visible en el catálogo público
                  </p>
                </div>
                <Switch
                  id="switch-activa"
                  checked={form.status === 'activa'}
                  onCheckedChange={(checked) =>
                    updateField('status', checked ? 'activa' : 'pausada')
                  }
                />
              </div>

              {/* Explicit Status Selector */}
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4 space-y-2">
                <Label>Estatus Comercial</Label>
                <Select
                  value={form.status}
                  onValueChange={(val) =>
                    updateField('status', val as PropertyStatus)
                  }
                >
                  <SelectTrigger className="h-9 bg-[#FFFFFF]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="activa">Activa (Publicada)</SelectItem>
                    <SelectItem value="pausada">Pausada (Oculta)</SelectItem>
                    <SelectItem value="vendida">Vendida / Cerrada</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Destacada Switch */}
              <div className="flex items-center justify-between rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] p-4">
                <div className="space-y-0.5 pr-3">
                  <Label
                    htmlFor="switch-destacada"
                    className="cursor-pointer inline-flex items-center gap-1"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#C68B2C]" />
                    Destacada
                  </Label>
                  <p className="text-xs text-[#666666]">
                    Prioridad en el catálogo
                  </p>
                </div>
                <Switch
                  id="switch-destacada"
                  checked={form.is_featured}
                  onCheckedChange={(checked) =>
                    updateField('is_featured', checked)
                  }
                />
              </div>
            </div>
          </section>

          {/* Section 6: Multimedia Manager */}
          <section className="space-y-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#C68B2C] border-b border-[#E5E7EB] pb-2">
              6. Galería Fotográfica y Portada
            </h3>

            <ImageManager
              images={form.images}
              coverImage={form.cover_image}
              onChange={(nextImages, nextCover) =>
                setForm((prev) => ({
                  ...prev,
                  images: nextImages,
                  cover_image: nextCover,
                }))
              }
              onUploadingChange={setUploadingImages}
            />
          </section>

          <DialogFooter className="sticky bottom-0 z-10 -mx-6 -mb-6 bg-[#FFFFFF]/95 backdrop-blur-sm border-t border-[#E5E7EB] px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={saving}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={saving || uploadingImages}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : uploadingImages ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Subiendo imágenes...
                </>
              ) : isEditing ? (
                'Guardar Cambios'
              ) : (
                'Publicar Propiedad'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
