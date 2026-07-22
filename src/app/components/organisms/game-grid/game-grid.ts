import { Component, inject, input, signal } from '@angular/core';
import { GameService } from '../../../services/game-service';
import { GameDetail, GameListResponse } from '../../../interfaces/i-games.interface';
import { GameCard } from "../game-card/game-card";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-game-grid',
  imports: [GameCard, RouterLink],
  templateUrl: './game-grid.html',
  styleUrl: './game-grid.css',
})
export class GameGrid {
  games = input.required<GameListResponse>();

  viewMode = input.required<'grid' | 'list'>();
}
