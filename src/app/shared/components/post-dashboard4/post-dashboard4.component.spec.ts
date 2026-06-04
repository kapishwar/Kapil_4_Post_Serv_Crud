import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDashboard4Component } from './post-dashboard4.component';

describe('PostDashboard4Component', () => {
  let component: PostDashboard4Component;
  let fixture: ComponentFixture<PostDashboard4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDashboard4Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDashboard4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
