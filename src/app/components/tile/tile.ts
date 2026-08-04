import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tile',
  imports: [CommonModule],
  templateUrl: './tile.html',
  styleUrl: './tile.scss',
})
export class Tile {
  value = input<number>(0);

  tileStyle = computed(() => {
    const val = this.value();
    return { background: `var(--tile-${val}, var(--color-bg))` };
  });
}
