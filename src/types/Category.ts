export interface Category {
  id: string;
  name: string;
  icon?: string; // Nombre o identificador del icono para la UI
  color?: string; // Color hexadecimal para la UI
  // isSystemCategory?: boolean; // Para diferenciar categorías predefinidas de las creadas por el usuario
  createdAt: Date;
  updatedAt: Date;
}
