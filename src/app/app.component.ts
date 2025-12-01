import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaletteComponent } from './components/palette.component';
import { ControlsComponent } from './components/controls.component';
import { SavedPalettesComponent } from './components/saved-palettes.component';
import { Color } from './models/color.interface';
import { createColorObject, generateRandomPalette } from './utils/color.utils';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PaletteComponent, ControlsComponent, SavedPalettesComponent],
  template: `
    <div class="App">
      <app-controls 
        (generate)="onGenerate()" 
        (save)="onSave()">
      </app-controls>

      <app-palette 
        [colors]="colors"
        (toggleLock)="onToggleLock($event)"
        (updateColor)="onUpdateColor($event)">
      </app-palette>

      <app-saved-palettes 
        [savedPalettes]="savedPalettes"
        (loadPalette)="onLoad($event)">
      </app-saved-palettes>
    </div>
  `,
  styles: [`
    :host { 
      display: flex; 
      flex-direction: column; 
      min-height: 100vh; 
      font-family: Inter, system-ui, sans-serif; 
      background-color: #242424; 
      color: rgba(255, 255, 255, 0.87); 
    }
    .App { 
      display: flex; 
      flex-direction: column; 
      flex-grow: 1; 
      width: 100%; /* Додайте це */
    }
    /* Додайте це, щоб <app-palette> всередині .App теж розтягувався */
    app-palette {
      display: flex;
      flex-grow: 1;
      width: 100%;
    }
  `]
})
export class AppComponent {
  colors: Color[] = Array.from({ length: 5 }, () => createColorObject());
  savedPalettes: Color[][] = [];

  onGenerate() {
    this.colors = generateRandomPalette(this.colors);
  }

  onToggleLock(id: string) {
    this.colors = this.colors.map(c => 
      c.id === id ? { ...c, isLocked: !c.isLocked } : c
    );
  }

  onUpdateColor(event: {id: string, hex: string}) {
    this.colors = this.colors.map(c => 
      c.id === event.id ? { ...c, hex: event.hex } : c
    );
  }

  onSave() {
    this.savedPalettes = [this.colors, ...this.savedPalettes];
  }

  onLoad(palette: Color[]) {
    this.colors = palette;
  }
}