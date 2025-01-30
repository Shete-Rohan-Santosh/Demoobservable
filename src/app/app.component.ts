import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MovielistComponent } from './movielist/movielist.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MovielistComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'observableApp';
}
