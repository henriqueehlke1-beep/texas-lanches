import { foodImages } from '../assets/images';
import { GalleryItem } from '../types';

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Texas Duplo Bacon & Fritas',
    subtitle: 'Dois hambúrgueres artesanais + batatas fritas douradas',
    description: 'Dois burgers suculentos montados no pão brioche amanteigado, dobro de bacon crocante, queijo cheddar derretido e porção generosa de fritas sequinhas.',
    image: foodImages.heroBurger,
    tag: 'Combo Favorito',
  },
  {
    id: 'gal-2',
    title: 'Texas Smash Salada Artesanal',
    subtitle: 'Hambúrguer artesanal com queijo, carne selecionada, alface e tomate',
    description: 'Pão com gergelim macio tostado, blend bovino 160g suculento feito na chapa quente, muito queijo derretido, alface americana fresca e rodelas de tomate maduro.',
    image: foodImages.burgerSaladArtisan,
    tag: 'Artesanal Raiz',
  },
  {
    id: 'gal-3',
    title: 'Porção Texas Raiz c/ Linguiça',
    subtitle: 'Batatas fritas sequinhas com linguiça calabresa acebolada e salada fresca',
    description: 'Porção farta de batatas fritas crocantes por fora e macias por dentro, servida com linguiça calabresa fatiada e salada de tomate e alface para acompanhar a resenha.',
    image: foodImages.friesWithSausage,
    tag: 'Porção Generosa',
  },
  {
    id: 'gal-4',
    title: 'Texas Master Experience',
    subtitle: 'Combos completos para matar toda a sua fome',
    description: 'Combos exclusivos com lanches artesanais, porções completas e bebidas bem geladas para a sua noite ser inesquecível.',
    image: foodImages.comboCasal,
    tag: 'Experiência Completa',
  },
];
