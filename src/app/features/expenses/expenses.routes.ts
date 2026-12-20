import { Routes } from "@angular/router";
import { Expenses } from "./expenses/expenses";
import { ExpensesForm } from "./expenses-form/expenses-form";

export const EXPENSES_ROUTES: Routes = [
  { path: '', component: Expenses },
  { path: 'new', component: ExpensesForm },
  { path: 'edit/:id', component: ExpensesForm }
];