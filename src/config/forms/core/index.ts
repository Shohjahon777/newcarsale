/**
 * Core Module Form Configurations
 *
 * This index re-exports all form configs from the Core module.
 * Includes user management, roles, branches, messaging, tasks, etc.
 */

// ── Manual configs ──────────────────────────────────────────────────

// User & Role Management
export { userListConfig, type User } from './user_list';
export { roleListConfig, type Role } from './role_list';
export { filialListConfig, type Filial } from './filial_list';

// Messaging & Tasks
export { messageListConfig, type Message } from './message_list';
export {
  taskManagerListConfig,
  type Task,
  TASK_STATUS_COLORS,
  TASK_PRIORITY_COLORS,
} from './task_manager_list';

// ── Generated configs ───────────────────────────────────────────────

// md (Management Data)
export { mdRegionListConfig, type MdRegion } from './md_region_list';
export { mdDevFormListConfig, type MdDevForm } from './md_dev_form_list';
export { mdDevMenuListConfig, type MdDevMenu } from './md_dev_menu_list';
export { mdDevPathListConfig, type MdDevPath } from './md_dev_path_list';
export { mdDevProjectListConfig, type MdDevProject } from './md_dev_project_list';
export { mdDevReleaseFormListConfig, type MdDevReleaseForm } from './md_dev_release_form_list';
export { mdDevRouteListConfig, type MdDevRoute } from './md_dev_route_list';
export { mdDevTranslateZpackageListConfig, type MdDevTranslateZpackage } from './md_dev_translate_zpackage_list';
// NOTE: md_filial_list.ts is a generated duplicate of manual filial_list.ts — skipped
// export { mdFilialListConfig, type MdFilial } from './md_filial_list';
export { mdFilialUserListConfig, type MdFilialUser } from './md_filial_user_list';
export { mdRoleFormListConfig, type MdRoleForm } from './md_role_form_list';
export { mdRoleUserListConfig, type MdRoleUser } from './md_role_user_list';
export { mdUserFormListConfig, type MdUserForm } from './md_user_form_list';
export { mdUserTokenListConfig, type MdUserToken } from './md_user_token_list';

// ms (Messaging System)
export { msNotificationListConfig, type MsNotification } from './ms_notification_list';
export { msTaskGroupListConfig, type MsTaskGroup } from './ms_task_group_list';
export { msTaskPersonListConfig, type MsTaskPerson } from './ms_task_person_list';
export { msTaskTypeListConfig, type MsTaskType } from './ms_task_type_list';
export { msTaskUserListConfig, type MsTaskUser } from './ms_task_user_list';

// ma (Management Audit)
export { maAuditListConfig, type MaAudit } from './ma_audit_list';

// ── Core Module form registry ───────────────────────────────────────
// Maps form path to config. Core module uses nested path keys
// like md/user_list, ms/message_list, etc.

import { userListConfig } from './user_list';
import { roleListConfig } from './role_list';
import { filialListConfig } from './filial_list';
import { messageListConfig } from './message_list';
import { taskManagerListConfig } from './task_manager_list';

import { mdRegionListConfig } from './md_region_list';
import { mdDevFormListConfig } from './md_dev_form_list';
import { mdDevMenuListConfig } from './md_dev_menu_list';
import { mdDevPathListConfig } from './md_dev_path_list';
import { mdDevProjectListConfig } from './md_dev_project_list';
import { mdDevReleaseFormListConfig } from './md_dev_release_form_list';
import { mdDevRouteListConfig } from './md_dev_route_list';
import { mdDevTranslateZpackageListConfig } from './md_dev_translate_zpackage_list';
import { mdFilialUserListConfig } from './md_filial_user_list';
import { mdRoleFormListConfig } from './md_role_form_list';
import { mdRoleUserListConfig } from './md_role_user_list';
import { mdUserFormListConfig } from './md_user_form_list';
import { mdUserTokenListConfig } from './md_user_token_list';

import { msNotificationListConfig } from './ms_notification_list';
import { msTaskGroupListConfig } from './ms_task_group_list';
import { msTaskPersonListConfig } from './ms_task_person_list';
import { msTaskTypeListConfig } from './ms_task_type_list';
import { msTaskUserListConfig } from './ms_task_user_list';

import { maAuditListConfig } from './ma_audit_list';

import type { GridSchema } from '@/types';

export const coreForms: Record<string, GridSchema<unknown>> = {
  // ── Manual configs (md) ───────────────────────────────────────────
  'md/user_list': userListConfig as GridSchema<unknown>,
  'md/role_list': roleListConfig as GridSchema<unknown>,
  'md/filial_list': filialListConfig as GridSchema<unknown>,

  // ── Manual configs (ms) ───────────────────────────────────────────
  'ms/message_list': messageListConfig as GridSchema<unknown>,
  'ms/task_manager_list': taskManagerListConfig as GridSchema<unknown>,

  // ── Generated configs (md) ────────────────────────────────────────
  'md/region_list': mdRegionListConfig as GridSchema<unknown>,
  'md/dev/form_list': mdDevFormListConfig as GridSchema<unknown>,
  'md/dev/menu_list': mdDevMenuListConfig as GridSchema<unknown>,
  'md/dev/path_list': mdDevPathListConfig as GridSchema<unknown>,
  'md/dev/project_list': mdDevProjectListConfig as GridSchema<unknown>,
  'md/dev/release_form_list': mdDevReleaseFormListConfig as GridSchema<unknown>,
  'md/dev/route_list': mdDevRouteListConfig as GridSchema<unknown>,
  'md/dev/translate_zpackage_list': mdDevTranslateZpackageListConfig as GridSchema<unknown>,
  // NOTE: 'md/filial_list' already mapped from manual filial_list.ts above
  'md/filial_user_list': mdFilialUserListConfig as GridSchema<unknown>,
  'md/role_form_list': mdRoleFormListConfig as GridSchema<unknown>,
  'md/role_user_list': mdRoleUserListConfig as GridSchema<unknown>,
  'md/user_form_list': mdUserFormListConfig as GridSchema<unknown>,
  'md/user_token_list': mdUserTokenListConfig as GridSchema<unknown>,

  // ── Generated configs (ms) ────────────────────────────────────────
  'ms/notification_list': msNotificationListConfig as GridSchema<unknown>,
  'ms/task_group_list': msTaskGroupListConfig as GridSchema<unknown>,
  'ms/task_person_list': msTaskPersonListConfig as GridSchema<unknown>,
  'ms/task_type_list': msTaskTypeListConfig as GridSchema<unknown>,
  'ms/task_user_list': msTaskUserListConfig as GridSchema<unknown>,

  // ── Generated configs (ma) ────────────────────────────────────────
  'ma/audit_list': maAuditListConfig as GridSchema<unknown>,
};
