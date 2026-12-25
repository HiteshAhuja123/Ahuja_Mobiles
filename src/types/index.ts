export type Service = {
  id: string;
  title: string;
  summary: string;
  /** Short, non-exhaustive notes. Do not imply every model is supported. */
  notes: string[];
  whatsappMessage: string;
};

export type Accessory = { id: string; label: string; note?: string };

export type ProcessStep = { title: string; body: string };
