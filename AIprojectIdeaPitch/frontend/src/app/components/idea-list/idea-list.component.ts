import { Component, OnInit } from '@angular/core';
import { IdeaService } from '../../services/idea.service';
import { Idea } from '../../models/idea.model';

@Component({
  selector: 'app-idea-list',
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Project Ideas</h2>
      <a routerLink="/ideas/new" class="btn btn-primary">
        <i class="fas fa-plus"></i> Add New Idea
      </a>
    </div>

    <div class="row" *ngIf="ideas.length > 0">
      <div class="col-md-6 col-lg-4 mb-4" *ngFor="let idea of ideas">
        <div class="card idea-card h-100">
          <div class="card-body">
            <h5 class="card-title">{{ idea.title }}</h5>
            <p class="card-text">{{ idea.description | slice:0:150 }}{{ idea.description.length > 150 ? '...' : '' }}</p>
            <div class="d-flex justify-content-between align-items-center">
              <small class="text-muted">
                <strong>Category:</strong> {{ idea.category || 'General' }}
              </small>
              <small class="text-muted">
                <strong>Author:</strong> {{ idea.author || 'Anonymous' }}
              </small>
            </div>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <div class="btn-group">
                <a [routerLink]="['/ideas', idea.id]" class="btn btn-outline-primary btn-sm">View</a>
                <button (click)="deleteIdea(idea.id)" class="btn btn-outline-danger btn-sm">Delete</button>
              </div>
              <button (click)="voteForIdea(idea.id)" class="btn btn-success btn-sm vote-button">
                ?? {{ idea.votes }}
              </button>
            </div>
            <small class="text-muted d-block mt-2">
              Created: {{ idea.createdDate | date:'short' }}
            </small>
          </div>
        </div>
      </div>
    </div>

    <div class="text-center" *ngIf="ideas.length === 0 && !loading">
      <h4>No ideas yet!</h4>
      <p class="text-muted">Be the first to share your AI project idea.</p>
      <a routerLink="/ideas/new" class="btn btn-primary">Add First Idea</a>
    </div>

    <div class="text-center" *ngIf="loading">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  `,
  styleUrl: './idea-list.component.css'
})
export class IdeaListComponent implements OnInit {
  ideas: Idea[] = [];
  loading = true;

  constructor(private ideaService: IdeaService) { }

  ngOnInit(): void {
    this.loadIdeas();
  }

  loadIdeas(): void {
    this.loading = true;
    this.ideaService.getIdeas().subscribe({
      next: (ideas) => {
        this.ideas = ideas;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading ideas:', error);
        this.loading = false;
      }
    });
  }

  voteForIdea(id: number): void {
    this.ideaService.voteForIdea(id).subscribe({
      next: (updatedIdea) => {
        const index = this.ideas.findIndex(idea => idea.id === id);
        if (index !== -1) {
          this.ideas[index] = updatedIdea;
        }
      },
      error: (error) => {
        console.error('Error voting for idea:', error);
      }
    });
  }

  deleteIdea(id: number): void {
    if (confirm('Are you sure you want to delete this idea?')) {
      this.ideaService.deleteIdea(id).subscribe({
        next: () => {
          this.ideas = this.ideas.filter(idea => idea.id !== id);
        },
        error: (error) => {
          console.error('Error deleting idea:', error);
        }
      });
    }
  }
}