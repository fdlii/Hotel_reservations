import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-filter2',
  standalone: true,
  imports: [],
  templateUrl: './filter2.component.html',
  styleUrl: './filter2.component.scss'
})
export class Filter2Component {
  @Output() filterChange2 = new EventEmitter<string>();

  OnFilterChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.filterChange2.emit(target.value);
  }
}
