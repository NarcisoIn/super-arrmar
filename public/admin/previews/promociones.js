// Vista previa de Decap CMS para la colección 'promociones'.
// Replica la tarjeta de src/components/Promociones.astro con estilos inline
// (en el panel de vista previa no hay Tailwind). Usa los globales CMS, createClass y h.
(function () {
  var ROJO = '#c6161c';
  var FUENTE = "'Nunito Sans', system-ui, sans-serif";

  function aFecha(valor) {
    if (!valor) return null;
    var fecha = valor instanceof Date ? valor : new Date(valor);
    return isNaN(fecha.getTime()) ? null : fecha;
  }

  function aLista(valor) {
    if (!valor) return [];
    var lista = typeof valor.toJS === 'function' ? valor.toJS() : valor;
    if (!Array.isArray(lista)) return [];
    return lista
      .map(function (b) {
        if (b && typeof b === 'object') return b.beneficio || '';
        return b == null ? '' : String(b);
      })
      .filter(function (b) { return b.trim() !== ''; });
  }

  function icono(props, hijos) {
    var base = {
      'aria-hidden': 'true',
      focusable: 'false',
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 24 24'
    };
    for (var k in props) base[k] = props[k];
    return h.apply(null, ['svg', base].concat(hijos));
  }

  CMS.registerPreviewTemplate('promociones', createClass({
    render: function () {
      var entry = this.props.entry;
      var titulo = entry.getIn(['data', 'title']) || '';
      var descripcion = entry.getIn(['data', 'descripcion']) || '';
      var fechaFin = aFecha(entry.getIn(['data', 'fecha_fin']));
      var beneficios = aLista(entry.getIn(['data', 'beneficios']));
      var imagenValor = entry.getIn(['data', 'imagen']);

      var validez = fechaFin
        ? 'Válido hasta el ' + fechaFin.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', timeZone: 'America/Mexico_City' })
        : 'Válido hasta agotar existencias';
      var vencida = fechaFin ? fechaFin.getTime() < Date.now() : false;

      return h('div', {
        style: {
          padding: '30px 16px',
          backgroundColor: '#faecac',
          minHeight: '100vh',
          boxSizing: 'border-box',
          fontFamily: FUENTE,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px'
        }
      },
        vencida ? h('div', {
          role: 'alert',
          style: {
            width: '100%',
            maxWidth: '340px',
            boxSizing: 'border-box',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#991b1b',
            borderRadius: '12px',
            padding: '10px 14px',
            fontSize: '13px',
            fontWeight: 700,
            lineHeight: 1.4
          }
        }, 'Esta promoción ya venció y no se mostrará en la página') : null,

        // Tarjeta (bg-[#fded8a] p-5 rounded-2xl gap-2.5 shadow-sm border-[#fce354]/50)
        h('div', {
          style: {
            backgroundColor: '#fded8a',
            padding: '20px',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '10px',
            boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
            border: '1px solid rgba(252, 227, 84, 0.5)',
            width: '100%',
            maxWidth: '340px',
            boxSizing: 'border-box',
            opacity: vencida ? 0.6 : 1
          }
        },
          // Cabecera: badge OFERTA + validez
          h('div', {
            style: {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              marginBottom: '4px',
              gap: '8px'
            }
          },
            h('span', {
              style: {
                backgroundColor: ROJO,
                color: '#ffffff',
                fontSize: '10px',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }
            }, 'OFERTA'),
            h('span', {
              style: { fontSize: '11px', fontWeight: 500, color: '#1f2937', textAlign: 'right' }
            }, validez)
          ),

          // Promociones.astro no pinta la imagen; solo avisamos para no engañar a quien edita
          imagenValor ? h('span', {
            style: { fontSize: '11px', color: '#6b7280', fontStyle: 'italic' }
          }, 'Nota: la imagen se guarda, pero la página aún no la muestra en las promociones.') : null,

          h('h3', {
            style: {
              fontSize: '18px',
              lineHeight: 1.25,
              fontWeight: 700,
              color: titulo ? '#111827' : '#9ca3af',
              margin: 0
            }
          }, titulo || 'Título de la promoción'),

          h('p', {
            style: {
              fontSize: '14px',
              lineHeight: 1.625,
              color: descripcion ? '#374151' : '#9ca3af',
              margin: 0,
              whiteSpace: 'pre-line'
            }
          }, descripcion || 'Descripción de la promoción'),

          // Beneficios
          h('div', {
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              width: '100%',
              marginTop: '4px',
              marginBottom: '16px'
            }
          }, beneficios.map(function (beneficio, i) {
            return h('div', {
              key: i,
              style: { display: 'flex', alignItems: 'flex-start', gap: '6px' }
            },
              icono({
                fill: 'currentColor',
                shapeRendering: 'crispEdges',
                style: { width: '16px', height: '16px', color: ROJO, flexShrink: 0 }
              }, [h('path', { key: 'p', d: 'M20 6 9 17l-5-5' })]),
              h('span', { style: { fontSize: '14px', color: '#1f2937' } }, beneficio)
            );
          })),

          // Botón de WhatsApp (solo visual en la vista previa)
          h('div', {
            style: {
              width: '100%',
              marginTop: 'auto',
              backgroundColor: ROJO,
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: 700,
              padding: '10px 0',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)'
            }
          },
            icono({
              fill: 'none',
              stroke: 'currentColor',
              strokeWidth: 2,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
              style: { width: '16px', height: '16px' }
            }, [h('path', { key: 'p', d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' })]),
            'Preguntar por promoción'
          )
        )
      );
    }
  }));
})();
