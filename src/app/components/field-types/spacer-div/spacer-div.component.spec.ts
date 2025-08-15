import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpacerDivComponent } from './spacer-div.component';

describe('SpacerDivComponent', () => {
  let component: SpacerDivComponent;
  let fixture: ComponentFixture<SpacerDivComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpacerDivComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpacerDivComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
