import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { DUMMY_TASKS } from './fake-tasks';
import { NewTask } from './new-task/new-task';
import { NewTaskData } from './new-task/newTask.model';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [Task, NewTask],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
  // template: `
  //   @for (t of selectedUserTasks; track t.id) {
  //      <app-task [task]="t"></app-task>
  //   }
  // `
})
export class TasksList {
  @Input({ required: true }) userId!: string; // מקבל את ה-ID של המשתמש שנבחר
  @Input({ required: true }) name!: string; // מקבל את שם היוזר מהאבא
  @Input() user!: any;

  tasks = DUMMY_TASKS;

  // פילטור המשימות כך שיופיעו רק אלו ששייכות ל-userId הנבחר
  get selectedUserTasks() {
    return this.tasks.filter((task) => task.userId === this.userId);
  }

  onCompleteTask(id: string) {
    //  מערך חדש שלא כולל את ה-ID שקיבלנו
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  isAddingTask = false; // בהתחלה הטופס סגור

  onStartAddTask() {
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }
  onAddTask(taskData: NewTaskData) {
    this.tasks.unshift({ // מוסיף את המשימה לתחילת הרשימה
      id: 't' + (this.tasks.length + 1),
      userId: this.userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate
    });
    this.isAddingTask = false; // סוגר את הטופס אוטומטית
  }


}
