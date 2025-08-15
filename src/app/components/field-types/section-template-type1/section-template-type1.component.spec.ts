import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionTemplateType1Component } from './section-template-type1.component';

describe('SectionTemplateType1Component', () => {
  let component: SectionTemplateType1Component;
  let fixture: ComponentFixture<SectionTemplateType1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionTemplateType1Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionTemplateType1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
