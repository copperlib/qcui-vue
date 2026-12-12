import type { QCLocale } from '../types'

export const frFR: QCLocale = {
  name: 'fr-FR',
  messages: {
    common: {
      confirm: 'Confirmer',
      cancel: 'Annuler',
      close: 'Fermer',
      clear: 'Effacer',
      search: 'Rechercher...',
      loading: 'Chargement...',
      noData: 'Aucune donnée',
    },
    input: {
      clear: 'Effacer le champ',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
    },
    textarea: {
      clear: 'Effacer le texte',
    },
    inputNumber: {
      decrease: 'Diminuer la valeur',
      increase: 'Augmenter la valeur',
    },
    select: {
      placeholder: 'Sélectionner...',
      emptyText: 'Aucune option correspondante',
      searchPlaceholder: 'Rechercher...',
      clear: 'Effacer la sélection',
      removeItem: "Retirer l'élément",
    },
    form: {
      field: 'Champ',
      required: '{field} est requis',
      min: 'Le minimum est {min}',
      max: 'Le maximum est {max}',
      pattern: 'Format invalide',
      validator: 'Échec de validation',
    },
    empty: {
      title: 'Aucune donnée',
    },
    table: {
      emptyText: 'Aucune donnée disponible',
    },
    pagination: {
      ariaLabel: 'Pagination',
      total: 'Total {total}',
      prev: 'Page précédente',
      next: 'Page suivante',
      pageSize: 'Taille de page',
      itemsPerPage: '{size} / page',
      jumpTo: 'Aller à',
    },
    modal: {
      dialog: 'Dialogue',
      close: 'Fermer la fenêtre',
      confirm: 'Confirmer',
      cancel: 'Annuler',
    },
    drawer: {
      drawer: 'Tiroir',
      close: 'Fermer le tiroir',
    },
    alert: {
      close: "Fermer l'alerte",
    },
    tag: {
      remove: "Supprimer l'étiquette",
    },
    avatar: {
      alt: 'Avatar',
    },
    breadcrumb: {
      ariaLabel: "Fil d'Ariane",
    },
    menu: {
      ariaLabel: 'Menu de navigation',
    },
    tree: {
      emptyText: 'Aucun nœud correspondant',
      expand: 'Développer le nœud',
      collapse: 'Réduire le nœud',
    },
    toast: {
      dismiss: 'Ignorer la notification',
    },
  },
}
