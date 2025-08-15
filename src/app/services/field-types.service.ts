import { Component, Injectable } from '@angular/core';
import { FieldTypeDefinition } from '../models/field';
import { TextFieldComponent } from '../components/field-types/text-field/text-field.component';
import { CheckboxFieldComponent } from '../components/field-types/checkbox-field/checkbox-field.component';
import { SpacerDivComponent } from '../components/field-types/spacer-div/spacer-div.component';
import { SectionTemplateType1Component } from '../components/field-types/section-template-type1/section-template-type1.component';

const TEXT_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'text',
  label: 'Text Field',
  icon: 'text_fields',
  defaultConfig: {
    label: '',
    required: false,
  },
  settingsConfig: [
    {
      type: 'text',
      key: 'label',
      label: 'Label',
    },
    {
      type: 'text',
      key: 'placeholder',
      label: 'Placeholder',
    },
    {
      type: 'checkbox',
      key: 'required',
      label: 'Required',
    },
    {
      type: 'select',
      key: 'inputType',
      label: 'Input Type',
      options: [
        { label: 'Text', value: 'text' },
        { label: 'Email', value: 'email' },
        { label: 'Number', value: 'number' },
        { label: 'Password', value: 'password' },
        { label: 'Date', value: 'date' },
      ],
    },
  ],
  component: TextFieldComponent,
};

const CHECKBOX_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'checkbox',
  label: 'Checkbox',
  icon: 'check_box',
  defaultConfig: {
    label: 'Checkbox',
    required: false,
  },
  settingsConfig: [
    {
      type: 'text',
      key: 'label',
      label: 'Label',
    },
    {
      type: 'checkbox',
      key: 'required',
      label: 'Required',
    },
    {
      type: 'text',
      key: 'indeterminate',
      label: 'Indeterminate',
    },
  ],
  component: CheckboxFieldComponent,
};

const SPACER_DIV_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'spacer',
  label: 'Spacer',
  icon: '',
  defaultConfig: {
    width: '100',
    widthUnit: 'px',
    heigth: '100',
    heigthUnit: 'px',
    border: '1px',
    thickness: '1px',
    color: '#e0e0e0',
  },
  settingsConfig: [
    {
      type: 'text',
      key: 'width',
      label: 'Width',
    },
    {
      type: 'text',
      key: 'widthUnit',
      label: 'Width Unit',
    },
    {
      type: 'text',
      key: 'heigth',
      label: 'Height',
    },
    {
      type: 'text',
      key: 'heigthUnit',
      label: 'Height Unit',
    },
    {
      type: 'text',
      key: 'border',
      label: 'Border',
    },
    {
      type: 'text',
      key: 'thickness',
      label: 'Thickness',
    },
    {
      type: 'text',
      key: 'color',
      label: 'Color',
    },
  ],
  component: SpacerDivComponent,
};

const SECTION_TEMPLATE_TYPE1_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'section-template-1',
  label: 'Section Template Type 1',
  icon: 'section',
  defaultConfig: {
    title: 'Section Title',
    description: 'Section description',
  },
  settingsConfig: [],
  component: SectionTemplateType1Component,
};

@Injectable({
  providedIn: 'root',
})
export class FieldTypesService {
  fieldTypes = new Map<string | undefined, FieldTypeDefinition>([
    ['text', TEXT_FIELD_DEFINITION],
    ['checkbox', CHECKBOX_FIELD_DEFINITION],
    ['spacer', SPACER_DIV_FIELD_DEFINITION],
    ['section-template-1', SECTION_TEMPLATE_TYPE1_FIELD_DEFINITION],
  ]);

  constructor() {}

  getAllFieldTypes(): FieldTypeDefinition[] {
    return Array.from(this.fieldTypes.values());
  }

  getFieldType(type: string | undefined): FieldTypeDefinition | undefined {
    return this.fieldTypes.get(type);
  }
}
