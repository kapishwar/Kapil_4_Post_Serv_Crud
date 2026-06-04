import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../modules/posts';
import { PostService } from '../../services/post.service';
import { ExpostService } from '../../services/expost.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-post-card4',
  templateUrl: './post-card4.component.html',
  styleUrls: ['./post-card4.component.scss']
})
export class PostCard4Component implements OnInit {

  @Input() post!:Ipost

  constructor(private poserv:PostService,
    private expo : ExpostService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
  }


  onRemove(postid:number){
    

    let config = new MatDialogConfig()
    config.width='300px'
    config.disableClose=true
    config.data=`Are you sure to Remove this ${postid} post`


    let mat = this.dialog.open(GetconfirmComponent, config)

    mat.afterClosed().subscribe(isconfirm =>{
      if(isconfirm === true){
        this.poserv.Remove(postid)
        .subscribe({
          next:res=>{
            this.expo.OpenSnackBar(res.msg)

          },
          error:err=>{
            this.expo.OpenSnackBar(err)
          }
        })
      }
    })
  }

  onEdit(post:Ipost){
    this.poserv.edit$.next(post)
  }





}
