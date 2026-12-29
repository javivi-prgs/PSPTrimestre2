export interface ApiResponseSeries {
  status: boolean;
  data: Serie[];
  info: Info;
}

export interface ApiResponseSerie {
  status: boolean;
  data: Serie;
}

export interface ApiResponseCategorias {
  status: boolean;
  data: Categoria[];
}

export interface Categoria {
  _id?: string;
  category: string;
  image: string;
}

export interface Serie {
  _id: string;
  imgs: string[];
  title: string;
  categorias: Categoria[];
  numEpisodes?: number;
  bornDate: Date | string;
  sinopsis: string;
}

export interface Info {
  total: number;
  pageSize: string;
  page: string;
}

export type SeriePayload = Omit<Serie, '_id'>;
