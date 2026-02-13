/**
 * Nav Icon Registry
 *
 * Maps menu item names (from the API) to Lucide icons via pattern matching.
 * Patterns are tested case-insensitively against `item.name`.
 */

import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  ShoppingCart,
  Users,
  Package,
  Wrench,
  FileText,
  CreditCard,
  Car,
  Building2,
  LayoutDashboard,
  Settings,
  Shield,
  Truck,
  Bell,
  CalendarDays,
  ClipboardList,
  Wallet,
  PieChart,
  TrendingUp,
  Phone,
  Warehouse,
  Tags,
  Palette,
  Globe,
  BookOpen,
  ListChecks,
  CircleDot,
} from 'lucide-react';

// ── Pattern -> Icon mapping ────────────────────────────────────────
// Each key is a `|`-separated list of substrings to match against the
// lowercased menu name. First match wins, so more-specific patterns go first.

const PATTERNS: [RegExp, LucideIcon][] = [
  [/дашборд|dashboard|аналитик|панель/i, BarChart3],
  [/заказ|order|продаж|сделк/i, ShoppingCart],
  [/клиент|client|контакт|покупател/i, Users],
  [/склад|warehouse|остаток|наличи/i, Warehouse],
  [/запчаст|part|деталь/i, Package],
  [/сервис|service|ремонт|то\b/i, Wrench],
  [/документ|document|договор|акт\b/i, FileText],
  [/финанс|finance|оплат|платеж|касс/i, CreditCard],
  [/автомобил|vehicle|машин|авто|car/i, Car],
  [/филиал|branch|офис|подразделен/i, Building2],
  [/настройк|setting|конфигурац/i, Settings],
  [/безопасност|security|роль|права|доступ/i, Shield],
  [/логистик|доставк|перемещен|transport/i, Truck],
  [/уведомлен|notification|оповещен/i, Bell],
  [/календар|calendar|расписан|график/i, CalendarDays],
  [/задач|task|поручен/i, ListChecks],
  [/отчёт|отчет|report/i, PieChart],
  [/прогноз|forecast|тренд/i, TrendingUp],
  [/звонк|call|телефон/i, Phone],
  [/кошелек|wallet|баланс/i, Wallet],
  [/справочник|dictionary|catalog|каталог/i, BookOpen],
  [/цвет|color/i, Palette],
  [/тег|tag|метк/i, Tags],
  [/интеграц|integration|api/i, Globe],
  [/журнал|log|лог\b|history|истори/i, ClipboardList],
];

// ── Public API ─────────────────────────────────────────────────────

const cache = new Map<string, LucideIcon>();

/**
 * Resolve the best-fit Lucide icon for a given menu item name.
 * Falls back to `CircleDot` if no pattern matches.
 */
export function getNavIcon(name: string): LucideIcon {
  if (cache.has(name)) return cache.get(name)!;

  let match: LucideIcon = CircleDot;
  for (const [re, icon] of PATTERNS) {
    if (re.test(name)) {
      match = icon;
      break;
    }
  }

  cache.set(name, match);
  return match;
}

/** Default fallback icon */
export { CircleDot as FallbackIcon };

/** Re-export LayoutDashboard for the logo */
export { LayoutDashboard };
