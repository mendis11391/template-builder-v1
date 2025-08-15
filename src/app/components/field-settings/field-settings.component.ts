import { Component, computed, inject } from '@angular/core';
import { FormService } from '../../services/form.service';
import { FieldTypesService } from '../../services/field-types.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckbox } from '@angular/material/checkbox';

@Component({
  selector: 'app-field-settings',
  imports: [
    MatFormFieldModule,
    MatInput,
    FormsModule,
    MatSelectModule,
    MatCheckbox,
  ],
  templateUrl: './field-settings.component.html',
  styleUrl: './field-settings.component.css',
})
export class FieldSettingsComponent {
  formService = inject(FormService);
  fieldTypesService = inject(FieldTypesService);

  fieldSettings = computed(() => {
    const fieldId = this.formService.selectedField();
    if (!fieldId) return [];

    const fieldDef = this.fieldTypesService.getFieldType(fieldId.type);
    return fieldDef?.settingsConfig ?? [];
  });

  fieldValues = computed(() => {
    const field = this.formService.selectedField();
    if (!field) return {};

    return field as any;
  });

  updateFieldSetting(fieldId: string, key: string, value: any) {
    // const field = this.formService.selectedField();
    // if (!field) return;
    this.formService.updateFieldSetting(fieldId, { [key]: value });
  }
}
