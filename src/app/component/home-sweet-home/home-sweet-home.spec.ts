import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSweetHome } from './home-sweet-home';

describe('HomeSweetHome', () => {
  let component: HomeSweetHome;
  let fixture: ComponentFixture<HomeSweetHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSweetHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeSweetHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
