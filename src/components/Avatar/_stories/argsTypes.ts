import { EAvatarSize } from '../enums';

export const argsTypes = {
  size: {
    description: 'Размер аватара',
    table: {
      defaultValue: {
        summary: EAvatarSize.m
      },
      type: {
        summary: Object.values(EAvatarSize).join(' | ')
      }
    },
    options: Object.values(EAvatarSize),
    control: { type: 'select' }
  },
  onEdit: {
    description: 'Обработчик смены фотографии. Без него кнопка камеры скрыта. Доступен для размера 3xl.',
    control: { type: false },
    table: { type: { summary: '() => void' } }
  },
  editLabel: {
    description: 'Доступное имя кнопки смены фотографии',
    control: { type: 'text' },
    table: { defaultValue: { summary: 'Изменить фотографию' } }
  },
  imageSrc: {
    description: 'URL-адрес изображения пользователя',
    table: {
      defaultValue: {
        summary: 'undefined'
      },
      type: {
        summary: 'string'
      }
    },
    control: { type: 'string' }
  },
  userName: {
    description: 'Имя пользователя (необходимо для формирования его инициалов)',
    table: {
      defaultValue: {
        summary: 'undefined'
      },
      type: {
        summary: 'string'
      }
    },
    control: { type: 'string' }
  },
  userSurname: {
    description: 'Фамилия пользователя (необходимо для формирования его инициалов)',
    table: {
      defaultValue: {
        summary: 'undefined'
      },
      type: {
        summary: 'string'
      }
    },
    control: { type: 'string' }
  },
  online: {
    description: 'Индикатор онлайн статуса. ',
    table: {
      defaultValue: {
        summary: 'undefined'
      },
      type: {
        summary: 'boolean'
      }
    },
    control: { type: 'boolean' }
  },
  numberIndicator: {
    description: 'Индикатор количества',
    table: {
      defaultValue: {
        summary: 'undefined'
      },
      type: {
        summary: 'number'
      }
    },
    control: { type: 'number' }
  },
  badgeIconName: {
    description: 'Компонент иконки, которая будет внутри баджа',
    table: {
      defaultValue: {
        summary: 'undefined'
      },
      type: {
        summary: 'ReactNode'
      }
    },
    control: { type: 'boolean' }
  },
  badgeSpecialIcon: {
    description: 'Опциональный флаг, для отображения специальных иконок',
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
