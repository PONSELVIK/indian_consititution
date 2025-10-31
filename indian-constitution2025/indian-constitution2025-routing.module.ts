import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndianConstitution2025Component } from './indian-constitution2025.component';

const routes: Routes = [{ path: '', component: IndianConstitution2025Component }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class IndianConstitution2025RoutingModule { }
