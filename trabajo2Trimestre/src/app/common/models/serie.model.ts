export interface ApiResponseSeries {
  status: boolean;
  message: string;
  results: Serie[];
}

export interface ApiResponseSerie {
  status: boolean;
  message: string;
  results: Serie;
}

export interface ApiResponseCategorias {
  status: boolean;
  message: string;
  results: Categoria[];
}

export interface Categoria {
  nombre: string;
  imagen: string;
}

export interface Serie {
  _id: string;
  imagenes: string[];
  titulo: string;
  categorias: Categoria[];
  numeroCapitulos: number;
  fechaEmision: Date | string;
  sinopsis: string;
}

export type SeriePayload = Omit<Serie, '_id'>;
