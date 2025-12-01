import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Color } from '../models/color.interface';

@Component({
  selector: 'app-saved-palettes',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (savedPalettes.length) {
      <div class="SavedPalettes">
        <h3>Saved Palettes</h3>
        <div class="list">
          @for (palette of savedPalettes; track $index) {
            <div class="item" (click)="loadPalette.emit(palette)">
              @for (color of palette; track color.id) {
                <div class="item-color" [style.background-color]="color.hex"></div>
              }
              <button class="copy-btn" (click)="handleCopyCSS($event, palette, $index)">
                {{ copiedIndex === $index ? 'COPIED' : 'CSS' }}
              </button>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .SavedPalettes { padding: 1rem; background-color: #1a1a1a; border-top: 1px solid #444; color: white; }
    .SavedPalettes h3 { text-align: center; margin-bottom: 1rem; }
    .list { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: center; }
    .item { display: flex; width: 150px; height: 50px; border-radius: 8px; overflow: hidden; cursor: pointer; border: 2px solid #555; position: relative; transition: 0.2s; }
    .item:hover { transform: scale(1.05); border-color: #aaa; }
    .item-color { flex-grow: 1; height: 100%; }
    .copy-btn { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(0,0,0,0.7); color: white; border: none; font-weight: bold; opacity: 0; transition: 0.2s; cursor: pointer; }
    .item:hover .copy-btn { opacity: 1; }
  `]
})
export class SavedPalettesComponent {
  @Input() savedPalettes: Color[][] = [];
  @Output() loadPalette = new EventEmitter<Color[]>();
  
  copiedIndex: number | null = null;

  handleCopyCSS(event: Event, palette: Color[], index: number) {
    event.stopPropagation();
    const cssString = `:root {\n${palette.map((c, i) => `  --color-${i + 1}: ${c.hex};`).join('\n')}\n}`;
    navigator.clipboard.writeText(cssString);
    this.copiedIndex = index;
    setTimeout(() => this.copiedIndex = null, 1500);
  }
}