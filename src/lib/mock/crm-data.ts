/**
 * CRM Mock Data
 *
 * Deterministic mock data for CRM development.
 * TODO: Replace with real API calls when backend is ready.
 */

import type {
  Lead,
  LeadStatus,
  LeadSource,
  LeadNote,
  LeadCall,
  LeadVisit,
  LeadTestDrive,
  LeadTask,
  CrmDashboardMetrics,
  FunnelStep,
  SourceBreakdown,
  PerformerStats,
  MonthlyTrend,
  RecentActivity,
} from '@/types/crm';

// ── Statuses ─────────────────────────────────────────────────────

export const MOCK_STATUSES: LeadStatus[] = [
  { id: 1, name_: 'Новый',         note: 'Только что поступил',         code: '#3b82f6', text_code: '#ffffff', order_no: 1 },
  { id: 2, name_: 'В обработке',   note: 'Связались с клиентом',        code: '#f59e0b', text_code: '#ffffff', order_no: 2 },
  { id: 3, name_: 'Квалификация',  note: 'Уточнение потребностей',      code: '#8b5cf6', text_code: '#ffffff', order_no: 3 },
  { id: 4, name_: 'Предложение',   note: 'Выслано коммерческое',        code: '#06b6d4', text_code: '#ffffff', order_no: 4 },
  { id: 5, name_: 'Переговоры',    note: 'Обсуждение условий',          code: '#ec4899', text_code: '#ffffff', order_no: 5 },
  { id: 6, name_: 'Выиграно',      note: 'Сделка закрыта успешно',      code: '#10b981', text_code: '#ffffff', order_no: 6 },
  { id: 7, name_: 'Потеряно',      note: 'Клиент отказался',            code: '#ef4444', text_code: '#ffffff', order_no: 7 },
  { id: 8, name_: 'Отложено',      note: 'Вернуться позже',             code: '#6b7280', text_code: '#ffffff', order_no: 8 },
];

// ── Sources ──────────────────────────────────────────────────────

export const MOCK_SOURCES: LeadSource[] = [
  { id: 1, name_: 'Веб-сайт',      note: 'Заявка с сайта',     state: 'A' },
  { id: 2, name_: 'Телефон',        note: 'Входящий звонок',    state: 'A' },
  { id: 3, name_: 'Рекомендация',   note: 'От клиента',         state: 'A' },
  { id: 4, name_: 'Автопортал',     note: 'auto.uz, kolesa.uz', state: 'A' },
  { id: 5, name_: 'Визит в салон',  note: 'Walk-in',            state: 'A' },
  { id: 6, name_: 'Реклама',        note: 'Google/FB/Instagram', state: 'A' },
];

// ── Users (sales reps) ──────────────────────────────────────────

const USERS = [
  { id: 1, name: 'Алишер Хасанов' },
  { id: 2, name: 'Камол Рахимов' },
  { id: 3, name: 'Санжар Юсупов' },
  { id: 4, name: 'Дилноза Каримова' },
  { id: 5, name: 'Фарход Мирзаев' },
];

// ── Vehicle data ─────────────────────────────────────────────────

const MODELS = [
  { id: 1, name: 'Chevrolet Onix' },
  { id: 2, name: 'Chevrolet Tracker' },
  { id: 3, name: 'Chevrolet Equinox' },
  { id: 4, name: 'Chevrolet Monza' },
  { id: 5, name: 'Chevrolet Malibu XL' },
  { id: 6, name: 'Chevrolet Tahoe' },
];

const MODIFICATIONS = [
  'LT 1.2T AT',
  'Premier 1.0T AT',
  'RS 1.5T AT',
  'LTZ 2.0T AT',
];

const COLORS = [
  { name: 'Белый', hex: '#FFFFFF' },
  { name: 'Чёрный', hex: '#1a1a1a' },
  { name: 'Серебристый', hex: '#C0C0C0' },
  { name: 'Синий', hex: '#2563eb' },
  { name: 'Красный', hex: '#dc2626' },
  { name: 'Серый', hex: '#6b7280' },
];

