import { Routes } from "@angular/router";
import { PlantationForm } from "./plantation-form/plantation-form";
import { Plantations } from "./plantations/plantations";

export const PLANTATIONS_ROUTES: Routes = [
    { path: '', component: Plantations },
    { path: 'new', component: PlantationForm },
    { path: 'edit/:id', component: PlantationForm }
];