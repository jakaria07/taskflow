import { HttpContextToken } from '@angular/common/http';

export const TASKFLOW_SKIP_AUTH = new HttpContextToken<boolean>(() => false);