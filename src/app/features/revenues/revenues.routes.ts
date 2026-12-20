import { Routes } from "@angular/router";
import { Revenues } from "./revenues/revenues";
import { RevenueForm } from "./revenue-form/revenue-form";

export const REVENUES_ROUTES: Routes = [
  { path: '', component: Revenues },
  { path: 'new', component: RevenueForm },
  { path: 'edit/:id', component: RevenueForm }
];