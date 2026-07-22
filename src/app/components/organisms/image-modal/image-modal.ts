import { Component, computed, effect, HostListener, input, output, signal } from '@angular/core';
import { Screenshot } from '../../../interfaces/i-games.interface';

@Component({
  selector: 'app-image-modal',
  imports: [],
  templateUrl: './image-modal.html',
  styleUrl: './image-modal.css',
})
export class ImageModal {
  screenshots = input.required<Screenshot[]>();
  initialIndex = input.required<number>();

  close = output<void>();

  currentIndex = signal(0);

  constructor() {
    effect(() => {
      this.currentIndex.set(this.initialIndex());
    }
  )}

  currentImage = computed(() => {
    return this.screenshots()[this.currentIndex()];
  });

  nextImage() {
    if (this.currentIndex() < this.screenshots().length - 1) {
      this.currentIndex.set(this.currentIndex() + 1);
    }
  }

  prevImage() {
    if (this.currentIndex() > 0) {
      this.currentIndex.set(this.currentIndex() - 1);
    }
  }

  onClose() {
    this.close.emit();
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') {
      this.nextImage();
    } else if (event.key === 'ArrowLeft') {
      this.prevImage();
    } else if (event.key === 'Escape') {
      this.onClose();
    }
  }
}
