import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ColorBlockComponent } from './color-block.component';
import { Color } from '../models/color.interface';

@Component({
  selector: 'app-palette',
  standalone: true,
  imports: [CommonModule, ColorBlockComponent],
  template: `
    <div class="Palette">
      @for (color of colors; track color.id) {
        <app-color-block 
          [color]="color"
          (toggleLock)="toggleLock.emit($event)"
          (updateColor)="handleUpdateProxy(color.id, $event)"
        ></app-color-block>
      }
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      flex-grow: 1;
    }

    .Palette { 
      display: flex; 
      height: 100%;
      width: 100%;
      flex-direction: column; 
    } 

    app-color-block {
      display: flex;
      flex-grow: 1;
      width: 100%;
    }

    @media (min-width: 768px) { 
      .Palette { flex-direction: row; }
      app-color-block { width: auto; height: 100%; }
    }
  `]
})
export class PaletteComponent {
  @Input() colors: Color[] = [];
  @Output() toggleLock = new EventEmitter<string>();
  @Output() updateColor = new EventEmitter<{id: string, hex: string}>();

  handleUpdateProxy(id: string, hex: string) {
    this.updateColor.emit({ id, hex });
  }
}