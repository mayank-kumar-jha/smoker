// Draft menu supplied for local review. Keep the recipe and supplier notes in the source language.
const dishes = {
  'pollo-hierbas': {
    existing: 'herb-chicken',
    description: 'Un clásico de siempre, marinado con hierbas, ahumado y cocinado suavemente a baja temperatura.',
    ingredients: 'Pollo, aceite de girasol, sal, azúcar moreno, hierbas provenzales, pimentón dulce, mezcla de especias para pollo asado y colorante.',
    allergens: 'Pendiente de confirmar.',
    review: 'Falta la etiqueta del colorante; confirmar el orden de los ingredientes.',
  },
  'pollo-picante': {
    existing: 'spiced-chicken',
    description: 'Pollo marinado en especias, ahumado y cocinado lentamente a baja temperatura.',
    ingredients: 'Pollo, aceite de girasol, sal, azúcar moreno, mezcla de especias tikka masala, mezcla de especias para asado, hierbas provenzales, pimentón dulce ahumado, pimienta blanca y colorante.',
    allergens: 'Puede contener trazas de gluten, frutos de cáscara y mostaza.',
    review: 'Pendientes fichas de especias y colorante; posible apio o mostaza.',
  },
  carrillera: {
    existing: 'pork-cheek',
    description: 'Carrillera marinada 12 horas, ahumada 4 horas y cocinada a baja temperatura.',
    ingredients: 'Carrillera de cerdo, cebolla, pimiento rojo, pimiento verde, vino tinto (sulfitos), aceite de oliva, aceite de girasol, tomillo, pimentón de la Vera dulce, almidón de maíz, sal y pimienta negra.',
    allergens: 'Contiene sulfitos.',
    review: 'Confirmar cantidades de sal y almidón para ordenar los ingredientes.',
  },
  'canelones-carne': {
    existing: 'meat-cannelloni',
    description: 'Canelones de ternera y pollo con foie gras de pato y bechamel casera.',
    ingredients: 'Pasta de canelones (sémola de trigo duro), carne picada de ternera y pollo, foie gras de pato, pimiento rojo, pimiento verde, cebolla, aceite de girasol. Bechamel: leche, mantequilla (leche), harina de trigo, sal, nuez moscada, pimienta negra y pimentón dulce.',
    allergens: 'Contiene gluten y leche. Puede contener trazas de soja y mostaza.',
    review: 'Sulfitos sin confirmar: falta la etiqueta del foie gras.',
  },
  'canelones-espinacas': {
    product: 'spinach-cannelloni',
    slugs: ['canelones-de-espinacas', 'canelons-espinacs', 'spinach-cannelloni'],
    description: 'Canelones de espinacas y queso de cabra con verduras y bechamel casera.',
    ingredients: 'Pasta de canelones (sémola de trigo duro), espinacas, queso de cabra (leche), cebolla, pimiento verde. Bechamel: leche, mantequilla (leche), harina de trigo, sal, nuez moscada, pimienta negra y pimentón dulce.',
    allergens: 'Contiene gluten y leche. Puede contener trazas de soja y mostaza.',
    review: 'Verificar información antes de publicar.',
  },
  'berenjena-carne': {
    product: 'meat-aubergine',
    slugs: ['berenjena-rellena-de-carne', 'alberginia-farcida-de-carn', 'meat-stuffed-aubergine'],
    description: 'Berenjena rellena de carne picada de ternera y verduras, gratinada con bechamel casera.',
    ingredients: 'Berenjena, carne picada de ternera, pimiento rojo, pimiento verde, cebolla. Bechamel: leche, mantequilla (leche), harina de trigo, sal, nuez moscada, pimienta negra y pimentón dulce.',
    allergens: 'Contiene gluten y leche.',
    review: 'Confirmar gramos de bechamel por ración.',
  },
  'berenjena-verduras': {
    product: 'vegetable-aubergine',
    slugs: ['berenjena-rellena-de-verduras', 'alberginia-farcida-de-verdures', 'vegetable-stuffed-aubergine'],
    description: 'Berenjena rellena de pimientos, cebolla y calabacín con pimentón ahumado.',
    ingredients: 'Berenjena, pimiento verde, pimiento rojo, cebolla, calabacín, pimentón dulce ahumado, sal y pimienta negra.',
    allergens: 'Pendiente de confirmar.',
    review: 'Verificar información antes de publicar.',
  },
  'ensalada-pollo': {
    existing: 'smokers-salad',
    description: 'Mezcla de lechugas con pollo ahumado, frutos secos y salsa de miel y mostaza.',
    ingredients: 'Mezcla de lechugas, pechuga de pollo ahumada, frutos secos variados, salsa de miel y mostaza, tomate y cebolla.',
    allergens: 'Contiene frutos de cáscara y mostaza.',
    review: 'Pendientes huevo, cacahuetes, sulfitos y especies concretas de frutos secos; faltan etiquetas.',
  },
  cheesecake: {
    slugs: ['tarta-de-queso', 'pastis-de-formatge', 'cheesecake'],
    names: ['Tarta de queso', 'Pastís de formatge', 'Cheesecake'],
    description: 'Tarta de queso cremosa hecha en el obrador, para 8 raciones.',
    ingredients: 'Queso crema (leche), nata (leche), yogur (leche), huevo, azúcar y almidón de maíz.',
    allergens: 'Contiene huevo y leche.',
    review: 'No hay foto; verificar información antes de publicar.',
  },
};

module.exports = function addLocalDishMenu(site) {
  const menus = site.SMOKERS_MENU_PAGES;
  const languages = ['es', 'ca', 'en'];
  for (const [draftDish, { existing, product, slugs, names, ...draft }] of Object.entries(dishes)) {
    if (existing) {
      const index = menus.en.findIndex(dish => dish.href.endsWith('/' + existing + '/'));
      if (index === -1) throw Error('Local draft has no menu match for ' + existing);
      for (const lang of languages) Object.assign(menus[lang][index], { draftDish, draft });
      continue;
    }
    const source = site.SMOKERS_PRODUCTS.find(dish => dish.id === product);
    for (const [index, lang] of languages.entries()) {
      const label = (source?.names || names)[index];
      const base = menus[lang][0].href.replace(/[^/]+\/$/, '');
      menus[lang].push({
        label, href: base + slugs[index] + '/', draftDish, draft, draftOnly: true,
        description: source?.descriptions[index] || label,
        seoDescription: source?.descriptions[index] || label,
        image: source && '/assets/' + source.image,
      });
    }
  }
};
