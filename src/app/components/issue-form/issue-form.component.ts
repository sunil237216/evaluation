import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IssueService } from '../../services/issue.service';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './issue-form.component.html',
  styleUrl: './issue-form.component.scss'
})
export class IssueFormComponent implements OnInit {
  issueForm!: FormGroup;
  isSubmitting = false;
  submitError: string | null = null;

  priorities = ['low', 'medium', 'high', 'critical'];
  statuses = ['open', 'in-progress', 'resolved', 'closed'];

  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.issueForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      priority: ['medium', Validators.required],
      status: ['open', Validators.required]
    });
  }

  get title() {
    return this.issueForm.get('title');
  }

  get description() {
    return this.issueForm.get('description');
  }

  get priority() {
    return this.issueForm.get('priority');
  }

  get status() {
    return this.issueForm.get('status');
  }

  onSubmit(): void {
    if (this.issueForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      this.submitError = null;

      this.issueService.createIssue(this.issueForm.value).subscribe({
        next: (issue) => {
          this.isSubmitting = false;
          this.router.navigate(['/issues', issue.id]);
        },
        error: (error) => {
          this.isSubmitting = false;
          this.submitError = 'Failed to create issue. Please try again.';
          console.error('Error creating issue:', error);
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.issueForm.controls).forEach(key => {
        this.issueForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/issues']);
  }
}
