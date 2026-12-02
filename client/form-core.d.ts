export interface FormFieldDescriptor {
  id: number;
  name: string;
  type: string;
  readOnly: boolean;
  value?: string | boolean;
  options?: string[];
}

export interface FormInspection {
  pages: number;
  fields: FormFieldDescriptor[];
}

export type FormFieldValue = string | boolean;
export type FormFieldValues = Record<string, FormFieldValue>;

/** Inspect the interactive fields in a PDF after validating its byte signature and size. */
export function inspectForm(bytes: Uint8Array): Promise<FormInspection>;

/** Fill selected PDF fields by their zero-based field index and return the saved PDF bytes. */
export function fillForm(bytes: Uint8Array, values: FormFieldValues): Promise<Uint8Array>;
