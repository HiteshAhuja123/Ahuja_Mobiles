export type Service = {
  id: string;
  title: string;
  summary: string;
  /** Short, non-exhaustive notes. Do not imply every model is supported. */
  notes: string[];
  whatsappMessage: string;
  /** slug of the dedicated service page, if any */
  pageSlug?: string;
};

export type Accessory = { id: string; label: string; note?: string };

export type ProcessStep = { title: string; body: string };
