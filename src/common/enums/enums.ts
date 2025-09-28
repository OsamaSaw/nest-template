export enum StateObject {
  INSERT = 'insert',
  DELETE = 'delete',
  UPDATE = 'update',
  HARD_DELETE = 'hard_delete',
}

export enum Status {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

// Common response status enum
export enum ResponseStatus {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

// Common entity states
export enum EntityState {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}
