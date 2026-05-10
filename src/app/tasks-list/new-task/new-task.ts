import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
import { NewTaskData } from './newTask.model';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<NewTaskData>();

  // משתנים שיחזיקו את ערכי הטופס (נשתמש בהם בשלב הבא)
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';

onSubmit(form: NgForm) {
    console.log('Form Submitted!', form.value);
    
    this.add.emit({
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enteredDate
    });

    // אופציונלי: אפשר גם לסגור את הטופס מיד אחרי השליחה
    // this.close.emit(); 
  }

  onCancel() {
    this.close.emit();
  }
}