import { Component, inject, signal } from '@angular/core';
import { Board } from './components/board/board';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [Board, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-2048');
}
