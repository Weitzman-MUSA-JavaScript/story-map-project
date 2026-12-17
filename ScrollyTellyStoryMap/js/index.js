import { SlideDeck } from './slidedeck.js';

const map = L.map('map', { scrollWheelZoom: false }).setView([41.2033, -77.1945], 7);

// ## The Base Tile Layer
const baseTileLayer = L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
  maxZoom: 16,
  attribution: '&copy; <a href="https://stadiamaps.com/" target="_blank">Stadia Maps</a> &copy; <a href="https://stamen.com/" target="_blank">Stamen Design</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
});
baseTileLayer.addTo(map);

// ## Interface Elements
const container = document.querySelector('.slide-section');
const slides = document.querySelectorAll('.slide');

function highlightWards(featuredWards) {
  return {
    featuredWards: featuredWards,

    style: (feature) => {
      const p = feature.properties;
      const isOpen = p.Open === 'Yes';
      const isFeatured = featuredWards.includes(p.DemWard);

      let fillColor = '#777777';
      let fillOpacity = 0.25;

      if (isOpen) {
        fillColor = '#009E73';
        fillOpacity = 0.35;
      }

      if (isFeatured && isOpen) {
        fillOpacity = 0.9;
      }

      return {
        color: 'black',
        weight: isFeatured && isOpen ? 2 : 1,
        fillColor: fillColor,
        fillOpacity: fillOpacity,
      };
    },

    onEachFeature: (feature, layer) => {
      const p = feature.properties;
      const status = p.Open === 'Yes' ? 'Open' : 'Closed';

      layer.bindTooltip(
        `<b>Ward ${p.DemWard}</b><br>
        Status: ${status}`,
        {
          direction: 'top',
          offset: [0, -8],
          sticky: false,
          className: 'map-tooltip'
        }
      );
    },
  };
}

const slideOptions = {
  'title-slide': {
    style: (feature) => {
      return {
        stroke: false,
        fillColor: '#002A86',
        fillOpacity: 0.5,
      };
    },
    onEachFeature: (feature, layer) => {
      layer.bindTooltip(feature.properties.label);
    },
  },
  'second-slide': {
    style: (feature) => {
      return {
        color: 'black',
        fillColor: '#002A86',
        fillOpacity: 0.5,
      };
    },
    onEachFeature: (feature, layer) => {
      layer.bindTooltip(feature.properties.COUNTY_NAME, {
        direction: 'top',
        offset: [0, -8],
        sticky: false,
        className: 'map-tooltip'
      }
      );
    },
  },
  'third-slide': {
    style: (feature) => {
      const isCentreCounty = feature.properties.COUNTY_NAME === 'CENTRE';
      return {
        color: 'black',
        fillColor: '#867d00',
        fillOpacity: isCentreCounty ? 0.8 : 0,
      };
    },
    onEachFeature: (feature, layer) => {
      layer.bindTooltip(feature.properties.COUNTY_NAME, {
        direction: 'top',
        offset: [0, -8],
        sticky: false,
        className: 'map-tooltip'
      }
      );
    },
  },
  'fourth-slide': {
    style: (feature) => {
      return {
        color: 'black',
        fillColor: '#002A86',
        fillOpacity: 0.5,
      };
    },
    onEachFeature: (feature, layer) => {
      layer.bindTooltip(feature.properties.HOME_COUNT, {
        direction: 'top',
        offset: [0, -8],
        sticky: false,
        className: 'map-tooltip'
      }
      );
    },
  },
  'fifth-slide': {
    style: (feature) => {
      const ward = feature.properties.ward_num;

      let fillColor = '#777777';
      let fillOpacity = 0.15;

      if (ward === '39') {
        fillColor = '#E69F00';
        fillOpacity = 0.8;
      } else if (ward === '40') {
        fillColor = '#56B4E9';
        fillOpacity = 0.8;
      } else if (ward === '66') {
        fillColor = '#CC79A7';
        fillOpacity = 0.8;
      }

      return {
        color: 'black',
        weight: 1,
        fillColor: fillColor,
        fillOpacity: fillOpacity,
      };
    },
    onEachFeature: (feature, layer) => {
      layer.bindTooltip(feature.properties.DemWard, {
        direction: 'top',
        offset: [0, -8],
        sticky: false,
        className: 'map-tooltip'
      });
    },
  },
  'seventh-slide': {
    style: (feature) => {
      const seats = feature.properties.filled_seats;

      let fillColor = '#777777';

      if (seats === 0) {
        fillColor = '#D73027';
      } else if (seats === 1) {
        fillColor = '#FEC44F';
      } else if (seats === 2) {
        fillColor = '#1A9850';
        }

        return {
          color: 'black',
          weight: 0.5,
          fillColor: fillColor,
          fillOpacity: 0.8,
        };
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;

        layer.bindTooltip(
          `<b>Ward ${p.ward}, Division ${p.division}</b><br>
          ${p.committeeperson_1}<br>
          ${p.committeeperson_2}<br>
          Seats filled: ${p.filled_seats}/2`,
          {
            direction: 'top',
            offset: [0, -8],
            sticky: false,
            className: 'map-tooltip'
          }
        );
      },
    },
  'eighth-slide': {
    style: (feature) => {
      const seats = feature.properties.filled_seats;

      let fillColor = '#777777';

      if (seats === 0) {
        fillColor = '#D73027';
      } else if (seats === 1) {
        fillColor = '#FEC44F';
      } else if (seats === 2) {
        fillColor = '#1A9850';
        }

        return {
          color: 'black',
          weight: 0.5,
          fillColor: fillColor,
          fillOpacity: 0.8,
        };
      },
      onEachFeature: (feature, layer) => {
        const p = feature.properties;

        layer.bindTooltip(
          `<b>Ward ${p.ward}, Division ${p.division}</b><br>
          ${p.committeeperson_1}<br>
          ${p.committeeperson_2}<br>
          Seats filled: ${p.filled_seats}/2`,
          {
            direction: 'top',
            offset: [0, -8],
            sticky: false,
            className: 'map-tooltip'
          }
        );
      },
    },
      'ninth-slide': {
    style: (feature) => {
      const isOpen = feature.properties.Open === 'Yes';

      return {
        color: 'black',
        weight: 1,
        fillColor: isOpen ? '#009E73' : '#777777',
        fillOpacity: isOpen ? 0.8 : 0.25,
      };
    },
    onEachFeature: (feature, layer) => {
      const p = feature.properties;
      const status = p.Open === 'Yes' ? 'Open' : 'Closed';

      layer.bindTooltip(
        `<b>Ward ${p.DemWard}</b><br>
        Status: ${status}`,
        {
          direction: 'top',
          offset: [0, -8],
          sticky: false,
          className: 'map-tooltip'
        }
      );
    },
  },

  'tenth-slide': highlightWards(['5', '8', '9', '27']),

  'eleventh-slide': highlightWards(['30']),

  'twelfth-slide': highlightWards(['1', '2', '18', '48']),

  'thirteenth-slide': highlightWards(['15', '18', '24', '39A']),

  'fourteenth-slide': highlightWards(['25', '31', '46', '60']),
};

// ## The SlideDeck object
const deck = new SlideDeck(container, slides, map, slideOptions);

document.addEventListener('scroll', () => deck.calcCurrentSlideIndex());

deck.preloadFeatureCollections();
deck.syncMapToCurrentSlide();
