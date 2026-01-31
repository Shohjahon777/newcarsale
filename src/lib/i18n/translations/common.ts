/**
 * Common Translations
 * 
 * Shared translations used throughout the application.
 */

import type { CommonTranslations, TranslationRecord } from '../types';

export const commonTranslations: TranslationRecord<CommonTranslations> = {
  ru: {
    // Actions
    save: 'Сохранить',
    cancel: 'Отмена',
    delete: 'Удалить',
    edit: 'Редактировать',
    add: 'Добавить',
    create: 'Создать',
    update: 'Обновить',
    close: 'Закрыть',
    confirm: 'Подтвердить',
    search: 'Поиск',
    filter: 'Фильтр',
    clear: 'Очистить',
    refresh: 'Обновить',
    back: 'Назад',
    next: 'Далее',
    previous: 'Назад',
    submit: 'Отправить',
    reset: 'Сбросить',
    
    // States
    loading: 'Загрузка...',
    saving: 'Сохранение...',
    deleting: 'Удаление...',
    error: 'Ошибка',
    success: 'Успешно',
    warning: 'Предупреждение',
    info: 'Информация',
    
    // Common Labels
    name: 'Название',
    code: 'Код',
    description: 'Описание',
    status: 'Статус',
    active: 'Активный',
    inactive: 'Неактивный',
    date: 'Дата',
    createdAt: 'Создано',
    updatedAt: 'Обновлено',
    actions: 'Действия',
    details: 'Подробнее',
    
    // Pagination
    showing: 'Показано',
    of: 'из',
    entries: 'записей',
    page: 'Страница',
    
    // Confirmation
    confirmDelete: 'Вы уверены, что хотите удалить?',
    confirmDeleteMultiple: 'Вы уверены, что хотите удалить выбранные записи?',
    unsavedChanges: 'У вас есть несохранённые изменения. Вы уверены, что хотите уйти?',
    
    // Empty States
    noData: 'Нет данных',
    noResults: 'Ничего не найдено',
  },
  uz: {
    // Actions
    save: 'Saqlash',
    cancel: 'Bekor qilish',
    delete: 'O\'chirish',
    edit: 'Tahrirlash',
    add: 'Qo\'shish',
    create: 'Yaratish',
    update: 'Yangilash',
    close: 'Yopish',
    confirm: 'Tasdiqlash',
    search: 'Qidirish',
    filter: 'Filtr',
    clear: 'Tozalash',
    refresh: 'Yangilash',
    back: 'Orqaga',
    next: 'Keyingi',
    previous: 'Oldingi',
    submit: 'Yuborish',
    reset: 'Qayta o\'rnatish',
    
    // States
    loading: 'Yuklanmoqda...',
    saving: 'Saqlanmoqda...',
    deleting: 'O\'chirilmoqda...',
    error: 'Xatolik',
    success: 'Muvaffaqiyatli',
    warning: 'Ogohlantirish',
    info: 'Ma\'lumot',
    
    // Common Labels
    name: 'Nom',
    code: 'Kod',
    description: 'Tavsif',
    status: 'Holat',
    active: 'Faol',
    inactive: 'Faol emas',
    date: 'Sana',
    createdAt: 'Yaratilgan',
    updatedAt: 'Yangilangan',
    actions: 'Amallar',
    details: 'Batafsil',
    
    // Pagination
    showing: 'Ko\'rsatilmoqda',
    of: 'dan',
    entries: 'yozuv',
    page: 'Sahifa',
    
    // Confirmation
    confirmDelete: 'O\'chirishni xohlaysizmi?',
    confirmDeleteMultiple: 'Tanlangan yozuvlarni o\'chirmoqchimisiz?',
    unsavedChanges: 'Saqlanmagan o\'zgarishlar bor. Chiqishni xohlaysizmi?',
    
    // Empty States
    noData: 'Ma\'lumot yo\'q',
    noResults: 'Hech narsa topilmadi',
  },
  en: {
    // Actions
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    create: 'Create',
    update: 'Update',
    close: 'Close',
    confirm: 'Confirm',
    search: 'Search',
    filter: 'Filter',
    clear: 'Clear',
    refresh: 'Refresh',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    reset: 'Reset',
    
    // States
    loading: 'Loading...',
    saving: 'Saving...',
    deleting: 'Deleting...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Info',
    
    // Common Labels
    name: 'Name',
    code: 'Code',
    description: 'Description',
    status: 'Status',
    active: 'Active',
    inactive: 'Inactive',
    date: 'Date',
    createdAt: 'Created At',
    updatedAt: 'Updated At',
    actions: 'Actions',
    details: 'Details',
    
    // Pagination
    showing: 'Showing',
    of: 'of',
    entries: 'entries',
    page: 'Page',
    
    // Confirmation
    confirmDelete: 'Are you sure you want to delete?',
    confirmDeleteMultiple: 'Are you sure you want to delete the selected items?',
    unsavedChanges: 'You have unsaved changes. Are you sure you want to leave?',
    
    // Empty States
    noData: 'No data',
    noResults: 'No results found',
  },
};
