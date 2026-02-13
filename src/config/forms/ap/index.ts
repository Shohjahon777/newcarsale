/**
 * AP Module Form Configurations
 *
 * This index re-exports all form configs from the AP (Auto Parts) module.
 * Manual configs take precedence over generated ones.
 */

// Manual configs (complex, maintained by hand)
export { dealerListConfig, type Dealer } from './dealer_list';
export { colorListConfig, type Color } from './color_list';

// Auto-generated simple list configs (Tier 1)
export { activityListConfig, type Activity } from './activity_list';
export { agentListConfig, type Agent } from './agent_list';
export { bankListConfig, type Bank } from './bank_list';
export { catalogListConfig, type Catalog } from './catalog_list';
export { invoiceListConfig, type Invoice } from './invoice_list';
export { locationListConfig, type Location } from './location_list';
export { serviceSourceListConfig, type ServiceSource } from './service_source_list';
export { serviceStatusListConfig, type ServiceStatus } from './service_status_list';

// Tier 2-3 - Medium complexity lists
export { actionListConfig, type Action } from './action_list';
export { addoptionListConfig, type AddOption } from './addoption_list';
export { addoptionSetListConfig, type AddOptionSet } from './addoption_set_list';
export { addoptionPriceListConfig, type AddOptionPrice } from './addoption_price_list';
export { leadListConfig } from './lead_list';
export { leadSourceListConfig, type LeadSource } from './lead_source_list';
export { leadStatusListConfig, type LeadStatus } from './lead_status_list';
export { modelListConfig, type Model } from './model_list';
export { modificationListConfig, type Modification } from './modification_list';
export { naturalClientListConfig, type NaturalClient } from './natural_client_list';
export { legalClientListConfig, type LegalClient } from './legal_client_list';
export { dealerActionListConfig, type DealerAction } from './dealer_action_list';
export { dealerPlansListConfig, type DealerPlan } from './dealer_plans_list';

