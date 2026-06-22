import { Component } from '@angular/core';
import { Task } from '../../../Task';
import { Tasks } from '../../../mock-tasks';
import { NgFor } from '@angular/common';
 
@Component({
  selector: 'app-item',
  imports: [NgFor],
  standalone:true,
  templateUrl: './item.html',
  styleUrl: './item.css',
})
export class Item {
  tasks:Task[] = Tasks

}
