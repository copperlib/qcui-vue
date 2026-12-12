import type { QCLocale } from '../types'

export const esES: QCLocale = {
  name: 'es-ES',
  messages: {
    common: {
      confirm: 'Confirmar',
      cancel: 'Cancelar',
      close: 'Cerrar',
      clear: 'Limpiar',
      search: 'Buscar...',
      loading: 'Cargando...',
      noData: 'Sin datos',
    },
    input: {
      clear: 'Limpiar entrada',
      showPassword: 'Mostrar contraseña',
      hidePassword: 'Ocultar contraseña',
    },
    textarea: {
      clear: 'Limpiar área de texto',
    },
    inputNumber: {
      decrease: 'Disminuir valor',
      increase: 'Aumentar valor',
    },
    select: {
      placeholder: 'Seleccionar...',
      emptyText: 'Sin opciones coincidentes',
      searchPlaceholder: 'Buscar...',
      clear: 'Limpiar selección',
      removeItem: 'Quitar elemento',
    },
    form: {
      field: 'Campo',
      required: '{field} es obligatorio',
      min: 'El mínimo es {min}',
      max: 'El máximo es {max}',
      pattern: 'Formato inválido',
      validator: 'Error de validación',
    },
    empty: {
      title: 'Sin datos',
    },
    table: {
      emptyText: 'No hay datos disponibles',
    },
    pagination: {
      ariaLabel: 'Paginación',
      total: 'Total {total}',
      prev: 'Página anterior',
      next: 'Página siguiente',
      pageSize: 'Tamaño de página',
      itemsPerPage: '{size} / página',
      jumpTo: 'Ir a',
    },
    modal: {
      dialog: 'Diálogo',
      close: 'Cerrar ventana',
      confirm: 'Confirmar',
      cancel: 'Cancelar',
    },
    drawer: {
      drawer: 'Panel lateral',
      close: 'Cerrar panel',
    },
    alert: {
      close: 'Cerrar alerta',
    },
    tag: {
      remove: 'Quitar etiqueta',
    },
    avatar: {
      alt: 'Avatar',
    },
    breadcrumb: {
      ariaLabel: 'Ruta de navegación',
    },
    menu: {
      ariaLabel: 'Menú de navegación',
    },
    tree: {
      emptyText: 'Sin nodos coincidentes',
      expand: 'Expandir nodo',
      collapse: 'Contraer nodo',
    },
    toast: {
      dismiss: 'Descartar notificación',
    },
  },
}
