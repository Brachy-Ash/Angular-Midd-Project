import { Component, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { FormArray } from '@angular/forms';

// פתרון שלב 9: פונקציית הוולידציה נכתבת כאן, מחוץ לקלאס
// היא מקבלת AbstractControl (שבמקרה שלנו יהיה ה-FormGroup של הסיסמאות)
function passwordMatchValidator(control: AbstractControl) {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  // אם הערכים זהים, מחזירים null (תקין). אם לא, מחזירים אובייקט שגיאה.
  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-new-user',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new-user.html',
  styleUrl: './new-user.css',
})

export class NewUser {
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<any>();

  categoriesList = ['Work', 'Personal', 'Urgent']; // הרשימה שתופיע במסך

  // הגדרת הטופס עם קבוצות מקוננות (Nested Groups)
  form = new FormGroup({
    names: new FormGroup({
      firstName: new FormControl('', { validators: [Validators.required, Validators.maxLength(18)] }),
      lastName: new FormControl('', { validators: [Validators.required, Validators.maxLength(18)] }),
    }),
    email: new FormControl('', { validators: [Validators.required, Validators.email] }),
    passwords: new FormGroup({
      password: new FormControl('', { validators: [Validators.required, Validators.minLength(6)] }),
      confirmPassword: new FormControl('', { validators: [Validators.required] }),
    }, { validators: [passwordMatchValidator] }),
    // יצירת מערך של קונטרולים - אחד לכל קטגוריה
    categories: new FormArray(
      this.categoriesList.map(() => new FormControl(false))
    )
  });



  // Getter נוח כדי להגיע למערך ב-HTML
  get categoriesControls() {
    return (this.form.get('categories') as FormArray).controls;
  }

  onSubmit() {
    console.log('Form Valid:', this.form.valid);
    console.log('Form Values:', this.form.value);
  }

  onCancel() {
    this.close.emit();
  }

  onSubmitUser() {
  if (this.form.invalid) {
    return; // אם הטופס לא תקין, הוא לא ישלח כלום
  }

  console.log('Sending data to parent:', this.form.value); // הוסיפי את זה לבדיקה
  this.add.emit(this.form.value);
  }
}
