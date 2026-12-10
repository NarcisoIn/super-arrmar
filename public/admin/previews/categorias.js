// Vista previa de Decap CMS para la colección 'categorias'.
// Replica la tarjeta de src/components/Categorias.astro con estilos inline
// (el panel de vista previa no tiene Tailwind). Usa los globales CMS, createClass y h.
(function () {
  // Rutas SVG copiadas de src/components/icons/*.astro (viewBox 0 -960 960 960).
  var PATHS = {
    Abarrotes: 'M320-640v-120h80v120h-80Zm0 360v-200h80v200h-80ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h480q33 0 56.5 23.5T800-800v640q0 33-23.5 56.5T720-80H240Zm0-80h480v-360H240v360Zm0-440h480v-200H240v200Z',
    Animales: 'M180-475q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29Zm109-189q-29-29-29-71t29-71q29-29 71-29t71 29q29 29 29 71t-29 71q-29 29-71 29t-71-29Zm240 0q-29-29-29-71t29-71q29-29 71-29t71 29q29 29 29 71t-29 71q-29 29-71 29t-71-29Zm251 189q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM266-75q-45 0-75.5-34.5T160-191q0-52 35.5-91t70.5-77q29-31 50-67.5t50-68.5q22-26 51-43t63-17q34 0 63 16t51 42q28 32 49.5 69t50.5 69q35 38 70.5 77t35.5 91q0 47-30.5 81.5T694-75q-54 0-107-9t-107-9q-54 0-107 9t-107 9Z',
    Bebidas: 'M491-200q12-1 20.5-9.5T520-230q0-14-9-22.5t-23-7.5q-41 3-87-22.5T343-375q-2-11-10.5-18t-19.5-7q-14 0-23 10.5t-6 24.5q17 91 80 130t127 35Zm-239.5 26Q160-268 160-408q0-100 79.5-217.5T480-880q161 137 240.5 254.5T800-408q0 140-91.5 234T480-80q-137 0-228.5-94ZM652-230.5Q720-301 720-408q0-73-60.5-165T480-774Q361-665 300.5-573T240-408q0 107 68 177.5T480-160q104 0 172-70.5ZM480-480Z',
    Botanas: 'M533-440q-32-45-84.5-62.5T340-520q-56 0-108.5 17.5T147-440h386ZM40-360q0-109 91-174.5T340-600q118 0 209 65.5T640-360H40Zm0 160v-80h600v80H40ZM720-40v-80h56l56-560H450l-10-80h200v-160h80v160h200L854-98q-3 25-22 41.5T788-40h-68Zm0-80h56-56ZM80-40q-17 0-28.5-11.5T40-80v-40h600v40q0 17-11.5 28.5T600-40H80Zm260-400Z',
    Higiene: 'm280-220 278 76 238-74q-5-9-14.5-15.5T760-240H558q-27 0-43-2t-33-8l-93-31 22-78 81 27q17 5 40 8t68 4q0-11-6.5-21T578-354l-234-86h-64v220ZM40-80v-440h304q7 0 14 1.5t13 3.5l235 87q33 12 53.5 42t20.5 66h80q50 0 85 33t35 87v40L560-60l-280-78v58H40Zm80-80h80v-280h-80v280Zm480-334-80-30q-2-48-36.5-82T400-640q-33 0-60.5 16.5T296-580h-86q17-51 56.5-88t93.5-48v-84h-60v-80h220q34 0 64 11t55 30l-57 57q-14-8-29.5-13t-32.5-5h-80v84q69 14 114.5 68.5T600-520v26Zm-200-86Zm303.5-3.5Q680-607 680-640q0-23 17-57t63-103q46 69 63 103t17 57q0 33-23.5 56.5T760-560q-33 0-56.5-23.5Z',
    Jarceria: 'M440-520h80v-280q0-17-11.5-28.5T480-840q-17 0-28.5 11.5T440-800v280ZM200-360h560v-80H200v80Zm-58 240h98v-80q0-17 11.5-28.5T280-240q17 0 28.5 11.5T320-200v80h120v-80q0-17 11.5-28.5T480-240q17 0 28.5 11.5T520-200v80h120v-80q0-17 11.5-28.5T680-240q17 0 28.5 11.5T720-200v80h98l-40-160H182l-40 160Zm676 80H142q-39 0-63-31t-14-69l55-220v-80q0-33 23.5-56.5T200-520h160v-280q0-50 35-85t85-35q50 0 85 35t35 85v280h160q33 0 56.5 23.5T840-440v80l55 220q13 38-11.5 69T818-40Zm-58-400H200h560Zm-240-80h-80 80Z',
    Lacteos: 'M482-40 294-400q-71 3-122.5-41T120-560q0-51 29.5-92t74.5-58q18-91 89.5-150.5T480-920q95 0 166.5 59.5T736-710q45 17 74.5 58t29.5 92q0 75-53 119t-119 41L482-40ZM280-480q15 0 29.5-5t26.5-17l22-22 26 16q21 14 45.5 21t50.5 7q26 0 50.5-7t45.5-21l26-16 22 22q12 12 26.5 17t29.5 5q33 0 56.5-23.5T760-560q0-30-19-52.5T692-640l-30-4-2-32q-5-69-57-116.5T480-840q-71 0-123 47.5T300-676l-2 32-30 6q-30 6-49 27t-19 51q0 33 23.5 56.5T280-480Zm202 266 108-210q-24 12-52 18t-58 6q-27 0-54.5-6T372-424l110 210Zm-2-446Z',
    Licores: 'M320-200h280v-400h-80q-28 0-46 14t-43 41q-20 22-46.5 45.5T320-465v265Zm-80 80v-346q-52-14-86-56t-34-98q0-53 30.5-94t78.5-57q23-48 68.5-78T400-879q35 0 65.5 12t55.5 32q10-2 19-3.5t20-1.5q66 0 113 47t47 113q0 22-5.5 42T698-600h62q33 0 56.5 23.5T840-520v240q0 33-23.5 56.5T760-200h-80v80H240Zm-40-500q0 33 23.5 56.5T280-540q32 0 54.5-21t46.5-47q25-27 56.5-49.5T520-680h120q0-33-23.5-56.5T560-760q-25 0-42 6.5l-17 6.5-31-26q-11-9-28.5-17.5T400-799q-32 0-58.5 17T301-736l-14 30-32 11q-25 8-40 28.5T200-620Zm480 340h80v-240h-80v240Zm-360 80h280-280Z',
    Panaderia: 'M804-282q17 9 30-4t4-30l-58-108-42 108 66 34Zm-200-38h48l96-238q3-8-1.5-13.5T736-580l-80-32q-9-3-17.5 2T628-596l-24 276Zm-296 0h48l-24-276q-2-11-10.5-15t-17.5-1l-80 32q-8 3-11.5 8.5T212-558l96 238Zm-152 38 66-34-42-108-58 108q-9 17 4 30t30 4Zm280-38h88l30-338q2-9-4.5-15.5T534-680H426q-8 0-14.5 6.5T406-658l30 338ZM138-200q-42 0-70-31.5T40-306q0-12 3.5-23.5T52-352l88-168q-14-40 1-79t53-55l80-32q14-5 28-7t28 1q14-29 39-48.5t57-19.5h108q32 0 57 19.5t39 48.5q14-2 28-.5t28 6.5l80 32q40 16 56 55t-2 77l88 168q6 11 9 23t3 25q0 45-30.5 75.5T814-200q-11 0-22-2.5t-22-7.5l-62-30H250l-56 30q-13 7-27.5 8.5T138-200Zm342-280Z',
    Verduras: 'M380-220q66 0 113-46.5T540-380q0-66-47-113t-113-47q-67 0-113.5 47T220-380q0 67 46.5 113.5T380-220Zm0-80q-33 0-56.5-23.5T300-380q0-33 23.5-56.5T380-460q33 0 56.5 23.5T460-380q0 33-23.5 56.5T380-300Zm260 180q88 0 144-56t56-144q0-17-11.5-28.5T800-360q-17 0-28.5 11.5T760-320q0 48-36.5 84T640-200q-17 0-28.5 11.5T600-160q0 17 11.5 28.5T640-120Zm0 80q-51 0-85.5-34.5T520-160q0-50 34.5-85t85.5-35q14 0 27-13t13-27q0-50 34.5-85t85.5-35q50 0 85 35t35 85q0 121-79.5 200.5T640-40ZM380-80q-161 0-230.5-100T80-400q0-75 22.5-159.5t63-155.5Q206-786 261-833t119-47q56 0 105 36t87.5 93.5Q611-693 637-621.5T673-480h-81q-10-60-32-117.5T508.5-700q-29.5-45-63-72.5T380-800q-38 0-77 37t-71 94.5Q200-611 180-540t-20 140q0 81 25 129t60 72.5q35 24.5 72.5 31.5t62.5 7q12 0 27.5-1t32.5-5q-1 20 2 40t11 39q-17 4-35 5.5T380-80Zm0-300Zm320 120Z'
  };
  // Mismo alias que CategoriaIcon.astro.
  PATHS.FrutasVerduras = PATHS.Verduras;

  function svg(d, size) {
    return '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" width="' + size + '" height="' + size + '" style="display:block"><path d="' + d + '"/></svg>';
  }

  var ICONOS = {};
  Object.keys(PATHS).forEach(function (k) { ICONOS[k] = svg(PATHS[k], 32); });

  var FONT = "'Nunito Sans', system-ui, sans-serif";

  function str(entry, field) {
    var v = entry && entry.getIn ? entry.getIn(['data', field]) : null;
    return v == null ? '' : String(v).trim();
  }

  function aviso(icono) {
    return h('div', {
      role: 'alert',
      style: {
        backgroundColor: '#fef2f2', border: '1px solid #fca5a5', color: '#991b1b',
        borderRadius: '12px', padding: '12px 14px', fontSize: '13px', lineHeight: '1.4',
        maxWidth: '420px', marginBottom: '20px'
      }
    },
      h('strong', null, icono ? 'Icono "' + icono + '" no reconocido.' : 'Falta el icono.'),
      ' En la página se mostrará el icono de Abarrotes. Escribe uno de estos nombres (respeta mayúsculas, sin acentos): ',
      h('code', { style: { fontWeight: '700' } }, Object.keys(ICONOS).join(', '))
    );
  }

  CMS.registerPreviewTemplate('categorias', createClass({
    render: function () {
      var entry = this.props.entry;
      var title = str(entry, 'title');
      var icono = str(entry, 'icono');
      var descripcion = str(entry, 'descripcion');
      var productos = str(entry, 'productos');
      var valido = Object.prototype.hasOwnProperty.call(ICONOS, icono);
      // CategoriaIcon cae a Abarrotes si el nombre no existe.
      var iconSvg = valido ? ICONOS[icono] : ICONOS.Abarrotes;

      return h('div', {
        style: {
          backgroundColor: '#faecac', minHeight: '100vh', padding: '30px',
          fontFamily: FONT, boxSizing: 'border-box',
          display: 'flex', flexDirection: 'column', alignItems: 'center'
        }
      },
        valido ? null : aviso(icono),

        // Tarjeta: bg-white border border-gray-100 p-5 rounded-2xl flex flex-col items-center gap-3
        h('div', {
          style: {
            backgroundColor: '#ffffff', border: '1px solid #f3f4f6', padding: '20px',
            borderRadius: '16px', display: 'flex', flexDirection: 'column',
            alignItems: 'center', gap: '12px', width: '200px', boxSizing: 'border-box'
          }
        },
          // Círculo del icono: rounded-full bg-[#F8FAFC] p-4; icono w-8 h-8 text-red-700
          h('div', {
            style: {
              borderRadius: '9999px', backgroundColor: '#F8FAFC', padding: '16px',
              color: '#b91c1c', lineHeight: 0
            }
          },
            h('span', { style: { display: 'block', width: '32px', height: '32px' }, dangerouslySetInnerHTML: { __html: iconSvg } })
          ),
          // text-center w-full flex flex-col items-center flex-1
          h('div', {
            style: { textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: '1' }
          },
            // font-bold text-gray-900 text-xs md:text-sm leading-tight
            h('h3', {
              style: { fontWeight: '700', color: '#111827', fontSize: '14px', lineHeight: '1.25', margin: 0 }
            }, title || h('span', { style: { color: '#9ca3af', fontWeight: '400' } }, 'Sin título')),
            // text-[9px] text-gray-500 mb-0.5 mt-1 uppercase tracking-wider
            productos ? h('p', {
              style: {
                fontSize: '9px', color: '#6b7280', marginTop: '4px', marginBottom: '2px',
                textTransform: 'uppercase', letterSpacing: '0.05em'
              }
            }, productos) : null
          )
        ),

        descripcion ? h('p', {
          style: { marginTop: '20px', maxWidth: '420px', fontSize: '12px', color: '#4b5563', textAlign: 'center' }
        }, 'Descripción (no aparece en la tarjeta): ' + descripcion) : null
      );
    }
  }));
})();
