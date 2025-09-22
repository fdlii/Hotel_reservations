import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
  standalone: true
})
export class FilterComponent {
  @Output() filterChange = new EventEmitter<string>();

  onFilterChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.filterChange.emit(target.value); // Отправляем выбранное значение фильтра
  }
}