import { Component, input } from '@angular/core';
import { FormField } from '../../../models/field';

@Component({
  selector: 'app-section-template-type1',
  imports: [],
  templateUrl: './section-template-type1.component.html',
  styleUrl: './section-template-type1.component.css',
})
export class SectionTemplateType1Component {
  field = input.required<FormField>();
}
