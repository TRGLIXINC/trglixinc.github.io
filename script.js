// Selección de elementos
const editor = document.getElementById('editor');
const saveBtn = document.getElementById('saveBtn');
const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');

// Guardar contenido en localStorage
saveBtn.addEventListener('click', () => {
  localStorage.setItem('documento', editor.innerHTML);
  alert('✅ Documento guardado localmente.');
});

// Cargar contenido
loadBtn.addEventListener('click', () => {
  const contenido = localStorage.getItem('documento');
  if (contenido) {
    editor.innerHTML = contenido;
  } else {
    alert('⚠️ No hay documento guardado.');
  }
});

// Limpiar editor
clearBtn.addEventListener('click', () => {
  if (confirm('¿Seguro que quieres borrar todo el contenido?')) {
    editor.innerHTML = '<p>Empieza a escribir aquí...</p>';
    localStorage.removeItem('documento');
  }
});

// Atajos de teclado
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault();
    saveBtn.click();
  }
});