// Generated configs (alphabetical)
export { addoptionRuleListConfig, type AddoptionRule } from './addoption_rule_list';
export { agentDealerListConfig, type AgentDealer } from './agent_dealer_list';
export { akciiListConfig, type Akcii } from './akcii_list';
export { bankDetailListConfig, type BankDetail } from './bank_detail_list';
export { bankdealerListConfig, type Bankdealer } from './bankdealer_list';
export { cargoCustomsDeclarationListConfig, type CargoCustomsDeclaration } from './cargo_customs_declaration_list';
export { dealerUserListConfig, type DealerUser } from './dealer_user_list';
export { directorListConfig, type Director } from './director_list';
export { directordealerListConfig, type Directordealer } from './directordealer_list';
export { distributionListConfig, type Distribution } from './distribution_list';
export { dopDogListConfig, type DopDog } from './dop_dog_list';
export { filialListConfig as apFilialListConfig, type Filial as ApFilial } from './filial_list';
export { gepixListConfig, type Gepix } from './gepix_list';
export { historyServicesListConfig, type HistoryServices } from './history_services_list';
export { intetiorColorListConfig, type IntetiorColor } from './intetior_color_list';
export { kpiListConfig, type Kpi } from './kpi_list';
export { kpi3ListConfig, type Kpi3 } from './kpi3_list';
export { kpiserviceListConfig, type Kpiservice } from './kpiservice_list';
export { lizingClientListConfig, type LizingClient } from './lizing_client_list';
export { logListConfig, type Log } from './log_list';
export { messageListConfig as apMessageListConfig, type Message as ApMessage } from './message_list';
export { messageSentListConfig, type MessageSent } from './message_sent_list';
export { modelColorListConfig, type ModelColor } from './model_color_list';
export { modelDealersListConfig, type ModelDealers } from './model_dealers_list';
export { modifBankDetailListConfig, type ModifBankDetail } from './modif_bank_detail_list';
export { modificationColorListConfig, type ModificationColor } from './modification_color_list';
export { modificationOptionSetListConfig, type ModificationOptionSet } from './modification_option_set_list';
export { modificationPriceListConfig, type ModificationPrice } from './modification_price_list';
export { movementDdDetListConfig, type MovementDdDet } from './movement_dd_det_list';
export { movementDdListConfig, type MovementDd } from './movement_dd_list';
export { movementDwDetListConfig, type MovementDwDet } from './movement_dw_det_list';
export { movementDwListConfig, type MovementDw } from './movement_dw_list';
export { movementWdDetListConfig, type MovementWdDet } from './movement_wd_det_list';
export { movementWdListConfig, type MovementWd } from './movement_wd_list';
export { movementWwDetListConfig, type MovementWwDet } from './movement_ww_det_list';
export { movementWwListConfig, type MovementWw } from './movement_ww_list';
export { newsListConfig, type News } from './news_list';
export { optionListConfig, type Option } from './option_list';
export { optionSetListConfig, type OptionSet } from './option_set_list';
export { orderGroupListConfig, type OrderGroup } from './order_group_list';
export { orderHisListConfig, type OrderHis } from './order_his_list';
export { orderPaymentListConfig, type OrderPayment } from './order_payment_list';
export { orderRateListConfig, type OrderRate } from './order_rate_list';
export { paymentEditListConfig, type PaymentEdit } from './payment_edit_list';
export { producingPlanListConfig, type ProducingPlan } from './producing_plan_list';
export { rackDirectoryListConfig, type RackDirectory } from './rack_directory_list';
export { responsibleDirectoryListConfig, type ResponsibleDirectory } from './responsible_directory_list';
export { saytListConfig, type Sayt } from './sayt_list';
export { serviceDirectorListConfig, type ServiceDirector } from './service_director_list';
export { serviceMileageListConfig, type ServiceMileage } from './service_mileage_list';
export { shipmentTypeListConfig, type ShipmentType } from './shipment_type_list';
export { slayderListConfig, type Slayder } from './slayder_list';
export { soapSapListConfig, type SoapSap } from './soap_sap_list';
export { spareListConfig, type Spare } from './spare_list';
export { stockListConfig, type Stock } from './stock_list';
export { storeDirectoryListConfig, type StoreDirectory } from './store_directory_list';
export { straxovkaListConfig, type Straxovka } from './straxovka_list';
export { testdriveListConfig, type Testdrive } from './testdrive_list';
export { tmcAgreementListConfig, type TmcAgreement } from './tmc_agreement_list';
export { tmcClientListConfig, type TmcClient } from './tmc_client_list';
export { tmcCmrListConfig, type TmcCmr } from './tmc_cmr_list';
export { tmcColorListConfig, type TmcColor } from './tmc_color_list';
export { tmcCommingListConfig, type TmcComming } from './tmc_comming_list';
export { tmcContractListConfig, type TmcContract } from './tmc_contract_list';
export { tmcDealerListConfig, type TmcDealer } from './tmc_dealer_list';
export { tmcDealerUserListConfig, type TmcDealerUser } from './tmc_dealer_user_list';
export { tmcDirectoryListConfig, type TmcDirectory } from './tmc_directory_list';
export { tmcGtdListConfig, type TmcGtd } from './tmc_gtd_list';
export { tmcInvoiceListConfig, type TmcInvoice } from './tmc_invoice_list';
export { tmcInvoiceRegListConfig, type TmcInvoiceReg } from './tmc_invoice_reg_list';
export { tmcKpiserviceListConfig, type TmcKpiservice } from './tmc_kpiservice_list';
export { tmcListConfig, type TmcList } from './tmc_list_list';
export { tmcMarkListConfig, type TmcMark } from './tmc_mark_list';
export { tmcMastersListConfig, type TmcMasters } from './tmc_masters_list';
export { tmcModelListConfig, type TmcModel } from './tmc_model_list';
export { tmcModificationColorListConfig, type TmcModificationColor } from './tmc_modification_color_list';
export { tmcModificationListConfig, type TmcModification } from './tmc_modification_list';
export { tmcMovingDdListConfig, type TmcMovingDd } from './tmc_moving_dd_list';
export { tmcMovingDsListConfig, type TmcMovingDs } from './tmc_moving_ds_list';
export { tmcMovingListConfig, type TmcMoving } from './tmc_moving_list';
export { tmcMovingSdListConfig, type TmcMovingSd } from './tmc_moving_sd_list';
export { tmcOrdersListConfig, type TmcOrders } from './tmc_orders_list';
export { tmcPartListConfig, type TmcPart } from './tmc_part_list';
export { tmcPartsListConfig, type TmcParts } from './tmc_parts_list';
export { tmcPromotionListConfig, type TmcPromotion } from './tmc_promotion_list';
export { tmcRequestsListConfig, type TmcRequests } from './tmc_requests_list';
export { tmcReturnedListConfig, type TmcReturned } from './tmc_returned_list';
export { tmcServiceMileageListConfig, type TmcServiceMileage } from './tmc_service_mileage_list';
export { tmcServiceSourceListConfig, type TmcServiceSource } from './tmc_service_source_list';
export { tmcServiceStatusListConfig, type TmcServiceStatus } from './tmc_service_status_list';
export { tmcStatusListConfig, type TmcStatus } from './tmc_status_list';
export { tmcStoreListConfig, type TmcStore } from './tmc_store_list';
export { tmcTypeListConfig, type TmcType } from './tmc_type_list';
export { tmcUserDealerListConfig, type TmcUserDealer } from './tmc_user_dealer_list';
export { tmcWriteOffListConfig, type TmcWriteOff } from './tmc_write_off_list';
export { userDealerListConfig, type UserDealer } from './user_dealer_list';
export { userListConfig as apUserListConfig, type User as ApUser } from './user_list';
export { userModelListConfig, type UserModel } from './user_model_list';
export { userStoreListConfig, type UserStore } from './user_store_list';
export { userWarehouseListConfig, type UserWarehouse } from './user_warehouse_list';
export { warehouseListConfig, type Warehouse } from './warehouse_list';
export { wholesaleListConfig, type Wholesale } from './wholesale_list';
export { zOrderListConfig, type ZOrder } from './z_order_list';

