import { Component,Input,Output,EventEmitter} from '@angular/core';
import { NgStyle } from '@angular/common';
@Component({
  selector: 'app-button',
  imports: [NgStyle],
  standalone:true,
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  @Input()  text!:string;  // "Trust me, Angular will assign a value before I use it."
  @Input()  color!:string;
  @Output() btnClick = new EventEmitter()

  onClick (){
     this.btnClick.emit()
  }

}
