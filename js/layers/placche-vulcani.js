import { t } from '../core/i18n.js';
import { registraTooltipStrati } from '../core/tooltip.js';

// Vulcano Marsili: il più grande edificio vulcanico sottomarino d'Europa, nel Tirreno meridionale
// (circa 39,27° N, 14,40° E; cima a ~450 m sotto il livello del mare). Posizione approssimata al centro dell'edificio.
const SRC = 'placche-vulcani';
const PUNTO = 'placche-vulcani-punto';
const ETICHETTA = 'placche-vulcani-etichetta';
const DATI = {
  type: 'FeatureCollection',
  features: [{ type: 'Feature', properties: { nome: 'Marsili' }, geometry: { type: 'Point', coordinates: [14.4, 39.27] } }],
};

let legenda = null;
let acceso = false;

function scriviLegenda() {
  if (!legenda) return;
  const titolo = document.createElement('strong');
  titolo.textContent = t('placcheVulcani.titolo');
  const nota = document.createElement('p');
  nota.className = 'uffici-nota';
  nota.textContent = t('placcheVulcani.nota');
  legenda.replaceChildren(titolo, nota);
}

function creaLegenda() {
  legenda = document.createElement('div');
  legenda.className = 'legenda legenda-monumenti lg-placche-vulcani';
  legenda.hidden = !acceso;
  document.getElementById('legende').append(legenda);
  scriviLegenda();
}

export default {
  id: 'placche-vulcani',
  titolo: 'Vulcano Marsili',
  gruppo: 'placche-gruppo',
  senzaIntestazione: true,
  sezione: 'Vulcano Marsili',
  sezioniFisse: true,
  argomento: { titolo: 'Vulcano Marsili', descrizione: 'Posizione del Marsili, il più grande vulcano sottomarino d\'Europa, nel Mar Tirreno meridionale.' },
  aggiungiSorgenti(map) {
    map.addSource(SRC, { type: 'geojson', data: DATI });
  },
  aggiungiLayer(map) {
    map.addLayer({
      id: PUNTO, type: 'circle', source: SRC, layout: { visibility: 'none' },
      paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, 6, 10, 11], 'circle-color': '#d62828', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2 },
    });
    map.addLayer({
      id: ETICHETTA, type: 'symbol', source: SRC,
      layout: { visibility: 'none', 'text-field': ['get', 'nome'], 'text-size': 13, 'text-offset': [0, 1.4], 'text-anchor': 'top', 'text-font': ['Noto Sans Bold'] },
      paint: { 'text-color': '#7f1d1d', 'text-halo-color': '#ffffff', 'text-halo-width': 1.5 },
    });
    registraTooltipStrati(map, [{
      layers: [PUNTO], icona: 'terremoto', sezione: 'Vulcano Marsili', colore: () => '#d62828',
      modello: () => ({
        titolo: t('placcheVulcani.titolo'),
        sottotitolo: t('placcheVulcani.sottotitolo'),
        elenco: ['dimensioni', 'altezza', 'cima', 'eta', 'attivita'].map(k => ({ testo: t(`placcheVulcani.info.${k}`) })),
      }),
    }]);
    map.on('mouseenter', PUNTO, () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', PUNTO, () => { map.getCanvas().style.cursor = ''; });
  },
  legendaPannello: '.lg-placche-vulcani',
  strati: [{
    id: 'placche-vulcani', etichetta: 'Vulcano Marsili', layers: [PUNTO, ETICHETTA], attivo: false, legendaPannello: '.lg-placche-vulcani',
    suCambio(attivo) {
      acceso = attivo;
      if (legenda) legenda.hidden = !attivo;
    },
  }],
  pannello: creaLegenda,
};