/**
 * AP Module form registry
 * Maps form path (without module prefix) to config
 */
import { dealerListConfig } from './dealer_list';
import { colorListConfig } from './color_list';
import { activityListConfig } from './activity_list';
import { agentListConfig } from './agent_list';
import { bankListConfig } from './bank_list';
import { catalogListConfig } from './catalog_list';
import { invoiceListConfig } from './invoice_list';
import { locationListConfig } from './location_list';
import { serviceSourceListConfig } from './service_source_list';
import { serviceStatusListConfig } from './service_status_list';
import { actionListConfig } from './action_list';
import { addoptionListConfig } from './addoption_list';
import { addoptionSetListConfig } from './addoption_set_list';
import { addoptionPriceListConfig } from './addoption_price_list';
import { leadListConfig } from './lead_list';
import { leadSourceListConfig } from './lead_source_list';
import { leadStatusListConfig } from './lead_status_list';
import { modelListConfig } from './model_list';
import { modificationListConfig } from './modification_list';
import { naturalClientListConfig } from './natural_client_list';
import { legalClientListConfig } from './legal_client_list';
import { dealerActionListConfig } from './dealer_action_list';
import { dealerPlansListConfig } from './dealer_plans_list';
import { addoptionRuleListConfig } from './addoption_rule_list';
import { agentDealerListConfig } from './agent_dealer_list';
import { akciiListConfig } from './akcii_list';
import { bankDetailListConfig } from './bank_detail_list';
import { bankdealerListConfig } from './bankdealer_list';
import { cargoCustomsDeclarationListConfig } from './cargo_customs_declaration_list';
import { dealerUserListConfig } from './dealer_user_list';
import { directorListConfig } from './director_list';
import { directordealerListConfig } from './directordealer_list';
import { distributionListConfig } from './distribution_list';
import { dopDogListConfig } from './dop_dog_list';
import { filialListConfig } from './filial_list';
import { gepixListConfig } from './gepix_list';
import { historyServicesListConfig } from './history_services_list';
import { intetiorColorListConfig } from './intetior_color_list';
import { kpiListConfig } from './kpi_list';
import { kpi3ListConfig } from './kpi3_list';
import { kpiserviceListConfig } from './kpiservice_list';
import { lizingClientListConfig } from './lizing_client_list';
import { logListConfig } from './log_list';
import { messageListConfig } from './message_list';
import { messageSentListConfig } from './message_sent_list';
import { modelColorListConfig } from './model_color_list';
import { modelDealersListConfig } from './model_dealers_list';
import { modifBankDetailListConfig } from './modif_bank_detail_list';
import { modificationColorListConfig } from './modification_color_list';
import { modificationOptionSetListConfig } from './modification_option_set_list';
import { modificationPriceListConfig } from './modification_price_list';
import { movementDdDetListConfig } from './movement_dd_det_list';
import { movementDdListConfig } from './movement_dd_list';
import { movementDwDetListConfig } from './movement_dw_det_list';
import { movementDwListConfig } from './movement_dw_list';
import { movementWdDetListConfig } from './movement_wd_det_list';
import { movementWdListConfig } from './movement_wd_list';
import { movementWwDetListConfig } from './movement_ww_det_list';
import { movementWwListConfig } from './movement_ww_list';
import { newsListConfig } from './news_list';
import { optionListConfig } from './option_list';
import { optionSetListConfig } from './option_set_list';
import { orderGroupListConfig } from './order_group_list';
import { orderHisListConfig } from './order_his_list';
import { orderPaymentListConfig } from './order_payment_list';
import { orderRateListConfig } from './order_rate_list';
import { paymentEditListConfig } from './payment_edit_list';
import { producingPlanListConfig } from './producing_plan_list';
import { rackDirectoryListConfig } from './rack_directory_list';
import { responsibleDirectoryListConfig } from './responsible_directory_list';
import { saytListConfig } from './sayt_list';
import { serviceDirectorListConfig } from './service_director_list';
import { serviceMileageListConfig } from './service_mileage_list';
import { shipmentTypeListConfig } from './shipment_type_list';
import { slayderListConfig } from './slayder_list';
import { soapSapListConfig } from './soap_sap_list';
import { spareListConfig } from './spare_list';
import { stockListConfig } from './stock_list';
import { storeDirectoryListConfig } from './store_directory_list';
import { straxovkaListConfig } from './straxovka_list';
import { testdriveListConfig } from './testdrive_list';
import { tmcAgreementListConfig } from './tmc_agreement_list';
import { tmcClientListConfig } from './tmc_client_list';
import { tmcCmrListConfig } from './tmc_cmr_list';
import { tmcColorListConfig } from './tmc_color_list';
import { tmcCommingListConfig } from './tmc_comming_list';
import { tmcContractListConfig } from './tmc_contract_list';
import { tmcDealerListConfig } from './tmc_dealer_list';
import { tmcDealerUserListConfig } from './tmc_dealer_user_list';
import { tmcDirectoryListConfig } from './tmc_directory_list';
import { tmcGtdListConfig } from './tmc_gtd_list';
import { tmcInvoiceListConfig } from './tmc_invoice_list';
import { tmcInvoiceRegListConfig } from './tmc_invoice_reg_list';
import { tmcKpiserviceListConfig } from './tmc_kpiservice_list';
import { tmcListConfig } from './tmc_list_list';
import { tmcMarkListConfig } from './tmc_mark_list';
import { tmcMastersListConfig } from './tmc_masters_list';
import { tmcModelListConfig } from './tmc_model_list';
import { tmcModificationColorListConfig } from './tmc_modification_color_list';
import { tmcModificationListConfig } from './tmc_modification_list';
import { tmcMovingDdListConfig } from './tmc_moving_dd_list';
import { tmcMovingDsListConfig } from './tmc_moving_ds_list';
import { tmcMovingListConfig } from './tmc_moving_list';
import { tmcMovingSdListConfig } from './tmc_moving_sd_list';
import { tmcOrdersListConfig } from './tmc_orders_list';
import { tmcPartListConfig } from './tmc_part_list';
import { tmcPartsListConfig } from './tmc_parts_list';
import { tmcPromotionListConfig } from './tmc_promotion_list';
import { tmcRequestsListConfig } from './tmc_requests_list';
import { tmcReturnedListConfig } from './tmc_returned_list';
import { tmcServiceMileageListConfig } from './tmc_service_mileage_list';
import { tmcServiceSourceListConfig } from './tmc_service_source_list';
import { tmcServiceStatusListConfig } from './tmc_service_status_list';
import { tmcStatusListConfig } from './tmc_status_list';
import { tmcStoreListConfig } from './tmc_store_list';
import { tmcTypeListConfig } from './tmc_type_list';
import { tmcUserDealerListConfig } from './tmc_user_dealer_list';
import { tmcWriteOffListConfig } from './tmc_write_off_list';
import { userDealerListConfig } from './user_dealer_list';
import { userListConfig } from './user_list';
import { userModelListConfig } from './user_model_list';
import { userStoreListConfig } from './user_store_list';
import { userWarehouseListConfig } from './user_warehouse_list';
import { warehouseListConfig } from './warehouse_list';
import { wholesaleListConfig } from './wholesale_list';
import { zOrderListConfig } from './z_order_list';
import type { GridSchema } from '@/types';

