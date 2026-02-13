/**
 * PRT (Property) Module Form Configurations
 *
 * This index re-exports all form configs from the PRT module.
 * Handles property management, inventory, etc.
 */

// Manual configs
export { propertyListConfig, type Property } from './property_list';

// Generated configs
export { docInListConfig, type DocIn } from './doc_in_list';
export { docListConfig, type Doc } from './doc_list';
export { docMoveListConfig, type DocMove } from './doc_move_list';
export { docOutListConfig, type DocOut } from './doc_out_list';
export { objListConfig, type Obj } from './obj_list';
export { operationTypeListConfig, type OperationType } from './operation_type_list';
export { placementListConfig, type Placement } from './placement_list';
export { placementTypeListConfig, type PlacementType } from './placement_type_list';
export { propertyTypeListConfig, type PropertyType } from './property_type_list';
export { respPersonListConfig, type RespPerson } from './resp_person_list';
export { stateaccountancyListConfig, type Stateaccountancy } from './stateaccountancy_list';

/**
 * PRT Module form registry
 */
import { propertyListConfig } from './property_list';
import { docInListConfig } from './doc_in_list';
import { docListConfig } from './doc_list';
import { docMoveListConfig } from './doc_move_list';
import { docOutListConfig } from './doc_out_list';
import { objListConfig } from './obj_list';
import { operationTypeListConfig } from './operation_type_list';
import { placementListConfig } from './placement_list';
import { placementTypeListConfig } from './placement_type_list';
import { propertyTypeListConfig } from './property_type_list';
import { respPersonListConfig } from './resp_person_list';
import { stateaccountancyListConfig } from './stateaccountancy_list';
import type { GridSchema } from '@/types';

export const prtForms: Record<string, GridSchema<unknown>> = {
  'property_list': propertyListConfig as GridSchema<unknown>,
  'doc_in_list': docInListConfig as GridSchema<unknown>,
  'doc_list': docListConfig as GridSchema<unknown>,
  'doc_move_list': docMoveListConfig as GridSchema<unknown>,
  'doc_out_list': docOutListConfig as GridSchema<unknown>,
  'obj_list': objListConfig as GridSchema<unknown>,
  'operation_type_list': operationTypeListConfig as GridSchema<unknown>,
  'placement_list': placementListConfig as GridSchema<unknown>,
  'placement_type_list': placementTypeListConfig as GridSchema<unknown>,
  'property_type_list': propertyTypeListConfig as GridSchema<unknown>,
  'resp_person_list': respPersonListConfig as GridSchema<unknown>,
  'stateaccountancy_list': stateaccountancyListConfig as GridSchema<unknown>,
};
