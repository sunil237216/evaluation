import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Subject} from 'rxjs';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue.model';

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './issue-list.component.html',
  styleUrl: './issue-list.component.scss'
})
export class IssueListComponent implements OnInit, OnDestroy {
  issues: Issue[] = [];
  filteredIssues: Issue[] = [];
  searchControl = new FormControl('');
  sortByControl = new FormControl('priority');
  private destroy$ = new Subject<void>();

  priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };

  constructor(private issueService: IssueService) {}

  ngOnInit(): void {

  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private sortIssues(issues: Issue[], sortBy: string): Issue[] {
    const sorted = [...issues];
    
    // TODO: Implement sorting logic for each case
    switch (sortBy) {
      case 'priority':
        // TODO: Sort by priority using this.priorityOrder

        break;
      case 'date':
        // TODO: Sort by createdAt (newest first)
 
        break;
      case 'title':
        // TODO: Sort alphabetically by title

        break;
      case 'status':
        // TODO: Sort alphabetically by status
        break;
    }
    
    return sorted;
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }
}
