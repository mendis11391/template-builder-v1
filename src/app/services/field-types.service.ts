import { Component, Injectable } from '@angular/core';
import { FieldTypeDefinition } from '../models/field';
import { TextFieldComponent } from '../components/field-types/text-field/text-field.component';
import { CheckboxFieldComponent } from '../components/field-types/checkbox-field/checkbox-field.component';
import { SpacerDivComponent } from '../components/field-types/spacer-div/spacer-div.component';

const TEXT_FIELD_DEFINITION = {
  type: 'text',
  label: 'Text Field',
  icon: 'text_fields',
  defaultConfig: {
    label: 'Text Field',
    required: false,
  },
  component: TextFieldComponent,
};

const CHECKBOX_FIELD_DEFINITION = {
  type: 'checkbox',
  label: 'Checkbox',
  icon: 'check_box',
  defaultConfig: {
    label: 'Checkbox',
    required: false,
  },
  component: CheckboxFieldComponent,
};

const SPACER_DIV_FIELD_DEFINITION = {
  type: 'spacer',
  label: 'Spacer',
  icon: '',
  defaultConfig: {
    width: '100%',
    border: '1px solid #ccc',
  },
  component: SpacerDivComponent,
};

@Injectable({
  providedIn: 'root',
})
export class FieldTypesService {
  fieldTypes = new Map<string | undefined, FieldTypeDefinition>([
    ['text', TEXT_FIELD_DEFINITION],
    ['checkbox', CHECKBOX_FIELD_DEFINITION],
    ['spacer', SPACER_DIV_FIELD_DEFINITION],
  ]);

  constructor() {}

  getAllFieldTypes(): FieldTypeDefinition[] {
    return Array.from(this.fieldTypes.values());
  }

  getFieldType(type: string | undefined): FieldTypeDefinition | undefined {
    return this.fieldTypes.get(type);
  }
}
