import { Component, signal } from '@angular/core';
import { NgIf , NgFor} from '@angular/common';
@Component({
  selector: 'app-control-flow',
  imports: [NgIf, NgFor],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css'
})
export class ControlFlow {
  isVisible = signal<boolean>(true);
  items = signal<string[]>(['Item 1', 'Item 2', 'Item 3']);

  toggleVisibility() {
    this.isVisible.set(!this.isVisible());
  }
}
