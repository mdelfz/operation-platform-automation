export const createContentResponseSchema = {
  type: 'object',
  required: [
    'id', 'banner_document_id', 'title', 'url', 'release_at',
    'description', 'created_by', 'created_at', 'updated_at', 'status', 'active',
  ],
  properties: {
    id:                 { type: 'integer' },
    banner_document_id: { type: 'string' },
    title:              { type: 'string' },
    url:                { type: 'string' },
    release_at:         { type: 'string' },
    description:        { type: 'string' },
    created_by:         { type: 'string' },
    created_at:         { type: 'string' },
    updated_by:         { type: ['string', 'null'] },
    updated_at:         { type: 'string' },
    status:             { type: 'string', enum: ['PENDING_RELEASE'] },
    active:             { type: 'boolean' },
  },
};
