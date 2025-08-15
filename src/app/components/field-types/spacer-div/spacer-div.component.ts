import { Component, input } from '@angular/core';
import { FormField } from '../../../models/field';

@Component({
  selector: 'app-spacer-div',
  imports: [],
  templateUrl: './spacer-div.component.html',
  styleUrl: './spacer-div.component.css',
})
export class SpacerDivComponent {
  field = input.required<FormField>();
}
