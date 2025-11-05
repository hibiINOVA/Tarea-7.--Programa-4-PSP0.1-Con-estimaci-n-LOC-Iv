import { Component } from '@angular/core';
import { ListaTareasComponent } from '../../components/lista-tareas/lista-tareas.component';

@Component({
  selector: 'app-home',
  imports: [ListaTareasComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
}
