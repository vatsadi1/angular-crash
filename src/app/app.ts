import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './components/header/header'
import { TasksComponent } from './components/tasks/tasks';
 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,TasksComponent],
  standalone:true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   
}
