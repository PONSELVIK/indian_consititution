import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IndianConstitution2025RoutingModule } from './indian-constitution2025-routing.module';
import { IndianConstitution2025Component } from './indian-constitution2025.component';
import { PlanCoreModule } from '../plan-core/plan-core.module';
import { Ic2025HeropageComponent } from './pages/ic2025-heropage/ic2025-heropage.component';


@NgModule({
  declarations: [
    IndianConstitution2025Component,
    Ic2025HeropageComponent,
  ],
  imports: [
    CommonModule,
    IndianConstitution2025RoutingModule,
    PlanCoreModule
  ]
})
export class IndianConstitution2025Module { }
