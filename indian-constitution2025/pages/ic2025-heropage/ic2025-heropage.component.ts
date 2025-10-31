import { Component } from '@angular/core';

@Component({
  selector: 'app-ic2025-heropage',
  templateUrl: './ic2025-heropage.component.html',
  styleUrls: ['./ic2025-heropage.component.scss']
})
export class Ic2025HeropageComponent {
  language: 'ta' | 'en' = 'ta';

  toggleLanguage() {
    this.language = this.language === 'ta' ? 'en' : 'ta';
  }

  openPrizeDetails() {
    const modal = new (window as any).bootstrap.Modal(document.getElementById('prizeDetailsModal'));
    modal.show();
  }
  openExamDetails() {
    const modal = new (window as any).bootstrap.Modal(document.getElementById('examDetailsModal'));
    modal.show();
  }

  openInstruction() {
    const modal = new (window as any).bootstrap.Modal(document.getElementById('instructionModal'));
    modal.show();
  }

}
