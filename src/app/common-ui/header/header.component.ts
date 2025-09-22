import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { DataService } from '../../shared/services/data.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  constructor(private router: Router, private dataService: DataService) {}

  logout() {
    this.dataService.setLogin('');
    localStorage.removeItem('login');
    localStorage.removeItem('hotel');
    localStorage.removeItem('room');
    localStorage.removeItem('price');

    this.router.navigate(['']);
  }
}

