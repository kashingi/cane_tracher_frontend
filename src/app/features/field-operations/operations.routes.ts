import { Routes } from "@angular/router";
import { FieldOperations } from "./field-operations/field-operations";
import { OperationForm } from "./operation-form/operation-form";

export const FIELD_OPERATIONS_ROUTES: Routes = [
  { path: '', component: FieldOperations},
  { path: 'new', component: FieldOperations },
  { path: 'edit/:id', component: OperationForm }
];