import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-status',
  template: `
    <main>
      <header><img src="icon.svg" width="34" height="34" alt="" /> Clinic SaaS</header>
      <h1>Service status</h1>
      <section>
        <strong>Clinic API</strong>
        <span role="status" [class.online]="state() === 'Online'">{{ state() }}</span>
      </section>
      <button (click)="check()" [disabled]="state() === 'Checking'">Check again</button>
    </main>
  `,
  styleUrl: './status.scss',
})
export class Status {
  private readonly http = inject(HttpClient);
  protected readonly state = signal<'Checking' | 'Online' | 'Unavailable'>('Checking');

  constructor() {
    this.check();
  }

  protected check() {
    this.state.set('Checking');
    this.http.get('/health', { responseType: 'text', timeout: 5000 }).subscribe({
      next: (body) => this.state.set(body.trim() === 'Healthy' ? 'Online' : 'Unavailable'),
      error: () => this.state.set('Unavailable'),
    });
  }
}
