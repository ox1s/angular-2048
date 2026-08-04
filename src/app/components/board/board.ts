import { Component, HostListener, inject, signal } from '@angular/core';
import { Tile } from '../tile/tile';
import { GlobalService } from '../../services/global.service';

@Component({
  selector: 'app-board',
  imports: [Tile],
  templateUrl: './board.html',
  styleUrl: './board.scss',
})
export class Board {
  private globalService = inject(GlobalService);

  size = signal(4);
  array = signal<number[]>([]);

  constructor() {
    this.resetGame(this.size());
  }

  resetGame(newSize: number) {
    this.size.set(newSize);
    this.globalService.resetScore();
    this.array.set(Array(newSize * newSize).fill(0));
    this.spawn(2);
  }

  spawn(count: number): boolean {
    const emptySpots: number[] = [];
    this.array().forEach((value, index) => {
      if (value === 0) emptySpots.push(index);
    });

    if (emptySpots.length === 0) return false;

    const newBoard = [...this.array()];

    for (let i = 1; i <= count; i++) {
      if (emptySpots.length === 0) break;

      const randomIndex = Math.floor(Math.random() * emptySpots.length);
      const actualBoardPosition = emptySpots.splice(randomIndex, 1)[0];

      newBoard[actualBoardPosition] = Math.random() < 0.9 ? 2 : 4;
    }

    this.array.set(newBoard);
    return true;
  }

  move(direction: string) {
    const newArray = [...this.array()];

    switch (direction) {
      case 'ArrowLeft':
        for (let i = 0; i < this.size(); i++) {
          const row = newArray.slice(i * this.size(), i * this.size() + this.size());
          newArray.splice(i * this.size(), this.size(), ...this.mergeRow(row));
        }
        break;
      case 'ArrowRight':
        for (let i = 0; i < this.size(); i++) {
          const row = newArray.slice(i * this.size(), i * this.size() + this.size());
          newArray.splice(i * this.size(), this.size(), ...this.mergeRow(row.reverse()).reverse());
        }
        break;
      case 'ArrowUp':
        for (let i = 0; i < this.size(); i++) {
          let column: number[] = [];
          for (let j = i; j < newArray.length; j += this.size()) {
            column.push(newArray[j]);
          }
          const merged = this.mergeRow(column);
          for (let k = 0, idx = i; k < merged.length; k++, idx += this.size()) {
            newArray[idx] = merged[k];
          }
        }
        break;
      case 'ArrowDown':
        for (let i = 0; i < this.size(); i++) {
          let column: number[] = [];
          for (let j = i; j < newArray.length; j += this.size()) {
            column.push(newArray[j]);
          }
          const merged = this.mergeRow(column.reverse()).reverse();
          for (let k = 0, idx = i; k < merged.length; k++, idx += this.size()) {
            newArray[idx] = merged[k];
          }
        }
        break;
    }

    this.array.set(newArray);
  }

  mergeRow(row: number[]) {
    let rowWithoutZeros = row.filter((x) => x != 0);
    for (let i = 0; i < rowWithoutZeros.length - 1; i++) {
      if (rowWithoutZeros[i] == rowWithoutZeros[i + 1]) {
        rowWithoutZeros[i] *= 2;
        this.globalService.addScore(rowWithoutZeros[i]);
        rowWithoutZeros[i + 1] = 0;
      }
    }
    rowWithoutZeros = rowWithoutZeros.filter((x) => x != 0);
    return rowWithoutZeros.concat(Array(this.size() - rowWithoutZeros.length).fill(0));
  }

  isGameOver(): boolean {
    if (this.array().includes(0)) return false;

    for (let i = 0; i < this.array().length; i++) {
      if ((i + 1) % this.size() != 0) if (this.array()[i] == this.array()[i + 1]) return false;
      if (i + this.size() < this.array().length)
        if (this.array()[i] == this.array()[i + this.size()]) return false;
    }

    return true;
  }

  isWin(): boolean {
    return this.array().includes(2048);
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const oldBoard = [...this.array()];
    this.move(event.key);
    if (oldBoard.join() !== this.array().join()) {
      this.spawn(1);
      if (this.isGameOver()) {
        console.log('Game Over!');
        alert('Game Over! Click OK to restart. Score: ' + this.globalService.score());
        this.resetGame(this.size());
      }
      if (this.isWin()) {
        console.log('Win!');
        alert('Game WIN! Click OK to restart. Score: ' + this.globalService.score());
        this.resetGame(this.size());
      }
    }
  }
}
