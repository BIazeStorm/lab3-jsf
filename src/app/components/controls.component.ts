import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-controls',
  standalone: true,
  template: `
    <div class="Controls">
      <button class="btn" (click)="generate.emit()">Generate Random</button>
      <button class="btn" (click)="save.emit()">Save Palette</button>
    </div>
  `,
  styles: [`
    .Controls { display: flex; justify-content: center; gap: 1rem; padding: 1rem; background-color: #333; border-bottom: 1px solid #444; }
    .btn { padding: 0.6rem 1.2rem; font-size: 1rem; font-weight: 600; color: white; background-color: #646cff; border: none; border-radius: 8px; cursor: pointer; transition: 0.2s; }
    .btn:hover { background-color: #535bf2; transform: translateY(-2px); }
    .btn:active { transform: translateY(0); }
  `]
})
export class ControlsComponent {
  @Output() generate = new EventEmitter<void>();
  @Output() save = new EventEmitter<void>();
}