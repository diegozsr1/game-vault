// ==========================================
// MODELOS REUTILIZABLES 
// ==========================================

export interface PlatformDetails {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  year_end: number | null;
  year_start: number | null;
  games_count: number;
  image_background: string;
}

export interface PlatformWrapper {
  platform: PlatformDetails;
  released_at: string | null;
  requirements: {
    minimum?: string;
    recommended?: string;
  } | null;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  language: string;
  games_count: number;
  image_background: string;
}

export interface Publisher {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface Developer {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface EsrbRating {
  id: number;
  name: string;
  slug: string;
}

export interface Rating {
  id: number;
  title: string;
  count: number;
  percent: number;
}

export interface ShortScreenshot {
  id: number;
  image: string;
}

// ==========================================
// 1. RESPUESTA DE LISTADO: GET /games
// ==========================================

export interface GameListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Game[];
  user_platforms?: boolean;
}

// Resumen del juego devuelto en las listas
export interface Game {
  id: number;
  slug: string;
  name: string;
  released: string;
  tba: boolean;
  background_image: string;
  rating: number;
  rating_top: number;
  ratings: Rating[];
  ratings_count: number;
  reviews_text_count: string;
  added: number;
  metacritic: number | null;
  playtime: number;
  suggestions_count: number;
  updated: string;
  esrb_rating: EsrbRating | null;
  platforms: PlatformWrapper[];
  genres: Genre[];
  tags: Tag[];
  short_screenshots: ShortScreenshot[];
}

// ==========================================
// 2. DETALLE DE JUEGO: GET /games/{id}
// ==========================================

// El detalle extiende la info básica e incluye campos completos (descripción, publishers, etc.)
export interface GameDetail extends Game {
  name_original: string;
  description: string;           // Formato HTML
  description_raw: string;       // Texto plano
  metacritic_platforms: Array<{
    metascore: number;
    url: string;
  }>;
  background_image_additional: string;
  website: string;
  reactions: Record<string, number>;
  screenshots_count: number;
  movies_count: number;
  creators_count: number;
  achievements_count: number;
  parent_achievements_count: string;
  reddit_url: string;
  reddit_name: string;
  reddit_description: string;
  reddit_logo: string;
  reddit_count: number;
  twitch_count: string;
  youtube_count: string;
  alternative_names: string[];
  developers: Developer[];
  publishers: Publisher[];
}

export interface GameFilters {
  genre?: string;
  platforms?: string;
  ordering?: string;
}

export interface GenreListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Genre[];
}

export interface PlatformListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PlatformDetails[];
}

export interface Screenshot {
  id: number;
  image: string;
  width: number;
  height: number;
  is_deleted: boolean;
}

export interface ScreenshotListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Screenshot[];
}