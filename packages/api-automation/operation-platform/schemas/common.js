export const badRequestSchema = {
  type: 'object',
  required: ['timestamp', 'status', 'error', 'message', 'errors'],
  properties: {
    timestamp: { type: 'string' },
    status:    { type: 'integer', enum: [400] },
    error:     { type: 'string', enum: ['Bad Request'] },
    message:   { type: 'string' },
    errors:    { type: 'array', items: { type: 'string' } },
  },
};
