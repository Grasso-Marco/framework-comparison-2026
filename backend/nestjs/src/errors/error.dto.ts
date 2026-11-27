// Shape of every error response. Only used to document the errors in the OpenAPI spec.
export class FieldError {
  field: string;
  message: string;
}

export class ErrorBody {
  message: string;
  errors: FieldError[];
}
