import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private http = inject(HttpClient);
  protected readonly message = signal('Connexion à l’API...');

  constructor() {
    this.http
      .get<{ message: string }>('http://127.0.0.1:8001/api/health/')
      .subscribe({
        next: (reponse) => this.message.set(reponse.message),
        error: () => this.message.set('L’API ne répond pas'),
      });
  }
}