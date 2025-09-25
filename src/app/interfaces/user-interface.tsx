export interface Tenant {
  ID: number;
  Domain?: string;
  BusinessName?: string;
  LogoURL?: string | null;
}

export interface User {
  ID: number;
  Name: string;
  Email: string;
  Phone?: string;
  IdentificationCard: string;
  IsVerified: boolean;
  ProfilePicture?: string;
  TenantID: number;
  Tenant?: Tenant;
  Roles?: string[];
}
