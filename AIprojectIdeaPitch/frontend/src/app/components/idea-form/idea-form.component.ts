import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IdeaService } from '../../services/idea.service';
import { Idea } from '../../models/idea.model';

@Component({
  selector: 'app-idea-form',
  template: `
    <div class="row justify-content-center">
      <div class="col-md-8">
        <div class="card">
          <div class="card-header">
            <h3>{{ isEditing ? 'Edit' : 'Add New' }} Idea</h3>
          </div>
          <div class="card-body">
            <form [formGroup]="ideaForm" (ngSubmit)="onSubmit()">
              <div class="mb-3">
                <label for="title" class="form-label">Title <span class="text-danger">*</span></label>
                <input type="text" class="form-control" id="title" formControlName="title"
                       [class.is-invalid]="ideaForm.get('title')?.invalid && ideaForm.get('title')?.touched">
                <div class="invalid-feedback" *ngIf="ideaForm.get('title')?.invalid && ideaForm.get('title')?.touched">
                  Title is required and must be less than 200 characters.
                </div>
              </div>

              <div class="mb-3">
                <label for="description" class="form-label">Description <span class="text-danger">*</span></label>
                <textarea class="form-control" id="description" rows="5" formControlName="description"
                          [class.is-invalid]="ideaForm.get('description')?.invalid && ideaForm.get('description')?.touched">
                </textarea>
                <div class="invalid-feedback" *ngIf="ideaForm.get('description')?.invalid && ideaForm.get('description')?.touched">
                  Description is required and must be less than 1000 characters.
                </div>
              </div>

              <div class="mb-3">
                <label for="category" class="form-label">Category</label>
                <select class="form-select" id="category" formControlName="category">
                  <option value="">Select a category</option>
                  <option value="Machine Learning">Machine Learning</option>
                  <option value="Natural Language Processing">Natural Language Processing</option>
                  <option value="Computer Vision">Computer Vision</option>
                  <option value="Robotics">Robotics</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Game Development">Game Development</option>
                  <option value="IoT">Internet of Things</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div class="mb-3" *ngIf="!isEditing">
                <label for="author" class="form-label">Author</label>
                <input type="text" class="form-control" id="author" formControlName="author"
                       placeholder="Your name (optional)">
              </div>

              <div class="d-flex gap-2">
                <button type="submit" class="btn btn-primary" [disabled]="ideaForm.invalid || submitting">
                  <span *ngIf="submitting" class="spinner-border spinner-border-sm me-2"></span>
                  {{ isEditing ? 'Update' : 'Create' }} Idea
                </button>
                <a routerLink="/ideas" class="btn btn-secondary">Cancel</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './idea-form.component.css'
})
export class IdeaFormComponent implements OnInit {
  ideaForm: FormGroup;
  isEditing = false;
  ideaId?: number;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private ideaService: IdeaService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.ideaForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: ['', [Validators.required, Validators.maxLength(1000)]],
      category: [''],
      author: ['', [Validators.maxLength(100)]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditing = true;
        this.ideaId = +params['id'];
        this.loadIdea();
      }
    });
  }

  loadIdea(): void {
    if (this.ideaId) {
      this.ideaService.getIdea(this.ideaId).subscribe({
        next: (idea: Idea) => {
          this.ideaForm.patchValue({
            title: idea.title,
            description: idea.description,
            category: idea.category
          });
        },
        error: (error) => {
          console.error('Error loading idea:', error);
          this.router.navigate(['/ideas']);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.ideaForm.valid) {
      this.submitting = true;
      
      if (this.isEditing && this.ideaId) {
        const updateDto = {
          title: this.ideaForm.get('title')?.value,
          description: this.ideaForm.get('description')?.value,
          category: this.ideaForm.get('category')?.value
        };
        
        this.ideaService.updateIdea(this.ideaId, updateDto).subscribe({
          next: () => {
            this.router.navigate(['/ideas', this.ideaId]);
          },
          error: (error) => {
            console.error('Error updating idea:', error);
            this.submitting = false;
          }
        });
      } else {
        const createDto = {
          title: this.ideaForm.get('title')?.value,
          description: this.ideaForm.get('description')?.value,
          category: this.ideaForm.get('category')?.value,
          author: this.ideaForm.get('author')?.value
        };
        
        this.ideaService.createIdea(createDto).subscribe({
          next: (idea: Idea) => {
            this.router.navigate(['/ideas', idea.id]);
          },
          error: (error) => {
            console.error('Error creating idea:', error);
            this.submitting = false;
          }
        });
      }
    }
  }
}