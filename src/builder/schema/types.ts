export type ControlType = 'text' | 'textarea' | 'select' | 'color' | 'list';

export interface FieldSchema {
  name: string;
  label: string;
  type: ControlType;
  options?: { value: string; label: string }[];
  default: any;
  placeholder?: string;
  // If type is 'list', itemFields specifies fields for children list items
  itemFields?: FieldSchema[];
}

export interface ComponentSchema {
  type: string;
  label: string;
  description: string;
  category: string;
  fields: FieldSchema[];
}
