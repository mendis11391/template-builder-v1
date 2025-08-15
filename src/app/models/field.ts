import { Type } from '@angular/core';

export interface FieldTypeDefinition {
  type: string;
  label: string;
  icon: string;
  defaultConfig: any;
  settingsConfig: FieldSettingsDefination[];
  component?: Type<unknown>; // Optional component for rendering the field
}

export interface FieldSettingsDefination {
  type: 'text' | 'checkbox' | 'select' | 'radio' | 'number' | 'date';
  key: string;
  label: string;
  options?: OptionItem[];
}

export interface OptionItem {
  label: string;
  value: string;
}

export interface FormField {
  id: string;
  type?: string;
  label: string;
  required: boolean;
  inputType?: string; // Optional, for fields like text, email, etc.
  width?: string; // Optional, for responsive design
  component?: Type<unknown>; // Optional component for rendering the field
  placeholder?: string; // Optional placeholder for text fields
}
