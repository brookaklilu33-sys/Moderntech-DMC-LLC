import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Building2,
  ExternalLink,
  MapPin,
  Navigation,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ADDIS_DISTRICTS, HOTEL_NETWORK_EXAMPLES } from '../data/content';
import { useInView } from '../hooks/useInView';
import { ShimmerImage } from './ShimmerImage';

type PinKind = 'district' | 'hotel';
type FilterMode = 'all' | 'district' | 'hotel';

interface MapItemDef {
  id: string;
  kind: PinKind;
  name: string;
  category: string;
  searchQuery: string;
  summary: string;
  thumbnail?: string;
  thumbnailSrcSet?: string;
  thumbnailWidth?: number;
  thumbnailHeight?: number;
  thumbnailPosition?: string;
}

interface ResolvedMapPlace extends MapItemDef {
  lat: number;
  lng: number;
  formattedAddress: string;
  googleMapsURI?: string;
  livePhotoUrl?: string;
  photoAttribution?: string;
}

interface SearchSelection {
  name: string;
  lat: number;
  lng: number;
  formattedAddress: string;
  googleMapsURI?: string;
  livePhotoUrl?: string;
}

interface PredictionItem {
  placeId: string;
  mainText: string;
  secondaryText: string;
  suggestion: google.maps.places.AutocompleteSuggestion;
}

const ALL_MAP_ITEMS: MapItemDef[] = [
  ...ADDIS_DISTRICTS.map((d) => ({
    id: d.id,
    kind: 'district' as const,
    name: d.name,
    category: d.category,
    searchQuery: d.searchQuery,
    summary: d.summary,
    thumbnail: d.image,
    thumbnailSrcSet: d.imageSrcSet,
    thumbnailWidth: d.imageWidth,
    thumbnailHeight: d.imageHeight,
    thumbnailPosition: d.imagePosition,
  })),
  ...HOTEL_NETWORK_EXAMPLES.map((h) => ({
    id: `hotel-${h.id}`,
    kind: 'hotel' as const,
    name: h.name,
    category: h.category,
    searchQuery: h.googlePlacesQuery || `${h.name}, ${h.district}`,
    summary: h.description,
    thumbnail: h.image,
    thumbnailSrcSet: h.imageSrcSet,
    thumbnailWidth: h.imageWidth,
    thumbnailHeight: h.imageHeight,
    thumbnailPosition: h.imagePosition,
  })),
];

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('429')
  );
}

