import espacoImage from '@/assets/espaco.png';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { PERMISSION_ESPACOS_ATUALIZAR } from '@/constants/permissions';
import { useTranslation } from '@/i18n';
import { hasPermission } from '@/lib/auth';
import { resolveStorageUrl } from '@/lib/storage-url';
import { cn } from '@/lib/utils';
import { getAndarLabelByValue } from '@/lib/utils/andars/AndarOptions';
import type { Espaco, User } from '@/types';
import { Link, router } from '@inertiajs/react';
import { Building2, CalendarCheck, ChevronRight, Edit, Heart, Layers, MapPin, Trash2, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

declare function route(name: string, params?: unknown): string;

interface CardEspacoProps {
    espaco: Espaco;
    user: User | null;
    isGerenciarEspacos?: boolean;
    handleSolicitarReserva?: (espacoId: string) => void;
    handleEditarEspaco?: (espacoId: string) => void;
    handleExcluirEspaco?: (espacoId: string) => void;
    showFavoritar?: boolean;
    semanaDestino?: string;
    turnoDestino?: string;
    capacidadeDestino?: string;
    compactOnMobile?: boolean;
}

export default function EspacoCard({
    espaco,
    user,
    isGerenciarEspacos,
    handleSolicitarReserva,
    handleEditarEspaco,
    handleExcluirEspaco,
    showFavoritar = true,
    semanaDestino,
    turnoDestino,
    capacidadeDestino,
    compactOnMobile = false,
}: CardEspacoProps) {
    const { t } = useTranslation();
    const [isFavorited, setIsFavorited] = useState<boolean>(espaco.is_favorited_by_user ?? false);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        setIsFavorited(espaco.is_favorited_by_user ?? false);
    }, [espaco.is_favorited_by_user]);

    const modulo = espaco.andar?.modulo?.nome;
    const andarLabel = espaco.andar?.nome ? getAndarLabelByValue(espaco.andar.nome) : undefined;
    const unidadeSigla = espaco.andar?.modulo?.unidade?.sigla ?? espaco.andar?.modulo?.unidade?.nome ?? 'UESB';

    const handleFavoritarEspaco = (e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        setProcessing(true);
        if (isFavorited) {
            router.delete(route('espacos.desfavoritar', espaco.id), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setIsFavorited(false);
                },
                onError: () => {
                    setIsFavorited(true);
                },
                onFinish: () => {
                    setProcessing(false);
                },
            });
        } else {
            router.post(
                route('espacos.favoritar', espaco.id),
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => {
                        setIsFavorited(true);
                    },
                    onError: () => {
                        setIsFavorited(false);
                    },
                    onFinish: () => {
                        setProcessing(false);
                    },
                },
            );
        }
    };

    const imageSources =
        espaco.imagens && espaco.imagens.length > 0
            ? espaco.imagens.map((img) => resolveStorageUrl(img) ?? espacoImage)
            : [resolveStorageUrl(espaco.main_image_index) ?? espacoImage];

    const isModoGerenciamento = Boolean(isGerenciarEspacos) && hasPermission(user, PERMISSION_ESPACOS_ATUALIZAR);
    const isClicavel = !isModoGerenciamento;

    const queryParams = new URLSearchParams();
    if (semanaDestino) queryParams.set('semana', semanaDestino);
    if (turnoDestino) queryParams.set('turno', turnoDestino);
    if (capacidadeDestino) queryParams.set('capacidade', capacidadeDestino);
    const queryString = queryParams.toString();
    const urlAgenda = queryString ? `/espacos/${String(espaco.id)}?${queryString}` : `/espacos/${String(espaco.id)}`;

    const handleCardClick = () => {
        if (isClicavel) {
            if (handleSolicitarReserva) {
                handleSolicitarReserva(String(espaco.id));
            } else {
                router.get(urlAgenda);
            }
        }
    };

    const horariosLivres = espaco.horarios_livres;
    const isCompactMobileActive = compactOnMobile && !isModoGerenciamento;

    return (
        <Card
            onClick={handleCardClick}
            data-compact-mobile={isCompactMobileActive ? 'true' : undefined}
            className={cn(
                'group border-border/80 bg-card flex flex-col overflow-hidden rounded-2xl border transition-all duration-300',
                isClicavel && 'hover:border-primary/40 cursor-pointer hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]',
            )}
        >
            {/* Carousel & Media Container */}
            <div
                className={cn('bg-muted relative overflow-hidden', isCompactMobileActive && 'hidden sm:block')}
                onClick={(e) => {
                    e.stopPropagation();
                }}
            >
                <AspectRatio ratio={16 / 9}>
                    <Carousel className="h-full w-full">
                        <CarouselContent className="ml-0 h-full">
                            {imageSources.map((src, index) => (
                                <CarouselItem key={index} className="h-full pl-0">
                                    <img
                                        src={src}
                                        alt={t('espacos.card.foto_alt', { numero: String(index + 1), nome: espaco.nome })}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                        decoding="async"
                                        fetchPriority={index > 0 ? 'low' : undefined}
                                        onError={(e) => {
                                            e.currentTarget.src = espacoImage;
                                        }}
                                    />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        {imageSources.length > 1 && (
                            <>
                                <CarouselPrevious className="bg-background/80 absolute top-1/2 left-3 -translate-y-1/2 backdrop-blur-xs" />
                                <CarouselNext className="bg-background/80 absolute top-1/2 right-3 -translate-y-1/2 backdrop-blur-xs" />
                            </>
                        )}
                    </Carousel>
                </AspectRatio>

                <div className="absolute top-3 left-3 z-10">
                    <Badge variant="secondary" className="bg-background/85 text-xs font-medium shadow-sm backdrop-blur-md">
                        <Building2 className="mr-1 h-3 w-3" />
                        {unidadeSigla}
                    </Badge>
                </div>

                {showFavoritar && (
                    <button
                        type="button"
                        onClick={handleFavoritarEspaco}
                        disabled={processing}
                        title={isFavorited ? t('espacos.card.desfavoritar') : t('espacos.card.favorito')}
                        aria-label={isFavorited ? t('espacos.card.desfavoritar') : t('espacos.card.favorito')}
                        className={cn(
                            'absolute top-2.5 right-2.5 z-10 flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-full',
                            'bg-background/85 hover:bg-background shadow-sm backdrop-blur-md transition-transform active:scale-90',
                            isFavorited ? 'text-destructive-accent' : 'text-foreground hover:text-destructive-accent',
                            processing && 'cursor-not-allowed opacity-70',
                        )}
                    >
                        <Heart className={cn('h-5 w-5 transition-colors', isFavorited && 'fill-current')} />
                    </button>
                )}
            </div>

            {/* Informações Principais */}
            <CardHeader
                className={cn(
                    'p-4 pb-2',
                    isCompactMobileActive && 'flex-row items-center gap-3 space-y-0 p-3 pb-2 sm:flex-col sm:items-stretch sm:gap-1.5 sm:p-4 sm:pb-2',
                )}
            >
                {isCompactMobileActive && (
                    <div className="bg-muted relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:hidden">
                        <img
                            src={imageSources[0]}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full object-cover"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                                e.currentTarget.src = espacoImage;
                            }}
                        />
                    </div>
                )}

                <div className="min-w-0 flex-1 space-y-1">
                    <CardTitle className="text-foreground truncate text-base font-semibold tracking-tight" title={espaco.nome}>
                        {espaco.nome}
                    </CardTitle>
                    <div className="text-muted-foreground flex items-center gap-1.5 truncate text-xs">
                        <MapPin className="text-muted-foreground/80 h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">
                            {modulo ? `${modulo} • ${andarLabel ?? t('espacos.card.terreo')}` : t('common.status.unknown')}
                        </span>
                    </div>
                </div>
            </CardHeader>

            <CardContent className={cn('flex-grow space-y-2.5 px-4 py-2', isCompactMobileActive && 'px-3 py-1.5 sm:px-4 sm:py-2')}>
                {espaco.descricao ? (
                    <p
                        className={cn(
                            'text-muted-foreground line-clamp-2 text-xs leading-relaxed',
                            isCompactMobileActive && 'hidden sm:line-clamp-2',
                        )}
                        title={espaco.descricao}
                    >
                        {espaco.descricao}
                    </p>
                ) : null}
                <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
                    <span className="bg-secondary text-secondary-foreground inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium">
                        <Users className="h-3.5 w-3.5 shrink-0" />
                        {espaco.capacidade_pessoas === 1 ? t('espacos.pessoa') : t('espacos.pessoas', { count: String(espaco.capacidade_pessoas) })}
                    </span>
                    {andarLabel && (
                        <span className="bg-secondary text-secondary-foreground inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium">
                            <Layers className="h-3.5 w-3.5 shrink-0" />
                            {andarLabel}
                        </span>
                    )}
                    {horariosLivres !== undefined && (
                        <span className="bg-success-subtle text-success-accent inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium">
                            <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
                            {horariosLivres === 1
                                ? t('espacos.card.horario_livre')
                                : t('espacos.card.horarios_livres', { count: String(horariosLivres) })}
                        </span>
                    )}
                </div>
            </CardContent>

            {/* Rodapé de Ações */}
            {isModoGerenciamento ? (
                <CardFooter className="border-border/60 bg-muted/20 flex flex-wrap items-center justify-end gap-2 border-t p-3">
                    <Button variant="outline" size="sm" onClick={() => handleSolicitarReserva?.(String(espaco.id))}>
                        {t('common.actions.details')}
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => handleEditarEspaco?.(String(espaco.id))}>
                        <Edit className="mr-1.5 h-3.5 w-3.5" />
                        {t('common.actions.edit')}
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive-accent hover:text-destructive-accent"
                        onClick={() => handleExcluirEspaco?.(String(espaco.id))}
                    >
                        <Trash2 className="text-destructive-accent mr-1.5 h-3.5 w-3.5" />
                        {t('common.actions.delete')}
                    </Button>
                </CardFooter>
            ) : (
                <CardFooter
                    className={cn(
                        'border-border/40 text-primary flex items-center justify-between border-t p-4 pt-2 text-xs font-medium',
                        isCompactMobileActive && 'p-3 pt-2 sm:p-4 sm:pt-2',
                    )}
                >
                    <Link
                        href={urlAgenda}
                        prefetch="hover"
                        className="text-primary flex min-h-11 w-full items-center justify-between group-hover:underline"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (handleSolicitarReserva) {
                                e.preventDefault();
                                handleSolicitarReserva(String(espaco.id));
                            }
                        }}
                    >
                        <span>{t('espacos.card.consultar_horarios')}</span>
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </CardFooter>
            )}
        </Card>
    );
}
