// הוא מחזיק את הנתונים (users) ואת המצב הנוכחי (מי המשתמש שנבחר). 
// ---- הוא גם אחראי על הטיפול באירוע של בחירת משתמש ועדכון המצב בהתאם.
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { User } from './users-list/user/user';
import { TasksList } from './tasks-list/tasks-list';
import { NewUser } from './users-list/new-user/new-user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, User, TasksList, NewUser],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('brachys_app');

  users = [
    { id: '1', name: 'Adir', avatar: 'assets/ADIR.png' },
    { id: '2', name: 'Brachy', avatar: 'assets/BRACHY.png' }
  ];

  selectedUserId?: string; // שלב 4: משתנה שיכול להיות null/undefined

  // getter למציאת האובייקט המלא של המשתמש שנבחר
  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserId);
  }

  onSelectUser(id: string) {
    this.selectedUserId = id; // זה מה שגורם לאנגולר להבין שמשהו השתנה
    console.log('Selected user ID:', id); // תוסיפי את זה כדי לראות ב-Console אם הלחיצה עובדת
  }

  isAddingUser = false; // משתנה שקובע אם להציג את הטופס

  onStartAddUser() {
    this.isAddingUser = true;
  }

  onCloseAddUser() {
    this.isAddingUser = false;
  }

  onAddUser(formValue: any) {
  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
  
  // איחוד השמות למחרוזת אחת
  const fullName = `${formValue.names.firstName} ${formValue.names.lastName}`.trim();
  
  const newUser = {
    id: id,
    name: fullName,
    avatar: 'assets/default-user.png' // או נתיב אחר
  };

  this.users.push(newUser); // הוספה למערך המשתמשים הקיים
  this.isAddingUser = false; // סגירת הטופס
}
}
