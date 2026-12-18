export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'business';
}

export interface UpdateProfileRequest {
  name: string;
  email: string;
  /** Imagen en data URL o URL remota; opcional para no cambiarla. */
  avatar?: string;
}
