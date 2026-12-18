import { ESidebarOrientationMapping, ESidebarPositionMapping, ESidebarVariantMapping } from '../enums';

export const argsTypes = {
  orientation: {
    description: `Расположение сайдбара – <b>${Object.values(ESidebarOrientationMapping).join(' | ')}</b>.`,
    table: {
      defaultValue: {
        summary: ESidebarOrientationMapping.vertical
      },
      type: {
        summary: 'string'
      }
    },
    options: [ESidebarOrientationMapping.vertical, ESidebarOrientationMapping.horizontal],
    control: { type: 'select' }
  },
  variant: {
    description: `Тип сайдбара – <b>${Object.values(ESidebarVariantMapping).join(' | ')}</b>.`,
    table: {
      defaultValue: {
        summary: ESidebarVariantMapping.default
      },
      type: {
        summary: 'string'
      }
    },
    options: [ESidebarVariantMapping.default, ESidebarVariantMapping.burger],
    control: { type: 'select' }
  },
  allowFavorites: {
    description: 'Условие доступности добавления разделов в избранное',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },
  isLoggedIn: {
    description: 'Свойство, указывающее, залогинен ли пользователь',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },
  systemName: {
    description: 'Название системы, отображаемое вверху слева',
    control: { type: 'text' }
  },
  userName: {
    description: 'Имя пользователя',
    control: { type: 'text' }
  },
  userSurname: {
    description: 'Фамилия пользователя',
    control: { type: 'text' }
  },
  currentPath: {
    description: 'Текущий путь',
    control: { type: 'text' }
  },
  defaultMenuOpen: {
    description: 'Флаг начального состояния меню (развернуто/свернуто)',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },

  overlay: {
    description: 'Флаг отображения оверлея при открытом подменю',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },

  keyboardNavigation: {
    description:
      'Навигация стрелками по доступным пунктам, активация по Enter или пробелу, сворачивание по Esc с возвратом фокуса на кнопку открытия',
    table: {
      defaultValue: { summary: 'false' },
      type: { summary: 'boolean' }
    },
    control: { type: 'boolean' }
  },

  manualExpansion: {
    description:
      'Развернутый сайдбар сворачивается по кнопке (также по Esc при keyboardNavigation), а клик вне меню закрывает только подменю',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },

  logo: {
    description:
      'Пользовательский логотип. Для одноцветного SVG используйте fill="currentColor", чтобы наследовать цвет текста в шапке.',
    table: {
      type: {
        summary: 'ReactNode'
      }
    }
  },

  isShowUserControl: {
    description: 'Флаг для отображения управления пользователем',
    table: {
      defaultValue: {
        summary: 'true'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },

  className: {
    description: 'Дополнительный класс для стилизации компонента',
    table: {
      type: {
        summary: 'string'
      }
    },
    control: { type: 'text' }
  },

  style: {
    description: 'Инлайн-стили для компонента',
    table: {
      type: {
        summary: 'React.CSSProperties'
      }
    }
  },

  onChangeFavorites: {
    description: 'Обработчик, позволяющий отслеживать изменения в списке избранного',
    action: 'onChangeFavorites'
  }
};

export const menuItemArgsTypes = {
  position: {
    description: `Расположение элемента меню – <b>${Object.values(ESidebarPositionMapping).join(' | ')}</b>. По умолчанию top.`,
    table: {
      type: {
        summary: 'string'
      }
    },
    options: Object.values(ESidebarPositionMapping),
    control: { type: 'select' }
  },
  label: {
    description: 'Текст элемента меню',
    control: { type: 'text' }
  },
  icon: {
    description: 'Иконка элемента меню'
  },
  path: {
    description: 'Путь элемента меню',
    control: { type: 'text' }
  },
  disabled: {
    description: 'Флаг отключения элемента меню',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  }
};

export const submenuItemArgsTypes = {
  label: {
    description: 'Текст элемента подменю',
    control: { type: 'text' }
  },
  image: {
    description: 'Изображение элемента подменю',
    control: { type: 'text' }
  },
  depth: {
    description: 'Глубина вложенности элемента подменю',
    table: {
      defaultValue: {
        summary: '1'
      },
      type: {
        summary: 'number'
      }
    },
    control: { type: 'number' }
  },
  path: {
    description: 'Путь элемента подменю',
    control: { type: 'text' }
  },
  disabled: {
    description: 'Флаг отключения элемента подменю',
    table: {
      defaultValue: {
        summary: 'false'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  }
};
