import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, delay } from 'rxjs';
import { Issue } from '../models/issue.model';

@Injectable({
  providedIn: 'root'
})
export class IssueService {
  private issues: Issue[] = [
    {
      id: 1,
      title: 'Login page not responsive',
      description: 'The login page does not adapt well to mobile devices. Elements overlap on small screens.',
      priority: 'high',
      status: 'open',
      createdAt: new Date('2025-11-01'),
      updatedAt: new Date('2025-11-01')
    },
    {
      id: 2,
      title: 'Add dark mode support',
      description: 'Users have requested a dark mode theme for better viewing at night.',
      priority: 'medium',
      status: 'in-progress',
      createdAt: new Date('2025-11-03'),
      updatedAt: new Date('2025-11-05')
    },
    {
      id: 3,
      title: 'Database connection timeout',
      description: 'Production database intermittently times out causing 500 errors.',
      priority: 'critical',
      status: 'open',
      createdAt: new Date('2025-11-05'),
      updatedAt: new Date('2025-11-05')
    },
    {
      id: 4,
      title: 'Update user documentation',
      description: 'User manual needs to be updated to reflect new features in v2.0.',
      priority: 'low',
      status: 'open',
      createdAt: new Date('2025-10-28'),
      updatedAt: new Date('2025-10-28')
    },
    {
      id: 5,
      title: 'Fix email notification bug',
      description: 'Email notifications are not being sent when issues are assigned.',
      priority: 'high',
      status: 'resolved',
      createdAt: new Date('2025-10-25'),
      updatedAt: new Date('2025-11-02')
    },
    {
      id: 6,
      title: 'Improve search performance',
      description: 'Search functionality is slow with large datasets. Needs optimization.',
      priority: 'medium',
      status: 'in-progress',
      createdAt: new Date('2025-11-02'),
      updatedAt: new Date('2025-11-06')
    }
  ];

  private issuesSubject = new BehaviorSubject<Issue[]>(this.issues);
  public issues$ = this.issuesSubject.asObservable();

  private nextId = 7;

  constructor() {}

  getIssues(): Observable<Issue[]> {
    return this.issues$.pipe(delay(100)); // Simulate API delay
  }

  getIssueById(id: number): Observable<Issue | undefined> {
    return this.issues$.pipe(
      map(issues => issues.find(issue => issue.id === id)),
      delay(100)
    );
  }

  createIssue(issue: Omit<Issue, 'id' | 'createdAt' | 'updatedAt'>): Observable<Issue> {
    const newIssue: Issue = {
      ...issue,
      id: this.nextId++,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.issues = [...this.issues, newIssue];
    this.issuesSubject.next(this.issues);
    
    return new BehaviorSubject(newIssue).asObservable().pipe(delay(100));
  }

  updateIssue(id: number, updates: Partial<Issue>): Observable<Issue | undefined> {
    const index = this.issues.findIndex(issue => issue.id === id);
    
    if (index !== -1) {
      this.issues[index] = {
        ...this.issues[index],
        ...updates,
        updatedAt: new Date()
      };
      this.issuesSubject.next([...this.issues]);
      return new BehaviorSubject(this.issues[index]).asObservable().pipe(delay(100));
    }
    
    return new BehaviorSubject(undefined).asObservable().pipe(delay(100));
  }

  deleteIssue(id: number): Observable<boolean> {
    const index = this.issues.findIndex(issue => issue.id === id);
    
    if (index !== -1) {
      this.issues = this.issues.filter(issue => issue.id !== id);
      this.issuesSubject.next(this.issues);
      return new BehaviorSubject(true).asObservable().pipe(delay(100));
    }
    
    return new BehaviorSubject(false).asObservable().pipe(delay(100));
  }
}
