import { Component, computed, input, output, signal } from '@angular/core';
import { GameFilters, Genre, PlatformDetails } from '../../../interfaces/i-games.interface';

@Component({
  selector: 'app-filter',
  imports: [],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter {
  genres = input<Genre[]>([]);
  platforms = input<PlatformDetails[]>([]);

  selectedGenre = signal('');
  selectedPlatform = signal('');
  selectedOrdering = signal('');

  filtersChange = output<GameFilters>();

  genreOptions = computed(() => [
    {value: '', label: 'All Genres'},
    ...this.genres().map(genre => ({value: genre.slug, label: genre.name}))
  ]);

  platformOptions = computed(() => [
    {value: '', label: 'All Platforms'},
    ...this.platforms().map(platform => ({value: String(platform.id), label: platform.name}))
  ]);

  orderingsOptions = [
    {value: '-rating', label: 'Top rated'},
    {value: '-released', label: 'Newest'},
    {value: 'name', label: 'A-Z'},
    {value: '-added', label: 'Most popular'},
  ]
  
  onGenreChange(value: string) {
    this.selectedGenre.set(value);
    this.emitFilters();
  }
  onPlatformChange(value: string) {
    this.selectedPlatform.set(value);
    this.emitFilters();
  }
  onOrderingChange(value: string) {
    this.selectedOrdering.set(value);
    this.emitFilters();
  }

  private emitFilters() {
    this.filtersChange.emit({
      genre: this.selectedGenre() || undefined,
      platforms: this.selectedPlatform() || undefined,
      ordering: this.selectedOrdering() || undefined,
    })
  }
}
