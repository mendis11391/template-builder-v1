import { Component, input } from '@angular/core';
import { FormField } from '../../../models/field';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-checkbox-field',
  imports: [MatCheckboxModule],
  templateUrl: './checkbox-field.component.html',
  styleUrl: './checkbox-field.component.css',
})
export class CheckboxFieldComponent {
  field = input.required<FormField>();
}
