import { Routes } from '@angular/router';
import { HomeSweetHome } from './component/home-sweet-home/home-sweet-home';
import { BlogDetailsComponent } from './component/home-sweet-home/blog/blog-details/blog-details.component';
import { BlogV1Component } from './component/home-sweet-home/blog/blog-v1/blog-v1.component';
import { BlogV3Component } from './component/home-sweet-home/blog/blog-v3/blog-v3.component';
import { DegitalAgencyDefaultComponent } from './component/home-sweet-home/default/degital-agency-default/degital-agency-default.component';
import { ProjectDetailsComponent } from './component/home-sweet-home/pages/project-details/project-details.component';
import { ProjectV3Component } from './component/home-sweet-home/pages/project-v3/project-v3.component';
export const routes: Routes = [
    {
        path: '', redirectTo: 'home', pathMatch: 'full'
    },
    { 
        path: 'home', component: HomeSweetHome, children: [
            { path: '', component: DegitalAgencyDefaultComponent},
            { path: 'blog-v1', component: BlogV1Component },
            { path: 'blog-v3', component: BlogV3Component},
            { path: 'blog-details', component: BlogDetailsComponent},
            { path: 'project-v3', component: ProjectV3Component},
            { path: 'project-details', component: ProjectDetailsComponent },
          ] 
    }
];
