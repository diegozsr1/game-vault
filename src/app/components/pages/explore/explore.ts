import { Component, effect, inject, signal } from '@angular/core';
import { Filter } from "../../organisms/filter/filter";
import { GameGrid } from "../../organisms/game-grid/game-grid";
import { GameFilters, GameListResponse, Genre, PlatformDetails } from '../../../interfaces/i-games.interface';
import { GameService } from '../../../services/game-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-explore',
  imports: [Filter, GameGrid],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
})
export class Explore {

  //service
  gameService = inject(GameService)

  //router
  private router = inject(Router);

  //signals
  games = signal<GameListResponse | null>(null);
  loading = signal(false);
  page = signal<number>(1);
  search = signal<string>('');
  filters = signal<GameFilters>({})

  genres = signal<Genre[]>([]);
  platforms = signal<PlatformDetails[]>([]);

  viewMode = signal<'grid' | 'list'>('grid');

  private searchTimeOut?: ReturnType<typeof setTimeout>;
  
  constructor() {
    effect(() => {
      this.search();
      this.filters();
      this.page();
      this.getGames();
    });
  }

  ngOnInit() {
    this.loadFilterOptions();
  }

  async loadFilterOptions(){
    try {
      const [genres, platforms] = await Promise.all([
        this.gameService.getAllGenres(),
        this.gameService.getAllPlatforms()
      ]);
      this.genres.set(genres.results);
      this.platforms.set(platforms.results);
    } catch (error) {
      this.router.navigate(['/**']);
    }
  }

  onSearchInput(value: string) {
    clearTimeout(this.searchTimeOut);
    this.searchTimeOut = setTimeout(() => {
      this.page.set(1);
      this.search.set(value);
    }, 500);
  }

  onFiltersChange(filters: GameFilters) {
    this.page.set(1);
    this.filters.set(filters);
  }

  nextPage(){
    if(this.games()?.next){
      this.page.update(page => page + 1);

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  previousPage(){
    if(this.games()?.previous && this.page() > 1){
      this.page.update(page => page - 1);

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  async getGames() {
    this.loading.set(true);
    try {
      this.games.set(await this.gameService.getAll({
        page: this.page(),
        search: this.search(),
        genres: this.filters().genre,
        platforms: this.filters().platforms,
        ordering: this.filters().ordering
      }));
      this.loading.set(false);
    } catch (error) {
      this.router.navigate(['/**']);
    } finally {
      this.loading.set(false);
    }
  }
}
