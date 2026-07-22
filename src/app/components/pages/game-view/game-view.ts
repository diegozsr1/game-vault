import { Component, inject, input, signal } from '@angular/core';
import { GameDetail, Screenshot } from '../../../interfaces/i-games.interface';
import { GameService } from '../../../services/game-service';
import { ImageModal } from "../../organisms/image-modal/image-modal";

@Component({
  selector: 'app-game-view',
  imports: [ImageModal],
  templateUrl: './game-view.html',
  styleUrl: './game-view.css',
})
export class GameView {
  id = input<string>();
  game = signal<GameDetail | null>(null);
  screenshots = signal<Screenshot[]>([]);
  gameService = inject(GameService)

  ngOnInit() {
    this.getGameById();
  }

  async getGameById() {
    if (!this.id()) {
      console.error('Game ID is not provided.');
      return;
    }
    if (this.id()) {
      try {
        this.game.set(await this.gameService.getById(this.id()));

        this.getGameScreenshots();

      } catch (error) {
        console.error('Error fetching game by ID:', error);
      }
    }
    
  }

  async getGameScreenshots() {
    if (!this.id()) {
      console.error('Game ID is not provided.');
      return;
    }
    try {
      const response = await this.gameService.getScreenshots(this.id());
      this.screenshots.set(response.results);
    } catch (error) {
      console.error('Error fetching game screenshots:', error);
    }
  }

  //modal 
  showModal = signal(false);

  selectedIndex = signal(0);

  openModal(index: number) {
    this.selectedIndex.set(index);
    this.showModal.set(true);
  }

  closeGallery() {
    this.showModal.set(false);
  }
}
