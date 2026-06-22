import { Component } from '@angular/core';
 import { Item } from '../item/item';
 
 
@Component({
  selector: 'app-tasks',
  imports: [Item],
  standalone:true,
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class TasksComponent {
 
}
