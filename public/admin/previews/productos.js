// Plantilla de vista previa personalizada para la colección 'productos'
CMS.registerPreviewTemplate("productos", createClass({
  render: function() {
    var entry = this.props.entry;
    var title = entry.getIn(['data', 'title']);
    var presentacion = entry.getIn(['data', 'presentacion']);
    var marca = entry.getIn(['data', 'marca']);
    var agotado = entry.getIn(['data', 'agotado']);
    // Igual que la tarjeta del sitio: 'Agotado' sustituye a la etiqueta
    var etiqueta = agotado ? 'Agotado' : entry.getIn(['data', 'etiqueta']);
    var categoria = entry.getIn(['data', 'categoria']);
    
    // Resuelve la URL de la imagen de forma dinámica
    var image = this.props.getAsset(entry.getIn(['data', 'imagen']));

    return h('div', {
      style: {
        padding: '30px',
        backgroundColor: '#f8fafc',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
      }
    },
      // Tarjeta principal de producto (Estilo producción)
      h('div', {
        style: {
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
          padding: '20px',
          width: '280px',
          border: '1px solid #f1f5f9',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column'
        }
      },
        // Etiqueta superior (Badge rojo)
        etiqueta ? h('div', {
          style: {
            position: 'absolute',
            top: '12px',
            left: '16px',
            zIndex: 10
          }
        },
          h('span', {
            style: {
              backgroundColor: agotado ? '#1f2937' : '#dc2626',
              color: '#ffffff',
              fontSize: '9px',
              fontWeight: '700',
              textTransform: 'uppercase',
              padding: '3px 10px',
              borderRadius: '9999px',
              letterSpacing: '0.05em',
              boxShadow: '0 2px 4px rgba(220, 38, 38, 0.2)'
            }
          }, etiqueta)
        ) : null,

        // Contenedor de la imagen
        h('div', {
          style: {
            backgroundColor: '#f8fafc',
            borderRadius: '14px',
            width: '100%',
            height: '170px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: etiqueta ? '16px' : '0px',
            marginBottom: '14px',
            border: '1px solid #f1f5f9'
          }
        },
          image ? h('img', {
            src: image,
            style: {
              maxWidth: '100%',
              maxHeight: '145px',
              objectFit: 'contain',
              filter: agotado ? 'grayscale(1)' : 'none',
              opacity: agotado ? 0.6 : 1
            }
          }) : null
        ),

        // Marca o Categoría
        h('span', {
          style: {
            fontSize: '10px',
            color: '#94a3b8',
            fontWeight: '700',
            textTransform: 'uppercase',
            marginBottom: '2px',
            letterSpacing: '0.05em'
          }
        }, marca || categoria || ''),

        // Título del producto
        h('h3', {
          style: {
            fontSize: '16px',
            fontWeight: '700',
            color: '#0f172a',
            marginBottom: '2px',
            lineHeight: '1.2'
          }
        }, title || 'Nombre del producto'),

        // Presentación
        h('span', {
          style: {
            fontSize: '12px',
            color: '#64748b',
            marginBottom: '16px'
          }
        }, presentacion ? 'Presentación: ' + presentacion : ''),

        // Botón de WhatsApp
        h('div', {
          style: {
            backgroundColor: '#059669',
            color: '#ffffff',
            padding: '10px 14px',
            borderRadius: '10px',
            textAlign: 'center',
            fontWeight: '500',
            fontSize: '12px',
            boxShadow: '0 4px 6px -1px rgba(5, 150, 105, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }
        }, 'Consultar por WhatsApp')
      )
    );
  }
}));
