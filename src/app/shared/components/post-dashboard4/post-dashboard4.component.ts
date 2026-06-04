import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../modules/posts';

@Component({
  selector: 'app-post-dashboard4',
  templateUrl: './post-dashboard4.component.html',
  styleUrls: ['./post-dashboard4.component.scss']
})
export class PostDashboard4Component implements OnInit {

  constructor(private poserv : PostService) { }

  ngOnInit(): void {
    this.FetchData()
  }

  PostArr!:Ipost[]

  FetchData(){
    this.PostArr = this.poserv.fetchapi()
  }


  OnTrackby(index:number,post:Ipost){
    return post.postId
  }
}