export const apForms: Record<string, GridSchema<unknown>> = {
  // Complex (manual)
  'dealer_list': dealerListConfig as GridSchema<unknown>,
  'color_list': colorListConfig as GridSchema<unknown>,

  // Simple lists (auto-generated, Tier 1)
  'activity_list': activityListConfig as GridSchema<unknown>,
  'agent_list': agentListConfig as GridSchema<unknown>,
  'bank_list': bankListConfig as GridSchema<unknown>,
  'catalog_list': catalogListConfig as GridSchema<unknown>,
  'invoice_list': invoiceListConfig as GridSchema<unknown>,
  'location_list': locationListConfig as GridSchema<unknown>,
  'service_source_list': serviceSourceListConfig as GridSchema<unknown>,
  'service_status_list': serviceStatusListConfig as GridSchema<unknown>,

  // Tier 2-3 - Medium complexity lists
  'action_list': actionListConfig as GridSchema<unknown>,
  'addoption_list': addoptionListConfig as GridSchema<unknown>,
  'addoption_set_list': addoptionSetListConfig as GridSchema<unknown>,
  'addoption_price_list': addoptionPriceListConfig as GridSchema<unknown>,
  'leads': leadListConfig as GridSchema<unknown>,
  'lead_source_list': leadSourceListConfig as GridSchema<unknown>,
  'lead_status_list': leadStatusListConfig as GridSchema<unknown>,
  'model_list': modelListConfig as GridSchema<unknown>,
  'modification_list': modificationListConfig as GridSchema<unknown>,
  'natural_client_list': naturalClientListConfig as GridSchema<unknown>,
  'legal_client_list': legalClientListConfig as GridSchema<unknown>,
  'dealer_action_list': dealerActionListConfig as GridSchema<unknown>,
  'dealer_plans_list': dealerPlansListConfig as GridSchema<unknown>,

  // Generated configs (alphabetical)
  'addoption_rule_list': addoptionRuleListConfig as GridSchema<unknown>,
  'agent_dealer_list': agentDealerListConfig as GridSchema<unknown>,
  'akcii_list': akciiListConfig as GridSchema<unknown>,
  'bank_detail_list': bankDetailListConfig as GridSchema<unknown>,
  'bankdealer_list': bankdealerListConfig as GridSchema<unknown>,
  'cargo_customs_declaration_list': cargoCustomsDeclarationListConfig as GridSchema<unknown>,
  'dealer_user_list': dealerUserListConfig as GridSchema<unknown>,
  'director_list': directorListConfig as GridSchema<unknown>,
  'directordealer_list': directordealerListConfig as GridSchema<unknown>,
  'distribution_list': distributionListConfig as GridSchema<unknown>,
  'dop_dog_list': dopDogListConfig as GridSchema<unknown>,
  'filial_list': filialListConfig as GridSchema<unknown>,
  'gepix_list': gepixListConfig as GridSchema<unknown>,
  'history_services_list': historyServicesListConfig as GridSchema<unknown>,
  'intetior_color_list': intetiorColorListConfig as GridSchema<unknown>,
  'kpi_list': kpiListConfig as GridSchema<unknown>,
  'kpi3_list': kpi3ListConfig as GridSchema<unknown>,
  'kpiservice_list': kpiserviceListConfig as GridSchema<unknown>,
  'lizing_client_list': lizingClientListConfig as GridSchema<unknown>,
  'log_list': logListConfig as GridSchema<unknown>,
  'message_list': messageListConfig as GridSchema<unknown>,
  'message_sent_list': messageSentListConfig as GridSchema<unknown>,
  'model_color_list': modelColorListConfig as GridSchema<unknown>,
  'model_dealers_list': modelDealersListConfig as GridSchema<unknown>,
  'modif_bank_detail_list': modifBankDetailListConfig as GridSchema<unknown>,
  'modification_color_list': modificationColorListConfig as GridSchema<unknown>,
  'modification_option_set_list': modificationOptionSetListConfig as GridSchema<unknown>,
  'modification_price_list': modificationPriceListConfig as GridSchema<unknown>,
  'movement_dd_det_list': movementDdDetListConfig as GridSchema<unknown>,
  'movement_dd_list': movementDdListConfig as GridSchema<unknown>,
  'movement_dw_det_list': movementDwDetListConfig as GridSchema<unknown>,
  'movement_dw_list': movementDwListConfig as GridSchema<unknown>,
  'movement_wd_det_list': movementWdDetListConfig as GridSchema<unknown>,
  'movement_wd_list': movementWdListConfig as GridSchema<unknown>,
  'movement_ww_det_list': movementWwDetListConfig as GridSchema<unknown>,
  'movement_ww_list': movementWwListConfig as GridSchema<unknown>,
  'news_list': newsListConfig as GridSchema<unknown>,
  'option_list': optionListConfig as GridSchema<unknown>,
  'option_set_list': optionSetListConfig as GridSchema<unknown>,
  'order_group_list': orderGroupListConfig as GridSchema<unknown>,
  'order_his_list': orderHisListConfig as GridSchema<unknown>,
  'order_payment_list': orderPaymentListConfig as GridSchema<unknown>,
  'order_rate_list': orderRateListConfig as GridSchema<unknown>,
  'payment_edit_list': paymentEditListConfig as GridSchema<unknown>,
  'producing_plan_list': producingPlanListConfig as GridSchema<unknown>,
  'rack_directory_list': rackDirectoryListConfig as GridSchema<unknown>,
  'responsible_directory_list': responsibleDirectoryListConfig as GridSchema<unknown>,
  'sayt_list': saytListConfig as GridSchema<unknown>,
  'service_director_list': serviceDirectorListConfig as GridSchema<unknown>,
  'service_mileage_list': serviceMileageListConfig as GridSchema<unknown>,
  'shipment_type_list': shipmentTypeListConfig as GridSchema<unknown>,
  'slayder_list': slayderListConfig as GridSchema<unknown>,
  'soap_sap_list': soapSapListConfig as GridSchema<unknown>,
  'spare_list': spareListConfig as GridSchema<unknown>,
  'stock_list': stockListConfig as GridSchema<unknown>,
  'store_directory_list': storeDirectoryListConfig as GridSchema<unknown>,
  'straxovka_list': straxovkaListConfig as GridSchema<unknown>,
  'testdrive_list': testdriveListConfig as GridSchema<unknown>,
  'tmc_agreement_list': tmcAgreementListConfig as GridSchema<unknown>,
  'tmc_client_list': tmcClientListConfig as GridSchema<unknown>,
  'tmc_cmr_list': tmcCmrListConfig as GridSchema<unknown>,
  'tmc_color_list': tmcColorListConfig as GridSchema<unknown>,
  'tmc_comming_list': tmcCommingListConfig as GridSchema<unknown>,
  'tmc_contract_list': tmcContractListConfig as GridSchema<unknown>,
  'tmc_dealer_list': tmcDealerListConfig as GridSchema<unknown>,
  'tmc_dealer_user_list': tmcDealerUserListConfig as GridSchema<unknown>,
  'tmc_directory_list': tmcDirectoryListConfig as GridSchema<unknown>,
  'tmc_gtd_list': tmcGtdListConfig as GridSchema<unknown>,
  'tmc_invoice_list': tmcInvoiceListConfig as GridSchema<unknown>,
  'tmc_invoice_reg_list': tmcInvoiceRegListConfig as GridSchema<unknown>,
  'tmc_kpiservice_list': tmcKpiserviceListConfig as GridSchema<unknown>,
  'tmc_list_list': tmcListConfig as GridSchema<unknown>,
  'tmc_mark_list': tmcMarkListConfig as GridSchema<unknown>,
  'tmc_masters_list': tmcMastersListConfig as GridSchema<unknown>,
  'tmc_model_list': tmcModelListConfig as GridSchema<unknown>,
  'tmc_modification_color_list': tmcModificationColorListConfig as GridSchema<unknown>,
  'tmc_modification_list': tmcModificationListConfig as GridSchema<unknown>,
  'tmc_moving_dd_list': tmcMovingDdListConfig as GridSchema<unknown>,
  'tmc_moving_ds_list': tmcMovingDsListConfig as GridSchema<unknown>,
  'tmc_moving_list': tmcMovingListConfig as GridSchema<unknown>,
  'tmc_moving_sd_list': tmcMovingSdListConfig as GridSchema<unknown>,
  'tmc_orders_list': tmcOrdersListConfig as GridSchema<unknown>,
  'tmc_part_list': tmcPartListConfig as GridSchema<unknown>,
  'tmc_parts_list': tmcPartsListConfig as GridSchema<unknown>,
  'tmc_promotion_list': tmcPromotionListConfig as GridSchema<unknown>,
  'tmc_requests_list': tmcRequestsListConfig as GridSchema<unknown>,
  'tmc_returned_list': tmcReturnedListConfig as GridSchema<unknown>,
  'tmc_service_mileage_list': tmcServiceMileageListConfig as GridSchema<unknown>,
  'tmc_service_source_list': tmcServiceSourceListConfig as GridSchema<unknown>,
  'tmc_service_status_list': tmcServiceStatusListConfig as GridSchema<unknown>,
  'tmc_status_list': tmcStatusListConfig as GridSchema<unknown>,
  'tmc_store_list': tmcStoreListConfig as GridSchema<unknown>,
  'tmc_type_list': tmcTypeListConfig as GridSchema<unknown>,
  'tmc_user_dealer_list': tmcUserDealerListConfig as GridSchema<unknown>,
  'tmc_write_off_list': tmcWriteOffListConfig as GridSchema<unknown>,
  'user_dealer_list': userDealerListConfig as GridSchema<unknown>,
  'user_list': userListConfig as GridSchema<unknown>,
  'user_model_list': userModelListConfig as GridSchema<unknown>,
  'user_store_list': userStoreListConfig as GridSchema<unknown>,
  'user_warehouse_list': userWarehouseListConfig as GridSchema<unknown>,
  'warehouse_list': warehouseListConfig as GridSchema<unknown>,
  'wholesale_list': wholesaleListConfig as GridSchema<unknown>,
  'z_order_list': zOrderListConfig as GridSchema<unknown>,
};