function buildAirportDirectionsByQuery(query: string): string {
  const origin = encodeURIComponent(
    'Addis Ababa Bole International Airport, Ethiopia'
  );
  const dest = encodeURIComponent(query);
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}&travelmode=driving`;
}

function buildMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function AddisMapCanvas({
  externalSelectRequest,
}: {
  externalSelectRequest: { id: string; stamp: number } | null;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [selectedId, setSelectedId] = useState<string>('hotel-sheraton-addis');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedMapPlace>>({});
  const [loadingItemId, setLoadingItemId] = useState<string | null>(null);
  const [quotaReached, setQuotaReached] = useState(false);
  const [activeInfoId, setActiveInfoId] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState('');
  const [predictions, setPredictions] = useState<PredictionItem[]>([]);
  const [searchSelection, setSearchSelection] = useState<SearchSelection | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const lastSearchQueryRef = useRef('');

  useEffect(() => {
    const onQuota = () => setQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  const visibleDefs = useMemo(() => {
    if (filterMode === 'all') return ALL_MAP_ITEMS;
    return ALL_MAP_ITEMS.filter((item) => item.kind === filterMode);
  }, [filterMode]);

  const resolvedList = useMemo(() => {
    return visibleDefs
      .map((item) => resolvedMap[item.id])
      .filter((entry): entry is ResolvedMapPlace => Boolean(entry));
  }, [visibleDefs, resolvedMap]);

  const resetCityView = () => {
    setActiveInfoId(null);
    setSearchSelection(null);
    if (!map) return;
    if (resolvedList.length >= 2) {
      const bounds = new google.maps.LatLngBounds();
      resolvedList.forEach((entry) => bounds.extend({ lat: entry.lat, lng: entry.lng }));
      map.fitBounds(bounds, { top: 68, right: 64, bottom: 72, left: 64 });
    } else {
      map.panTo({ lat: 9.0054, lng: 38.7636 });
      map.setZoom(12);
    }
  };

  // Quota-safe search autocomplete: 500ms debounce, min 3 chars, session-tokenized
  useEffect(() => {
    const trimmed = searchInput.trim();
    if (!placesLib || trimmed.length < 3 || quotaReached) {
      setPredictions([]);
      setSearchError(null);
      return;
    }
    if (trimmed === lastSearchQueryRef.current) return;

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      lastSearchQueryRef.current = trimmed;
      setSearchLoading(true);
      setSearchError(null);
      try {
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
        }
        const { suggestions } =
          await placesLib.AutocompleteSuggestion.fetchAutocompleteSuggestions({
            input: trimmed,
            includedRegionCodes: ['et'],
            sessionToken: sessionTokenRef.current,
          });
        if (cancelled) return;
        const nextItems: PredictionItem[] = (suggestions || [])
          .filter((s) => Boolean(s.placePrediction))
          .slice(0, 5)
          .map((s) => {
            const p = s.placePrediction!;
            return {
              placeId: p.placeId,
              mainText: p.mainText?.text || p.text?.text || '',
              secondaryText: p.secondaryText?.text || '',
              suggestion: s,
            };
          });
        setPredictions(nextItems);
      } catch (err) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          setQuotaReached(true);
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setPredictions([]);
        setSearchError('Use the direct Google Maps links below while search resets.');
      } finally {
        if (!cancelled) {
          setSearchLoading(false);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [placesLib, searchInput, quotaReached]);

  // On-demand single lookup with real Places photo for districts (0 automatic calls on load!)
  const handleSelectItem = async (item: MapItemDef) => {
    setSelectedId(item.id);
    setSearchSelection(null);
    setSearchError(null);

    const cached = resolvedMap[item.id];
    if (cached) {
      if (map) {
        map.panTo({ lat: cached.lat, lng: cached.lng });
        map.setZoom(15);
      }
      setActiveInfoId(cached.id);
      return;
    }

    if (!placesLib || quotaReached) {
      return;
    }

    setLoadingItemId(item.id);
    try {
      const requestFields = item.thumbnail
        ? ['id', 'displayName', 'location', 'formattedAddress', 'googleMapsURI']
        : ['id', 'displayName', 'location', 'formattedAddress', 'googleMapsURI', 'photos'];

      const { places } = await placesLib.Place.searchByText({
        textQuery: item.searchQuery,
        fields: requestFields,
        region: 'et',
        maxResultCount: 1,
      });

      const place = places?.[0];
      if (place?.location) {
        let livePhotoUrl: string | undefined;
        let photoAttribution: string | undefined;
        if (!item.thumbnail && place.photos && place.photos.length > 0) {
          const firstPhoto = place.photos[0];
          try {
            livePhotoUrl = firstPhoto.getURI({ maxWidth: 480, maxHeight: 280 });
            const author = firstPhoto.authorAttributions?.[0]?.displayName;
            if (author) photoAttribution = `Photo: ${author}`;
          } catch {
            livePhotoUrl = undefined;
          }
        }

        const resolved: ResolvedMapPlace = {
          ...item,
          lat: place.location.lat(),
          lng: place.location.lng(),
          formattedAddress:
            place.formattedAddress || place.displayName || item.name,
          googleMapsURI: place.googleMapsURI || undefined,
          livePhotoUrl,
          photoAttribution,
        };
        setResolvedMap((prev) => ({ ...prev, [item.id]: resolved }));
        setActiveInfoId(resolved.id);
        if (map) {
          map.panTo({ lat: resolved.lat, lng: resolved.lng });
          map.setZoom(15);
        }
      }
    } catch (err) {
      if (isQuotaError(err)) {
        setQuotaReached(true);
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setSearchError(
        'Could not pin this location dynamically. Open it directly in Google Maps below.'
      );
    } finally {
      setLoadingItemId(null);
    }
  };

  // Allow quick-jump real hotel strip cards below/above the map to focus pins directly
  useEffect(() => {
    if (!externalSelectRequest || !placesLib) return;
    const target = ALL_MAP_ITEMS.find((i) => i.id === externalSelectRequest.id);
    if (target) {
      setFilterMode('all');
      void handleSelectItem(target);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSelectRequest?.stamp, placesLib]);

  const handleSelectPrediction = async (item: PredictionItem) => {
    const prediction = item.suggestion.placePrediction;
    if (!prediction) return;
    setPredictions([]);
    setSearchInput(item.mainText);
    setSearchError(null);
    try {
      const place = prediction.toPlace();
      await place.fetchFields({
        fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI', 'photos'],
      });
      sessionTokenRef.current = null;
      if (place.location) {
        let livePhotoUrl: string | undefined;
        if (place.photos && place.photos.length > 0) {
          try {
            livePhotoUrl = place.photos[0].getURI({ maxWidth: 480, maxHeight: 280 });
          } catch {
            livePhotoUrl = undefined;
          }
        }
        const nextSelection: SearchSelection = {
          name: place.displayName || item.mainText,
          lat: place.location.lat(),
          lng: place.location.lng(),
          formattedAddress:
            place.formattedAddress || item.secondaryText || 'Addis Ababa',
          googleMapsURI: place.googleMapsURI || undefined,
          livePhotoUrl,
        };
        setActiveInfoId(null);
        setSearchSelection(nextSelection);
        if (map) {
          map.panTo({ lat: nextSelection.lat, lng: nextSelection.lng });
          map.setZoom(15);
        }
      }
    } catch (err) {
      if (isQuotaError(err)) {
        setQuotaReached(true);
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setSearchError('Unable to load details for that location.');
    }
  };

  const activeResolved = activeInfoId ? resolvedMap[activeInfoId] : null;
  const selectedDef = visibleDefs.find((i) => i.id === selectedId) ?? visibleDefs[0];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Left rail: search, filters, and visual Addis directory */}
      <div className="flex flex-col border border-[#123E68]/10 bg-white p-6 shadow-[0_12px_36px_rgba(18,62,104,0.07)] lg:col-span-4 lg:h-[620px]">
        <div className="relative mb-5">
          <label htmlFor="addis-venue-search" className="sr-only">
            Search hotels, venues, or landmarks in Addis Ababa
          </label>
          <div className="relative flex items-center border border-[#123E68]/18 bg-[#F7F9FC] transition-colors focus-within:border-[#164B7E] focus-within:bg-white">
            <Search
              className="ml-3.5 h-4 w-4 shrink-0 text-[#1B527D]"
              aria-hidden="true"
            />
            <input
              id="addis-venue-search"
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search Addis hotels, embassies, or venues"
              className="min-h-[46px] w-full bg-transparent px-3 text-[13px] text-[#123E68] placeholder:text-[#123E68]/45 focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setPredictions([]);
                  setSearchSelection(null);
                  setSearchError(null);
                  lastSearchQueryRef.current = '';
                }}
                aria-label="Clear search"
                className="mr-2 inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#123E68]/55 transition-colors hover:text-[#123E68]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {searchLoading && (
            <div className="mt-2.5 flex items-center gap-2 text-[12px] text-[#123E68]/60">
              <span
                className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#D6AD61]"
                aria-hidden="true"
              />
              Searching Addis Ababa...
            </div>
          )}
          {searchError && (
            <p className="mt-2 text-[12px] text-amber-800">{searchError}</p>
          )}

          {predictions.length > 0 && (
            <ul
              role="listbox"
              className="animate-fade-in-up absolute inset-x-0 top-[50px] z-30 border border-[#123E68]/15 bg-white shadow-xl"
            >
              {predictions.map((item) => (
                <li
                  key={item.placeId}
                  className="border-b border-[#123E68]/8 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => void handleSelectPrediction(item)}
                    className="flex w-full cursor-pointer items-start gap-2.5 px-4 py-3 text-left transition-colors hover:bg-[#F3F7FB]"
                  >
                    <MapPin
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B98D3C]"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[13px] font-medium text-[#123E68]">
                        {item.mainText}
                      </span>
                      {item.secondaryText && (
                        <span className="block truncate text-[11px] text-[#123E68]/60">
                          {item.secondaryText}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Hairline underline filter tabs */}
        <div
          className="mb-3 flex items-center gap-5 border-b border-[#123E68]/12"
          role="tablist"
          aria-label="Filter map locations"
        >
          {(
            [
              { id: 'all', label: `All (${ALL_MAP_ITEMS.length})` },
              { id: 'district', label: `Districts (${ADDIS_DISTRICTS.length})` },
              { id: 'hotel', label: `Hotels (${HOTEL_NETWORK_EXAMPLES.length})` },
            ] as const
          ).map((tab) => {
            const active = filterMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilterMode(tab.id);
                  setActiveInfoId(null);
                  setSearchSelection(null);
                }}
                className={`relative cursor-pointer pb-2.5 text-[11.5px] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-colors ${
                  active
                    ? 'text-[#164B7E]'
                    : 'text-[#123E68]/50 hover:text-[#123E68]/85'
                }`}
              >
                {tab.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#D6AD61] transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Scrollable directory with real hotel thumbnails & shimmering skeletons */}
        <div className="min-h-0 flex-1 divide-y divide-[#123E68]/10 overflow-y-auto pr-1">
          {visibleDefs.map((item, idx) => {
            const isSelected = item.id === selectedId && !searchSelection;
            const isHotel = item.kind === 'hotel';
            const isLoading = loadingItemId === item.id;
            const resolvedThumb = resolvedMap[item.id]?.livePhotoUrl;
            const displayThumb = item.thumbnail ?? resolvedThumb;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => void handleSelectItem(item)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 px-1.5 py-2.5 text-left transition-all duration-200 hover:bg-[#F7F9FC] ${
                  isSelected
                    ? 'bg-[#F3F7FB] text-[#164B7E]'
                    : 'text-[#123E68]/80 hover:text-[#164B7E]'
                }`}
              >
                <span
                  className={`absolute inset-y-1.5 left-0 w-[2px] bg-[#D6AD61] transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden="true"
                />
                <div className="flex min-w-0 items-center gap-3 pl-1">
                  {displayThumb ? (
                    <div
                      className={`h-12 w-16 shrink-0 overflow-hidden border bg-[#E3ECF5] transition-colors duration-300 ${
                        isSelected
                          ? 'border-[#D6AD61] shadow-[0_4px_12px_rgba(214,173,97,0.28)]'
                          : 'border-[#123E68]/12 group-hover:border-[#D6AD61]/70'
                      }`}
                    >
                      <ShimmerImage
                        src={displayThumb}
                        srcSet={item.thumbnail ? item.thumbnailSrcSet : undefined}
                        sizes="64px"
                        width={item.thumbnailWidth ?? 128}
                        height={item.thumbnailHeight ?? 96}
                        alt={item.name}
                        shimmerTone="light"
                        className={`object-cover transition-transform duration-500 ease-out group-hover:scale-110 ${
                          item.thumbnailPosition ?? 'object-center'
                        }`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center text-[10.5px] font-semibold transition-colors ${
                        isHotel
                          ? 'bg-[#D6AD61] text-[#123E68]'
                          : isSelected
                            ? 'bg-[#123E68] text-white'
                            : 'bg-[#164B7E]/10 text-[#164B7E] group-hover:bg-[#164B7E]/18'
                      }`}
                    >
                      {isHotel ? (
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        String(idx + 1).padStart(2, '0')
                      )}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[18px] leading-tight font-medium">
                      {item.name}
                    </p>
                    <p className="truncate text-[10px] tracking-[0.06em] text-[#123E68]/52 uppercase">
                      {isLoading ? 'Locating & loading photo…' : item.category}
                    </p>
                  </div>
                </div>
                <span
                  className={`h-px shrink-0 transition-all duration-300 ${
                    isSelected
                      ? 'w-5 bg-[#D6AD61]'
                      : 'w-2 bg-[#123E68]/20 group-hover:w-3.5 group-hover:bg-[#164B7E]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Always-available direct links (0 API quota used) */}
        {selectedDef && (
          <div className="mt-4 border-t border-[#123E68]/12 pt-3">
            <p className="truncate text-[11px] font-semibold text-[#123E68]">
              {selectedDef.name}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px]">
              {selectedDef.id !== 'bole-airport' && (
                <a
                  href={buildAirportDirectionsByQuery(selectedDef.searchQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#164B7E] transition-colors hover:text-[#B88D3E] hover:underline"
                >
                  <Navigation className="h-3 w-3" aria-hidden="true" />
                  From Bole Airport
                </a>
              )}
              <a
                href={buildMapsSearchUrl(selectedDef.searchQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#123E68]/75 transition-colors hover:text-[#164B7E] hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Live Google Map */}
      <div className="relative h-[480px] w-full overflow-hidden border border-[#123E68]/15 bg-[#E3ECF5] shadow-[0_12px_36px_rgba(18,62,104,0.07)] lg:col-span-8 lg:h-[620px]">
        <button
          type="button"
          onClick={resetCityView}
          className="absolute top-3 right-3 z-20 inline-flex cursor-pointer items-center gap-1.5 border border-[#123E68]/20 bg-white/95 px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#123E68] uppercase shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#164B7E] hover:text-white active:scale-[0.98]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset View
        </button>

        <div className="pointer-events-none absolute bottom-3 left-3 z-20 flex items-center gap-4 border border-[#123E68]/15 bg-white/95 px-3.5 py-2 text-[11px] font-medium text-[#123E68] shadow-sm backdrop-blur-sm">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#164B7E]" aria-hidden="true" />
            Districts &amp; Venues
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#D6AD61] ring-1 ring-[#123E68]/40"
              aria-hidden="true"
            />
            Flagship Hotels
          </span>
        </div>

        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={{ lat: 9.0054, lng: 38.7636 }}
          defaultZoom={12}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          {resolvedList.map((place, idx) => {
            const isSelected = place.id === activeInfoId && !searchSelection;
            const isHovered = place.id === hoveredId;
            const isHotel = place.kind === 'hotel';
            const showLabel = isSelected || isHovered;
            return (
              <AdvancedMarker
                key={place.id}
                position={{ lat: place.lat, lng: place.lng }}
                title={place.name}
                zIndex={isSelected ? 60 : isHovered ? 50 : isHotel ? 25 : 15}
                onClick={() => {
                  setSearchSelection(null);
                  setActiveInfoId(place.id);
                  setSelectedId(place.id);
                }}
              >
                <div
                  className="group relative flex flex-col items-center"
                  onMouseEnter={() => setHoveredId(place.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {showLabel && (
                    <span className="animate-fade-in-up mb-1.5 whitespace-nowrap border border-[#123E68]/20 bg-[#123E68] px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">
                      {place.name}
                    </span>
                  )}
                  <div className="relative flex items-center justify-center">
                    {isSelected && (
                      <span
                        className="animate-pin-pulse pointer-events-none absolute h-8 w-8 rounded-full bg-[#D6AD61]"
                        aria-hidden="true"
                      />
                    )}
                    <div
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-md transition-transform duration-200 ${
                        isSelected
                          ? 'scale-115 border-[#123E68] bg-[#D6AD61] text-[#123E68]'
                          : isHotel
                            ? 'border-white bg-[#D6AD61] text-[#123E68] hover:scale-110'
                            : 'border-white bg-[#164B7E] text-white hover:scale-110'
                      }`}
                    >
                      {isHotel ? (
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <span className="font-mono text-[10px] font-bold">
                          {idx + 1}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </AdvancedMarker>
            );
          })}

          {searchSelection && (
            <AdvancedMarker
              position={{ lat: searchSelection.lat, lng: searchSelection.lng }}
              title={searchSelection.name}
              zIndex={70}
            >
              <div className="flex flex-col items-center">
                <span className="animate-fade-in-up mb-1.5 whitespace-nowrap border border-[#164B7E] bg-[#F5ECD9] px-2.5 py-1 text-[11px] font-semibold text-[#123E68] shadow-md">
                  {searchSelection.name}
                </span>
                <div className="relative flex items-center justify-center">
                  <span
                    className="animate-pin-pulse pointer-events-none absolute h-8 w-8 rounded-full bg-[#164B7E]"
                    aria-hidden="true"
                  />
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#164B7E] bg-[#F5ECD9] text-[#123E68] shadow-md">
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </AdvancedMarker>
          )}

          {activeResolved && !searchSelection && (
            <InfoWindow
              position={{ lat: activeResolved.lat, lng: activeResolved.lng }}
              pixelOffset={[0, -34]}
              onCloseClick={() => setActiveInfoId(null)}
            >
              <div className="animate-fade-in-up max-w-[270px] overflow-hidden text-[#123E68]">
                {(activeResolved.thumbnail || activeResolved.livePhotoUrl) && (
                  <div className="-mx-2 -mt-2 mb-2.5 aspect-[16/9] overflow-hidden bg-[#E3ECF5]">
                    <ShimmerImage
                      src={activeResolved.thumbnail ?? activeResolved.livePhotoUrl ?? ''}
                      srcSet={
                        activeResolved.thumbnail
                          ? activeResolved.thumbnailSrcSet
                          : undefined
                      }
                      sizes="270px"
                      width={activeResolved.thumbnailWidth ?? 480}
                      height={activeResolved.thumbnailHeight ?? 270}
                      alt={activeResolved.name}
                      shimmerTone="light"
                      className={`object-cover ${
                        activeResolved.thumbnailPosition ?? 'object-center'
                      }`}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                )}
                {activeResolved.photoAttribution && !activeResolved.thumbnail && (
                  <p className="-mt-1.5 mb-1.5 text-[9.5px] text-[#123E68]/45">
                    {activeResolved.photoAttribution}
                  </p>
                )}
                <p className="text-[10.5px] font-semibold tracking-[0.1em] text-[#B88D3E] uppercase">
                  {activeResolved.category}
                </p>
                <h3 className="mt-0.5 font-serif text-[21px] leading-tight font-medium text-[#123E68]">
                  {activeResolved.name}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#123E68]/80">
                  {activeResolved.summary}
                </p>
                <p className="mt-1.5 text-[11px] text-[#123E68]/58">
                  {activeResolved.formattedAddress}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#123E68]/10 pt-2.5">
                  {activeResolved.id !== 'bole-airport' && (
                    <a
                      href={buildAirportDirectionsByQuery(
                        `${activeResolved.lat},${activeResolved.lng}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#164B7E] hover:text-[#B88D3E] hover:underline"
                    >
                      <Navigation className="h-3 w-3" aria-hidden="true" />
                      From Bole Airport
                    </a>
                  )}
                  {activeResolved.googleMapsURI && (
                    <a
                      href={activeResolved.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#123E68]/80 hover:text-[#164B7E] hover:underline"
                    >
                      Open in Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </InfoWindow>
          )}

          {searchSelection && (
            <InfoWindow
              position={{ lat: searchSelection.lat, lng: searchSelection.lng }}
              pixelOffset={[0, -34]}
              onCloseClick={() => setSearchSelection(null)}
            >
              <div className="animate-fade-in-up max-w-[260px] p-0.5 text-[#123E68]">
                {searchSelection.livePhotoUrl && (
                  <div className="-mx-2 -mt-2 mb-2.5 aspect-[16/9] overflow-hidden bg-[#E3ECF5]">
                    <ShimmerImage
                      src={searchSelection.livePhotoUrl}
                      width={480}
                      height={270}
                      alt={searchSelection.name}
                      shimmerTone="light"
                      className="object-cover object-center"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                )}
                <p className="text-[10.5px] font-semibold tracking-[0.1em] text-[#B88D3E] uppercase">
                  Addis Ababa Location
                </p>
                <h3 className="mt-0.5 font-serif text-[20px] leading-tight text-[#123E68]">
                  {searchSelection.name}
                </h3>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#123E68]/75">
                  {searchSelection.formattedAddress}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#123E68]/10 pt-2.5">
                  <a
                    href={buildAirportDirectionsByQuery(
                      `${searchSelection.lat},${searchSelection.lng}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#164B7E] hover:text-[#B88D3E] hover:underline"
                  >
                    <Navigation className="h-3 w-3" aria-hidden="true" />
                    From Bole Airport
                  </a>
                  {searchSelection.googleMapsURI && (
                    <a
                      href={searchSelection.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#123E68]/80 hover:text-[#164B7E] hover:underline"
                    >
                      Open in Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>
    </div>
  );
}

export function AddisMapSection() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const sectionRef = useRef<HTMLElement | null>(null);
  const { ref: revealRef, inView } = useInView<HTMLDivElement>(0.1);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [externalSelectRequest, setExternalSelectRequest] = useState<{
    id: string;
    stamp: number;
  } | null>(null);

  // Lazy-load Google Maps only when the visitor scrolls near this section
  useEffect(() => {
    if (!apiKey || shouldLoadMap) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [apiKey, shouldLoadMap]);

  const handleQuickHotelPin = (hotelId: string) => {
    setShouldLoadMap(true);
    setExternalSelectRequest({ id: `hotel-${hotelId}`, stamp: Date.now() });
  };

  return (
    <section
      ref={sectionRef}
      id="addis-ababa"
      className="bg-[#F3F7FB] py-24 text-[#123E68] md:py-32"
    >
      <div ref={revealRef} className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div
          className={`corp-reveal mb-10 grid gap-8 lg:grid-cols-12 lg:items-end ${
            inView ? 'is-visible' : ''
          }`}
        >
          <div className="lg:col-span-7">
            <p className="mb-5 text-[12px] font-medium tracking-[0.16em] text-[#1B527D] uppercase">
              + Addis Ababa Destination Map
            </p>
            <h2 className="font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.05] font-normal tracking-[-0.015em] text-[#123E68]">
              Know the City.
              <br />
              <span className="italic text-[#25689C]">Navigate It Better.</span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.72] text-[#123E68]/75 lg:col-span-5 lg:justify-self-end">
            Explore Bole International Airport, flagship partner hotels, UNECA,
            Kazanchis, Meskel Square, and the Addis International Convention Centre.
            Click any property card or location to pin it with live imagery and directions.
          </p>
        </div>

        {/* Real Addis Ababa Hotel Photo Quick-Pin Strip */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {HOTEL_NETWORK_EXAMPLES.map((hotel, idx) => (
            <button
              key={hotel.id}
              type="button"
              onClick={() => handleQuickHotelPin(hotel.id)}
              className={`corp-reveal corp-card-lift group flex cursor-pointer flex-col overflow-hidden border border-[#123E68]/10 bg-white text-left hover:border-[#D6AD61] ${
                inView ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${inView ? 80 + idx * 70 : 0}ms` }}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#E3ECF5]">
                <ShimmerImage
                  src={hotel.image ?? ''}
                  srcSet={hotel.imageSrcSet}
                  sizes="(max-width: 767px) 50vw, 25vw"
                  width={hotel.imageWidth}
                  height={hotel.imageHeight}
                  alt={hotel.imageAlt}
                  shimmerTone="light"
                  className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                    hotel.imagePosition ?? 'object-center'
                  }`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate font-serif text-[16px] leading-tight font-medium text-[#123E68] group-hover:text-[#25689C]">
                    {hotel.name}
                  </p>
                  <p className="truncate text-[10px] tracking-[0.06em] text-[#B88D3E] uppercase">
                    Pin on map
                  </p>
                </div>
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-[#164B7E]/65 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[#B88D3E]"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>

        <div
          className={`corp-reveal ${inView ? 'is-visible' : ''}`}
          style={{ transitionDelay: '200ms' }}
        >
          {apiKey ? (
            shouldLoadMap ? (
              <APIProvider
                apiKey={apiKey}
                language="en"
                region="ET"
                libraries={['places', 'marker']}
              >
                <AddisMapCanvas externalSelectRequest={externalSelectRequest} />
              </APIProvider>
            ) : (
              <div className="skeleton-shimmer-light flex h-[520px] flex-col items-center justify-center border border-[#123E68]/15 p-10 text-center">
                <p className="font-serif text-2xl text-[#123E68]">
                  Addis Ababa Interactive Map
                </p>
                <p className="mt-2 max-w-md text-[14px] text-[#123E68]/68">
                  Map loads automatically as you scroll into view to keep response times
                  fast and preserve API quota.
                </p>
                <button
                  type="button"
                  onClick={() => setShouldLoadMap(true)}
                  className="btn-sheen mt-6 cursor-pointer bg-[#164B7E] px-6 py-3 text-[12px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#123E68]"
                >
                  Load Map Now
                </button>
              </div>
            )
          ) : (
            <div className="border border-[#123E68]/15 bg-white p-10 text-center">
              <p className="font-serif text-2xl text-[#123E68]">
                Addis Ababa Interactive Map
              </p>
              <p className="mt-2 text-[14px] text-[#123E68]/70">
                Google Maps API key is not configured in this environment. Enable
                Google Maps Platform to explore Addis Ababa conference districts and
                hotels.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
