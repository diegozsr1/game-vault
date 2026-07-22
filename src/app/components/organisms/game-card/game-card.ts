import { Component, input } from '@angular/core';
import { Game } from '../../../interfaces/i-games.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-game-card',
  imports: [DatePipe],
  templateUrl: './game-card.html',
  styleUrl: './game-card.css',
})
export class GameCard {
  game = input.required<Game>();
  viewMode = input.required<'grid' | 'list'>();
}
