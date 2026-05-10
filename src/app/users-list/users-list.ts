import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from "./user/user";

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, User],//מייבאת אותה כאן כדי להשתמש בה בHTML
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
  template: `
    @for (u of users; track u.id) {
       <app-user [user]="u" (select)="..."></app-user>
    }
  `
})

export class UsersList {
  // מקבל את הרשימה מהאבא
  @Input() users: any[] = [];
  // שולח לאבא את ה-ID
  @Output() userSelected = new EventEmitter<string>();

  selectUser(userId: string) {
    this.userSelected.emit(userId); // שולח את ה-ID של המשתמש שנבחר

  }
}
