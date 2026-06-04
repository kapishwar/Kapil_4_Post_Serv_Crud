import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostForm4Component } from './post-form4.component';

describe('PostForm4Component', () => {
  let component: PostForm4Component;
  let fixture: ComponentFixture<PostForm4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostForm4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostForm4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
