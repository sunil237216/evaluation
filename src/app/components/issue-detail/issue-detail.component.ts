import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subject, takeUntil, switchMap } from 'rxjs';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue.model';

@Component({
  selector: 'app-issue-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './issue-detail.component.html',
  styleUrl: './issue-detail.component.scss'
})
export class IssueDetailComponent implements OnInit, OnDestroy {
  issue: Issue | undefined;
  loading = true;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private issueService: IssueService
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(
      switchMap(params => {
        const id = +params['id'];
        return this.issueService.getIssueById(id);
      }),
      takeUntil(this.destroy$)
    ).subscribe({
      next: (issue) => {
        this.issue = issue;
        this.loading = false;
        if (!issue) {
          this.error = 'Issue not found';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = 'Failed to load issue';
        console.error('Error loading issue:', err);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }

  getStatusClass(status: string): string {
    return `status-${status}`;
  }

  onDelete(): void {
    if (this.issue && confirm('Are you sure you want to delete this issue?')) {
      this.issueService.deleteIssue(this.issue.id).subscribe({
        next: (success) => {
          if (success) {
            this.router.navigate(['/issues']);
          } else {
            alert('Failed to delete issue');
          }
        },
        error: (err) => {
          console.error('Error deleting issue:', err);
          alert('Failed to delete issue');
        }
      });
    }
  }

  onUpdateStatus(newStatus: 'open' | 'in-progress' | 'resolved' | 'closed'): void {
    if (this.issue) {
      this.issueService.updateIssue(this.issue.id, { status: newStatus }).subscribe({
        next: (updated) => {
          if (updated) {
            this.issue = updated;
          }
        },
        error: (err) => {
          console.error('Error updating status:', err);
          alert('Failed to update status');
        }
      });
    }
  }
}
