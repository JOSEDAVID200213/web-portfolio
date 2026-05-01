import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { TimelineItemComponent } from '../../shared/components/timeline-item/timeline-item.component';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [TimelineItemComponent],
  templateUrl: './experience.component.html',
})
export class ExperienceComponent {
  protected readonly portfolio = inject(PortfolioService);
}
