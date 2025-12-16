import { Routes } from '@angular/router';
import{Card} from './card/card';
import{Singlelistview} from './singlelistview/singlelistview';

export const routes: Routes = [
    {path:'card',component:Card},
    {path:'singlelistview/:titleid',component:Singlelistview}
];
