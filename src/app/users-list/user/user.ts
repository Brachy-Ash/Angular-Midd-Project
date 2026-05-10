import { Component, Input, Output, EventEmitter } from '@angular/core';
import { UserData } from './user.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class User {
  //העברת כל הנתונים באובייקט אחד
  @Input({ required: true }) user!: UserData;

  //קבלת מידע האם המשתמש הנוכחי נבחר
  @Input({ required: true }) selected!: boolean;

  // Output שמפרסם את ה-ID בלחיצה
  @Output() select = new EventEmitter<string>();

  onSelectUser() {
    this.select.emit(this.user.id);
  }


}