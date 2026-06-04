import { Injectable } from '@angular/core';
import { Ipost, Ires } from '../modules/posts';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor() { }


    posts = [
  {
    postId: 101,
    title: 'Top 10 Travel Destinations',
    content: 'Discover the most beautiful places to visit this year.'
  },
  {
    postId: 102,
    title: 'Healthy Morning Habits',
    content: 'Simple daily habits that can improve your health and productivity.'
  },
  {
    postId: 103,
    title: 'Best Movies of the Year',
    content: 'A collection of highly rated movies across different genres.'
  },
  {
    postId: 104,
    title: 'Learning Photography',
    content: 'Tips for taking professional-looking photos with any camera.'
  }
];

//fetch api call
fetchapi(){
  return this.posts
}

//post api call 
Post(post:Ipost):Observable<Ires<Ipost>>{

   this.posts.unshift(post)

  return of({
    msg:`${post.title} is Created Successfully..`,
    data:post
  })
}

//edit api call
edit$ = new Subject<Ipost>()



//update api call
Update(Upost:Ipost):Observable<Ires<Ipost>>{

  let Uid = this.posts.findIndex( t => t.postId === Upost.postId)
  this.posts[Uid]=Upost

  return of({
    msg:`${Upost.title} is Updated successfully...`,
    data:Upost
  })
}


// remove api call
Remove(PostId:number):Observable<Ires<number>>{

  let rid = this.posts.findIndex(t=>t.postId === PostId)
  this.posts.splice(rid,1)


  return of({
    msg:`${PostId} is Removed Successfully...`,
    data:PostId
  })
}
}
