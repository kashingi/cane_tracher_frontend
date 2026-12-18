export interface UserModel {
  id?: number;
  fullName: string;
  email: string;
  role: string;
  active?: boolean;
  emailVerified?: boolean;
  createdAt?: string;
}

export interface UpdateUserDto {
  fullName?: string;
  role?: string;
  active?: boolean;
}