import { useRef, useState, type DragEvent } from 'react';
import {
  Upload,
  Star,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Link2,
  GripVertical,
  Image as ImageIcon,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  uploadPropertyImage,
  deletePropertyImage,
} from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface ImageManagerProps {
  images: string[];
  coverImage: string;
  onChange: (images: string[], coverImage: string) => void;
  onUploadingChange?: (isUploading: boolean) => void;
}

interface UploadingItem {
  id: string;
  name: string;
}

export function ImageManager({
  images,
  coverImage,
  onChange,
  onUploadingChange,
}: ImageManagerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragOverDropzone, setIsDragOverDropzone] = useState(false);
  const [uploadingItems, setUploadingItems] = useState<UploadingItem[]>([]);
  const [deletingUrl, setDeletingUrl] = useState<string | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const syncCover = (nextImages: string[], preferredCover: string): string => {
    if (nextImages.length === 0) return '';
    if (preferredCover && nextImages.includes(preferredCover)) {
      return preferredCover;
    }
    return nextImages[0];
  };

  const handleFilesUpload = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((file) =>
      file.type.startsWith('image/')
    );

    if (files.length === 0) {
      toast.error('Selecciona archivos de imagen válidos (JPG, PNG, WEBP).');
      return;
    }

    const batchItems: UploadingItem[] = files.map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
    }));

    setUploadingItems((prev) => [...prev, ...batchItems]);
    onUploadingChange?.(true);

    const uploadedUrls: string[] = [];
    let failedCount = 0;

    await Promise.all(
      files.map(async (file, idx) => {
        const itemId = batchItems[idx].id;
        try {
          const publicUrl = await uploadPropertyImage(file);
          uploadedUrls.push(publicUrl);
        } catch (err) {
          failedCount += 1;
          console.error('Error uploading property image:', err);
        } finally {
          setUploadingItems((prev) => prev.filter((item) => item.id !== itemId));
        }
      })
    );

    onUploadingChange?.(false);

    if (uploadedUrls.length > 0) {
      const nextImages = [...images, ...uploadedUrls];
      const nextCover = syncCover(nextImages, coverImage);
      onChange(nextImages, nextCover);
      toast.success(
        uploadedUrls.length === 1
          ? 'Imagen cargada correctamente.'
          : `${uploadedUrls.length} imágenes cargadas correctamente.`
      );
    }

    if (failedCount > 0) {
      toast.error(
        `No se ${failedCount === 1 ? 'pudo subir 1 imagen' : `pudieron subir ${failedCount} imágenes`}.`
      );
    }
  };

  const handleDropzoneDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOverDropzone(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      void handleFilesUpload(event.dataTransfer.files);
    }
  };

  const handleAddExternalUrl = () => {
    const trimmed = externalUrl.trim();
    if (!trimmed) return;

    const isValidUrl =
      /^https?:\/\/.+/i.test(trimmed) || /^data:image\/.+;base64,/i.test(trimmed);

    if (!isValidUrl) {
      toast.error('Ingresa una URL válida que inicie con https:// o http://');
      return;
    }

    if (images.includes(trimmed)) {
      toast.error('Esta imagen ya está en la galería.');
      return;
    }

    const nextImages = [...images, trimmed];
    const nextCover = syncCover(nextImages, coverImage);
    onChange(nextImages, nextCover);
    setExternalUrl('');
    toast.success('Imagen externa agregada a la galería.');
  };

  const handleSetCover = (url: string) => {
    onChange(images, url);
    toast.success('Imagen seleccionada como portada.');
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= images.length) return;
    const nextImages = [...images];
    const [moved] = nextImages.splice(index, 1);
    nextImages.splice(targetIndex, 0, moved);
    onChange(nextImages, syncCover(nextImages, coverImage));
  };

  const handleDragStartItem = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOverItem = (
    event: DragEvent<HTMLDivElement>,
    index: number
  ) => {
    event.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDropItem = (
    event: DragEvent<HTMLDivElement>,
    targetIndex: number
  ) => {
    event.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }
    const nextImages = [...images];
    const [moved] = nextImages.splice(draggedIndex, 1);
    nextImages.splice(targetIndex, 0, moved);
    onChange(nextImages, syncCover(nextImages, coverImage));
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDeleteImage = async (url: string) => {
    setDeletingUrl(url);
    try {
      await deletePropertyImage(url);
    } catch (err) {
      console.warn('Could not delete remote image asset:', err);
    } finally {
      const nextImages = images.filter((img) => img !== url);
      const nextCover = syncCover(nextImages, coverImage === url ? '' : coverImage);
      onChange(nextImages, nextCover);
      setDeletingUrl(null);
      toast.success('Imagen eliminada de la galería.');
    }
  };

  const effectiveCover = syncCover(images, coverImage);

  return (
    <div className="space-y-4">
      {/* Multi-file Drag-and-Drop Dropzone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOverDropzone(true);
        }}
        onDragLeave={() => setIsDragOverDropzone(false)}
        onDrop={handleDropzoneDrop}
        className={cn(
          'relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-7 text-center transition-all cursor-pointer',
          isDragOverDropzone
            ? 'border-[#C68B2C] bg-[#C68B2C]/10'
            : 'border-[#E5E7EB] bg-[#F8F9FA] hover:border-[#C68B2C] hover:bg-[#C68B2C]/5'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              void handleFilesUpload(e.target.files);
              e.target.value = '';
            }
          }}
        />
        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] text-[#C68B2C] shadow-sm">
          <Upload className="h-5 w-5" />
        </div>
        <p className="text-sm font-semibold text-[#2B2B2B]">
          Arrastra y suelta fotografías aquí, o haz clic para seleccionar
        </p>
        <p className="text-xs text-[#666666] mt-1">
          Carga múltiple de fotografías · JPG, PNG o WEBP
        </p>
      </div>

      {/* Per-file Uploading Indicators */}
      {uploadingItems.length > 0 && (
        <div className="rounded-lg border border-[#C68B2C]/30 bg-[#C68B2C]/5 p-3 space-y-2">
          {uploadingItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-2.5 text-xs text-[#2B2B2B]"
            >
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#C68B2C] shrink-0" />
              <span className="truncate">Subiendo {item.name}...</span>
            </div>
          ))}
        </div>
      )}

      {/* Optional External Image URL Input */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Link2 className="h-4 w-4 text-[#666666]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="url"
            value={externalUrl}
            onChange={(e) => setExternalUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddExternalUrl();
              }
            }}
            placeholder="O pega una URL externa de fotografía (https://...)"
            className="pl-9 h-9 text-xs"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 shrink-0"
          onClick={handleAddExternalUrl}
        >
          Agregar URL
        </Button>
      </div>

      {/* Gallery Grid */}
      {images.length === 0 ? (
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] py-8 px-4 text-center">
          <ImageIcon className="h-6 w-6 text-[#666666]/40 mx-auto mb-2" />
          <p className="text-xs text-[#666666]">
            Aún no hay fotografías en esta propiedad. La primera imagen cargada se asignará automáticamente como portada.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#666666]">
            <span>
              {images.length}{' '}
              {images.length === 1 ? 'fotografía' : 'fotografías'} · Arrastra las tarjetas o usa las flechas para reordenar
            </span>
            <span className="text-[#C68B2C] font-semibold">
              ★ Portada principal
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {images.map((url, index) => {
              const isCover = url === effectiveCover;
              const isDeleting = deletingUrl === url;
              return (
                <div
                  key={`${url}-${index}`}
                  draggable
                  onDragStart={() => handleDragStartItem(index)}
                  onDragOver={(e) => handleDragOverItem(e, index)}
                  onDragEnd={() => {
                    setDraggedIndex(null);
                    setDragOverIndex(null);
                  }}
                  onDrop={(e) => handleDropItem(e, index)}
                  className={cn(
                    'group relative rounded-xl border bg-[#FFFFFF] overflow-hidden transition-all',
                    isCover
                      ? 'border-[#C68B2C] ring-2 ring-[#C68B2C]/25'
                      : 'border-[#E5E7EB] hover:border-[#2B2B2B]/30',
                    dragOverIndex === index && 'ring-2 ring-[#2B2B2B] scale-[1.01]',
                    draggedIndex === index && 'opacity-50'
                  )}
                >
                  {/* Image Preview */}
                  <div className="relative aspect-[4/3] bg-[#F8F9FA] overflow-hidden">
                    <img
                      src={url}
                      alt={`Fotografía ${index + 1}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-0.5 rounded-md bg-[#1E1E1E]/80 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums cursor-grab active:cursor-grabbing">
                        <GripVertical className="h-3 w-3 opacity-75" />
                        {index + 1}
                      </span>
                      {isCover && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#C68B2C] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
                          <Star className="h-2.5 w-2.5 fill-current" />
                          Portada
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Actions Bar */}
                  <div className="flex items-center justify-between gap-1 px-2 py-1.5 bg-[#FFFFFF] border-t border-[#E5E7EB]">
                    <button
                      type="button"
                      onClick={() => handleSetCover(url)}
                      title={
                        isCover
                          ? 'Esta es la portada actual'
                          : 'Seleccionar como portada'
                      }
                      className={cn(
                        'inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors',
                        isCover
                          ? 'text-[#9A6A1D] bg-[#C68B2C]/15'
                          : 'text-[#666666] hover:bg-[#F8F9FA] hover:text-[#2B2B2B]'
                      )}
                    >
                      <Star
                        className={cn(
                          'h-3 w-3',
                          isCover && 'fill-[#C68B2C] text-[#C68B2C]'
                        )}
                      />
                      <span className="hidden sm:inline">Portada</span>
                    </button>

                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => handleMove(index, -1)}
                        disabled={index === 0}
                        title="Mover a la izquierda"
                        className="p-1 rounded-md text-[#666666] hover:bg-[#F8F9FA] hover:text-[#2B2B2B] disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(index, 1)}
                        disabled={index === images.length - 1}
                        title="Mover a la derecha"
                        className="p-1 rounded-md text-[#666666] hover:bg-[#F8F9FA] hover:text-[#2B2B2B] disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteImage(url)}
                        disabled={isDeleting}
                        title="Eliminar imagen"
                        className="p-1 rounded-md text-red-600/80 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
                      >
                        {isDeleting ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