const DEALERS = [
  { id: 1, name: 'DealerApps Ташкент' },
  { id: 2, name: 'DealerApps Самарканд' },
  { id: 3, name: 'DealerApps Бухара' },
];

// ── Deterministic random ─────────────────────────────────────────

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);
const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];
const pickIdx = (max: number) => Math.floor(rand() * max);

function randomDate(daysBack: number): string {
  const d = new Date(2026, 1, 6); // Feb 6, 2026
  d.setDate(d.getDate() - Math.floor(rand() * daysBack));
  d.setHours(Math.floor(rand() * 12) + 8, Math.floor(rand() * 60));
  return d.toISOString();
}

function randomPhone(): string {
  const prefixes = ['90', '91', '93', '94', '95', '97', '98', '99'];
  const prefix = pick(prefixes);
  const num = String(Math.floor(rand() * 9000000 + 1000000));
  return `+998${prefix}${num}`;
}

const CLIENT_NAMES = [
  'Абдуллаев Жамшид', 'Каримова Малика', 'Рахимов Бобур', 'Юсупова Нилуфар',
  'Хасанов Отабек', 'Миржалолов Сардор', 'Турсунова Гулноза', 'Ибрагимов Дониёр',
  'Файзуллаева Дилором', 'Мамадалиев Шерзод', 'Исмоилова Шахло', 'Норматов Бахтиёр',
  'Холматова Зулфия', 'Рузиев Алишер', 'Тошматов Ильхом', 'Набиева Фарангиз',
  'Усмонов Рустам', 'Козимова Мадина', 'Хайдаров Лазиз', 'Султанов Джахонгир',
  'Ахмедова Сабрина', 'Муминов Тимур', 'Касымова Камола', 'Эргашев Фаррух',
  'Уразова Севара', 'Нурматов Баходир', 'Алимова Хуршида', 'Тураев Акмал',
  'Рашидова Нозима', 'Валиев Шухрат',
];

// ── Generate Leads ───────────────────────────────────────────────

export const MOCK_LEADS: Lead[] = CLIENT_NAMES.map((name, i) => {
  const status = pick(MOCK_STATUSES);
  const source = pick(MOCK_SOURCES);
  const user = pick(USERS);
  const model = pick(MODELS);
  const mod = pick(MODIFICATIONS);
  const color = pick(COLORS);
  const dealer = pick(DEALERS);
  const created = randomDate(90);
  const price = Math.floor(rand() * 400000 + 80000) * 1000;
  const addoptions = Math.floor(rand() * 30000) * 1000;

  return {
    id: i + 1,
    full_name: name,
    phone: randomPhone(),
    client_kind: rand() > 0.8 ? 'L' : 'N',
    source_id: source.id,
    source_name: source.name_,
    dealer_id: dealer.id,
    dealer_name: dealer.name,
    status_id: status.id,
    status_name: status.name_,
    status_color: status.code,
    status_text_color: status.text_code,
    user_id: user.id,
    user_name: user.name,
    model_id: model.id,
    model_name: model.name,
    modification_id: i + 100,
    modification_name: `${model.name} ${mod}`,
    color_id: i + 200,
    color_name: color.name,
    hex_value: color.hex,
    price,
    addoption_sum: addoptions,
    price_total: price + addoptions,
    contract_code: status.id === 6 ? `C-${2026}${String(i + 1).padStart(4, '0')}` : undefined,
    vin_code: status.id === 6 ? `LSGA${String(pickIdx(999999)).padStart(6, '0')}` : undefined,
    created_on: created,
    completed_date: status.id === 6 ? randomDate(10) : undefined,
    accept_date: [4, 5, 6].includes(status.id) ? randomDate(30) : undefined,
    reject_date: status.id === 7 ? randomDate(15) : undefined,
    last_note: rand() > 0.3 ? pick([
      'Клиент интересуется рассрочкой',
      'Перезвонить завтра',
      'Хочет тест-драйв в субботу',
      'Ожидает белый цвет',
      'Сравнивает с конкурентами',
      'Готов к покупке на этой неделе',
      'Попросил скидку 5%',
    ]) : undefined,
    last_visit_time: rand() > 0.5 ? randomDate(20) : undefined,
    last_call_time: rand() > 0.4 ? randomDate(7) : undefined,
    unfinished_task: Math.floor(rand() * 4),
  };
});

