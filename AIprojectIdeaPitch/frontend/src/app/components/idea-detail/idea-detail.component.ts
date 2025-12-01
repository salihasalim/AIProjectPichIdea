import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IdeaService } from '../../services/idea.service';
import { Idea } from '../../models/idea.model';

@Component({
  selector: 'app-idea-detail',
  template: `
    <div *ngIf="idea" class="row justify-content-center">
      <div class="col-md-8">
        <div class="card">
          <div class="card-header d-flex justify-content-between align-items-center">
            <h2 class="mb-0">{{ idea.title }}</h2>
            <div class="btn-group">
              <a [routerLink]="['/ideas', idea.id, 'edit']" class="btn btn-outline-primary btn-sm">Edit</a>
              <button (click)="deleteIdea()" class="btn btn-outline-danger btn-sm">Delete</button>
            </div>
          </div>
          <div class="card-body">
            <p class="card-text">{{ idea.description }}</p>
            
            <div class="row mb-3">
              <div class="col-sm-6">
                <strong>Category:</strong> {{ idea.category || 'General' }}
              </div>
              <div class="col-sm-6">
                <strong>Author:</strong> {{ idea.author || 'Anonymous' }}
              </div>
            </div>
            
            <div class="row mb-3">
              <div class="col-sm-6">
                <strong>Created:</strong> {{ idea.createdDate | date:'medium' }}
              </div>
              <div class="col-sm-6" *ngIf="idea.updatedDate !== idea.createdDate">
                <strong>Updated:</strong> {{ idea.updatedDate | date:'medium' }}
              </div>
            </div>
            
            <div class="d-flex justify-content-between align-items-center">
              <a routerLink="/ideas" class="btn btn-secondary">? Back to Ideas</a>
              <button (click)="voteForIdea()" class="btn btn-success">
                ?? Vote ({{ idea.votes }})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="text-center" *ngIf="!idea && !loading">
      <h4>Idea not found</h4>
      <a routerLink="/ideas" class="btn btn-primary">Back to Ideas</a>
    </div>

    <div class="text-center" *ngIf="loading">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  `,
  styleUrl: './idea-detail.component.css'
})
export class IdeaDetailComponent implements OnInit {
  idea?: Idea;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ideaService: IdeaService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      if (id) {
        this.loadIdea(id);
      }
    });
  }

  loadIdea(id: number): void {
    this.loading = true;
    this.ideaService.getIdea(id).subscribe({
      next: (idea: Idea) => {
        this.idea = idea;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading idea:', error);
        this.loading = false;
      }
    });
  }

  voteForIdea(): void {
    if (this.idea) {
      this.ideaService.voteForIdea(this.idea.id).subscribe({
        next: (updatedIdea: Idea) => {
          this.idea = updatedIdea;
        },
        error: (error) => {
          console.error('Error voting for idea:', error);
        }
      });
    }
  }

  deleteIdea(): void {
    if (this.idea && confirm('Are you sure you want to delete this idea?')) {
      this.ideaService.deleteIdea(this.idea.id).subscribe({
        next: () => {
          this.router.navigate(['/ideas']);
        },
        error: (error) => {
          console.error('Error deleting idea:', error);
        }
      });
    }
  }
}