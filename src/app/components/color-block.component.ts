import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Color } from '../models/color.interface';
import chroma from 'chroma-js';

@Component({
  selector: 'app-color-block',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ColorBlock" [style.background-color]="color.hex">
      <button 
        class="lock-btn" 
        [class.is-locked]="color.isLocked"
        (click)="toggleLock.emit(color.id)">
        @if (color.isLocked) { 🔒 } @else { 🔓 }
      </button>

      <div class="sliders">
        <label><span>H</span> <input type="range" min="0" max="360" [value]="h" (input)="handleSliderChange('h', $event)"></label>
        <label><span>S</span> <input type="range" min="0" max="1" step="0.01" [value]="s" (input)="handleSliderChange('s', $event)"></label>
        <label><span>L</span> <input type="range" min="0" max="1" step="0.01" [value]="l" (input)="handleSliderChange('l', $event)"></label>
      </div>

      <h2 class="hex" (click)="handleCopy()">
        {{ isCopied ? 'COPIED!' : color.hex }}
      </h2>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      flex-grow: 1;
      width: 100%;
      height: 100%;
    }

    .ColorBlock { 
      width: 100%;
      flex-grow: 1; 
      display: flex; 
      flex-direction: column; 
      justify-content: space-between; 
      align-items: center; 
      padding: 1.5rem; 
      position: relative; 
      min-height: 300px; 
    }
    .ColorBlock { flex-grow: 1; display: flex; flex-direction: column; justify-content: space-between; align-items: center; padding: 1.5rem; position: relative; height: 100%; min-height: 300px; }
    .hex { font-size: 1.25rem; cursor: pointer; padding: 0.5rem; border-radius: 8px; background-color: rgba(0,0,0,0.1); text-shadow: 0 0 8px rgba(0,0,0,0.5); color: white; margin: 0; }
    .hex:hover { background-color: rgba(0,0,0,0.25); }
    .lock-btn { position: absolute; top: 1.5rem; right: 1.5rem; font-size: 1.5rem; background: none; border: none; cursor: pointer; opacity: 0.5; filter: drop-shadow(0 0 2px rgba(0,0,0,0.5)); transition: 0.2s; }
    .lock-btn:hover { opacity: 1; transform: scale(1.1); }
    .lock-btn.is-locked { opacity: 1; }
    .sliders { display: flex; flex-direction: column; gap: 0.5rem; width: 80%; max-width: 200px; background-color: rgba(0,0,0,0.2); padding: 1rem; border-radius: 8px; }
    .sliders label { display: flex; justify-content: space-between; font-size: 0.9rem; color: white; text-shadow: 0 0 4px rgba(0,0,0,0.5); }
    .sliders input { width: 70%; }
  `]
})
export class ColorBlockComponent {
  @Input({ required: true }) color!: Color;
  @Output() toggleLock = new EventEmitter<string>();
  @Output() updateColor = new EventEmitter<string>();

  isCopied = false;

  get h() { return chroma(this.color.hex).hsl()[0] || 0; }
  get s() { return chroma(this.color.hex).hsl()[1] || 0; }
  get l() { return chroma(this.color.hex).hsl()[2] || 0; }

  handleCopy() {
    navigator.clipboard.writeText(this.color.hex);
    this.isCopied = true;
    setTimeout(() => this.isCopied = false, 1500);
  }

  handleSliderChange(type: 'h'|'s'|'l', event: Event) {
    const val = parseFloat((event.target as HTMLInputElement).value);
    const newHsl: [number, number, number] = [
      type === 'h' ? val : this.h,
      type === 's' ? val : this.s,
      type === 'l' ? val : this.l
    ];
    this.updateColor.emit(chroma.hsl(...newHsl).hex());
  }
}