// ── Lead Activities (for detail page) ────────────────────────────

export function getMockNotes(leadId: number): LeadNote[] {
  const r = seededRandom(leadId * 100);
  const count = Math.floor(r() * 5) + 1;
  return Array.from({ length: count }, (_, i) => ({
    id: leadId * 100 + i,
    lead_id: leadId,
    user_name: USERS[Math.floor(r() * USERS.length)].name,
    note: pick([
      'Первый контакт. Клиент заинтересован в покупке.',
      'Отправили КП на email. Ожидаем ответа.',
      'Клиент просит рассмотреть рассрочку на 12 месяцев.',
      'Провели презентацию автомобиля в салоне.',
      'Клиент сравнивает с Toyota. Подготовить сравнительную таблицу.',
      'Согласовали условия. Ожидаем визит для подписания договора.',
    ]),
    wtime: randomDate(30),
    utime: r() > 0.7 ? randomDate(10) : undefined,
  })).sort((a, b) => new Date(b.wtime).getTime() - new Date(a.wtime).getTime());
}

export function getMockCalls(leadId: number): LeadCall[] {
  const r = seededRandom(leadId * 200);
  const count = Math.floor(r() * 4) + 1;
  return Array.from({ length: count }, (_, i) => ({
    id: leadId * 200 + i,
    lead_id: leadId,
    note: pick([
      'Обсудили комплектацию и цвет',
      'Клиент перезвонит через 2 дня',
      'Уточнили наличие на складе',
      'Не ответил, оставил голосовое',
    ]),
    note2: r() > 0.5 ? 'Исходящий' : 'Входящий',
    note4: r() > 0.5 ? '3:42' : '1:15',
    wtime: randomDate(20),
  })).sort((a, b) => new Date(b.wtime).getTime() - new Date(a.wtime).getTime());
}

export function getMockVisits(leadId: number): LeadVisit[] {
  const r = seededRandom(leadId * 300);
  const count = Math.floor(r() * 3);
  return Array.from({ length: count }, (_, i) => ({
    id: leadId * 300 + i,
    lead_id: leadId,
    user_name: USERS[Math.floor(r() * USERS.length)].name,
    note: pick([
      'Визит в салон. Осмотрели Tracker.',
      'Повторный визит с семьёй.',
      'Приехал на тест-драйв.',
    ]),
    meeting_hour: `${10 + Math.floor(r() * 8)}:00`,
    wtime: randomDate(30),
  })).sort((a, b) => new Date(b.wtime).getTime() - new Date(a.wtime).getTime());
}

export function getMockTestDrives(leadId: number): LeadTestDrive[] {
  const r = seededRandom(leadId * 400);
  const count = Math.floor(r() * 2);
  return Array.from({ length: count }, (_, i) => ({
    id: leadId * 400 + i,
    lead_id: leadId,
    user_name: USERS[Math.floor(r() * USERS.length)].name,
    note: pick([
      'Тест-драйв Tracker. Клиенту понравилось.',
      'Тест-драйв Equinox. Сравнивает с Tracker.',
    ]),
    tdate: randomDate(20).split('T')[0],
    drive: (r() > 0.3 ? 'Y' : 'N') as 'Y' | 'N',
    drive_name: r() > 0.3 ? 'Состоялся' : 'Не состоялся',
    wtime: randomDate(20),
  })).sort((a, b) => new Date(b.wtime).getTime() - new Date(a.wtime).getTime());
}

