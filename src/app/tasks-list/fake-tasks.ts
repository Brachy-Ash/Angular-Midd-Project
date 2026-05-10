import { OneTask } from './task/task.model';

export const DUMMY_TASKS: OneTask[] = [
  { id: 't1', userId: '1', title: 'ללמוד אנגולר', summary: 'לעבור על כל המדריכים של ה-Components', dueDate: '2025-12-31' },
  { id: 't2', userId: '2', title: 'לקנות אוכל', summary: 'לקנות לחם, חלב וגבינה', dueDate: '2025-05-01' },
  { id: 't3', userId: '1', title: 'לתרגל CSS', summary: 'לסדר את העיצוב של רשימת המשימות', dueDate: '2025-06-15' }
];