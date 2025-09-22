import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./common-ui/header/header.component";
import { FooterComponent } from "./common-ui/footer/footer.component";
import { HotelCardComponent } from "./common-ui/hotel-card/hotel-card.component";
import { AuthPageComponent } from './pages/auth-page/auth-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'AngularPR';
}
