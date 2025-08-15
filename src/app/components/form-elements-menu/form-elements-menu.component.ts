import { Component, inject } from '@angular/core';
import { FieldTypesService } from '../../services/field-types.service';
import { FieldButtonComponent } from './field-button/field-button.component';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-form-elements-menu',
  imports: [FieldButtonComponent, DragDropModule],
  templateUrl: './form-elements-menu.component.html',
  styleUrl: './form-elements-menu.component.css',
})
export class FormElementsMenuComponent {
  fieldTypeService = inject(FieldTypesService);

  fieldTypes = this.fieldTypeService.getAllFieldTypes();
}
