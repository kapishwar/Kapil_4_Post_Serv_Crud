import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { ExpostService } from '../../services/expost.service';
import { Ipost } from '../../modules/posts';



@Component({
  selector: 'app-post-form4',
  templateUrl: './post-form4.component.html',
  styleUrls: ['./post-form4.component.scss']
})
export class PostForm4Component implements OnInit {
  isEditMode : boolean = false

  @ViewChild('postform') postform !: NgForm

  constructor(private poserv : PostService,
    private expo : ExpostService
  ) { }

  ngOnInit(): void {
    this.OnEdit()
  }

  OnSubmit(){
    if(this.postform.valid){
      let NewObj : Ipost= {
        ...this.postform.value,
        postId:this.expo.UIId()
      }

      this.poserv.Post(NewObj)
      .subscribe({
        next:res=>{
          this.postform.reset()
          this.expo.OpenSnackBar(res.msg)
        },
        error:err=>{
          this.expo.OpenSnackBar(err)
        }
      })
    }
  }


  Edit!:Ipost

  OnEdit(){
    this.poserv.edit$.subscribe({
      next:res=>{
        this.postform.form.patchValue(res)
        this.Edit = res
        this.isEditMode = true
      },
       error:err=>{
        this.expo.OpenSnackBar(err)
       }
    })
  }

OnUpdate(){
  if(this.postform.valid){
    let Uobj : Ipost= {
      ...this.postform.value,
      postId:this.Edit.postId
    }

    this.poserv.Update(Uobj).subscribe({
      next:res=>{
        this.isEditMode = false
        this.postform.reset()
        this.expo.OpenSnackBar(res.msg)
      },
      error:err=>{
        this.expo.OpenSnackBar(err)
      }
    })

  }
}





}
