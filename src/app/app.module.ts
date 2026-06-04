import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { PostDashboard4Component } from './shared/components/post-dashboard4/post-dashboard4.component';
import { PostForm4Component } from './shared/components/post-form4/post-form4.component';
import { PostCard4Component } from './shared/components/post-card4/post-card4.component';
import { GetconfirmComponent } from './shared/components/getconfirm/getconfirm.component';

@NgModule({
  declarations: [
    AppComponent,
    PostDashboard4Component,
    PostForm4Component,
    PostCard4Component,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
