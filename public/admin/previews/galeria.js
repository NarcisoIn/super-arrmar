// Vista previa de Decap CMS para la colección 'galeria'.
// Replica la tarjeta de src/components/Galeria.astro con estilos inline
// (el panel no tiene Tailwind). JS plano: usa los globales CMS, createClass y h.
(function () {
  if (typeof CMS === 'undefined' || typeof createClass === 'undefined' || typeof h === 'undefined') return;

  var ANCHO_ESCRITORIO = 900; // ancho de referencia de la rejilla de 12 columnas

  function texto(valor) {
    return valor == null ? '' : String(valor).trim();
  }

  // Devuelve N (1-12) si `clases` contiene md:col-span-N; si no, null.
  function leerColumnas(clases) {
    var m = /(?:^|\s)md:col-span-(\d{1,2})(?=\s|$)/.exec(clases);
    if (!m) return null;
    var n = parseInt(m[1], 10);
    return n >= 1 && n <= 12 ? n : null;
  }

  CMS.registerPreviewTemplate('galeria', createClass({
    getInitialState: function () {
      return { srcFallida: null };
    },

    render: function () {
      var self = this;
      var entry = this.props.entry;
      var titulo = texto(entry.getIn(['data', 'title']));
      var descripcion = texto(entry.getIn(['data', 'descripcion']));
      var clases = texto(entry.getIn(['data', 'clases'])) || 'md:col-span-6';
      var columnas = leerColumnas(clases);

      // Resuelve la URL de la imagen igual que la vista previa de productos
      var valor = entry.getIn(['data', 'imagen']);
      var asset = valor ? this.props.getAsset(valor) : null;
      var src = asset ? asset.toString() : '';
      var sinImagen = !src || this.state.srcFallida === src;

      // Ancho proporcional a las columnas que ocupa en escritorio
      var ancho = Math.max(300, Math.round(ANCHO_ESCRITORIO * (columnas || 6) / 12));

      return h('div', {
        style: {
          padding: '30px',
          backgroundColor: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '14px',
          minHeight: '100vh',
          boxSizing: 'border-box',
          fontFamily: "'Nunito Sans', system-ui, -apple-system, sans-serif"
        }
      },
        // Tarjeta (relative rounded-2xl overflow-hidden h-80 shadow-sm)
        h('div', {
          style: {
            position: 'relative',
            width: ancho + 'px',
            maxWidth: '100%',
            height: '320px',
            borderRadius: '16px',
            overflow: 'hidden',
            backgroundColor: '#e2e8f0',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.05)'
          }
        },
          sinImagen
            ? h('div', {
                style: {
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: '#64748b', fontSize: '13px', fontWeight: 600,
                  textAlign: 'center', padding: '0 24px 80px'
                }
              }, src ? 'No se pudo cargar la imagen' : 'Elige una imagen en el campo "Imagen"')
            : h('img', {
                key: src,
                src: src,
                alt: titulo,
                onError: function () { self.setState({ srcFallida: src }); },
                style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
              }),

          // Degradado (from-black/80 via-black/30 to-transparent) + textos
          h('div', {
            style: {
              position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
              justifyContent: 'flex-end', padding: '24px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)'
            }
          },
            h('h3', {
              style: { color: '#ffffff', fontSize: '18px', lineHeight: '28px', fontWeight: 700, margin: '0 0 4px' }
            }, titulo || 'Título de la foto'),
            h('p', {
              style: { color: '#e5e7eb', fontSize: '14px', lineHeight: '20px', margin: 0 }
            }, descripcion)
          )
        ),

        // Ancho en la página
        columnas
          ? h('span', { style: { fontSize: '12px', color: '#64748b' } },
              'En computadora ocupa ' + columnas + ' de 12 columnas. En celular ocupa todo el ancho.')
          : h('span', {
              style: {
                fontSize: '12px', color: '#92400e', backgroundColor: '#fef3c7',
                border: '1px solid #f59e0b', borderRadius: '8px', padding: '8px 10px'
              }
            }, '"' + clases + '" no es válido. Usa md:col-span-5, md:col-span-6 o md:col-span-7.')
      );
    }
  }));
})();
