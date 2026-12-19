export interface PDFFormField {
  id: number;
  name: string;
  type: string;
  readOnly: boolean;
  value?: string | boolean;
  options?: string[];
}

export interface PDFFormInspection {
  pages: number;
  fields: PDFFormField[];
}

/**
 * Inspect interactive fields in a PDF document.
 * The implementation validates the input and loads it with pdf-lib.
 */
export function inspectForm(bytes: Uint8Array): Promise<PDFFormInspection>;

/**
 * Fill selected interactive fields by their zero-based field index.
 * Values must match the field type: strings for text/dropdown/radio fields,
 * booleans for checkboxes.
 */
export function fillForm(
  bytes: Uint8Array,
  values: Record<string, string | boolean>
): Promise<Uint8Array>;
