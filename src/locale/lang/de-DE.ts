import type { QCLocale } from '../types'

export const deDE: QCLocale = {
  name: 'de-DE',
  messages: {
    common: {
      confirm: 'Bestätigen',
      cancel: 'Abbrechen',
      close: 'Schließen',
      clear: 'Leeren',
      search: 'Suchen...',
      loading: 'Wird geladen...',
      noData: 'Keine Daten',
    },
    input: {
      clear: 'Eingabe leeren',
      showPassword: 'Passwort anzeigen',
      hidePassword: 'Passwort verbergen',
    },
    textarea: {
      clear: 'Textfeld leeren',
    },
    inputNumber: {
      decrease: 'Wert verringern',
      increase: 'Wert erhöhen',
    },
    select: {
      placeholder: 'Auswählen...',
      emptyText: 'Keine passenden Optionen',
      searchPlaceholder: 'Suchen...',
      clear: 'Auswahl leeren',
      removeItem: 'Element entfernen',
    },
    form: {
      field: 'Feld',
      required: '{field} ist erforderlich',
      min: 'Minimum ist {min}',
      max: 'Maximum ist {max}',
      pattern: 'Ungültiges Format',
      validator: 'Validierung fehlgeschlagen',
    },
    empty: {
      title: 'Keine Daten',
    },
    table: {
      emptyText: 'Keine Daten verfügbar',
    },
    pagination: {
      ariaLabel: 'Seitennavigation',
      total: 'Gesamt {total}',
      prev: 'Vorherige Seite',
      next: 'Nächste Seite',
      pageSize: 'Seitengröße',
      itemsPerPage: '{size} / Seite',
      jumpTo: 'Gehe zu',
    },
    modal: {
      dialog: 'Dialog',
      close: 'Dialog schließen',
      confirm: 'Bestätigen',
      cancel: 'Abbrechen',
    },
    drawer: {
      drawer: 'Seitenleiste',
      close: 'Seitenleiste schließen',
    },
    alert: {
      close: 'Hinweis schließen',
    },
    tag: {
      remove: 'Tag entfernen',
    },
    avatar: {
      alt: 'Avatar',
    },
    breadcrumb: {
      ariaLabel: 'Brotkrumennavigation',
    },
    menu: {
      ariaLabel: 'Navigationsmenü',
    },
    tree: {
      emptyText: 'Keine passenden Knoten',
      expand: 'Knoten erweitern',
      collapse: 'Knoten einklappen',
    },
    toast: {
      dismiss: 'Benachrichtigung schließen',
    },
  },
}
