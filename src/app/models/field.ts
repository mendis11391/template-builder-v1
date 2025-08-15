import { Type } from '@angular/core';

export interface FieldTypeDefinition {
  type: string;
  label: string;
  icon: string;
  defaultConfig: any;
  component?: Type<unknown>; // Optional component for rendering the field
}

export interface FormField {
  id: string;
  type?: string;
  label: string;
  required: boolean;
  inputType?: string; // Optional, for fields like text, email, etc.
  width?: string; // Optional, for responsive design
  component?: Type<unknown>; // Optional component for rendering the field
}
