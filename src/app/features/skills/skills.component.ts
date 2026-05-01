import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SkillBadgeComponent } from '../../shared/components/skill-badge/skill-badge.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SkillBadgeComponent],
  templateUrl: './skills.component.html',
})
export class SkillsComponent {
  protected readonly portfolio = inject(PortfolioService);
}
