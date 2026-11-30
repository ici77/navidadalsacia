import type { Photo } from '../types/travel';
const photo=(src:string,alt:string,caption?:string,objectPosition?:string):Photo=>({src,alt,caption,objectPosition});
export const townPhotos:Record<string,Photo[]>={
  Colmar:[photo('/images/colmar1.jpg','Barcas iluminadas con coro infantil en Colmar','Villancicos desde las barcas'),photo('/images/colmar2.jpeg','Escena navideña de Colmar','Colmar en Navidad'),photo('/images/colmar3.jpeg','Canal y luces de Navidad en Colmar','Canales iluminados')],
  Eguisheim:[photo('/images/eguisheim.jpeg','Casas decoradas de Eguisheim','Eguisheim en Navidad')],
  Riquewihr:[photo('/images/riquewir.jpeg','Fachadas de Riquewihr','Riquewihr')],
  Turckheim:[photo('/images/turckeim.jpeg','Casco histórico de Turckheim','Turckheim')],
  Estrasburgo:[photo('/images/estraburgo.jpeg','Gran árbol de Navidad en Place Kléber, Estrasburgo','Place Kléber')],
  Bischoffsheim:[photo('/images/fanny.png','Fotografía real del alojamiento Chez Fanny et Sébastien en Bischoffsheim','Chez Fanny et Sébastien')],
  Gengenbach:[photo('/images/Gengenbach.jpeg','Ayuntamiento de Gengenbach convertido en calendario de Adviento','Calendario de Adviento de Gengenbach','center 55%')]
};
export const dayCover:Record<string,Photo>={'09':townPhotos.Colmar[0],'10':townPhotos.Eguisheim[0],'11':townPhotos.Estrasburgo[0],'12':townPhotos.Gengenbach[0],'13':photo('/images/alsacia-navidad-hero.png','Ilustración navideña para el regreso')};
