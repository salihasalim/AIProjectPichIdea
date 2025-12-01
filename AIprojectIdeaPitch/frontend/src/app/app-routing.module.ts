import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IdeaListComponent } from './components/idea-list/idea-list.component';
import { IdeaFormComponent } from './components/idea-form/idea-form.component';
import { IdeaDetailComponent } from './components/idea-detail/idea-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/ideas', pathMatch: 'full' },
  { path: 'ideas', component: IdeaListComponent },
  { path: 'ideas/new', component: IdeaFormComponent },
  { path: 'ideas/:id', component: IdeaDetailComponent },
  { path: 'ideas/:id/edit', component: IdeaFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }