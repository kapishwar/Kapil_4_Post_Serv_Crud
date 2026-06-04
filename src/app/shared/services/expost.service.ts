import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class ExpostService {

  constructor(private snackbar : MatSnackBar) { }


  OpenSnackBar(msg:string){
    this.snackbar.open(msg,'close',{
      duration:3000,
      verticalPosition:'bottom',
      horizontalPosition:'left'
    })
  }


  UIId(){
    return Date.now()
  }
}
