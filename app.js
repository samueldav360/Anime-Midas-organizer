let animes = JSON.parse(localStorage.getItem('misAnimes')) || [];
const opcionesBoton = ["Viendo", "Pendiente", "Completado"];

const inputFoto = document.getElementById('foto');
const previewFormulario = document.getElementById('preview-formulario');
const textoSubida = document.getElementById('texto-subida');

inputFoto.addEventListener('change', function(event) {
  const archivo = event.target.files[0];

  if (archivo) {
    previewFormulario.src = URL.createObjectURL(archivo);
    previewFormulario.style.display = 'block';
    textoSubida.style.display = 'none';
  } else {
    resetearVistaPrevia();
  }
});

function resetearVistaPrevia() {
  previewFormulario.src = '';
  previewFormulario.style.display = 'none';
  textoSubida.style.display = 'block';
}

function losContenedoresEsos() {
  animes = JSON.parse(localStorage.getItem('misAnimes')) || []; 
  const contenedor = document.getElementById('lista-animes');
  if (!contenedor) return;
  let html = '';

  animes.forEach((anime, index) => {
    let indice = opcionesBoton.indexOf(anime.estado);
    if (indice === -1) indice = 0;

    const textoPromedio = anime.promedio ? ` <span style="color: #FFD700;">★ ${anime.promedio}</span>` : '';
    const estiloImg = anime.imagen ? 'display: block;' : 'display: none;';

    let textoProgreso = 'Sin capítulos asignados';
    if (anime.detalleTemporadas && anime.detalleTemporadas.length > 0) {
      let vistos = 0;
      let totales = 0;
      anime.detalleTemporadas.forEach(temp => {
        totales += temp.length;
        temp.forEach(cap => {
          if (cap === true) vistos++;
        });
      });
      textoProgreso = `${vistos} / ${totales} caps vistos`;
    }

    html += `
      <div class="tarjeta-anime">
        <div class="info-arriba" onclick="abrirDetalle(${index})" style="cursor: pointer;">
          <img class="img-tarjeta" src="${anime.imagen || ''}" alt="${anime.titulo}" style="${estiloImg}">
          <div class="titulotarjeta">
            <strong>${anime.titulo}${textoPromedio}</strong> <br>
            <small style="color: #D4AF37;">${textoProgreso}</small>
          </div>
        </div>

        <div class="botones-tarjeta"> 
          <button class="btn-fav" onclick="toggleFavorito(${index})">
            ${anime.favorito ? '★' : '☆'}
          </button>
          <button class="btn-detalle" onclick="abrirDetalle(${index})">Caps</button>
          <button class="btn-borrar" onclick="eliminarAnime(${index})">Eliminar</button>
          <button type="button" class="btn-3-opciones opcion-${indice}" onclick="cambiarOpcion(${index})">
            ${opcionesBoton[indice]}
          </button>
        </div>
      </div>
    `;
  });

  contenedor.innerHTML = html;
}


function abrirDetalle(index) {
  localStorage.setItem('animeSeleccionado', index);
  window.location.href = 'especifico.html';
}

function toggleFavorito(index) {
  animes[index].favorito = !animes[index].favorito;
  guardarYRenderizar();
}


function agregarAnime() {
  const titulo = document.getElementById('titulo').value.trim();
  const estado = document.getElementById('estado').value;

  if (!titulo) return alert('nojoda ponle un nombre');

  if (inputFoto.files && inputFoto.files[0]) {
    const lector = new FileReader();
    lector.onload = function(evento) {
      guardarNuevoAnime(titulo, estado, evento.target.result);
    };
    lector.readAsDataURL(inputFoto.files[0]);
  } else {
    guardarNuevoAnime(titulo, estado, '');
  }
}

function guardarNuevoAnime(titulo, estado, imagen) {
  animes.push({ titulo, estado, imagen, favorito: false });
  guardarYRenderizar();
  
  document.getElementById('titulo').value = '';
  inputFoto.value = '';
  resetearVistaPrevia();
}

function eliminarAnime(index) {
  animes.splice(index, 1);
  guardarYRenderizar();
}

function cambiarOpcion(index) {
  let indiceActual = opcionesBoton.indexOf(animes[index].estado);
  let siguienteIndice = (indiceActual + 1) % opcionesBoton.length;

  animes[index].estado = opcionesBoton[siguienteIndice];
  guardarYRenderizar();
}

function guardarYRenderizar() {
  try {
    localStorage.setItem('misAnimes', JSON.stringify(animes));
    losContenedoresEsos();
  } catch (e) {
    alert('pesa muuuuuuuuuuchooooo (a loooooooooooot)');
    animes.pop(); 
  }
}

window.onload = function() {
  animes = JSON.parse(localStorage.getItem('misAnimes')) || [];
  losContenedoresEsos();
};