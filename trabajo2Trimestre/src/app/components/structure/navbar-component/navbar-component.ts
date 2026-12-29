import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar-component.html',
  styleUrl: './navbar-component.css',
})
export class NavbarComponent {
  @Input() selectedSerieId: string | null = null;
  @Input() selectedSerieTitle = '';

  @Output() searchChange = new EventEmitter<string>();
  @Output() deleteSerie = new EventEmitter<string>();

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  onDeleteClick(): void {
    if (!this.selectedSerieId) return;

    const label = this.selectedSerieTitle || 'esta serie';
    const confirmed = window.confirm(`¿Seguro que quieres borrar "${label}"?`);
    if (confirmed) {
      this.deleteSerie.emit(this.selectedSerieId);
    }
  }
}
