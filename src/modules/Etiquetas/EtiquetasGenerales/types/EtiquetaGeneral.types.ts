export interface EtiquetaGeneral {
    id: number;
    nombre: string;
    nombreWeb: string;
    slug: string;
    comentarios: string | null;
    imagen_url: string | null;
    activo: boolean;
    autoasignable: boolean;
    fecha_desde_valido: string | null;
    fecha_hasta_valido: string | null;
    created_at: string;
    updated_at: string;
}

// `autoasignable` es opcional para que los clientes que todavía no lo envían (panel-interno-next)
// no le borren la marca a la etiqueta al editarla.
export type EtiquetaGeneralCrearDto = Pick<EtiquetaGeneral, 'nombre' | 'nombreWeb' | 'slug' | 'comentarios' | 'fecha_desde_valido' | 'fecha_hasta_valido'> & Partial<Pick<EtiquetaGeneral, 'autoasignable'>>

export type EtiquetaGeneralActualizarDto = Pick<EtiquetaGeneral, 'nombre' | 'nombreWeb' | 'slug' | 'comentarios' | 'activo' | 'fecha_desde_valido' | 'fecha_hasta_valido'> & Partial<Pick<EtiquetaGeneral, 'autoasignable'>>

export interface ValidacionArticuloResultado {
  codigoArticulo: string;
  valido: boolean;
  errores: string[];
}

export interface ValidacionResponseDto {
  articulosValidos: string[];
  articulosInvalidos: ValidacionArticuloResultado[];
  totalValidos: number;
  totalInvalidos: number;
  etiquetaValida: boolean;
  erroresEtiqueta: string[];
}

export type ValidacionVinculacionResponseDto = ValidacionResponseDto
export type ValidacionDesvinculacionResponseDto = ValidacionResponseDto

export interface VincularDesvincularEtiquetaArticulosRequestDto {
  codigosArticulos: string[];
  idEtiqueta: number;
}

export type VincularEtiquetaArticulosRequestDto = VincularDesvincularEtiquetaArticulosRequestDto
export type DesvincularEtiquetaArticulosRequestDto = VincularDesvincularEtiquetaArticulosRequestDto

export interface VincularDesvincularEtiquetaArticulosResponseDto {
  articulosAfectados: string[]
}

export interface EtiquetaAutoasignada {
  id: number;
  nombre: string;
}

export type MotivoEtiquetaAutoasignacionSalteada = 'YA_ASIGNADA' | 'MAXIMO_ALCANZADO'

export interface EtiquetaAutoasignacionSalteada {
  id: number;
  nombre: string;
  motivo: MotivoEtiquetaAutoasignacionSalteada;
}

export interface AutoasignarEtiquetasArticuloResponseDto {
  asignadas: EtiquetaAutoasignada[];
  salteadas: EtiquetaAutoasignacionSalteada[];
}

export const NUMERO_MAXIMO_ETIQUETAS_EN_ARTICULO = 5