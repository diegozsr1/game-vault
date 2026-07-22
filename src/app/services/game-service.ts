import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
type Env = typeof environment;
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { GameDetail, GameListResponse, GenreListResponse, PlatformListResponse, ScreenshotListResponse } from '../interfaces/i-games.interface';

export interface GameQueryParams {
  page?: number;
  search?: string;
  genres?: string;
  platforms?: string;
  ordering?: string;
}

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private baseUrl: string = environment.rawgApiUrl;
  private httpClient = inject(HttpClient);

  //get games
  getAll(params: GameQueryParams): Promise<GameListResponse> {
    let query = `page=${params.page || 1}`;
    if (params.search) {
      query += `&search=${encodeURIComponent(params.search)}`;
    }
    if (params.genres) {
      query += `&genres=${params.genres}`;
    }
    if (params.platforms) {
      query += `&platforms=${params.platforms}`;
    }
    if (params.ordering) {
      query += `&ordering=${params.ordering}`;
    }
    return lastValueFrom(this.httpClient.get<GameListResponse>(`${this.baseUrl}/games?${query}`));
  }

  // getbyid
  getById(id: string | undefined): Promise<GameDetail> {
    return lastValueFrom(this.httpClient.get<GameDetail>(`${this.baseUrl}/games/${id}`));
  }

  getScreenshots(id: string | undefined): Promise<ScreenshotListResponse> {
    return lastValueFrom(this.httpClient.get<ScreenshotListResponse>(`${this.baseUrl}/games/${id}/screenshots`));
  }

  //genres

  getAllGenres(): Promise<GenreListResponse>{
    return lastValueFrom(this.httpClient.get<GenreListResponse>(`${this.baseUrl}/genres`));
  }
  //platforms
  getAllPlatforms(): Promise<PlatformListResponse>{
    return lastValueFrom(this.httpClient.get<PlatformListResponse>(`${this.baseUrl}/platforms`));
  }
}