export function getMockTasks(leadId: number): LeadTask[] {
  const r = seededRandom(leadId * 500);
  const count = Math.floor(r() * 4) + 1;
  return Array.from({ length: count }, (_, i) => ({
    id: leadId * 500 + i,
    lead_id: leadId,
    user_name: USERS[Math.floor(r() * USERS.length)].name,
    note: pick([
      'Перезвонить клиенту',
      'Отправить КП',
      'Подготовить договор',
      'Проверить наличие на складе',
      'Организовать тест-драйв',
      'Согласовать скидку с руководством',
    ]),
    enddate: randomDate(-7), // future dates
    status_task: (r() > 0.4 ? 'A' : 'P') as 'A' | 'P',
    wtime: randomDate(14),
  })).sort((a, b) => new Date(b.wtime).getTime() - new Date(a.wtime).getTime());
}

// ── Dashboard Aggregates ─────────────────────────────────────────

export function getMockDashboardMetrics(): CrmDashboardMetrics {
  return {
    totalLeads: MOCK_LEADS.length,
    newLeadsToday: MOCK_LEADS.filter(l => l.status_id === 1).length,
    conversionRate: Math.round(
      (MOCK_LEADS.filter(l => l.status_id === 6).length / MOCK_LEADS.length) * 100
    ),
    avgResponseTimeHours: 2.4,
    pipelineValue: MOCK_LEADS
      .filter(l => ![6, 7].includes(l.status_id))
      .reduce((sum, l) => sum + (l.price_total || 0), 0),
    leadsThisMonth: 18,
    leadsLastMonth: 14,
  };
}

export function getMockFunnel(): FunnelStep[] {
  return MOCK_STATUSES.filter(s => s.id <= 6).map((status) => {
    const count = MOCK_LEADS.filter(l => l.status_id === status.id).length;
    return {
      status,
      count,
      percentage: Math.round((count / MOCK_LEADS.length) * 100),
    };
  });
}

export function getMockSourceBreakdown(): SourceBreakdown[] {
  return MOCK_SOURCES.map((source) => {
    const count = MOCK_LEADS.filter(l => l.source_id === source.id).length;
    return {
      source,
      count,
      percentage: Math.round((count / MOCK_LEADS.length) * 100),
    };
  }).sort((a, b) => b.count - a.count);
}

export function getMockPerformers(): PerformerStats[] {
  return USERS.map((user) => {
    const userLeads = MOCK_LEADS.filter(l => l.user_id === user.id);
    const converted = userLeads.filter(l => l.status_id === 6).length;
    return {
      user_id: user.id,
      user_name: user.name,
      leads_count: userLeads.length,
      converted,
      conversion_rate: userLeads.length > 0 ? Math.round((converted / userLeads.length) * 100) : 0,
    };
  }).sort((a, b) => b.converted - a.converted);
}

export function getMockMonthlyTrend(): MonthlyTrend[] {
  const labels = ['Авг', 'Сен', 'Окт', 'Ноя', 'Дек', 'Янв', 'Фев'];
  return labels.map((label, i) => ({
    month: `2025-${String(i + 8).padStart(2, '0')}`,
    month_label: label,
    count: Math.floor(rand() * 15) + 5,
  }));
}

export function getMockRecentActivity(): RecentActivity[] {
  const types: RecentActivity['type'][] = ['note', 'call', 'visit', 'testdrive', 'task', 'status_change'];
  const descriptions: Record<RecentActivity['type'], string[]> = {
    note: ['Добавлена заметка', 'Обновлена заметка'],
    call: ['Исходящий звонок', 'Входящий звонок', 'Пропущенный звонок'],
    visit: ['Запланирован визит', 'Визит состоялся'],
    testdrive: ['Тест-драйв проведён', 'Тест-драйв запланирован'],
    task: ['Задача создана', 'Задача выполнена'],
    status_change: ['Статус изменён на "В обработке"', 'Статус изменён на "Предложение"', 'Сделка закрыта'],
  };

  return Array.from({ length: 12 }, (_, i) => {
    const type = pick(types);
    const lead = pick(MOCK_LEADS);
    return {
      id: i + 1,
      type,
      lead_id: lead.id,
      lead_name: lead.full_name,
      user_name: pick(USERS).name,
      description: pick(descriptions[type]),
      timestamp: randomDate(7),
    };
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}
