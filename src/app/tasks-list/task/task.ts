import { Component, Input, Output, EventEmitter } from '@angular/core';
import { OneTask } from './task.model'

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
  standalone: true,

})

export class Task {
@Input({ required: true }) task!: OneTask; // מקבל משימה אחת שלמה
  @Output() complete = new EventEmitter<string>(); // מוציא את ה-ID של המשימה (שלב 10)

  onCompleteTask() {
    this.complete.emit(this.task.id);
  }
}
