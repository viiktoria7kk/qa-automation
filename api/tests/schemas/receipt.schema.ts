export const receiptSchema = {
  type: 'object',
  properties: {
    Замовлення: { type: 'string', minLength: 1 },
    Дата: { type: 'string', format: 'date-time' },
    Сума: { type: 'string', pattern: '^\\d+\\.\\d{2} грн$' },
    Знижка: { type: 'string', pattern: '^\\d+\\.\\d{2} грн$' },
    Доставка: { type: 'string', pattern: '^\\d+\\.\\d{2} грн$' },
    'До сплати': { type: 'string', pattern: '^\\d+\\.\\d{2} грн$' },
  },
  required: ['Замовлення', 'Дата', 'Сума', 'Знижка', 'Доставка', 'До сплати'],
  additionalProperties: false,
} as const;
