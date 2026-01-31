/**
 * Auto-Generated Form Configurations
 * 
 * Generated from legacy HTML files by parse-html-forms.ts
 * Generated on: 2026-01-31T12:41:17.147Z
 * 
 * DO NOT EDIT MANUALLY - Regenerate with:
 *   npx ts-node scripts/parse-html-forms.ts
 */

import React from 'react';
import type { GridSchema } from '@/types';
import { renderStatusBadge } from './formRegistry';

// ============================================================================
// Entity Interfaces
// ============================================================================

export interface ApAction {
  action_id: number;
  name?: string;
  start_after_selling?: string;
  ban?: string;
  payment_months?: string;
  month_day?: string;
  client_kind_name?: string;
  state_name?: string;
  code?: string;
  dbegin?: string;
  dend?: string;
  npercent?: string;
  npercentcashback?: string;
  npercentdiscont?: string;
  cashback_months?: string;
  client_kind?: string;
  state?: string;
}


export interface ApActivity {
  id: number;
  scode?: string;
  sname?: string;
}


export interface ApAddoption {
  id: number;
  scode?: string;
  sname?: string;
}


export interface ApAddoptionPrice {
  id: number;
  model_id?: number;
  nprice?: string;
  idmodification?: string;
  idaddoption?: string;
  smodel?: string;
  smodification?: string;
  saddoption?: string;
}


export interface ApAddoptionRule {
  id: number;
  idaddoptionset?: string;
  idaddoption?: string;
  idaddoptionto?: string;
  srule?: string;
  saddoptionset?: string;
  saddoption?: string;
  saddoptionto?: string;
  srule_name?: string;
  stext?: string;
}


export interface ApAddoptionSet {
  id: number;
  scode?: string;
  sname?: string;
  soptions?: string;
  soptions_codes?: string;
}


export interface ApAgentDealer {
  id: number;
  iddealer?: string;
  idagent?: string;
  sagentdealer?: string;
  sdealer?: string;
  sagent?: string;
}


export interface ApAgent {
  id: number;
  sname?: string;
}


export interface ApAkcii {
  akcii_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
  created_on?: string;
  IMGLISTSHA?: string;
  IMGCARDSHA?: string;
  state?: string;
  state_name?: string;
  name?: string;
  title?: string;
}


export interface ApAllocation {
  allocation_id: number;
  reg_date?: string;
  reg_num?: string;
  car_count?: number;
  vin_codes?: string;
  invoice_no?: string;
  warehouse_name?: string;
  dealer_name?: string;
}


export interface ApApHoztovari {
  id: number;
  scode?: string;
  sname?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface ApApOfficemebel {
  id: number;
  scode?: string;
  sname?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface ApApOfficetech {
  id: number;
  scode?: string;
  sname?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface ApApRef {
  id: number;
  scode?: string;
  sname?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface ApApStationery {
  id: number;
  scode?: string;
  sname?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface ApBankdealer {
  id: number;
  dealer_name?: string;
  name_ru?: string;
  name_uz?: string;
  bank_id?: number;
  dealer_id?: number;
  inn?: string;
  mfo?: string;
}


export interface ApBankDetail {
  id: number;
  sname?: string;
  sindividual?: string;
  slegal?: string;
  smfo?: string;
  sakb?: string;
  sinn?: string;
}


export interface ApBank {
  id: number;
  name_ru?: string;
  name_uz?: string;
  inn?: string;
  mfo?: string;
  rashot?: string;
}


export interface ApCargoCustomsDeclaration {
  id: number;
  sname?: string;
  ddate?: string;
}


export interface ApCatalog {
  id: number;
  name?: string;
}


export interface ApColor {
  color_id: number;
  name?: string;
  mycar_color?: string;
  hex_value?: number;
  code?: string;
  state?: string;
  note?: string;
  pcode?: string;
  color?: string;
  state_name?: string;
}


export interface ApDealerAction {
  action_id: number;
  name?: string;
  payment_months?: string;
  month_day?: string;
  client_kind_name?: string;
  state_name?: string;
  code?: string;
  dbegin?: string;
  dend?: string;
  client_kind?: string;
  state?: string;
}


export interface ApDealer {
  dealer_id: number;
  name?: string;
  name_uz?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  rating?: string;
  state_name?: string;
  fax?: string;
  note?: string;
  methodgetstatus_name?: string;
  region_id?: number;
  state?: string;
}


export interface ApDealerPlans {
  plan_id: number;
  model_id?: number;
  model_name?: string;
  dealer_id?: number;
  dealer_name?: string;
  modification_id?: number;
  modification_name?: string;
  color_id?: number;
  color_name?: string;
  plan_date?: string;
  plan_month?: string;
  plan_quant?: string;
  balance?: string;
}


export interface ApDealerUser {
  user_id: number;
  name?: string;
  login?: string;
  manager_name?: string;
  gender_name?: string;
  state_name?: string;
  manager_id?: number;
  role_ids?: string;
  role_names?: string;
  state?: string;
}


export interface ApDirectordealer {
  id: number;
  dealer_id?: number;
  director_id?: number;
  sDirectorDealer?: string;
  dealer_name?: string;
  director_name?: string;
}


export interface ApDirector {
  id: number;
  sname?: string;
  attorney?: string;
  attorney_uz?: string;
  attorney_date?: string;
  tip?: string;
  tip_name?: string;
}


export interface ApDistribution {
  distribution_id: number;
  reg_date?: string;
  reg_num?: string;
  car_count?: number;
  warehouse_name?: string;
  dealer_name?: string;
}


export interface ApDopDog {
  sub_contract_id: number;
  sub_contract_code?: string;
  sub_contract_generated?: string;
  contract_code?: string;
  hold?: string;
  producing_date?: string;
  order_id?: number;
  model_id?: number;
  modification_id?: number;
  color_id?: number;
  dealer_name?: string;
  sub_contract_date?: string;
  old_modification_name?: string;
  old_color_name?: string;
  new_modification_name?: string;
  new_color_name?: string;
  order_date?: string;
  name_user?: string;
  sub_contract_code_n?: string;
}


export interface ApFilial {
  filial_id: number;
  name?: string;
  state_name?: string;
  pcode?: string;
  note?: string;
  state?: string;
}


export interface ApGepix {
  vin_code: number;
  state?: string;
  contract_code?: string;
  dealer_id?: number;
  arrived?: string;
  to_dealer_id?: number;
  warehouse_id?: number;
  movement_date?: string;
  option_set_kor?: string;
  invoice_name?: string;
  engine_code?: string;
  invoice_date?: string;
  cargo_name?: string;
  cargo_date?: string;
  dlastmovementbegin?: string;
  dlastmovementend?: string;
  smoving?: string;
  model_id?: number;
  sFinishDest?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_name?: string;
  dealer_name?: string;
  warehouse_name?: string;
  option_set?: string;
  price?: string;
  location_name?: string;
  price_wholesale?: string;
  store?: string;
  option_all?: string;
  market?: string;
  produced_date?: string;
  option_set_name?: string;
  arrived_name?: string;
  modification_id?: number;
  color_id?: number;
  option_set_id?: number;
}


export interface ApHistoryServices {
  model_id: number;
  modification_id?: number;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  created_on?: string;
  client_id?: number;
  client_name?: string;
  user_id?: number;
  user_name?: string;
  source_id?: number;
  sources_name?: string;
  status_id?: number;
  status_name?: string;
  color_id?: number;
  region_id?: number;
  region_name?: string;
  service_date_html?: string;
}


export interface ApIntetiorColor {
  color_id: number;
  name?: string;
  hex_value?: number;
  code?: string;
  state?: string;
  note?: string;
  pcode?: string;
  color?: string;
  state_name?: string;
}


export interface ApInvoice {
  id: number;
  sname?: string;
  ddate?: string;
}


export interface ApKpi3 {
  id: number;
  model_id?: number;
  ncount?: string;
  idmodification?: string;
  ddate?: string;
  iddealer?: string;
  smodel?: string;
  smodification?: string;
  sdealer?: string;
}


export interface ApKpicrm {
  id: number;
  sUser?: string;
  ncountr?: string;
  ncount?: string;
  ddate?: string;
  name?: string;
}


export interface ApKpiservice {
  id: number;
  sUser?: string;
  ncountr?: string;
  ncount?: string;
  ddate?: string;
  name?: string;
}


export interface ApKpi {
  id: number;
  model_id?: number;
  ncount?: string;
  idmodification?: string;
  ddate?: string;
  iddealer?: string;
  smodel?: string;
  smodification?: string;
  sdealer?: string;
}


export interface ApLeadSource {
  id: number;
  name_?: string;
  note?: string;
  photo_sha?: string;
}


export interface ApLeadStatus {
  id: number;
  name_?: string;
  note?: string;
  code?: string;
  text_code?: string;
}


export interface ApLegalClient {
  client_id: number;
  name?: string;
  inn?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
  email?: string;
  activity_name?: string;
  state?: string;
  region_id?: number;
}


export interface ApLizingClient {
  client_lizing_id: number;
  name?: string;
  inn?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
  email?: string;
  state?: string;
  region_id?: number;
}


export interface ApLocation {
  id: number;
  sname?: string;
}


export interface ApLog {
  log_id: number;
  code?: string;
  name?: string;
  status_name?: string;
  created_on?: string;
  status?: string;
}


export interface ApMessage {
  message_id: number;
  client_name?: string;
  order_code?: string;
  phone_number?: string;
  public_text?: string;
  error_text?: string;
  sent_on?: string;
  state_name?: string;
  order_id?: number;
  vin_code?: string;
  contract_code?: string;
  client_id?: number;
  state?: string;
}


export interface ApMessageSent {
  message_id: number;
  client_name?: string;
  order_code?: string;
  phone_number?: string;
  public_text?: string;
  error_text?: string;
  sent_on?: string;
  state_name?: string;
  order_id?: number;
  vin_code?: string;
  contract_code?: string;
  client_id?: number;
  state?: string;
}


export interface ApModelColor {
  color_id: number;
  color_name?: string;
  hex_value?: number;
  state?: string;
  photo_sha?: string;
  color?: string;
  code?: string;
  state_name?: string;
}


export interface ApModelDealers {
  dealer_id: number;
  name?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
  fax?: string;
  note?: string;
}


export interface ApModel {
  model_id: number;
  country?: string;
  name?: string;
  code?: string;
  state?: string;
  photo_sha?: string;
  pcode?: string;
  delivery_interval_one_client?: string;
  queue_percent?: string;
  waiting_percent?: string;
  archive_percent?: string;
  model_type?: string;
  state_name?: string;
}


export interface ApModificationColor {
  color_id: number;
  color_name?: string;
  hex_value?: number;
  state?: string;
  note?: string;
  photo_sha?: string;
  color?: string;
  code?: string;
  state_name?: string;
}


export interface ApModification {
  modification_id: number;
  name?: string;
  factory_name?: string;
  saddoptions?: string;
  producing?: string;
  code?: string;
  model_name?: string;
  option_set?: string;
  price?: string;
  state_name?: string;
  producing_name?: string;
  pcode?: string;
  option_set_id?: number;
  model_id?: number;
  state?: string;
}


export interface ApModificationOptionSet {
  modification_option_id: number;
  model_name?: string;
  model_code?: string;
  modification_name?: string;
  option_set?: string;
  modification_code?: string;
  model_id2?: string;
  modification_id?: number;
}


export interface ApModificationPrice {
  id: number;
  modification_id?: number;
  model_id?: number;
  model_name?: string;
  modification_name?: string;
  begin_date?: string;
  end_date?: string;
  price?: string;
}


export interface ApModifBankDetail {
  id: number;
  model_id?: number;
  modification_id?: number;
  smodif?: string;
  idbankdetail?: string;
  sbankdetail?: string;
  smodel?: string;
}


export interface ApMovementDdDet {
  id: number;
  idfrom?: string;
  idto?: string;
  state?: string;
  state_name?: string;
  dreg?: string;
  sregcode?: string;
  sfrom?: string;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_sap?: string;
  sto?: string;
}


export interface ApMovementDd {
  id: number;
  idfilial?: string;
  idfrom?: string;
  idto?: string;
  sregcode?: string;
  sfrom?: string;
  sto?: string;
  scount?: string;
  dreg?: string;
  vin_codes?: string;
}


export interface ApMovementDwDet {
  id: number;
  idfrom?: string;
  idto?: string;
  state?: string;
  state_name?: string;
  dreg?: string;
  sregcode?: string;
  sfrom?: string;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_sap?: string;
  sto?: string;
}


export interface ApMovementDw {
  id: number;
  idfilial?: string;
  idfrom?: string;
  idto?: string;
  sregcode?: string;
  sfrom?: string;
  sto?: string;
  scount?: string;
  dreg?: string;
  vin_codes?: string;
}


export interface ApMovementWdDet {
  id: number;
  idfrom?: string;
  idto?: string;
  state?: string;
  state_name?: string;
  dreg?: string;
  sregcode?: string;
  sfrom?: string;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_sap?: string;
  idmovement?: string;
  sto?: string;
}


export interface ApMovementWd {
  id: number;
  idfilial?: string;
  idfrom?: string;
  idto?: string;
  sregcode?: string;
  sfrom?: string;
  sto?: string;
  scount?: string;
  dreg?: string;
  invoice_no?: string;
  vin_codes?: string;
}


export interface ApMovementWwDet {
  id: number;
  idfrom?: string;
  idto?: string;
  state?: string;
  state_name?: string;
  dreg?: string;
  sregcode?: string;
  sfrom?: string;
  vin_code?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  state_sap?: string;
  sto?: string;
}


export interface ApMovementWw {
  id: number;
  idfilial?: string;
  idfrom?: string;
  idto?: string;
  sregcode?: string;
  sfrom?: string;
  sto?: string;
  scount?: string;
  dreg?: string;
  vin_codes?: string;
}


export interface ApNaturalClient {
  client_id: number;
  name?: string;
  inn?: string;
  passport_serial_no?: string;
  address?: string;
  phone_number?: string;
  gender_name?: string;
  state_name?: string;
  passport_issue_place?: string;
  passport_issue_date?: string;
  passport_expiry_date?: string;
  birthday?: string;
  email?: string;
  region_name?: string;
  activity_name?: string;
  state?: string;
  region_id?: number;
}


export interface ApNews {
  news_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
  created_on?: string;
  IMGLISTSHA?: string;
  IMGCARDSHA?: string;
  state?: string;
  tip?: string;
  state_name?: string;
  tip_name?: string;
  name?: string;
  title?: string;
}


export interface ApOption {
  option_id: number;
  name_en?: string;
  name_ru?: string;
  name_uz?: string;
  code?: string;
  imgsha?: string;
}


export interface ApOptionSet {
  option_set_id: number;
  option_set?: string;
  option_set_name?: string;
}


export interface ApOrderGroup {
  order_group_id: number;
  group_code?: string;
  contract_serial_number?: string;
  access_state?: string;
  group_date?: string;
  max_price_all?: string;
  paid_price_all?: string;
  idclientlizing?: string;
  client?: string;
  nCountAll?: string;
  nCountActive?: string;
  nCountCancelled?: string;
  nCountArchived?: string;
  state?: string;
  view_state_name?: string;
  sagentdealer?: string;
  rasp_doc?: string;
  dealer_name?: string;
  source_finan_name?: string;
  remain_price?: string;
  rasp_date?: string;
  client_id?: number;
  dealer_id?: number;
  view_state?: string;
}


export interface ApOrderHis {
  dealer_id: number;
  police_invoice_id?: number;
  order_id?: number;
  ban?: string;
  director_name?: string;
  director_inn?: string;
  action_id?: number;
  contract_code?: string;
  state?: string;
  order_approved?: string;
  client_email?: string;
  contract_date?: string;
  contract_generated?: string;
  cancelled_state?: string;
  sagentdealer?: string;
  state_sap?: string;
  client_kind?: string;
  guid?: string;
  vin_code?: string;
  g7a?: string;
  g7b?: string;
  g7c?: string;
  dealer_name?: string;
  client_name?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  order_date?: string;
  cancelled_date?: string;
  state_name?: string;
  price_first?: string;
  price?: string;
  phone_number?: string;
  contract_serial_number?: string;
  discontCount?: string;
  expiredPayCount?: string;
  discontAmt?: string;
  expiredPayAmt?: string;
  paid_state?: string;
  inherit?: string;
  faktura_document_id?: number;
  send_faktura_state?: string;
  ban_state_name?: string;
  BAN_NUMBER?: string;
  BAN_DATE_CREATE?: string;
  BAN_ORGANISATION?: string;
  BAN_REPRESENTATIVE?: string;
  contract_lang?: string;
  description?: string;
  option_set?: string;
  produced_date?: string;
  region_name?: string;
  client_address?: string;
  real_option_set?: string;
  order_approved_name?: string;
  code?: string;
  client_kind_name?: string;
  has_payment_name?: string;
  cancelled_note?: string;
  contract_type?: string;
  user_name?: string;
  user_kind?: string;
  client_passport?: string;
  action_name?: string;
  prepayment_amount?: string;
  paid_amount?: string;
  paidinfofirstamount?: string;
  paidinfolastamount?: string;
  paidinfofirstdate?: string;
  client_inn?: string;
  paidinfolastdate?: string;
  group_code?: string;
  engine_code?: string;
  client_id?: number;
  model_id?: number;
  modification_id?: number;
  color_id?: number;
  user_id?: number;
  has_payment?: string;
  faktura_state?: string;
  user_kind_name?: string;
  order_kind?: string;
  order_kind_name?: string;
  addoptions_exists?: string;
  addoptions_exists_name?: string;
  expiredpayamt?: string;
  state_sap_name?: string;
}


export interface ApOrderPayment {
  order_payment_id: number;
  ddate?: string;
  contract_date?: string;
  contract_code?: string;
  nAmount?: string;
  user_name?: string;
  payment_details?: string;
}


export interface ApOrderRate {
  order_id: number;
  dealer_name?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  rate?: string;
  rate_time?: string;
  contract_code?: string;
  note?: string;
  vin_code?: string;
  dealer_id?: number;
  model_id?: number;
  modification_id?: number;
  color_id?: number;
  rate_date?: string;
}


export interface ApPaymentEdit {
  AMOUNT: number;
  dir?: string;
  state?: string;
  ddate?: string;
  dReg?: string;
  acc_ct?: string;
  acc_dt?: string;
  branch?: string;
  dtype?: string;
  general_id?: number;
  purpose?: string;
  inn_ct?: string;
  inn_dt?: string;
  mfo_ct?: string;
  name_ct?: string;
  name_dt?: string;
  num?: string;
  purp_code?: string;
  time?: string;
  amount?: string;
}


export interface ApProducingPlan {
  plan_id: number;
  model_id?: number;
  model_name?: string;
  modification_id?: number;
  modification_name?: string;
  color_id?: number;
  color_name?: string;
  plan_date?: string;
  plan_month?: string;
  plan_quant?: string;
  balance?: string;
}


export interface ApRackDirectory {
  id: number;
  ID_STORE?: string;
  name_store?: string;
  address_store?: string;
  name_?: string;
  state?: string;
  state_name?: string;
}


export interface ApResponsibleDirectory {
  id: number;
  fio?: string;
  state?: string;
  state_name?: string;
}


export interface ApSayt {
  news_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
  created_on?: string;
  IMGLISTSHA?: string;
  IMGCARDSHA?: string;
  state?: string;
  tip?: string;
  state_name?: string;
  tip_name?: string;
  name?: string;
  title?: string;
}


export interface ApServiceDirector {
  id: number;
  name?: string;
  dealer_name?: string;
  dealer_id?: number;
}


export interface ApServiceMileage {
  id: number;
  name?: string;
  note?: string;
  name_uz?: string;
}


export interface ApServiceSource {
  id: number;
  name_?: string;
  note?: string;
}


export interface ApServiceStatus {
  id: number;
  name_?: string;
  note?: string;
  code?: string;
}


export interface ApShipmentType {
  shipment_type_id: number;
  name?: string;
  code?: string;
}


export interface ApSlayder {
  news_id: number;
  filial_id?: number;
  silka?: string;
  created_on?: string;
  IMGLISTSHA?: string;
  IMGCARDSHA?: string;
  state?: string;
  tip?: string;
  state_name?: string;
  tip_name?: string;
  name?: string;
  title?: string;
}


export interface ApSoapSap {
  id: number;
  order_id?: number;
  url_sap?: string;
  par_xml_body?: string;
  user_soap?: string;
  password_soap?: string;
  state?: string;
  wtime?: string;
  utime?: string;
  xml_resp?: string;
  vin_code?: string;
}


export interface ApSpare {
  id: number;
  scode?: string;
  sname?: string;
  scn?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface ApStock {
  vin_code: number;
  state?: string;
  contract_code?: string;
  dealer_id?: number;
  arrived?: string;
  to_dealer_id?: number;
  warehouse_id?: number;
  movement_date?: string;
  option_set_kor?: string;
  invoice_name?: string;
  engine_code?: string;
  invoice_date?: string;
  cargo_name?: string;
  cargo_date?: string;
  dlastmovementbegin?: string;
  dlastmovementend?: string;
  smoving?: string;
  model_id?: number;
  model_name?: string;
  dealer_note?: string;
  dealer_code?: string;
  now_moving?: string;
  color_id?: number;
  color_name?: string;
  interior_color_id?: number;
  interior_color_name?: string;
  modification_id?: number;
  modification_name?: string;
  state_name?: string;
  dealer_name?: string;
  warehouse_name?: string;
  option_set?: string;
  price?: string;
  price_wholesale?: string;
  produced_date?: string;
  option_set_name?: string;
  arrived_name?: string;
  contract_date?: string;
  store?: string;
  option_all?: string;
  market?: string;
  location_name?: string;
  option_set_id?: number;
  now_moving_name?: string;
}


export interface ApStoreDirectory {
  id: number;
  ADDRESS?: string;
  id_responsible?: string;
  name_?: string;
  fio?: string;
  state?: string;
  state_name?: string;
}


export interface ApStraxovka {
  straxovka_id: number;
  filial_id?: number;
  LASTNAME?: string;
  FIRSTNAME?: string;
  ENDNAME?: string;
  created_on?: string;
  SERIA?: string;
  NOMER?: string;
  state?: string;
  PDATE?: string;
  EDATE?: string;
  TEXT?: string;
  state_name?: string;
}


export interface ApTestdrive {
  testdrive_id: number;
  filial_id?: number;
  title_ru?: string;
  title_en?: string;
  title_uz?: string;
  created_on?: string;
  test_date?: string;
  state?: string;
  title?: string;
  user_id?: number;
  user_name?: string;
}


export interface ApTmcAgreement {
  id: number;
  agreement?: string;
  contract?: string;
  agreement_date?: string;
  wtime?: string;
  utime?: string;
}


export interface ApTmcClient {
  client_id: number;
  name?: string;
  phone_number?: string;
  email?: string;
  birthday?: string;
  region_name?: string;
  client_idbirthday?: string;
  region_id?: number;
}


export interface ApTmcCmr {
  id: number;
  number_cmr?: string;
  date_cmr?: string;
}


export interface ApTmcColor {
  color_id: number;
  name?: string;
  hex_value?: number;
  code?: string;
  state?: string;
  note?: string;
  pcode?: string;
  color?: string;
  state_name?: string;
}


export interface ApTmcComming {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  fio?: string;
  wtime?: string;
  id_status_tmc?: string;
  name_rack?: string;
  CODE_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  ID_TMC_list?: string;
  total_amount?: string;
  serial_num_invoice?: string;
  invoice?: string;
  gtd?: string;
  tnved?: string;
  country?: string;
  count_type?: string;
  price?: string;
}


export interface ApTmcContract {
  id: number;
  contract?: string;
  delivery_note?: string;
  delivery_date?: string;
  unloading_place?: string;
  delivery_terms?: string;
  payment_terms?: string;
}


export interface ApTmcDealer {
  dealer_id: number;
  name?: string;
  name_uz?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  rating?: string;
  state_name?: string;
  fax?: string;
  note?: string;
  region_id?: number;
  state?: string;
}


export interface ApTmcDealerUser {
  dealer_id: number;
  name?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
}


export interface ApTmcDirectory {
  id: number;
  code_?: string;
  name_type?: string;
  id_store?: string;
  country?: string;
  code_a3?: string;
  ms_quant?: string;
  id_type?: string;
  id_mark?: string;
  marks?: string;
  name_?: string;
  price?: string;
  site_price?: string;
  site_state?: string;
  site_card_label?: string;
  site_card_label_uz?: string;
  tech_specifications_name?: string;
  tech_specifications_value?: number;
  tech_specifications_name_uz?: string;
  tech_specifications_value_uz?: string;
  features?: string;
  features_uz?: string;
  name_store?: string;
  name_rack?: string;
  id_rack?: string;
  state?: string;
  name_mark?: string;
  photo_sha?: string;
  cpu?: string;
  barcode?: string;
  oem?: string;
  guarantee?: string;
  moq?: string;
  state_name?: string;
}


export interface ApTmcGtd {
  id: number;
  gtd?: string;
  date_gtd?: string;
}


export interface ApTmcInvoice {
  id: number;
  invoice?: string;
  date_invoice?: string;
  contract?: string;
  name_status?: string;
  agreement?: string;
  id_contract?: string;
}


export interface ApTmcInvoiceReg {
  id: number;
  invoice?: string;
  date_invoice?: string;
  contract?: string;
  name_status?: string;
  agreement?: string;
  id_contract?: string;
}


export interface ApTmcKpiservice {
  id: number;
  sUser?: string;
  ncountr?: string;
  ncount?: string;
  ddate?: string;
  name?: string;
}


export interface ApTmcList {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  barcode?: string;
  to_dealer_id?: number;
  to_dealer_name?: string;
  serial_number_second?: string;
  id_status_tmc?: string;
  serial_number?: string;
  utime?: string;
  retail_price?: string;
  tmc_dealer_price?: string;
  total_retail_price?: string;
  fio?: string;
  name_rack?: string;
  code_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  id_store?: string;
  count_type?: string;
  wtime?: string;
  price?: string;
  tracking_destination?: string;
  paid_per_item?: string;
  paid_status?: string;
  status_dealer?: string;
  pay_status_dealer?: string;
  contract_code?: string;
  invoice?: string;
  orders_invoice?: string;
  dealer_name?: string;
  paid_state?: string;
  status_dealer_search?: string;
  pay_dealer_search?: string;
  name_type?: string;
}


export interface ApTmcMark {
  id: number;
  name_?: string;
  state?: string;
  state_name?: string;
}


export interface ApTmcMasters {
  name: number;
  name_uz?: string;
  phone?: string;
  login?: string;
  id?: string;
  photo_sha?: string;
  experience?: string;
  specialization_ru?: string;
  specialization?: string;
  response_time?: string;
  address?: string;
  address_uz?: string;
  installation_count?: number;
  statisfied_clients?: string;
  lat_lng?: string;
  state_name?: string;
  state?: string;
  region_id?: number;
  region_name?: string;
  name_ru?: string;
}


export interface ApTmcModel {
  model_id: number;
  country?: string;
  name?: string;
  code?: string;
  state?: string;
  photo_sha?: string;
  pcode?: string;
  delivery_interval_one_client?: string;
  queue_percent?: string;
  waiting_percent?: string;
  archive_percent?: string;
  model_type?: string;
  state_name?: string;
}


export interface ApTmcModificationColor {
  color_id: number;
  color_name?: string;
  hex_value?: number;
  state?: string;
  note?: string;
  photo_sha?: string;
  color?: string;
  code?: string;
  state_name?: string;
}


export interface ApTmcModification {
  modification_id: number;
  name?: string;
  factory_name?: string;
  producing?: string;
  code?: string;
  model_name?: string;
  option_set?: string;
  price?: string;
  state_name?: string;
  producing_name?: string;
  pcode?: string;
  saddoptions?: string;
  option_set_id?: number;
  model_id?: number;
  state?: string;
}


export interface ApTmcMovingDd {
  id: number;
  name_status?: string;
  from_dealer_name?: string;
  from_dealer_address?: string;
  to_dealer_name?: string;
  to_dealer_address?: string;
  wtime?: string;
  utime?: string;
  code_moving?: string;
  contract?: string;
  invoice?: string;
  date_invoice?: string;
}


export interface ApTmcMovingDs {
  id: number;
  name_status?: string;
  from_dealer_name?: string;
  from_dealer_address?: string;
  to_store_name?: string;
  to_store_address?: string;
  wtime?: string;
  utime?: string;
  code_moving?: string;
}


export interface ApTmcMoving {
  id: number;
  name_status?: string;
  from_store_name?: string;
  from_store_address?: string;
  to_store_name?: string;
  to_store_address?: string;
  wtime?: string;
  utime?: string;
  code_moving?: string;
}


export interface ApTmcMovingSd {
  id: number;
  name_status?: string;
  from_store_name?: string;
  from_store_address?: string;
  to_dealer_name?: string;
  to_dealer_address?: string;
  wtime?: string;
  utime?: string;
  code_moving?: string;
  contract?: string;
  invoice?: string;
  date_invoice?: string;
}


export interface ApTmcOrders {
  id: number;
  dealer_id?: number;
  client_id?: number;
  action_id?: number;
  count_change?: string;
  id_status?: string;
  dealer_name?: string;
  client_kind?: string;
  client_name?: string;
  action_name?: string;
  name_status?: string;
  contract_lang?: string;
  contract_code?: string;
  wtime?: string;
  contract_approved?: string;
  utime?: string;
  price?: string;
  paid_amount?: string;
}


export interface ApTmcParts {
  id: number;
  name_?: string;
  code_?: string;
}


export interface ApTmcPart {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  barcode?: string;
  to_dealer_id?: number;
  to_dealer_name?: string;
  id_status_tmc?: string;
  utime?: string;
  retail_price?: string;
  total_retail_price?: string;
  fio?: string;
  name_rack?: string;
  code_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  id_store?: string;
  count_type?: string;
  wtime?: string;
  oem?: string;
  price?: string;
  tracking_destination?: string;
  dealer_price?: string;
  paid_per_item?: string;
  paid_status?: string;
  retail_nds?: string;
  retail_wtih_nds?: string;
  contract_code?: string;
  invoice?: string;
  orders_invoice?: string;
  dealer_name?: string;
  serial_number_second?: string;
  paid_state?: string;
  serial_number?: string;
  name_type?: string;
}


export interface ApTmcPromotion {
  id: number;
  name?: string;
  duration?: string;
  begin_date?: string;
  end_date?: string;
  prepayment?: string;
  day_month_pay?: string;
}


export interface ApTmcRequests {
  id: number;
  dealer_id?: number;
  store_id?: number;
  dealer_name?: string;
  request_number?: string;
  movement_id?: number;
  store_name?: string;
  all_price?: string;
  request_state?: string;
  request_approved?: string;
  wtime?: string;
  utime?: string;
  request_status?: string;
  paid_amount?: string;
}


export interface ApTmcReturned {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  barcode?: string;
  to_dealer_id?: number;
  to_dealer_name?: string;
  serial_number_second?: string;
  id_status_tmc?: string;
  serial_number?: string;
  utime?: string;
  retail_price?: string;
  total_retail_price?: string;
  fio?: string;
  name_rack?: string;
  code_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  id_store?: string;
  count_type?: string;
  wtime?: string;
  price?: string;
  paid_per_item?: string;
  paid_status?: string;
  contract_code?: string;
  invoice?: string;
  orders_invoice?: string;
  dealer_name?: string;
  name_type?: string;
}


export interface ApTmcServiceMileage {
  id: number;
  name?: string;
  note?: string;
}


export interface ApTmcServiceSource {
  id: number;
  name_?: string;
  note?: string;
}


export interface ApTmcServiceStatus {
  id: number;
  name_?: string;
  note?: string;
  code?: string;
}


export interface ApTmcStatus {
  id: number;
  name_?: string;
  note?: string;
}


export interface ApTmcStore {
  id: number;
  name?: string;
  code?: string;
  filial_id?: number;
  state?: string;
  state_name?: string;
  is_used_allocation?: string;
  is_used_allocation_name?: string;
}


export interface ApTmcType {
  id: number;
  name_?: string;
  state?: string;
  state_site?: string;
  photo_sha?: string;
  state_name?: string;
  state_site_name?: string;
  state__site_name?: string;
}


export interface ApTmcUserDealer {
  user_id: number;
  name?: string;
  login?: string;
  manager_name?: string;
  gender_name?: string;
  state_name?: string;
  manager_id?: number;
  role_ids?: string;
  role_names?: string;
  state?: string;
}


export interface ApTmcWriteOff {
  id: number;
  ID_RACK?: string;
  ID_TMC?: string;
  COUNT_TMC?: string;
  id_status_tmc?: string;
  utime?: string;
  retail_price?: string;
  total_retail_price?: string;
  fio?: string;
  name_rack?: string;
  code_?: string;
  name_tmc?: string;
  Name_type?: string;
  name_store?: string;
  name_status?: string;
  id_store?: string;
  count_type?: string;
  wtime?: string;
  price?: string;
  name_type?: string;
}


export interface ApUserDealer {
  dealer_id: number;
  name?: string;
  code?: string;
  region_name?: string;
  address?: string;
  phone_number?: string;
  state_name?: string;
  fax?: string;
  note?: string;
  region_id?: number;
  state?: string;
}


export interface ApUser {
  user_id: number;
  name?: string;
  login?: string;
  role_names?: string;
  manager_name?: string;
  state_name?: string;
  role_ids?: string;
  manager_id?: number;
  state?: string;
}


export interface ApUserModel {
  model_id: number;
  name?: string;
  code?: string;
  address?: string;
  fax?: string;
  note?: string;
}


export interface ApUserStore {
  id: number;
  name?: string;
  code?: string;
}


export interface ApUserWarehouse {
  warehouse_id: number;
  name?: string;
  code?: string;
}


export interface ApWarehouse {
  warehouse_id: number;
  name?: string;
  code?: string;
  filial_id?: number;
  state?: string;
  state_name?: string;
  is_used_allocation?: string;
  is_used_allocation_name?: string;
}


export interface ApWholesale {
  dealer_id: number;
  order_id?: number;
  model_id?: number;
  state?: string;
  contract_code?: string;
  client_id?: number;
  contract_date?: string;
  contract_approved?: string;
  contract_generated?: string;
  vin_code?: string;
  code?: string;
  hold?: string;
  return_state?: string;
  order_kind?: string;
  pickup_to?: string;
  contract_regenerate?: string;
  sagentdealer?: string;
  state_sap?: string;
  faktura_document_id?: number;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  dealer_name?: string;
  order_date?: string;
  state_name?: string;
  view_state_name?: string;
  producing_date?: string;
  price_first?: string;
  paidinfolastamount?: string;
  paidinfofirstamount?: string;
  prepayment_amount?: string;
  price?: string;
  remain_amount?: string;
  paid_amount?: string;
  phone_number?: string;
  contract_lang?: string;
  option_set?: string;
  real_option_set?: string;
  contract_approved_name?: string;
  state_expired_on?: string;
  region_name?: string;
  state_changed_on?: string;
  t_timestamp?: string;
  contract_generated_name?: string;
  dealer_approved_name?: string;
  queue_no?: string;
  client_kind_name?: string;
  pickup_from_name?: string;
  pickup_to_name?: string;
  user_kind?: string;
  client_passport?: string;
  expecting_date?: string;
  action_name?: string;
  payment_months?: string;
  cmonth_amount?: string;
  client_lizing_name?: string;
  client_lizing_inn?: string;
  group_code?: string;
  paidinfofirstdate?: string;
  paidinfolastdate?: string;
  paidpersent?: string;
  order_kind_name?: string;
  view_state?: string;
  modification_id?: number;
  color_id?: number;
  dealer_approved?: string;
  user_kind_name?: string;
  action_id?: number;
  state_sap_name?: string;
  hold_name?: string;
}


export interface ApZOrder {
  paid_amount: number;
  dealer_id?: number;
  order_id?: number;
  model_id?: number;
  action_id?: number;
  state?: string;
  contract_code?: string;
  contract_date?: string;
  contract_approved?: string;
  contract_generated?: string;
  vin_code?: string;
  code?: string;
  return_state?: string;
  order_kind?: string;
  pickup_to?: string;
  contract_regenerate?: string;
  sagentdealer?: string;
  sdirectordealer?: string;
  state_sap?: string;
  hold?: string;
  faktura_document_id?: number;
  client_kind?: string;
  description?: string;
  g7a?: string;
  g7b?: string;
  g7c?: string;
  client_inn?: string;
  client_name?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  dealer_name?: string;
  order_date?: string;
  view_state_name?: string;
  producing_date?: string;
  price_first?: string;
  paidinfolastamount?: string;
  paidinfofirstamount?: string;
  prepayment_amount?: string;
  price?: string;
  remain_amount?: string;
  phone_number?: string;
  send_faktura_state?: string;
  contract_lang?: string;
  option_set?: string;
  real_option_set?: string;
  contract_approved_name?: string;
  client_address?: string;
  state_expired_on?: string;
  region_name?: string;
  state_changed_on?: string;
  user_name?: string;
  contract_generated_name?: string;
  dealer_approved_name?: string;
  queue_no?: string;
  client_kind_name?: string;
  pickup_from_name?: string;
  pickup_to_name?: string;
  user_kind?: string;
  client_passport?: string;
  expecting_date?: string;
  action_name?: string;
  payment_months?: string;
  cmonth_amount?: string;
  client_lizing_name?: string;
  client_lizing_inn?: string;
  group_code?: string;
  paidinfofirstdate?: string;
  paidinfolastdate?: string;
  paidpersent?: string;
  client_id?: number;
  order_kind_name?: string;
  view_state?: string;
  modification_id?: number;
  color_id?: number;
  user_id?: number;
  dealer_approved?: string;
  faktura_state?: string;
  user_kind_name?: string;
  state_sap_name?: string;
  hold_name?: string;
}


export interface MaAudit {
  t_id: number;
  t_timestamp?: string;
  form?: string;
  table_name?: string;
  t_user_name?: string;
  t_event_name?: string;
  t_user_id?: number;
  t_event?: string;
}


export interface DevForm {
  form: number;
  form_name?: string;
  has_html_name?: string;
  path_code?: string;
  code?: string;
  form_type_names?: string;
  access_position_name?: string;
  flag_names?: string;
  filial_access_name?: string;
  filial_access?: string;
  access_position?: string;
  flag_codes?: string;
  has_html?: string;
  kind?: string;
  kind_name?: string;
  form_types?: string;
}


export interface DevMenu {
  project_code: number;
  menu_id?: number;
  parent_id?: number;
  name?: string;
  order_no?: string;
  menu_name?: string;
}


export interface DevPath {
  path: number;
  code?: string;
}


export interface DevProject {
  project_code: number;
  project_name?: string;
  parent_code?: string;
  parent_name?: string;
}


export interface DevReleaseForm {
  form: number;
  form_name?: string;
  released?: string;
  ready?: string;
}


export interface DevRoute {
  uri: number;
  action_name?: string;
  access_type_name?: string;
  access_type?: string;
}


export interface DevTranslateZpackage {
  table_name: number;
  trans_count?: number;
}


export interface MdFilial {
  filial_id: number;
  name?: string;
  timezone_code?: string;
  timezone_name?: string;
  state?: string;
  state_name?: string;
}


export interface MdFilialUser {
  user_id: number;
  name?: string;
  manager_name?: string;
  login?: string;
  role_names?: string;
  state_name?: string;
  manager_id?: number;
  role_ids?: string;
  state?: string;
}


export interface MdRegion {
  region_id: number;
  name?: string;
  region_kind?: string;
  parent_id?: number;
  state?: string;
  latlng?: string;
  state_name?: string;
  count?: string;
}


export interface MdRoleForm {
  form: number;
  form_name?: string;
  has_action?: string;
  access_type?: string;
  menu_names?: string;
  filial_access_name?: string;
  a_kind?: string;
  g_kind?: string;
  o_kind?: string;
  form_types?: string;
  form_type_names?: string;
  menu_codes?: string;
  has_action_name?: string;
  filial_access?: string;
}


export interface MdRole {
  role_id: number;
  name?: string;
  state?: string;
  pcode?: string;
  state_name?: string;
  user_count?: number;
  form_count?: number;
}


export interface MdRoleUser {
  user_id: number;
  name?: string;
  login?: string;
  gender_name?: string;
  gender?: string;
}


export interface MdUserForm {
  form: number;
  form_name?: string;
  has_action?: string;
  access_type?: string;
  code?: string;
  menu_names?: string;
  filial_access_name?: string;
  a_kind?: string;
  g_kind?: string;
  o_kind?: string;
  form_types?: string;
  form_type_names?: string;
  menu_codes?: string;
  has_action_name?: string;
  filial_access?: string;
}


export interface MdUser {
  user_id: number;
  name?: string;
  login?: string;
  role_names?: string;
  manager_name?: string;
  state_name?: string;
  role_ids?: string;
  manager_id?: number;
  state?: string;
}


export interface MdUserToken {
  host_id: number;
  token?: string;
  note?: string;
  last_seen?: string;
  created_on?: string;
  soft_deadline?: string;
}


export interface MsNotification {
  notification_id: number;
  created_on?: string;
  filial_name?: string;
  notification_kind_name?: string;
  uri?: string;
  title?: string;
  created_by_name?: string;
  viewed_name?: string;
  filial_id?: number;
  viewed?: string;
  notification_kind?: string;
  created_by?: string;
}


export interface MsTaskGroup {
  task_group_id: number;
  name?: string;
  state_name?: string;
  count_child?: string;
  state?: string;
}


export interface MsTaskManager {
  task_id: number;
  title?: string;
  state?: string;
  created_by?: string;
  participant_ids?: string;
  responsible_ids?: string;
  observer_ids?: string;
  viewed?: string;
  group_name1?: string;
  group_name2?: string;
  group_name3?: string;
  group_name4?: string;
  group_name5?: string;
  comment_text?: string;
  participant_names?: string;
  begin_date?: string;
  end_date?: string;
  created_by_name?: string;
  created_date?: string;
  state_name?: string;
  responsible_names?: string;
  observer_names?: string;
  object_names?: string;
  fil_begin_date?: string;
  fil_end_date?: string;
  group_id1?: string;
  group_id2?: string;
  group_id3?: string;
  group_id4?: string;
  group_id5?: string;
  fil_created_date?: string;
  object_ids?: string;
  has_changes?: string;
}


export interface MsTaskPerson {
  person_id: number;
  name?: string;
}


export interface MsTaskType {
  task_type_id: number;
  name?: string;
  text_color?: string;
  background_color?: string;
  task_group_id?: number;
}


export interface MsTaskUser {
  user_id: number;
  name?: string;
  person_id?: number;
  filial_names?: string;
  login?: string;
  role_names?: string;
  state_name?: string;
  filial_ids?: string;
  state?: string;
  role_ids?: string;
}


export interface PrtDocIn {
  id: number;
  sCode?: string;
  dDate?: string;
  idOperationType_hl?: string;
  idPlacementFrom_hl?: string;
  idRespPersonFrom_hl?: string;
  idPlacementTo_hl?: string;
  idRespPersonTo_hl?: string;
  idPropertyType_hl?: string;
  idoperationtype?: string;
  idoperationtype_hl?: string;
  idplacementfrom?: string;
  idplacementfrom_hl?: string;
  idresppersonfrom?: string;
  idresppersonfrom_hl?: string;
  idplacementto?: string;
  idplacementto_hl?: string;
  idresppersonto?: string;
  idresppersonto_hl?: string;
  idpropertytype?: string;
  idpropertytype_hl?: string;
  scode?: string;
  sname?: string;
}


export interface PrtDoc {
  id: number;
  sCode?: string;
  dDate?: string;
  idOperationType_hl?: string;
  idPlacementFrom_hl?: string;
  idRespPersonFrom_hl?: string;
  idPlacementTo_hl?: string;
  idRespPersonTo_hl?: string;
  idPropertyType_hl?: string;
  idoperationtype?: string;
  idoperationtype_hl?: string;
  idplacementfrom?: string;
  idplacementfrom_hl?: string;
  idresppersonfrom?: string;
  idresppersonfrom_hl?: string;
  idplacementto?: string;
  idplacementto_hl?: string;
  idresppersonto?: string;
  idresppersonto_hl?: string;
  idpropertytype?: string;
  idpropertytype_hl?: string;
  scode?: string;
  sname?: string;
}


export interface PrtDocMove {
  id: number;
  sCode?: string;
  dDate?: string;
  idOperationType_hl?: string;
  idPlacementFrom_hl?: string;
  idRespPersonFrom_hl?: string;
  idPlacementTo_hl?: string;
  idRespPersonTo_hl?: string;
  idPropertyType_hl?: string;
  idoperationtype?: string;
  idoperationtype_hl?: string;
  idplacementfrom?: string;
  idplacementfrom_hl?: string;
  idresppersonfrom?: string;
  idresppersonfrom_hl?: string;
  idplacementto?: string;
  idplacementto_hl?: string;
  idresppersonto?: string;
  idresppersonto_hl?: string;
  idpropertytype?: string;
  idpropertytype_hl?: string;
  scode?: string;
  sname?: string;
}


export interface PrtDocOut {
  id: number;
  sCode?: string;
  dDate?: string;
  idOperationType_hl?: string;
  idPlacementFrom_hl?: string;
  idRespPersonFrom_hl?: string;
  idPlacementTo_hl?: string;
  idRespPersonTo_hl?: string;
  idPropertyType_hl?: string;
  idoperationtype?: string;
  idoperationtype_hl?: string;
  idplacementfrom?: string;
  idplacementfrom_hl?: string;
  idresppersonfrom?: string;
  idresppersonfrom_hl?: string;
  idplacementto?: string;
  idplacementto_hl?: string;
  idresppersonto?: string;
  idresppersonto_hl?: string;
  idpropertytype?: string;
  idpropertytype_hl?: string;
  scode?: string;
  sname?: string;
}


export interface PrtObj {
  id: number;
  sshortname?: string;
  sfactorynum?: string;
  sCode?: string;
  idProperty_hl?: string;
  sShortName?: string;
  sFactoryNum?: string;
  idPlacement_hl?: string;
  idRespPerson_hl?: string;
  idTakingType_hl?: string;
  idStateAccountancy_hl?: string;
  propertytype_hl?: string;
  nQty?: string;
  idproperty?: string;
  idproperty_hl?: string;
  idplacement?: string;
  idplacement_hl?: string;
  idrespperson?: string;
  idrespperson_hl?: string;
  idstateaccountancy?: string;
  idstateaccountancy_hl?: string;
}


export interface PrtOperationType {
  id: number;
  scode?: string;
  sname?: string;
}


export interface PrtPlacement {
  id: number;
  scode?: string;
  sname?: string;
  placementtype_hl?: string;
  idplacementtype?: string;
  snametree?: string;
  spath?: string;
}


export interface PrtPlacementType {
  id: number;
  scode?: string;
  sname?: string;
}


export interface PrtProperty {
  id: number;
  scode?: string;
  sname?: string;
  sshortname?: string;
  sfactorynum?: string;
  propertytype_hl?: string;
  idpropertytype?: string;
  idtakingtype?: string;
  idtakingtype_hl?: string;
}


export interface PrtPropertyType {
  id: number;
  scode?: string;
  sname?: string;
}


export interface PrtRespPerson {
  id: number;
  scode?: string;
  sname?: string;
}


export interface PrtStateaccountancy {
  id: number;
  scode?: string;
  sname?: string;
}


// ============================================================================
// Grid Configurations
// ============================================================================

/**
 * ApAction List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\action_list.html
 */
export const apActionListConfig: GridSchema<ApAction> = {
  name: 'action_list',
  queryPath: 'ap/action_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'payment_months', 
      label: 'Payment Months',
      asHtml: true 
    },
    { 
      name: 'month_day', 
      label: 'Month Day',
      asHtml: true 
    },
    { 
      name: 'client_kind_name', 
      label: 'Client Kind Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'dbegin', 
      label: 'Dbegin' 
    },
    { 
      name: 'dend', 
      label: 'Dend' 
    },
    { 
      name: 'npercent', 
      label: 'Npercent' 
    },
    { 
      name: 'npercentcashback', 
      label: 'Npercentcashback' 
    },
    { 
      name: 'npercentdiscont', 
      label: 'Npercentdiscont' 
    },
    { 
      name: 'cashback_months', 
      label: 'Cashback Months',
      asHtml: true 
    },
    { 
      name: 'start_after_selling', 
      label: 'Start After Selling',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'action_id', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'payment_months', 
      type: 'text' 
    },
    { 
      name: 'client_kind', 
      type: 'text',
      decorateWith: 'client_kind_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'code', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'code'],
  requiredFields: ['action_id', 'name', 'start_after_selling', 'ban'],
  extraColumns: ['action_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.action_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApActivity List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\activity_list.html
 */
export const apActivityListConfig: GridSchema<ApActivity> = {
  name: 'activity_list',
  queryPath: 'ap/activity_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApAddoption List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\addoption_list.html
 */
export const apAddoptionListConfig: GridSchema<ApAddoption> = {
  name: 'addoption_list',
  queryPath: 'ap/addoption_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApAddoptionPrice List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\addoption_price_list.html
 */
export const apAddoptionPriceListConfig: GridSchema<ApAddoptionPrice> = {
  name: 'addoption_price_list',
  queryPath: 'ap/addoption_price_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Smodel' 
    },
    { 
      name: 'smodification', 
      label: 'Smodification' 
    },
    { 
      name: 'saddoption', 
      label: 'Saddoption' 
    },
    { 
      name: 'nprice', 
      label: 'Nprice' 
    }
  ],
  filters: [
    { 
      name: 'saddoption', 
      type: 'text' 
    },
    { 
      name: 'smodification', 
      type: 'text' 
    },
    { 
      name: 'smodel', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'saddoption', 'smodification', 'smodel'],
  requiredFields: ['id', 'model_id', 'nprice', 'idmodification', 'idaddoption', 'smodel', 'smodification', 'saddoption'],
  extraColumns: ['id', 'model_id', 'idmodification', 'idaddoption'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApAddoptionRule List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\addoption_rule_list.html
 */
export const apAddoptionRuleListConfig: GridSchema<ApAddoptionRule> = {
  name: 'addoption_rule_list',
  queryPath: 'ap/addoption_rule_list&table',
  columns: [
    { 
      name: 'saddoptionset', 
      label: 'Saddoptionset' 
    },
    { 
      name: 'saddoption', 
      label: 'Saddoption' 
    },
    { 
      name: 'saddoptionto', 
      label: 'Saddoptionto' 
    },
    { 
      name: 'srule_name', 
      label: 'Srule Name' 
    }
  ],
  filters: [
    { 
      name: 'saddoptionset', 
      type: 'text' 
    },
    { 
      name: 'saddoption', 
      type: 'text' 
    },
    { 
      name: 'saddoptionto', 
      type: 'text' 
    },
    { 
      name: 'srule_name', 
      type: 'text' 
    },
    { 
      name: 'stext', 
      type: 'text' 
    }
  ],
  searchFields: ['saddoptionset', 'saddoption', 'saddoptionto', 'srule', 'srule_name'],
  requiredFields: ['id', 'idaddoptionset', 'idaddoption', 'idaddoptionto', 'srule', 'saddoptionset', 'saddoption', 'saddoptionto', 'srule_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApAddoptionSet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\addoption_set_list.html
 */
export const apAddoptionSetListConfig: GridSchema<ApAddoptionSet> = {
  name: 'addoption_set_list',
  queryPath: 'ap/addoption_set_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'soptions', 
      label: 'Soptions' 
    },
    { 
      name: 'soptions_codes', 
      label: 'Soptions Codes' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'soptions_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'soptions_codes'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'select_option',
        label: 'select_option',
        permission: 'fi.select_option',
        onClick: (row) => console.log('select_option:', row.id),
      }
    ],
  },
};


/**
 * ApAgentDealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\agent_dealer_list.html
 */
export const apAgentDealerListConfig: GridSchema<ApAgentDealer> = {
  name: 'agent_dealer_list',
  queryPath: 'ap/agent_dealer_list&table',
  columns: [
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    },
    { 
      name: 'sdealer', 
      label: 'Sdealer' 
    },
    { 
      name: 'sagent', 
      label: 'Sagent' 
    }
  ],
  filters: [
    { 
      name: 'sdealer', 
      type: 'text' 
    },
    { 
      name: 'sagent', 
      type: 'text' 
    }
  ],
  searchFields: ['sagentdealer', 'sagent'],
  requiredFields: ['id', 'iddealer', 'idagent', 'sagentdealer', 'sdealer', 'sagent'],
  extraColumns: ['id', 'iddealer', 'idagent'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApAgent List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\agent_list.html
 */
export const apAgentListConfig: GridSchema<ApAgent> = {
  name: 'agent_list',
  queryPath: 'ap/agent_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApAkcii List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\akcii_list.html
 */
export const apAkciiListConfig: GridSchema<ApAkcii> = {
  name: 'akcii_list',
  queryPath: 'ap/akcii_list&table',
  columns: [
    { 
      name: 'title_ru', 
      label: 'Title Ru' 
    },
    { 
      name: 'title_en', 
      label: 'Title En' 
    },
    { 
      name: 'title_uz', 
      label: 'Title Uz' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['akcii_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state'],
  extraColumns: ['akcii_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.akcii_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApAllocation List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\allocation_list.html
 */
export const apAllocationListConfig: GridSchema<ApAllocation> = {
  name: 'allocation_list',
  queryPath: 'ap/allocation_list&table',
  columns: [
    { 
      name: 'reg_date', 
      label: 'Reg Date' 
    },
    { 
      name: 'reg_num', 
      label: 'Reg Num' 
    },
    { 
      name: 'warehouse_name', 
      label: 'Warehouse Name' 
    },
    { 
      name: 'invoice_no', 
      label: 'Invoice No' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'car_count', 
      label: 'Car Count' 
    }
  ],
  filters: [
    { 
      name: 'reg_date', 
      type: 'text' 
    },
    { 
      name: 'reg_num', 
      type: 'equal' 
    },
    { 
      name: 'warehouse_name', 
      type: 'text' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'vin_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['reg_num', 'warehouse_name', 'dealer_name', 'vin_codes'],
  requiredFields: ['allocation_id', 'reg_date', 'reg_num', 'car_count', 'vin_codes', 'invoice_no'],
  extraColumns: ['allocation_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.allocation_id,
  actions: {
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.allocation_id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.allocation_id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.allocation_id),
      }
    ],
  },
};


/**
 * ApApHoztovari List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\ap_hoztovari_list.html
 */
export const apApHoztovariListConfig: GridSchema<ApApHoztovari> = {
  name: 'ap_hoztovari_list',
  queryPath: 'ap/ap_hoztovari_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApApOfficemebel List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\ap_officemebel_list.html
 */
export const apApOfficemebelListConfig: GridSchema<ApApOfficemebel> = {
  name: 'ap_officemebel_list',
  queryPath: 'ap/ap_officemebel_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApApOfficetech List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\ap_officetech_list.html
 */
export const apApOfficetechListConfig: GridSchema<ApApOfficetech> = {
  name: 'ap_officetech_list',
  queryPath: 'ap/ap_officetech_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApApRef List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\ap_ref_list.html
 */
export const apApRefListConfig: GridSchema<ApApRef> = {
  name: 'ap_ref_list',
  queryPath: 'ap/ap_ref_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApApStationery List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\ap_stationery_list.html
 */
export const apApStationeryListConfig: GridSchema<ApApStationery> = {
  name: 'ap_stationery_list',
  queryPath: 'ap/ap_stationery_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApBankdealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\bankdealer_list.html
 */
export const apBankdealerListConfig: GridSchema<ApBankdealer> = {
  name: 'bankdealer_list',
  queryPath: 'ap/bankdealer_list&table',
  columns: [
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'name_ru', 
      label: 'Name Ru' 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
    },
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'mfo', 
      label: 'Mfo' 
    }
  ],
  filters: [
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'name_uz', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'mfo', 
      type: 'text' 
    }
  ],
  searchFields: ['dealer_name', 'name_ru', 'name_uz', 'mfo', 'inn'],
  requiredFields: ['id', 'dealer_name', 'name_ru', 'name_uz', 'bank_id', 'dealer_id', 'inn'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApBankDetail List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\bank_detail_list.html
 */
export const apBankDetailListConfig: GridSchema<ApBankDetail> = {
  name: 'bank_detail_list',
  queryPath: 'ap/bank_detail_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'sindividual', 
      label: 'Sindividual' 
    },
    { 
      name: 'slegal', 
      label: 'Slegal' 
    },
    { 
      name: 'smfo', 
      label: 'Smfo' 
    },
    { 
      name: 'sakb', 
      label: 'Sakb' 
    },
    { 
      name: 'sinn', 
      label: 'Sinn' 
    }
  ],
  filters: [
    { 
      name: 'sindividual', 
      type: 'text' 
    },
    { 
      name: 'slegal', 
      type: 'text' 
    },
    { 
      name: 'smfo', 
      type: 'text' 
    },
    { 
      name: 'sakb', 
      type: 'text' 
    },
    { 
      name: 'sinn', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['sindividual', 'sname', 'slegal', 'smfo', 'sakb', 'sinn'],
  requiredFields: ['id', 'sname', 'sindividual', 'slegal', 'smfo', 'sakb', 'sinn'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApBank List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\bank_list.html
 */
export const apBankListConfig: GridSchema<ApBank> = {
  name: 'bank_list',
  queryPath: 'ap/bank_list&table',
  columns: [
    { 
      name: 'name_ru', 
      label: 'Name Ru' 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
    },
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'mfo', 
      label: 'Mfo' 
    },
    { 
      name: 'rashot', 
      label: 'Rashot' 
    }
  ],
  filters: [
    { 
      name: 'name_uz', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'mfo', 
      type: 'text' 
    },
    { 
      name: 'rashot', 
      type: 'text' 
    }
  ],
  searchFields: ['name_uz', 'name_ru'],
  requiredFields: ['id', 'name_ru', 'name_uz', 'inn', 'mfo', 'rashot'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApCargoCustomsDeclaration List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\cargo_customs_declaration_list.html
 */
export const apCargoCustomsDeclarationListConfig: GridSchema<ApCargoCustomsDeclaration> = {
  name: 'cargo_customs_declaration_list',
  queryPath: 'ap/cargo_customs_declaration_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname', 'ddate'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApCatalog List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\catalog_list.html
 */
export const apCatalogListConfig: GridSchema<ApCatalog> = {
  name: 'catalog_list',
  queryPath: 'ap/catalog_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'note'],
  requiredFields: ['id', 'name'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApColor List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\color_list.html
 */
export const apColorListConfig: GridSchema<ApColor> = {
  name: 'color_list',
  queryPath: 'ap/color_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'hex_value', 
      type: 'text',
      decorateWith: 'color' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['color_id', 'name', 'mycar_color', 'hex_value', 'code', 'state', 'note', 'pcode'],
  extraColumns: ['color_id', 'hex_value', 'mycar_color'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.color_id),
      }
    ],
  },
};


/**
 * ApDealerAction List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\dealer_action_list.html
 */
export const apDealerActionListConfig: GridSchema<ApDealerAction> = {
  name: 'dealer_action_list',
  queryPath: 'ap/dealer_action_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'payment_months', 
      label: 'Payment Months',
      asHtml: true 
    },
    { 
      name: 'month_day', 
      label: 'Month Day',
      asHtml: true 
    },
    { 
      name: 'client_kind_name', 
      label: 'Client Kind Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'dbegin', 
      label: 'Dbegin' 
    },
    { 
      name: 'dend', 
      label: 'Dend' 
    }
  ],
  filters: [
    { 
      name: 'action_id', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'payment_months', 
      type: 'text' 
    },
    { 
      name: 'client_kind', 
      type: 'text',
      decorateWith: 'client_kind_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'code', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'code'],
  requiredFields: ['action_id', 'name'],
  extraColumns: ['action_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.action_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.action_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.action_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.action_id),
      }
    ],
  },
};


/**
 * ApDealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\dealer_list.html
 */
export const apDealerListConfig: GridSchema<ApDealer> = {
  name: 'dealer_list',
  queryPath: 'ap/dealer_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'rating', 
      label: 'Rating',
      sortBy: 'rating_value',
      asHtml: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name', 'name_uz'],
  extraColumns: ['address', 'fax', 'note', 'methodgetstatus_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'faktura_on',
        label: 'faktura_on',
        permission: 'fi.faktura_on',
        onClick: (row) => console.log('faktura_on:', row.dealer_id),
      },
      {
        id: 'faktura_off',
        label: 'faktura_off',
        permission: 'fi.faktura_off',
        onClick: (row) => console.log('faktura_off:', row.dealer_id),
      },
      {
        id: 'add_model',
        label: 'add_model',
        permission: 'fi.add_model',
        onClick: (row) => console.log('add_model:', row.dealer_id),
      },
      {
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.dealer_id),
      },
      {
        id: 'bind_actions',
        label: 'bind_actions',
        permission: 'fi.bind_actions',
        onClick: (row) => console.log('bind_actions:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApDealerPlans List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\dealer_plans_list.html
 */
export const apDealerPlansListConfig: GridSchema<ApDealerPlans> = {
  name: 'dealer_plans_list',
  queryPath: 'ap/dealer_plans_list&table',
  columns: [
    { 
      name: 'plan_month', 
      label: 'Plan Month' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'plan_quant', 
      label: 'Plan Quant' 
    },
    { 
      name: 'balance', 
      label: 'Balance' 
    }
  ],
  filters: [
    { 
      name: 'plan_id', 
      type: 'equal' 
    },
    { 
      name: 'plan_date', 
      type: 'text' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    }
  ],
  searchFields: ['model_name'],
  requiredFields: ['plan_id', 'model_id', 'model_name', 'dealer_id', 'dealer_name', 'modification_id', 'modification_name', 'color_id', 'color_name', 'plan_date', 'plan_month', 'plan_quant', 'balance'],
  extraColumns: ['plan_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.plan_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.plan_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.plan_id),
      },
      {
        id: 'template',
        label: 'template',
        permission: 'fi.template',
        onClick: (row) => console.log('template:', row.plan_id),
      }
    ],
  },
};


/**
 * ApDealerUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\dealer_user_list.html
 */
export const apDealerUserListConfig: GridSchema<ApDealerUser> = {
  name: 'dealer_user_list',
  queryPath: 'ap/dealer_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 280,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name', 
      width: 240 
    },
    { 
      name: 'gender_name', 
      label: 'Gender Name', 
      width: 120 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 160,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.user_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.user_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      }
    ],
  },
};


/**
 * ApDirectordealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\directordealer_list.html
 */
export const apDirectordealerListConfig: GridSchema<ApDirectordealer> = {
  name: 'directordealer_list',
  queryPath: 'ap/directordealer_list&table',
  columns: [
    { 
      name: 'sDirectorDealer', 
      label: 'SDirectorDealer' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'director_name', 
      label: 'Director Name' 
    }
  ],
  filters: [
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'director_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sDirectorDealer', 'director_name'],
  requiredFields: ['id', 'dealer_id', 'director_id', 'sDirectorDealer', 'dealer_name', 'director_name'],
  extraColumns: ['id', 'dealer_id', 'director_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApDirector List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\director_list.html
 */
export const apDirectorListConfig: GridSchema<ApDirector> = {
  name: 'director_list',
  queryPath: 'ap/director_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'attorney', 
      label: 'Attorney' 
    },
    { 
      name: 'attorney_uz', 
      label: 'Attorney Uz' 
    },
    { 
      name: 'tip_name', 
      label: 'Tip Name' 
    },
    { 
      name: 'attorney_date', 
      label: 'Attorney Date' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'attorney_date', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname', 'attorney', 'attorney_uz', 'attorney_date', 'tip', 'tip_name'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApDistribution List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\distribution_list.html
 */
export const apDistributionListConfig: GridSchema<ApDistribution> = {
  name: 'distribution_list',
  queryPath: 'ap/distribution_list&table',
  columns: [
    { 
      name: 'reg_date', 
      label: 'Reg Date' 
    },
    { 
      name: 'reg_num', 
      label: 'Reg Num' 
    },
    { 
      name: 'warehouse_name', 
      label: 'Warehouse Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'car_count', 
      label: 'Car Count' 
    }
  ],
  filters: [
    { 
      name: 'reg_date', 
      type: 'text' 
    },
    { 
      name: 'reg_num', 
      type: 'equal' 
    },
    { 
      name: 'warehouse_name', 
      type: 'text' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    }
  ],
  searchFields: ['reg_num', 'warehouse_name', 'dealer_name'],
  requiredFields: ['distribution_id', 'reg_date', 'reg_num', 'car_count'],
  extraColumns: ['distribution_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.distribution_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.distribution_id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.distribution_id),
      },
      {
        id: 'report_raz',
        label: 'report_raz',
        permission: 'fi.report_raz',
        onClick: (row) => console.log('report_raz:', row.distribution_id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.distribution_id),
      }
    ],
  },
};


/**
 * ApDopDog List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\dop_dog_list.html
 */
export const apDopDogListConfig: GridSchema<ApDopDog> = {
  name: 'dop_dog_list',
  queryPath: 'ap/dop_dog_list&table',
  columns: [
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'hold', 
      label: 'Hold' 
    },
    { 
      name: 'producing_date', 
      label: 'Producing Date' 
    },
    { 
      name: 'sub_contract_code', 
      label: 'Sub Contract Code' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'sub_contract_date', 
      label: 'Sub Contract Date' 
    },
    { 
      name: 'old_modification_name', 
      label: 'Old Modification Name' 
    },
    { 
      name: 'old_color_name', 
      label: 'Old Color Name' 
    },
    { 
      name: 'new_modification_name', 
      label: 'New Modification Name' 
    },
    { 
      name: 'new_color_name', 
      label: 'New Color Name' 
    },
    { 
      name: 'order_date', 
      label: 'Order Date' 
    },
    { 
      name: 'name_user', 
      label: 'Name User' 
    }
  ],
  filters: [
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'sub_contract_code', 
      type: 'text',
      decorateWith: 'sub_contract_code_n' 
    }
  ],
  searchFields: ['sub_contract_code', 'contract_code'],
  requiredFields: ['sub_contract_id', 'sub_contract_code', 'sub_contract_generated', 'contract_code', 'hold', 'producing_date', 'order_id', 'model_id', 'modification_id', 'color_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  getRowId: (row) => row.sub_contract_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'select_color',
        label: 'select_color',
        permission: 'fi.select_color',
        onClick: (row) => console.log('select_color:', row.sub_contract_id),
      },
      {
        id: 'view_group_contract',
        label: 'view_group_contract',
        permission: 'fi.view_group_contract',
        onClick: (row) => console.log('view_group_contract:', row.sub_contract_id),
      },
      {
        id: 'cancel_order',
        label: 'cancel_order',
        permission: 'fi.cancel_order',
        onClick: (row) => console.log('cancel_order:', row.sub_contract_id),
      },
      {
        id: 'car_change',
        label: 'car_change',
        permission: 'fi.car_change',
        onClick: (row) => console.log('car_change:', row.sub_contract_id),
      },
      {
        id: 'get_car_change',
        label: 'get_car_change',
        permission: 'fi.get_car_change',
        onClick: (row) => console.log('get_car_change:', row.sub_contract_id),
      }
    ],
  },
};


/**
 * ApFilial List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\filial_list.html
 */
export const apFilialListConfig: GridSchema<ApFilial> = {
  name: 'filial_list',
  queryPath: 'ap/filial_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    }
  ],
  filters: [
    { 
      name: 'filial_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['filial_id', 'name'],
  extraColumns: ['filial_id', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.filial_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.filial_id),
      }
    ],
  },
};


/**
 * ApGepix List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\gepix_list.html
 */
export const apGepixListConfig: GridSchema<ApGepix> = {
  name: 'gepix_list',
  queryPath: 'ap/gepix_list&table',
  columns: [
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'model_id', 
      label: 'Model Id' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'warehouse_name', 
      label: 'Warehouse Name' 
    },
    { 
      name: 'movement_date', 
      label: 'Movement Date' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'option_set_kor', 
      label: 'Option Set Kor' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'invoice_name', 
      label: 'Invoice Name' 
    },
    { 
      name: 'invoice_date', 
      label: 'Invoice Date' 
    },
    { 
      name: 'cargo_name', 
      label: 'Cargo Name' 
    },
    { 
      name: 'cargo_date', 
      label: 'Cargo Date' 
    },
    { 
      name: 'location_name', 
      label: 'Location Name' 
    },
    { 
      name: 'dlastmovementbegin', 
      label: 'Dlastmovementbegin' 
    },
    { 
      name: 'dlastmovementend', 
      label: 'Dlastmovementend' 
    },
    { 
      name: 'smoving', 
      label: 'Smoving' 
    },
    { 
      name: 'price_wholesale', 
      label: 'Price Wholesale' 
    },
    { 
      name: 'store', 
      label: 'Store' 
    },
    { 
      name: 'option_all', 
      label: 'Option All' 
    },
    { 
      name: 'market', 
      label: 'Market' 
    },
    { 
      name: 'sFinishDest', 
      label: 'SFinishDest' 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'option_set_id', 
      type: 'text',
      decorateWith: 'option_set_name',
      extra: true 
    },
    { 
      name: 'arrived', 
      type: 'text',
      decorateWith: 'arrived_name' 
    },
    { 
      name: 'warehouse_id', 
      type: 'text',
      decorateWith: 'warehouse_name',
      extra: true 
    },
    { 
      name: 'movement_date', 
      type: 'text' 
    },
    { 
      name: 'price', 
      type: 'text' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    },
    { 
      name: 'dlastmovementbegin', 
      type: 'text' 
    },
    { 
      name: 'dlastmovementend', 
      type: 'text' 
    }
  ],
  searchFields: ['vin_code', 'model_name', 'modification_name', 'color_name', 'warehouse_name'],
  requiredFields: ['vin_code', 'state', 'contract_code', 'dealer_id', 'arrived', 'to_dealer_id', 'warehouse_id', 'movement_date', 'option_set_kor', 'invoice_name', 'engine_code', 'invoice_date', 'cargo_name', 'cargo_date', 'dlastmovementbegin', 'dlastmovementend', 'smoving', 'model_id', 'sFinishDest'],
  extraColumns: ['contract_code', 'produced_date', 'option_set_name', 'engine_code', 'arrived_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.vin_code,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'files',
        label: 'files',
        permission: 'fi.files',
        onClick: (row) => console.log('files:', row.vin_code),
      },
      {
        id: 'from_stale_to_cancel',
        label: 'from_stale_to_cancel',
        permission: 'fi.from_stale_to_cancel',
        onClick: (row) => console.log('from_stale_to_cancel:', row.vin_code),
      },
      {
        id: 'for_promotion',
        label: 'for_promotion',
        permission: 'fi.for_promotion',
        onClick: (row) => console.log('for_promotion:', row.vin_code),
      },
      {
        id: 'for_testdrive',
        label: 'for_testdrive',
        permission: 'fi.for_testdrive',
        onClick: (row) => console.log('for_testdrive:', row.vin_code),
      },
      {
        id: 'for_decommissioned',
        label: 'for_decommissioned',
        permission: 'fi.for_decommissioned',
        onClick: (row) => console.log('for_decommissioned:', row.vin_code),
      }
    ],
  },
};


/**
 * ApHistoryServices List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\history_services_list.html
 */
export const apHistoryServicesListConfig: GridSchema<ApHistoryServices> = {
  name: 'history_services_list',
  queryPath: 'ap/history_services_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    }
  ],
  filters: [
    { 
      name: 'created_on', 
      type: 'text' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'user_id', 
      type: 'text',
      decorateWith: 'user_name' 
    },
    { 
      name: 'source_id', 
      type: 'text',
      decorateWith: 'sources_name' 
    },
    { 
      name: 'status_id', 
      type: 'text',
      decorateWith: 'status_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    },
    { 
      name: 'service_date_html', 
      type: 'text',
      extra: true 
    }
  ],
  searchFields: ['model_name', 'modification_name', 'color_name', 'vin_code'],
  requiredFields: ['model_id', 'modification_id', 'vin_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.model_id),
      },
      {
        id: 'change_status',
        label: 'change_status',
        permission: 'fi.change_status',
        onClick: (row) => console.log('change_status:', row.model_id),
      },
      {
        id: 'change_pol',
        label: 'change_pol',
        permission: 'fi.change_pol',
        onClick: (row) => console.log('change_pol:', row.model_id),
      },
      {
        id: 'resend_request',
        label: 'resend_request',
        permission: 'fi.resend_request',
        onClick: (row) => console.log('resend_request:', row.model_id),
      },
      {
        id: 'accept_request',
        label: 'accept_request',
        permission: 'fi.accept_request',
        onClick: (row) => console.log('accept_request:', row.model_id),
      }
    ],
  },
};


/**
 * ApIntetiorColor List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\intetior_color_list.html
 */
export const apIntetiorColorListConfig: GridSchema<ApIntetiorColor> = {
  name: 'intetior_color_list',
  queryPath: 'ap/intetior_color_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'hex_value', 
      type: 'text',
      decorateWith: 'color' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['color_id', 'name', 'hex_value', 'code', 'state', 'note', 'pcode'],
  extraColumns: ['color_id', 'hex_value'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.color_id),
      }
    ],
  },
};


/**
 * ApInvoice List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\invoice_list.html
 */
export const apInvoiceListConfig: GridSchema<ApInvoice> = {
  name: 'invoice_list',
  queryPath: 'ap/invoice_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname', 'ddate'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApKpi3 List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\kpi3_list.html
 */
export const apKpi3ListConfig: GridSchema<ApKpi3> = {
  name: 'kpi3_list',
  queryPath: 'ap/kpi3_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Smodel' 
    },
    { 
      name: 'smodification', 
      label: 'Smodification' 
    },
    { 
      name: 'sdealer', 
      label: 'Sdealer' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    }
  ],
  filters: [
    { 
      name: 'smodification', 
      type: 'text' 
    },
    { 
      name: 'smodel', 
      type: 'text' 
    },
    { 
      name: 'sdealer', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sdealer', 'smodification', 'smodel'],
  requiredFields: ['id', 'model_id', 'ncount', 'idmodification', 'ddate', 'iddealer', 'smodel', 'smodification', 'sdealer'],
  extraColumns: ['id', 'model_id', 'idmodification', 'iddealer', 'ddate'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApKpicrm List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\kpicrm_list.html
 */
export const apKpicrmListConfig: GridSchema<ApKpicrm> = {
  name: 'kpicrm_list',
  queryPath: 'ap/kpicrm_list&table',
  columns: [
    { 
      name: 'sUser', 
      label: 'SUser' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    },
    { 
      name: 'ncountr', 
      label: 'Ncountr' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['id'],
  requiredFields: ['id', 'sUser', 'ncountr', 'ncount', 'ddate'],
  extraColumns: ['id', 'ddate'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApKpiservice List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\kpiservice_list.html
 */
export const apKpiserviceListConfig: GridSchema<ApKpiservice> = {
  name: 'kpiservice_list',
  queryPath: 'ap/kpiservice_list&table',
  columns: [
    { 
      name: 'sUser', 
      label: 'SUser' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    },
    { 
      name: 'ncountr', 
      label: 'Ncountr' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['id'],
  requiredFields: ['id', 'sUser', 'ncountr', 'ncount', 'ddate'],
  extraColumns: ['id', 'ddate'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApKpi List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\kpi_list.html
 */
export const apKpiListConfig: GridSchema<ApKpi> = {
  name: 'kpi_list',
  queryPath: 'ap/kpi_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Smodel' 
    },
    { 
      name: 'smodification', 
      label: 'Smodification' 
    },
    { 
      name: 'sdealer', 
      label: 'Sdealer' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    }
  ],
  filters: [
    { 
      name: 'smodification', 
      type: 'text' 
    },
    { 
      name: 'smodel', 
      type: 'text' 
    },
    { 
      name: 'sdealer', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sdealer', 'smodification', 'smodel'],
  requiredFields: ['id', 'model_id', 'ncount', 'idmodification', 'ddate', 'iddealer', 'smodel', 'smodification', 'sdealer'],
  extraColumns: ['id', 'model_id', 'idmodification', 'iddealer', 'ddate'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApLeadSource List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\lead_source_list.html
 */
export const apLeadSourceListConfig: GridSchema<ApLeadSource> = {
  name: 'lead_source_list',
  queryPath: 'ap/lead_source_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'photo_sha'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApLeadStatus List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\lead_status_list.html
 */
export const apLeadStatusListConfig: GridSchema<ApLeadStatus> = {
  name: 'lead_status_list',
  queryPath: 'ap/lead_status_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'code', 
      label: 'Code',
      asHtml: true,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'text_code', 
      label: 'Text Code',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'code', 'text_code'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.id),
      }
    ],
  },
};


/**
 * ApLegalClient List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\legal_client_list.html
 */
export const apLegalClientListConfig: GridSchema<ApLegalClient> = {
  name: 'legal_client_list',
  queryPath: 'ap/legal_client_list&table',
  columns: [
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'client_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'phone_number', 'inn'],
  requiredFields: ['client_id', 'name', 'inn'],
  extraColumns: ['client_id', 'email', 'activity_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'deleteOne',
        label: 'deleteOne',
        permission: 'fi.deleteOne',
        onClick: (row) => console.log('deleteOne:', row.client_id),
      },
      {
        id: 'reference_audit',
        label: 'reference_audit',
        permission: 'fi.reference_audit',
        onClick: (row) => console.log('reference_audit:', row.client_id),
      },
      {
        id: 'legal_audit',
        label: 'legal_audit',
        permission: 'fi.legal_audit',
        onClick: (row) => console.log('legal_audit:', row.client_id),
      }
    ],
  },
};


/**
 * ApLizingClient List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\lizing_client_list.html
 */
export const apLizingClientListConfig: GridSchema<ApLizingClient> = {
  name: 'lizing_client_list',
  queryPath: 'ap/lizing_client_list&table',
  columns: [
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'client_lizing_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'phone_number', 'inn'],
  requiredFields: ['client_lizing_id', 'name', 'inn'],
  extraColumns: ['client_lizing_id', 'email'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_lizing_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'deleteOne',
        label: 'deleteOne',
        permission: 'fi.deleteOne',
        onClick: (row) => console.log('deleteOne:', row.client_lizing_id),
      }
    ],
  },
};


/**
 * ApLocation List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\location_list.html
 */
export const apLocationListConfig: GridSchema<ApLocation> = {
  name: 'location_list',
  queryPath: 'ap/location_list&table',
  columns: [
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['sname'],
  requiredFields: ['id', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApLog List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\log_list.html
 */
export const apLogListConfig: GridSchema<ApLog> = {
  name: 'log_list',
  queryPath: 'ap/log_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'status_name', 
      label: 'Status Name' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    }
  ],
  filters: [
    { 
      name: 'log_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'status', 
      type: 'text',
      decorateWith: 'status_name' 
    },
    { 
      name: 'created_on', 
      type: 'text' 
    }
  ],
  searchFields: ['code', 'name'],
  requiredFields: ['log_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.log_id,
  actions: {
  },
};


/**
 * ApMessage List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\message_list.html
 */
export const apMessageListConfig: GridSchema<ApMessage> = {
  name: 'message_list',
  queryPath: 'ap/message_list&table',
  columns: [
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'order_code', 
      label: 'Order Code' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'public_text', 
      label: 'Public Text' 
    },
    { 
      name: 'error_text', 
      label: 'Error Text' 
    },
    { 
      name: 'sent_on', 
      label: 'Sent On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'order_code', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'message_id', 
      type: 'equal' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'sent_on', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['client_name', 'phone_number', 'order_code'],
  requiredFields: ['message_id'],
  extraColumns: ['order_id', 'vin_code', 'contract_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.message_id,
  actions: {
  },
};


/**
 * ApMessageSent List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\message_sent_list.html
 */
export const apMessageSentListConfig: GridSchema<ApMessageSent> = {
  name: 'message_sent_list',
  queryPath: 'ap/message_sent_list&table',
  columns: [
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'order_code', 
      label: 'Order Code' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'public_text', 
      label: 'Public Text' 
    },
    { 
      name: 'error_text', 
      label: 'Error Text' 
    },
    { 
      name: 'sent_on', 
      label: 'Sent On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'order_code', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'message_id', 
      type: 'equal' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'sent_on', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['client_name', 'phone_number', 'order_code'],
  requiredFields: ['message_id'],
  extraColumns: ['order_id', 'vin_code', 'contract_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.message_id,
  actions: {
  },
};


/**
 * ApModelColor List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\model_color_list.html
 */
export const apModelColorListConfig: GridSchema<ApModelColor> = {
  name: 'model_color_list',
  queryPath: 'ap/model_color_list&table',
  columns: [
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['color_name'],
  requiredFields: ['color_id', 'color_name', 'hex_value', 'state', 'photo_sha'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.color_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.color_id),
      }
    ],
  },
};


/**
 * ApModelDealers List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\model_dealers_list.html
 */
export const apModelDealersListConfig: GridSchema<ApModelDealers> = {
  name: 'model_dealers_list',
  queryPath: 'ap/model_dealers_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.dealer_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.dealer_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApModel List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\model_list.html
 */
export const apModelListConfig: GridSchema<ApModel> = {
  name: 'model_list',
  queryPath: 'ap/model_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    },
    { 
      name: 'country', 
      label: 'Country' 
    },
    { 
      name: 'delivery_interval_one_client', 
      label: 'Delivery Interval One Client' 
    },
    { 
      name: 'queue_percent', 
      label: 'Queue Percent' 
    },
    { 
      name: 'waiting_percent', 
      label: 'Waiting Percent' 
    },
    { 
      name: 'archive_percent', 
      label: 'Archive Percent' 
    }
  ],
  filters: [
    { 
      name: 'model_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['model_id', 'country', 'name', 'code', 'state', 'photo_sha', 'pcode', 'delivery_interval_one_client', 'queue_percent', 'waiting_percent', 'archive_percent', 'model_type'],
  extraColumns: ['model_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'modifications',
        label: 'modifications',
        permission: 'fi.modifications',
        onClick: (row) => console.log('modifications:', row.model_id),
      },
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.model_id),
      },
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.model_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.model_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.model_id),
      }
    ],
  },
};


/**
 * ApModificationColor List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\modification_color_list.html
 */
export const apModificationColorListConfig: GridSchema<ApModificationColor> = {
  name: 'modification_color_list',
  queryPath: 'ap/modification_color_list&table',
  columns: [
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['color_name'],
  requiredFields: ['color_id', 'color_name', 'hex_value', 'state', 'note', 'photo_sha'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.color_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.color_id),
      }
    ],
  },
};


/**
 * ApModification List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\modification_list.html
 */
export const apModificationListConfig: GridSchema<ApModification> = {
  name: 'modification_list',
  queryPath: 'ap/modification_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'producing_name', 
      label: 'Producing Name' 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    },
    { 
      name: 'saddoptions', 
      label: 'Saddoptions' 
    }
  ],
  filters: [
    { 
      name: 'modification_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'factory_name', 
      type: 'text' 
    },
    { 
      name: 'option_set_id', 
      type: 'text',
      decorateWith: 'option_set' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'factory_name', 'code', 'model_name', 'pcode', 'saddoptions'],
  requiredFields: ['modification_id', 'name', 'factory_name', 'saddoptions', 'producing'],
  extraColumns: ['modification_id', 'factory_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.modification_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.modification_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.modification_id),
      },
      {
        id: 'change_producing',
        label: 'change_producing',
        permission: 'fi.change_producing',
        onClick: (row) => console.log('change_producing:', row.modification_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.modification_id),
      },
      {
        id: 'import_car',
        label: 'import_car',
        permission: 'fi.import_car',
        onClick: (row) => console.log('import_car:', row.modification_id),
      }
    ],
  },
};


/**
 * ApModificationOptionSet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\modification_option_set_list.html
 */
export const apModificationOptionSetListConfig: GridSchema<ApModificationOptionSet> = {
  name: 'modification_option_set_list',
  queryPath: 'ap/modification_option_set_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'model_code', 
      label: 'Model Code' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'modification_code', 
      label: 'Modification Code' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    }
  ],
  filters: [
    { 
      name: 'model_id2', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    }
  ],
  searchFields: ['model_name', 'modification_name', 'option_set'],
  requiredFields: ['modification_option_id', 'model_name', 'model_code', 'modification_name', 'option_set', 'modification_code'],
  extraColumns: ['modification_option_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.modification_option_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.modification_option_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.modification_option_id),
      }
    ],
  },
};


/**
 * ApModificationPrice List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\modification_price_list.html
 */
export const apModificationPriceListConfig: GridSchema<ApModificationPrice> = {
  name: 'modification_price_list',
  queryPath: 'ap/modification_price_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'begin_date', 
      label: 'Begin Date' 
    },
    { 
      name: 'end_date', 
      label: 'End Date' 
    }
  ],
  filters: [
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'price', 
      type: 'text' 
    },
    { 
      name: 'begin_date', 
      type: 'text' 
    },
    { 
      name: 'end_date', 
      type: 'text' 
    }
  ],
  searchFields: ['model_name', 'modification_name'],
  requiredFields: ['id', 'modification_id', 'model_id', 'model_name', 'modification_name', 'begin_date', 'end_date', 'price'],
  extraColumns: ['id', 'modification_id', 'model_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      },
      {
        id: 'price_option',
        label: 'price_option',
        permission: 'fi.price_option',
        onClick: (row) => console.log('price_option:', row.id),
      }
    ],
  },
};


/**
 * ApModifBankDetail List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\modif_bank_detail_list.html
 */
export const apModifBankDetailListConfig: GridSchema<ApModifBankDetail> = {
  name: 'modif_bank_detail_list',
  queryPath: 'ap/modif_bank_detail_list&table',
  columns: [
    { 
      name: 'smodel', 
      label: 'Smodel' 
    },
    { 
      name: 'smodif', 
      label: 'Smodif' 
    },
    { 
      name: 'sbankdetail', 
      label: 'Sbankdetail' 
    }
  ],
  filters: [
    { 
      name: 'smodel', 
      type: 'text' 
    },
    { 
      name: 'smodif', 
      type: 'text' 
    },
    { 
      name: 'sbankdetail', 
      type: 'text' 
    }
  ],
  searchFields: ['smodif', 'sbankdetail'],
  requiredFields: ['id', 'model_id', 'modification_id', 'smodif', 'idbankdetail', 'sbankdetail'],
  extraColumns: ['id', 'model_id', 'modification_id', 'idbankdetail'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      }
    ],
  },
};


/**
 * ApMovementDdDet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_dd_det_list.html
 */
export const apMovementDdDetListConfig: GridSchema<ApMovementDdDet> = {
  name: 'movement_dd_det_list',
  queryPath: 'ap/movement_dd_det_list&table',
  columns: [
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'state_name', 
      type: 'text' 
    },
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'model_name', 
      type: 'text' 
    },
    { 
      name: 'modification_name', 
      type: 'text' 
    },
    { 
      name: 'color_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sregcode', 'dreg', 'state_name', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name'],
  requiredFields: ['id', 'idfrom', 'idto', 'state', 'state_name', 'dreg', 'sregcode', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name', 'state_sap'],
  extraColumns: ['idfrom', 'idto'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      },
      {
        id: 'receive',
        label: 'receive',
        permission: 'fi.receive',
        onClick: (row) => console.log('receive:', row.id),
      }
    ],
  },
};


/**
 * ApMovementDd List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_dd_list.html
 */
export const apMovementDdListConfig: GridSchema<ApMovementDd> = {
  name: 'movement_dd_list',
  queryPath: 'ap/movement_dd_list&table',
  columns: [
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'scount', 
      label: 'Scount' 
    }
  ],
  filters: [
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['dreg', 'sregcode', 'sfrom', 'sto', 'vin_codes'],
  requiredFields: ['id', 'idfilial', 'idfrom', 'idto', 'sregcode', 'sfrom', 'sto', 'scount', 'dreg'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      },
      {
        id: 'report_otv',
        label: 'report_otv',
        permission: 'fi.report_otv',
        onClick: (row) => console.log('report_otv:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      }
    ],
  },
};


/**
 * ApMovementDwDet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_dw_det_list.html
 */
export const apMovementDwDetListConfig: GridSchema<ApMovementDwDet> = {
  name: 'movement_dw_det_list',
  queryPath: 'ap/movement_dw_det_list&table',
  columns: [
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'state_name', 
      type: 'text' 
    },
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'model_name', 
      type: 'text' 
    },
    { 
      name: 'modification_name', 
      type: 'text' 
    },
    { 
      name: 'color_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sregcode', 'dreg', 'state_name', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name'],
  requiredFields: ['id', 'idfrom', 'idto', 'state', 'state_name', 'dreg', 'sregcode', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name', 'state_sap'],
  extraColumns: ['idfrom', 'idto'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      },
      {
        id: 'receive',
        label: 'receive',
        permission: 'fi.receive',
        onClick: (row) => console.log('receive:', row.id),
      }
    ],
  },
};


/**
 * ApMovementDw List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_dw_list.html
 */
export const apMovementDwListConfig: GridSchema<ApMovementDw> = {
  name: 'movement_dw_list',
  queryPath: 'ap/movement_dw_list&table',
  columns: [
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'scount', 
      label: 'Scount' 
    }
  ],
  filters: [
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['dreg', 'sregcode', 'sfrom', 'sto', 'vin_codes'],
  requiredFields: ['id', 'idfilial', 'idfrom', 'idto', 'sregcode', 'sfrom', 'sto', 'scount', 'dreg'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      }
    ],
  },
};


/**
 * ApMovementWdDet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_wd_det_list.html
 */
export const apMovementWdDetListConfig: GridSchema<ApMovementWdDet> = {
  name: 'movement_wd_det_list',
  queryPath: 'ap/movement_wd_det_list&table',
  columns: [
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'state_name', 
      type: 'text' 
    },
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'model_name', 
      type: 'text' 
    },
    { 
      name: 'modification_name', 
      type: 'text' 
    },
    { 
      name: 'color_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sregcode', 'dreg', 'state_name', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name'],
  requiredFields: ['id', 'idfrom', 'idto', 'state', 'state_name', 'dreg', 'sregcode', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name', 'state_sap', 'idmovement'],
  extraColumns: ['idfrom', 'idto'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      },
      {
        id: 'receive',
        label: 'receive',
        permission: 'fi.receive',
        onClick: (row) => console.log('receive:', row.id),
      },
      {
        id: 'repeat_receive',
        label: 'repeat_receive',
        permission: 'fi.repeat_receive',
        onClick: (row) => console.log('repeat_receive:', row.id),
      }
    ],
  },
};


/**
 * ApMovementWd List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_wd_list.html
 */
export const apMovementWdListConfig: GridSchema<ApMovementWd> = {
  name: 'movement_wd_list',
  queryPath: 'ap/movement_wd_list&table',
  columns: [
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'scount', 
      label: 'Scount' 
    },
    { 
      name: 'invoice_no', 
      label: 'Invoice No' 
    }
  ],
  filters: [
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['dreg', 'sregcode', 'sfrom', 'sto', 'vin_codes'],
  requiredFields: ['id', 'idfilial', 'idfrom', 'idto', 'sregcode', 'sfrom', 'sto', 'scount', 'dreg', 'invoice_no'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      },
      {
        id: 'report_raz',
        label: 'report_raz',
        permission: 'fi.report_raz',
        onClick: (row) => console.log('report_raz:', row.id),
      },
      {
        id: 'report_otv',
        label: 'report_otv',
        permission: 'fi.report_otv',
        onClick: (row) => console.log('report_otv:', row.id),
      },
      {
        id: 'cancelMoving',
        label: 'cancelMoving',
        permission: 'fi.cancelMoving',
        onClick: (row) => console.log('cancelMoving:', row.id),
      }
    ],
  },
};


/**
 * ApMovementWwDet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_ww_det_list.html
 */
export const apMovementWwDetListConfig: GridSchema<ApMovementWwDet> = {
  name: 'movement_ww_det_list',
  queryPath: 'ap/movement_ww_det_list&table',
  columns: [
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'state_name', 
      type: 'text' 
    },
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'model_name', 
      type: 'text' 
    },
    { 
      name: 'modification_name', 
      type: 'text' 
    },
    { 
      name: 'color_name', 
      type: 'text' 
    }
  ],
  searchFields: ['sregcode', 'dreg', 'state_name', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name'],
  requiredFields: ['id', 'idfrom', 'idto', 'state', 'state_name', 'dreg', 'sregcode', 'sfrom', 'vin_code', 'model_name', 'modification_name', 'color_name', 'state_sap'],
  extraColumns: ['idfrom', 'idto'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'receive',
        label: 'receive',
        permission: 'fi.receive',
        onClick: (row) => console.log('receive:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      }
    ],
  },
};


/**
 * ApMovementWw List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\movement_ww_list.html
 */
export const apMovementWwListConfig: GridSchema<ApMovementWw> = {
  name: 'movement_ww_list',
  queryPath: 'ap/movement_ww_list&table',
  columns: [
    { 
      name: 'dreg', 
      label: 'Dreg' 
    },
    { 
      name: 'sregcode', 
      label: 'Sregcode' 
    },
    { 
      name: 'sfrom', 
      label: 'Sfrom' 
    },
    { 
      name: 'sto', 
      label: 'Sto' 
    },
    { 
      name: 'scount', 
      label: 'Scount' 
    }
  ],
  filters: [
    { 
      name: 'dreg', 
      type: 'text' 
    },
    { 
      name: 'sregcode', 
      type: 'equal' 
    },
    { 
      name: 'sfrom', 
      type: 'text' 
    },
    { 
      name: 'sto', 
      type: 'text' 
    },
    { 
      name: 'vin_codes', 
      type: 'text' 
    }
  ],
  searchFields: ['dreg', 'sregcode', 'sfrom', 'sto', 'vin_codes'],
  requiredFields: ['id', 'idfilial', 'idfrom', 'idto', 'sregcode', 'sfrom', 'sto', 'scount', 'dreg'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      },
      {
        id: 'report_raz',
        label: 'report_raz',
        permission: 'fi.report_raz',
        onClick: (row) => console.log('report_raz:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      }
    ],
  },
};


/**
 * ApNaturalClient List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\natural_client_list.html
 */
export const apNaturalClientListConfig: GridSchema<ApNaturalClient> = {
  name: 'natural_client_list',
  queryPath: 'ap/natural_client_list&table',
  columns: [
    { 
      name: 'inn', 
      label: 'Inn' 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'passport_serial_no', 
      label: 'Passport Serial No' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'gender_name', 
      label: 'Gender Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'client_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'inn', 
      type: 'text' 
    },
    { 
      name: 'passport_serial_no', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'gender_name', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'passport_serial_no', 'phone_number', 'address', 'inn'],
  requiredFields: ['client_id', 'name', 'inn'],
  extraColumns: ['client_id', 'passport_issue_place', 'passport_issue_date', 'passport_expiry_date', 'birthday', 'email', 'region_name', 'activity_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'deleteOne',
        label: 'deleteOne',
        permission: 'fi.deleteOne',
        onClick: (row) => console.log('deleteOne:', row.client_id),
      },
      {
        id: 'reference_audit',
        label: 'reference_audit',
        permission: 'fi.reference_audit',
        onClick: (row) => console.log('reference_audit:', row.client_id),
      },
      {
        id: 'natural_audit',
        label: 'natural_audit',
        permission: 'fi.natural_audit',
        onClick: (row) => console.log('natural_audit:', row.client_id),
      }
    ],
  },
};


/**
 * ApNews List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\news_list.html
 */
export const apNewsListConfig: GridSchema<ApNews> = {
  name: 'news_list',
  queryPath: 'ap/news_list&table',
  columns: [
    { 
      name: 'title_ru', 
      label: 'Title Ru' 
    },
    { 
      name: 'title_en', 
      label: 'Title En' 
    },
    { 
      name: 'title_uz', 
      label: 'Title Uz' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'tip_name', 
      label: 'Tip Name' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'tip', 
      type: 'text',
      decorateWith: 'tip_name' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['news_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state', 'tip'],
  extraColumns: ['news_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.news_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApOption List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\option_list.html
 */
export const apOptionListConfig: GridSchema<ApOption> = {
  name: 'option_list',
  queryPath: 'ap/option_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name_en', 
      label: 'Name En' 
    },
    { 
      name: 'name_ru', 
      label: 'Name Ru' 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
    }
  ],
  filters: [
    { 
      name: 'option_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name_en', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'name_uz', 
      type: 'text' 
    }
  ],
  searchFields: ['name_en', 'name_ru', 'name_uz', 'code'],
  requiredFields: ['option_id', 'name_en', 'name_ru', 'name_uz', 'code', 'imgsha'],
  extraColumns: ['option_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.option_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.option_id),
      }
    ],
  },
};


/**
 * ApOptionSet List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\option_set_list.html
 */
export const apOptionSetListConfig: GridSchema<ApOptionSet> = {
  name: 'option_set_list',
  queryPath: 'ap/option_set_list&table',
  columns: [
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'option_set_name', 
      label: 'Option Set Name' 
    }
  ],
  filters: [
    { 
      name: 'option_set_id', 
      type: 'equal' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    }
  ],
  searchFields: ['option_set'],
  requiredFields: ['option_set_id', 'option_set'],
  extraColumns: ['option_set_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.option_set_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'select_option',
        label: 'select_option',
        permission: 'fi.select_option',
        onClick: (row) => console.log('select_option:', row.option_set_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.option_set_id),
      }
    ],
  },
};


/**
 * ApOrderGroup List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\order_group_list.html
 */
export const apOrderGroupListConfig: GridSchema<ApOrderGroup> = {
  name: 'order_group_list',
  queryPath: 'ap/order_group_list&table',
  columns: [
    { 
      name: 'group_code', 
      label: 'Group Code' 
    },
    { 
      name: 'contract_serial_number', 
      label: 'Contract Serial Number' 
    },
    { 
      name: 'group_date', 
      label: 'Group Date' 
    },
    { 
      name: 'client', 
      label: 'Client' 
    },
    { 
      name: 'nCountAll', 
      label: 'NCountAll' 
    },
    { 
      name: 'nCountActive', 
      label: 'NCountActive' 
    },
    { 
      name: 'nCountCancelled', 
      label: 'NCountCancelled' 
    },
    { 
      name: 'nCountArchived', 
      label: 'NCountArchived' 
    },
    { 
      name: 'state', 
      label: 'State' 
    },
    { 
      name: 'view_state_name', 
      label: 'View State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['view_state']) 
    },
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    }
  ],
  filters: [
    { 
      name: 'order_group_id', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'group_code', 
      type: 'text' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'view_state', 
      type: 'text',
      decorateWith: 'view_state_name' 
    },
    { 
      name: 'group_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'sagentdealer', 
      type: 'text' 
    },
    { 
      name: 'rasp_date', 
      type: 'text' 
    }
  ],
  searchFields: ['group_code', 'rasp_doc', 'group_date', 'sagentdealer', 'client', 'dealer_name', 'contract_serial_number'],
  requiredFields: ['order_group_id', 'group_code', 'contract_serial_number', 'access_state', 'group_date', 'max_price_all', 'paid_price_all', 'idclientlizing'],
  extraColumns: ['order_group_id', 'rasp_doc', 'dealer_name', 'source_finan_name', 'max_price_all', 'paid_price_all', 'remain_price', 'rasp_date', 'idclientlizing'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.order_group_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'select_color',
        label: 'select_color',
        permission: 'fi.select_color',
        onClick: (row) => console.log('select_color:', row.order_group_id),
      },
      {
        id: 'view_group_contract',
        label: 'view_group_contract',
        permission: 'fi.view_group_contract',
        onClick: (row) => console.log('view_group_contract:', row.order_group_id),
      },
      {
        id: 'group_bind_vin_code',
        label: 'group_bind_vin_code',
        permission: 'fi.group_bind_vin_code',
        onClick: (row) => console.log('group_bind_vin_code:', row.order_group_id),
      },
      {
        id: 'group_archive_order',
        label: 'group_archive_order',
        permission: 'fi.group_archive_order',
        onClick: (row) => console.log('group_archive_order:', row.order_group_id),
      },
      {
        id: 'group_order_can',
        label: 'group_order_can',
        permission: 'fi.group_order_can',
        onClick: (row) => console.log('group_order_can:', row.order_group_id),
      }
    ],
  },
};


/**
 * ApOrderHis List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\order_his_list.html
 */
export const apOrderHisListConfig: GridSchema<ApOrderHis> = {
  name: 'order_his_list',
  queryPath: 'ap/order_his_list&table',
  columns: [
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'order_date', 
      label: 'Order Date',
      sortBy: 'order_time' 
    },
    { 
      name: 'cancelled_date', 
      label: 'Cancelled Date' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'client_email', 
      label: 'Client Email' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    },
    { 
      name: 'price_first', 
      label: 'Price First' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'contract_serial_number', 
      label: 'Contract Serial Number' 
    },
    { 
      name: 'discontCount', 
      label: 'DiscontCount' 
    },
    { 
      name: 'expiredPayCount', 
      label: 'ExpiredPayCount' 
    },
    { 
      name: 'discontAmt', 
      label: 'DiscontAmt' 
    },
    { 
      name: 'expiredPayAmt', 
      label: 'ExpiredPayAmt' 
    },
    { 
      name: 'paid_state', 
      label: 'Paid State',
      asHtml: true 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    },
    { 
      name: 'inherit', 
      label: 'Inherit' 
    },
    { 
      name: 'faktura_document_id', 
      label: 'Faktura Document Id' 
    },
    { 
      name: 'send_faktura_state', 
      label: 'Send Faktura State' 
    },
    { 
      name: 'ban_state_name', 
      label: 'Ban State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['ban_state']) 
    },
    { 
      name: 'BAN_NUMBER', 
      label: 'BAN NUMBER' 
    },
    { 
      name: 'BAN_DATE_CREATE', 
      label: 'BAN DATE CREATE' 
    },
    { 
      name: 'BAN_ORGANISATION', 
      label: 'BAN ORGANISATION' 
    },
    { 
      name: 'BAN_REPRESENTATIVE', 
      label: 'BAN REPRESENTATIVE' 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'client_inn', 
      type: 'text' 
    },
    { 
      name: 'paid_state', 
      type: 'text',
      decorateWith: 'paid_state' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'order_date', 
      type: 'text' 
    },
    { 
      name: 'cancelled_date', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'user_id', 
      type: 'text',
      decorateWith: 'user_name',
      extra: true 
    },
    { 
      name: 'order_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'paid_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'order_approved', 
      type: 'text',
      decorateWith: 'order_approved_name',
      extra: true 
    },
    { 
      name: 'client_kind', 
      type: 'text',
      decorateWith: 'client_kind_name',
      extra: true 
    },
    { 
      name: 'has_payment', 
      type: 'text',
      decorateWith: 'has_payment_name',
      extra: true 
    },
    { 
      name: 'cancelled_note', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'send_faktura_state', 
      type: 'text',
      decorateWith: 'faktura_state',
      extra: true 
    },
    { 
      name: 'user_kind', 
      type: 'text',
      decorateWith: 'user_kind_name' 
    },
    { 
      name: 'order_kind', 
      type: 'text',
      decorateWith: 'order_kind_name' 
    },
    { 
      name: 'action_id', 
      type: 'text',
      decorateWith: 'action_name',
      extra: true 
    },
    { 
      name: 'prepayment_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'sagentdealer', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'addoptions_exists', 
      type: 'text',
      decorateWith: 'addoptions_exists_name' 
    },
    { 
      name: 'expiredpayamt', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'state_sap', 
      type: 'text',
      decorateWith: 'state_sap_name' 
    }
  ],
  searchFields: ['vin_code', 'client_name', 'modification_name', 'client_inn', 'contract_code'],
  requiredFields: ['dealer_id', 'police_invoice_id', 'order_id', 'ban', 'director_name', 'director_inn', 'action_id', 'contract_code', 'state', 'order_approved', 'client_email', 'contract_date', 'contract_generated', 'cancelled_state', 'sagentdealer', 'state_sap', 'client_kind', 'guid', 'vin_code', 'g7a', 'g7b', 'g7c'],
  extraColumns: ['vin_code', 'order_id', 'contract_lang', 'description', 'option_set', 'discontCount', 'expiredPayCount', 'discontAmt', 'expiredPayAmt', 'produced_date', 'region_name', 'client_address', 'real_option_set', 'order_approved_name', 'code', 'cancelled_date', 'client_kind_name', 'has_payment_name', 'sagentdealer', 'cancelled_note', 'contract_type', 'user_name', 'user_kind', 'client_passport', 'action_name', 'prepayment_amount', 'paid_amount', 'paidinfofirstamount', 'paidinfolastamount', 'paidinfofirstdate', 'client_inn', 'paidinfolastdate', 'group_code', 'engine_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.dealer_id),
      },
      {
        id: 'send_faktura',
        label: 'send_faktura',
        permission: 'fi.send_faktura',
        onClick: (row) => console.log('send_faktura:', row.dealer_id),
      },
      {
        id: 'set_res_doc_faktura',
        label: 'set_res_doc_faktura',
        permission: 'fi.set_res_doc_faktura',
        onClick: (row) => console.log('set_res_doc_faktura:', row.dealer_id),
      },
      {
        id: 'restore',
        label: 'restore',
        permission: 'fi.restore',
        onClick: (row) => console.log('restore:', row.dealer_id),
      },
      {
        id: 'restore_archive',
        label: 'restore_archive',
        permission: 'fi.restore_archive',
        onClick: (row) => console.log('restore_archive:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApOrderPayment List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\order_payment_list.html
 */
export const apOrderPaymentListConfig: GridSchema<ApOrderPayment> = {
  name: 'order_payment_list',
  queryPath: 'ap/order_payment_list&table',
  columns: [
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'nAmount', 
      label: 'NAmount' 
    },
    { 
      name: 'user_name', 
      label: 'User Name' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'contract_date', 
      label: 'Contract Date' 
    },
    { 
      name: 'payment_details', 
      label: 'Payment Details' 
    }
  ],
  filters: [
    { 
      name: 'ddate, user_name', 
      type: 'text' 
    },
    { 
      name: 'user_name', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    }
  ],
  searchFields: ['ddate', 'contract_code', 'nAmount'],
  requiredFields: ['order_payment_id', 'ddate', 'contract_date', 'contract_code'],
  extraColumns: ['order_payment_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.order_payment_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.order_payment_id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.order_payment_id),
      },
      {
        id: 'reportr',
        label: 'reportr',
        permission: 'fi.reportr',
        onClick: (row) => console.log('reportr:', row.order_payment_id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.order_payment_id),
      }
    ],
  },
};


/**
 * ApOrderRate List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\order_rate_list.html
 */
export const apOrderRateListConfig: GridSchema<ApOrderRate> = {
  name: 'order_rate_list',
  queryPath: 'ap/order_rate_list&table',
  columns: [
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'rate', 
      label: 'Rate',
      asHtml: true 
    },
    { 
      name: 'rate_time', 
      label: 'Rate Time' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'rate_date', 
      type: 'text' 
    }
  ],
  searchFields: ['dealer_name', 'model_name'],
  requiredFields: ['order_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.order_id,
  actions: {
    row: [
      {
        id: 'view_order',
        label: 'view_order',
        permission: 'fi.view_order',
        onClick: (row) => console.log('view_order:', row.order_id),
      }
    ],
  },
};


/**
 * ApPaymentEdit List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\payment_edit_list.html
 */
export const apPaymentEditListConfig: GridSchema<ApPaymentEdit> = {
  name: 'payment_edit_list',
  queryPath: 'ap/payment_edit_list&table',
  columns: [
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'time', 
      label: 'Time' 
    },
    { 
      name: 'acc_ct', 
      label: 'Acc Ct' 
    },
    { 
      name: 'acc_dt', 
      label: 'Acc Dt' 
    },
    { 
      name: 'branch', 
      label: 'Branch' 
    },
    { 
      name: 'dtype', 
      label: 'Dtype' 
    },
    { 
      name: 'general_id', 
      label: 'General Id' 
    },
    { 
      name: 'inn_ct', 
      label: 'Inn Ct' 
    },
    { 
      name: 'inn_dt', 
      label: 'Inn Dt' 
    },
    { 
      name: 'purp_code', 
      label: 'Purp Code' 
    },
    { 
      name: 'purpose', 
      label: 'Purpose' 
    },
    { 
      name: 'mfo_ct', 
      label: 'Mfo Ct' 
    },
    { 
      name: 'name_ct', 
      label: 'Name Ct' 
    },
    { 
      name: 'name_dt', 
      label: 'Name Dt' 
    },
    { 
      name: 'num', 
      label: 'Num' 
    },
    { 
      name: 'amount', 
      label: 'Amount' 
    }
  ],
  filters: [
    { 
      name: 'general_id', 
      type: 'text' 
    },
    { 
      name: 'ddate', 
      type: 'text' 
    },
    { 
      name: 'time', 
      type: 'text' 
    },
    { 
      name: 'purp_code', 
      type: 'text' 
    }
  ],
  searchFields: ['general_id', 'ddate', 'time', 'purp_code'],
  requiredFields: ['AMOUNT', 'dir', 'state', 'ddate', 'dReg', 'acc_ct', 'acc_dt', 'branch', 'dtype', 'general_id', 'purpose', 'inn_ct', 'inn_dt', 'mfo_ct', 'name_ct', 'name_dt', 'num', 'purp_code', 'time'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.AMOUNT,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.AMOUNT),
      }
    ],
  },
};


/**
 * ApProducingPlan List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\producing_plan_list.html
 */
export const apProducingPlanListConfig: GridSchema<ApProducingPlan> = {
  name: 'producing_plan_list',
  queryPath: 'ap/producing_plan_list&table',
  columns: [
    { 
      name: 'plan_month', 
      label: 'Plan Month' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'plan_quant', 
      label: 'Plan Quant' 
    },
    { 
      name: 'balance', 
      label: 'Balance' 
    }
  ],
  filters: [
    { 
      name: 'plan_id', 
      type: 'equal' 
    },
    { 
      name: 'plan_date', 
      type: 'text' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    }
  ],
  searchFields: ['model_name'],
  requiredFields: ['plan_id', 'model_id', 'model_name', 'modification_id', 'modification_name', 'color_id', 'color_name', 'plan_date', 'plan_month', 'plan_quant', 'balance'],
  extraColumns: ['plan_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.plan_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.plan_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.plan_id),
      }
    ],
  },
};


/**
 * ApRackDirectory List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\rack_directory_list.html
 */
export const apRackDirectoryListConfig: GridSchema<ApRackDirectory> = {
  name: 'rack_directory_list',
  queryPath: 'ap/rack_directory_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'address_store', 
      label: 'Address Store' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text' 
    },
    { 
      name: 'address_store', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['ADDRESS', 'name_', 'name_store'],
  requiredFields: ['id', 'ID_STORE', 'name_store', 'address_store', 'name_', 'state'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'selectForPrint',
        label: 'selectForPrint',
        permission: 'fi.selectForPrint',
        onClick: (row) => console.log('selectForPrint:', row.id),
      },
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      }
    ],
  },
};


/**
 * ApResponsibleDirectory List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\responsible_directory_list.html
 */
export const apResponsibleDirectoryListConfig: GridSchema<ApResponsibleDirectory> = {
  name: 'responsible_directory_list',
  queryPath: 'ap/responsible_directory_list&table',
  columns: [
    { 
      name: 'fio', 
      label: 'Fio' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'fio', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['fio'],
  requiredFields: ['id', 'fio', 'state'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApSayt List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\sayt_list.html
 */
export const apSaytListConfig: GridSchema<ApSayt> = {
  name: 'sayt_list',
  queryPath: 'ap/sayt_list&table',
  columns: [
    { 
      name: 'title_ru', 
      label: 'Title Ru' 
    },
    { 
      name: 'title_en', 
      label: 'Title En' 
    },
    { 
      name: 'title_uz', 
      label: 'Title Uz' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'tip_name', 
      label: 'Tip Name' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'tip', 
      type: 'text',
      decorateWith: 'tip_name' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['news_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state', 'tip'],
  extraColumns: ['news_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.news_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApServiceDirector List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\service_director_list.html
 */
export const apServiceDirectorListConfig: GridSchema<ApServiceDirector> = {
  name: 'service_director_list',
  queryPath: 'ap/service_director_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'dealer_name'],
  requiredFields: ['id', 'name', 'dealer_name', 'dealer_id'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApServiceMileage List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\service_mileage_list.html
 */
export const apServiceMileageListConfig: GridSchema<ApServiceMileage> = {
  name: 'service_mileage_list',
  queryPath: 'ap/service_mileage_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'note'],
  requiredFields: ['id', 'name', 'note', 'name_uz'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApServiceSource List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\service_source_list.html
 */
export const apServiceSourceListConfig: GridSchema<ApServiceSource> = {
  name: 'service_source_list',
  queryPath: 'ap/service_source_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApServiceStatus List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\service_status_list.html
 */
export const apServiceStatusListConfig: GridSchema<ApServiceStatus> = {
  name: 'service_status_list',
  queryPath: 'ap/service_status_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'code', 
      label: 'Code',
      asHtml: true,
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'code'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApShipmentType List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\shipment_type_list.html
 */
export const apShipmentTypeListConfig: GridSchema<ApShipmentType> = {
  name: 'shipment_type_list',
  queryPath: 'ap/shipment_type_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'shipment_type_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['shipment_type_id', 'name', 'code'],
  extraColumns: ['shipment_type_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.shipment_type_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.shipment_type_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.shipment_type_id),
      }
    ],
  },
};


/**
 * ApSlayder List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\slayder_list.html
 */
export const apSlayderListConfig: GridSchema<ApSlayder> = {
  name: 'slayder_list',
  queryPath: 'ap/slayder_list&table',
  columns: [
    { 
      name: 'silka', 
      label: 'Silka' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'tip_name', 
      label: 'Tip Name' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'tip', 
      type: 'text',
      decorateWith: 'tip_name' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['news_id', 'filial_id', 'silka', 'created_on', 'IMGLISTSHA', 'IMGCARDSHA', 'state', 'tip'],
  extraColumns: ['news_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.news_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApSoapSap List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\soap_sap_list.html
 */
export const apSoapSapListConfig: GridSchema<ApSoapSap> = {
  name: 'soap_sap_list',
  queryPath: 'ap/soap_sap_list&table',
  columns: [
    { 
      name: 'id', 
      label: 'Id' 
    },
    { 
      name: 'order_id', 
      label: 'Order Id' 
    },
    { 
      name: 'url_sap', 
      label: 'Url Sap' 
    },
    { 
      name: 'par_xml_body', 
      label: 'Par Xml Body' 
    },
    { 
      name: 'user_soap', 
      label: 'User Soap' 
    },
    { 
      name: 'password_soap', 
      label: 'Password Soap' 
    },
    { 
      name: 'state', 
      label: 'State' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime',
      sortBy: 'wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'xml_resp', 
      label: 'Xml Resp' 
    },
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'par_xml_body', 
      type: 'text' 
    },
    { 
      name: 'xml_resp', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    }
  ],
  searchFields: ['par_xml_body', 'xml_resp'],
  requiredFields: ['id', 'order_id', 'url_sap', 'par_xml_body', 'user_soap', 'password_soap', 'state', 'wtime', 'utime', 'xml_resp', 'vin_code'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
  },
};


/**
 * ApSpare List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\spare_list.html
 */
export const apSpareListConfig: GridSchema<ApSpare> = {
  name: 'spare_list',
  queryPath: 'ap/spare_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'scn', 
      label: 'Scn' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'scn', 
      type: 'text' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname', 'scn'],
  requiredFields: ['id', 'scode', 'sname', 'scn', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApStock List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\stock_list.html
 */
export const apStockListConfig: GridSchema<ApStock> = {
  name: 'stock_list',
  queryPath: 'ap/stock_list&table',
  // Exact columns to send in API request
  apiColumns: [
    'vin_code', 'model_name', 'modification_name', 'color_name', 'state_name',
    'dealer_name', 'warehouse_name', 'movement_date', 'option_set', 'option_set_kor',
    'price', 'dlastmovementbegin', 'dlastmovementend', 'smoving', 'price_wholesale',
    'now_moving', 'state', 'contract_code', 'dealer_id', 'arrived', 'to_dealer_id',
    'warehouse_id', 'invoice_name', 'engine_code', 'invoice_date', 'cargo_name',
    'cargo_date', 'model_id', 'dealer_note', 'dealer_code', 'color_id',
    'interior_color_id', 'interior_color_name', 'modification_id'
  ],
  columns: [
    { 
      name: 'vin_code', 
      label: 'Vin Code' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'warehouse_name', 
      label: 'Warehouse Name' 
    },
    { 
      name: 'movement_date', 
      label: 'Movement Date' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'option_set_kor', 
      label: 'Option Set Kor' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'dlastmovementbegin', 
      label: 'Dlastmovementbegin' 
    },
    { 
      name: 'dlastmovementend', 
      label: 'Dlastmovementend' 
    },
    { 
      name: 'smoving', 
      label: 'Smoving' 
    },
    { 
      name: 'price_wholesale', 
      label: 'Price Wholesale' 
    },
    { 
      name: 'now_moving', 
      label: 'Now Moving' 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'text' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'option_set_id', 
      type: 'text',
      decorateWith: 'option_set_name',
      extra: true 
    },
    { 
      name: 'arrived', 
      type: 'text',
      decorateWith: 'arrived_name' 
    },
    { 
      name: 'warehouse_id', 
      type: 'text',
      decorateWith: 'warehouse_name',
      extra: true 
    },
    { 
      name: 'movement_date', 
      type: 'text' 
    },
    { 
      name: 'price', 
      type: 'text' 
    },
    { 
      name: 'option_set', 
      type: 'text' 
    },
    { 
      name: 'dlastmovementbegin', 
      type: 'text' 
    },
    { 
      name: 'dlastmovementend', 
      type: 'text' 
    },
    { 
      name: 'now_moving', 
      type: 'text',
      decorateWith: 'now_moving_name' 
    }
  ],
  searchFields: ['vin_code', 'model_name', 'modification_name', 'color_name', 'warehouse_name'],
  requiredFields: ['vin_code', 'state', 'contract_code', 'dealer_id', 'arrived', 'to_dealer_id', 'warehouse_id', 'movement_date', 'option_set_kor', 'invoice_name', 'engine_code', 'invoice_date', 'cargo_name', 'cargo_date', 'dlastmovementbegin', 'dlastmovementend', 'smoving', 'model_id', 'model_name', 'dealer_note', 'dealer_code', 'now_moving', 'color_id', 'color_name', 'interior_color_id', 'interior_color_name', 'modification_id', 'modification_name'],
  extraColumns: ['interior_color_name', 'contract_code', 'produced_date', 'option_set_name', 'engine_code', 'arrived_name', 'contract_date', 'store', 'option_all', 'market', 'location_name', 'contract_code', 'dealer_note', 'dealer_code'],
  defaultSort: ['state'],
  defaultLimit: 50,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.vin_code,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'files',
        label: 'files',
        permission: 'fi.files',
        onClick: (row) => console.log('files:', row.vin_code),
      },
      {
        id: 'from_stale_to_cancel',
        label: 'from_stale_to_cancel',
        permission: 'fi.from_stale_to_cancel',
        onClick: (row) => console.log('from_stale_to_cancel:', row.vin_code),
      },
      {
        id: 'for_promotion',
        label: 'for_promotion',
        permission: 'fi.for_promotion',
        onClick: (row) => console.log('for_promotion:', row.vin_code),
      },
      {
        id: 'for_testdrive',
        label: 'for_testdrive',
        permission: 'fi.for_testdrive',
        onClick: (row) => console.log('for_testdrive:', row.vin_code),
      },
      {
        id: 'for_decommissioned',
        label: 'for_decommissioned',
        permission: 'fi.for_decommissioned',
        onClick: (row) => console.log('for_decommissioned:', row.vin_code),
      }
    ],
  },
};


/**
 * ApStoreDirectory List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\store_directory_list.html
 */
export const apStoreDirectoryListConfig: GridSchema<ApStoreDirectory> = {
  name: 'store_directory_list',
  queryPath: 'ap/store_directory_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'fio', 
      label: 'Fio' 
    },
    { 
      name: 'ADDRESS', 
      label: 'ADDRESS' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'id_responsible', 
      type: 'text' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'ADDRESS', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['ADDRESS', 'name_', 'id_responsible', 'fio'],
  requiredFields: ['id', 'ADDRESS', 'id_responsible', 'name_', 'fio', 'state'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApStraxovka List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\straxovka_list.html
 */
export const apStraxovkaListConfig: GridSchema<ApStraxovka> = {
  name: 'straxovka_list',
  queryPath: 'ap/straxovka_list&table',
  columns: [
    { 
      name: 'LASTNAME', 
      label: 'LASTNAME' 
    },
    { 
      name: 'FIRSTNAME', 
      label: 'FIRSTNAME' 
    },
    { 
      name: 'SERIA', 
      label: 'SERIA' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'PDATE', 
      label: 'PDATE' 
    },
    { 
      name: 'EDATE', 
      label: 'EDATE' 
    },
    { 
      name: 'TEXT', 
      label: 'TEXT' 
    },
    { 
      name: 'ENDNAME', 
      label: 'ENDNAME' 
    }
  ],
  filters: [
    { 
      name: 'LASTNAME', 
      type: 'text' 
    },
    { 
      name: 'FIRSTNAME', 
      type: 'text' 
    },
    { 
      name: 'SERIA', 
      type: 'text' 
    },
    { 
      name: 'created_on', 
      type: 'text' 
    },
    { 
      name: 'state_name', 
      type: 'text' 
    },
    { 
      name: 'PDATE', 
      type: 'text' 
    },
    { 
      name: 'EDATE', 
      type: 'text' 
    },
    { 
      name: 'TEXT', 
      type: 'text' 
    },
    { 
      name: 'ENDNAME', 
      type: 'text' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['straxovka_id', 'filial_id', 'LASTNAME', 'FIRSTNAME', 'ENDNAME', 'created_on', 'SERIA', 'NOMER', 'state', 'PDATE', 'EDATE', 'TEXT'],
  extraColumns: ['straxovka_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.straxovka_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTestdrive List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\testdrive_list.html
 */
export const apTestdriveListConfig: GridSchema<ApTestdrive> = {
  name: 'testdrive_list',
  queryPath: 'ap/testdrive_list&table',
  columns: [
    { 
      name: 'title_ru', 
      label: 'Title Ru' 
    },
    { 
      name: 'title_en', 
      label: 'Title En' 
    },
    { 
      name: 'title_uz', 
      label: 'Title Uz' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'test_date', 
      label: 'Test Date' 
    },
    { 
      name: 'state', 
      label: 'State',
      asHtml: true 
    },
    { 
      name: 'user_name', 
      label: 'User Name' 
    },
    { 
      name: 'title', 
      label: 'Title' 
    }
  ],
  filters: [
    { 
      name: 'title_ru', 
      type: 'text' 
    },
    { 
      name: 'title_en', 
      type: 'text' 
    },
    { 
      name: 'title_uz', 
      type: 'text' 
    }
  ],
  searchFields: ['title'],
  requiredFields: ['testdrive_id', 'filial_id', 'title_ru', 'title_en', 'title_uz', 'created_on', 'test_date', 'state', 'title', 'user_id', 'user_name'],
  extraColumns: ['testdrive_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.testdrive_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'change_status',
        label: 'change_status',
        permission: 'fi.change_status',
        onClick: (row) => console.log('change_status:', row.testdrive_id),
      },
      {
        id: 'change_pol',
        label: 'change_pol',
        permission: 'fi.change_pol',
        onClick: (row) => console.log('change_pol:', row.testdrive_id),
      },
      {
        id: 'change_user_pol',
        label: 'change_user_pol',
        permission: 'fi.change_user_pol',
        onClick: (row) => console.log('change_user_pol:', row.testdrive_id),
      }
    ],
  },
};


/**
 * ApTmcAgreement List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_agreement_list.html
 */
export const apTmcAgreementListConfig: GridSchema<ApTmcAgreement> = {
  name: 'tmc_agreement_list',
  queryPath: 'ap/tmc_agreement_list&table',
  columns: [
    { 
      name: 'agreement', 
      label: 'Agreement' 
    },
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'agreement_date', 
      label: 'Agreement Date' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'contract', 
      type: 'equal' 
    },
    { 
      name: 'agreement', 
      type: 'text' 
    }
  ],
  searchFields: ['contract', 'agreement'],
  requiredFields: ['id', 'agreement', 'contract', 'agreement_date', 'wtime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcClient List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_client_list.html
 */
export const apTmcClientListConfig: GridSchema<ApTmcClient> = {
  name: 'tmc_client_list',
  queryPath: 'ap/tmc_client_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'email', 
      label: 'Email' 
    },
    { 
      name: 'birthday', 
      label: 'Birthday' 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    }
  ],
  filters: [
    { 
      name: 'client_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    },
    { 
      name: 'email', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'phone_number'],
  requiredFields: ['client_id', 'name'],
  extraColumns: ['client_idbirthday', 'email', 'region_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.client_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'deleteOne',
        label: 'deleteOne',
        permission: 'fi.deleteOne',
        onClick: (row) => console.log('deleteOne:', row.client_id),
      },
      {
        id: 'reference_audit',
        label: 'reference_audit',
        permission: 'fi.reference_audit',
        onClick: (row) => console.log('reference_audit:', row.client_id),
      },
      {
        id: 'natural_audit',
        label: 'natural_audit',
        permission: 'fi.natural_audit',
        onClick: (row) => console.log('natural_audit:', row.client_id),
      }
    ],
  },
};


/**
 * ApTmcCmr List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_cmr_list.html
 */
export const apTmcCmrListConfig: GridSchema<ApTmcCmr> = {
  name: 'tmc_cmr_list',
  queryPath: 'ap/tmc_cmr_list&table',
  columns: [
    { 
      name: 'number_cmr', 
      label: 'Number Cmr' 
    },
    { 
      name: 'date_cmr', 
      label: 'Date Cmr' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'number_cmr', 
      type: 'text' 
    },
    { 
      name: 'date_cmr', 
      type: 'text' 
    }
  ],
  searchFields: ['number_cmr'],
  requiredFields: ['id', 'number_cmr', 'date_cmr'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcColor List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_color_list.html
 */
export const apTmcColorListConfig: GridSchema<ApTmcColor> = {
  name: 'tmc_color_list',
  queryPath: 'ap/tmc_color_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'hex_value', 
      type: 'text',
      decorateWith: 'color' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['color_id', 'name', 'hex_value', 'code', 'state', 'note', 'pcode'],
  extraColumns: ['color_id', 'hex_value'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.color_id),
      }
    ],
  },
};


/**
 * ApTmcComming List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_comming_list.html
 */
export const apTmcCommingListConfig: GridSchema<ApTmcComming> = {
  name: 'tmc_comming_list',
  queryPath: 'ap/tmc_comming_list&table',
  columns: [
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'serial_num_invoice', 
      label: 'Serial Num Invoice' 
    },
    { 
      name: 'CODE_', 
      label: 'CODE ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'gtd', 
      label: 'Gtd' 
    },
    { 
      name: 'tnved', 
      label: 'Tnved' 
    },
    { 
      name: 'country', 
      label: 'Country' 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC' 
    },
    { 
      name: 'count_type', 
      label: 'Count Type' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'total_amount', 
      label: 'Total Amount' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'CODE_', 
      type: 'text' 
    },
    { 
      name: 'name_rack', 
      type: 'text' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    }
  ],
  searchFields: ['name_rack', 'name_tmc', 'name_status', 'name_store', 'invoice'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'fio', 'wtime', 'id_status_tmc', 'name_rack', 'CODE_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'ID_TMC_list', 'total_amount', 'serial_num_invoice', 'invoice', 'gtd', 'tnved', 'country', 'count_type', 'price'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkreginvoice',
        label: 'linkreginvoice',
        permission: 'fi.linkreginvoice',
        onClick: (row) => console.log('linkreginvoice:', row.id),
      }
    ],
  },
};


/**
 * ApTmcContract List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_contract_list.html
 */
export const apTmcContractListConfig: GridSchema<ApTmcContract> = {
  name: 'tmc_contract_list',
  queryPath: 'ap/tmc_contract_list&table',
  columns: [
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'delivery_note', 
      label: 'Delivery Note' 
    },
    { 
      name: 'delivery_date', 
      label: 'Delivery Date' 
    },
    { 
      name: 'unloading_place', 
      label: 'Unloading Place' 
    },
    { 
      name: 'delivery_terms', 
      label: 'Delivery Terms' 
    },
    { 
      name: 'payment_terms', 
      label: 'Payment Terms' 
    }
  ],
  filters: [
    { 
      name: 'contract', 
      type: 'equal' 
    }
  ],
  searchFields: ['contract'],
  requiredFields: ['id', 'contract', 'delivery_note', 'delivery_date', 'unloading_place', 'delivery_terms', 'payment_terms'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcDealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_dealer_list.html
 */
export const apTmcDealerListConfig: GridSchema<ApTmcDealer> = {
  name: 'tmc_dealer_list',
  queryPath: 'ap/tmc_dealer_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'rating', 
      label: 'Rating',
      sortBy: 'rating_value',
      asHtml: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name', 'name_uz'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'faktura_on',
        label: 'faktura_on',
        permission: 'fi.faktura_on',
        onClick: (row) => console.log('faktura_on:', row.dealer_id),
      },
      {
        id: 'faktura_off',
        label: 'faktura_off',
        permission: 'fi.faktura_off',
        onClick: (row) => console.log('faktura_off:', row.dealer_id),
      },
      {
        id: 'add_model',
        label: 'add_model',
        permission: 'fi.add_model',
        onClick: (row) => console.log('add_model:', row.dealer_id),
      },
      {
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.dealer_id),
      },
      {
        id: 'bind_actions',
        label: 'bind_actions',
        permission: 'fi.bind_actions',
        onClick: (row) => console.log('bind_actions:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApTmcDealerUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_dealer_user_list.html
 */
export const apTmcDealerUserListConfig: GridSchema<ApTmcDealerUser> = {
  name: 'tmc_dealer_user_list',
  queryPath: 'ap/tmc_dealer_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 280,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name', 
      width: 160 
    },
    { 
      name: 'address', 
      label: 'Address', 
      width: 240 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number', 
      width: 120 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 160,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'region_name', 
      type: 'text' 
    },
    { 
      name: 'address', 
      type: 'text' 
    },
    { 
      name: 'phone_number', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name'],
  extraColumns: ['dealer_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.dealer_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.dealer_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.dealer_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApTmcDirectory List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_directory_list.html
 */
export const apTmcDirectoryListConfig: GridSchema<ApTmcDirectory> = {
  name: 'tmc_directory_list',
  queryPath: 'ap/tmc_directory_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_mark', 
      label: 'Name Mark' 
    },
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'country', 
      label: 'Country' 
    },
    { 
      name: 'ms_quant', 
      label: 'Ms Quant' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'name_type', 
      type: 'text' 
    },
    { 
      name: 'name_rack', 
      type: 'text' 
    },
    { 
      name: 'name_mark', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['code_', 'name_', 'name_type', 'name_mark'],
  requiredFields: ['id', 'code_', 'name_type', 'id_store', 'country', 'code_a3', 'ms_quant', 'id_type', 'id_mark', 'marks', 'name_', 'price', 'site_price', 'site_state', 'site_card_label', 'site_card_label_uz', 'tech_specifications_name', 'tech_specifications_value', 'tech_specifications_name_uz', 'tech_specifications_value_uz', 'features', 'features_uz', 'name_store', 'name_rack', 'id_rack', 'state', 'name_mark', 'photo_sha', 'cpu', 'barcode', 'oem', 'guarantee', 'moq'],
  extraColumns: ['id', 'id_type', 'id_rack', 'photo_sha', 'id_mark', 'cpu', 'oem', 'barcode', 'guarantee'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.id),
      },
      {
        id: 'link',
        label: 'link',
        permission: 'fi.link',
        onClick: (row) => console.log('link:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      },
      {
        id: 'template',
        label: 'template',
        permission: 'fi.template',
        onClick: (row) => console.log('template:', row.id),
      }
    ],
  },
};


/**
 * ApTmcGtd List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_gtd_list.html
 */
export const apTmcGtdListConfig: GridSchema<ApTmcGtd> = {
  name: 'tmc_gtd_list',
  queryPath: 'ap/tmc_gtd_list&table',
  columns: [
    { 
      name: 'gtd', 
      label: 'Gtd' 
    },
    { 
      name: 'date_gtd', 
      label: 'Date Gtd' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'gtd', 
      type: 'text' 
    },
    { 
      name: 'date_gtd', 
      type: 'text' 
    }
  ],
  searchFields: ['gtd'],
  requiredFields: ['id', 'gtd', 'date_gtd'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcInvoice List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_invoice_list.html
 */
export const apTmcInvoiceListConfig: GridSchema<ApTmcInvoice> = {
  name: 'tmc_invoice_list',
  queryPath: 'ap/tmc_invoice_list&table',
  columns: [
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'agreement', 
      label: 'Agreement' 
    },
    { 
      name: 'date_invoice', 
      label: 'Date Invoice' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'contract', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    },
    { 
      name: 'agreement', 
      type: 'text' 
    },
    { 
      name: 'date_invoice', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text' 
    }
  ],
  searchFields: ['invoice'],
  requiredFields: ['id', 'invoice', 'date_invoice', 'contract', 'name_status', 'agreement', 'id_contract'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkreginvoice',
        label: 'linkreginvoice',
        permission: 'fi.linkreginvoice',
        onClick: (row) => console.log('linkreginvoice:', row.id),
      },
      {
        id: 'editTmc',
        label: 'editTmc',
        permission: 'fi.editTmc',
        onClick: (row) => console.log('editTmc:', row.id),
      }
    ],
  },
};


/**
 * ApTmcInvoiceReg List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_invoice_reg_list.html
 */
export const apTmcInvoiceRegListConfig: GridSchema<ApTmcInvoiceReg> = {
  name: 'tmc_invoice_reg_list',
  queryPath: 'ap/tmc_invoice_reg_list&table',
  columns: [
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'contract', 
      label: 'Contract' 
    },
    { 
      name: 'agreement', 
      label: 'Agreement' 
    },
    { 
      name: 'date_invoice', 
      label: 'Date Invoice' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'contract', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    },
    { 
      name: 'agreement', 
      type: 'text' 
    },
    { 
      name: 'date_invoice', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text' 
    }
  ],
  searchFields: ['invoice'],
  requiredFields: ['id', 'invoice', 'date_invoice', 'contract', 'name_status', 'agreement', 'id_contract'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkreginvoice',
        label: 'linkreginvoice',
        permission: 'fi.linkreginvoice',
        onClick: (row) => console.log('linkreginvoice:', row.id),
      },
      {
        id: 'edittmc',
        label: 'edittmc',
        permission: 'fi.edittmc',
        onClick: (row) => console.log('edittmc:', row.id),
      }
    ],
  },
};


/**
 * ApTmcKpiservice List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_kpiservice_list.html
 */
export const apTmcKpiserviceListConfig: GridSchema<ApTmcKpiservice> = {
  name: 'tmc_kpiservice_list',
  queryPath: 'ap/tmc_kpiservice_list&table',
  columns: [
    { 
      name: 'sUser', 
      label: 'SUser' 
    },
    { 
      name: 'ddate', 
      label: 'Ddate' 
    },
    { 
      name: 'ncount', 
      label: 'Ncount' 
    },
    { 
      name: 'ncountr', 
      label: 'Ncountr' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['id'],
  requiredFields: ['id', 'sUser', 'ncountr', 'ncount', 'ddate'],
  extraColumns: ['id', 'ddate'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApTmcList List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_list_list.html
 */
export const apTmcListListConfig: GridSchema<ApTmcList> = {
  name: 'tmc_list_list',
  queryPath: 'ap/tmc_list_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'serial_number', 
      label: 'Serial Number' 
    },
    { 
      name: 'serial_number_second', 
      label: 'Serial Number Second' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC' 
    },
    { 
      name: 'barcode', 
      label: 'Barcode' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'retail_price', 
      label: 'Retail Price' 
    },
    { 
      name: 'total_retail_price', 
      label: 'Total Retail Price' 
    },
    { 
      name: 'tracking_destination', 
      label: 'Tracking Destination' 
    },
    { 
      name: 'paid_per_item', 
      label: 'Paid Per Item' 
    },
    { 
      name: 'paid_status', 
      label: 'Paid Status' 
    },
    { 
      name: 'status_dealer', 
      label: 'Status Dealer',
      asHtml: true 
    },
    { 
      name: 'pay_status_dealer', 
      label: 'Pay Status Dealer',
      asHtml: true 
    },
    { 
      name: 'paid_status', 
      label: 'Paid Status',
      asHtml: true 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'id', 
      label: 'Id' 
    },
    { 
      name: 'tmc_dealer_price', 
      label: 'Tmc Dealer Price' 
    },
    { 
      name: 'id_status_tmc', 
      label: 'Id Status Tmc' 
    },
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'orders_invoice', 
      label: 'Orders Invoice' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    }
  ],
  filters: [
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text',
      decorateWith: 'name_store' 
    },
    { 
      name: 'to_dealer_name', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'serial_number_second', 
      type: 'text',
      decorateWith: 'serial_number_second' 
    },
    { 
      name: 'paid_state', 
      type: 'text',
      decorateWith: 'paid_status' 
    },
    { 
      name: 'status_dealer', 
      type: 'text',
      decorateWith: 'status_dealer_search' 
    },
    { 
      name: 'pay_status_dealer', 
      type: 'text',
      decorateWith: 'pay_dealer_search' 
    },
    { 
      name: 'serial_number', 
      type: 'text',
      decorateWith: 'serial_number',
      extra: true 
    },
    { 
      name: 'contract_code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'barcode', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'orders_invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name_type', 
      type: 'text',
      decorateWith: 'name_type',
      extra: true 
    }
  ],
  searchFields: ['code_', 'barcode', 'serial_number', 'serial_number_second', 'to_dealer_name', 'invoice', 'name_rack', 'name_tmc', 'name_status', 'name_store', 'Name_type'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'barcode', 'to_dealer_id', 'to_dealer_name', 'serial_number_second', 'id_status_tmc', 'serial_number', 'utime', 'retail_price', 'tmc_dealer_price', 'total_retail_price', 'fio', 'name_rack', 'code_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'id_store', 'count_type', 'wtime'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'linkmoveSD',
        label: 'linkmoveSD',
        permission: 'fi.linkmoveSD',
        onClick: (row) => console.log('linkmoveSD:', row.id),
      },
      {
        id: 'linkmovedd',
        label: 'linkmovedd',
        permission: 'fi.linkmovedd',
        onClick: (row) => console.log('linkmovedd:', row.id),
      },
      {
        id: 'linkmoveds',
        label: 'linkmoveds',
        permission: 'fi.linkmoveds',
        onClick: (row) => console.log('linkmoveds:', row.id),
      },
      {
        id: 'updretailprice',
        label: 'updretailprice',
        permission: 'fi.updretailprice',
        onClick: (row) => console.log('updretailprice:', row.id),
      }
    ],
  },
};


/**
 * ApTmcMark List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_mark_list.html
 */
export const apTmcMarkListConfig: GridSchema<ApTmcMark> = {
  name: 'tmc_mark_list',
  queryPath: 'ap/tmc_mark_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name_'],
  requiredFields: ['id', 'name_', 'state'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcMasters List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_masters_list.html
 */
export const apTmcMastersListConfig: GridSchema<ApTmcMasters> = {
  name: 'tmc_masters_list',
  queryPath: 'ap/tmc_masters_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name_uz', 
      label: 'Name Uz', 
      width: 160 
    },
    { 
      name: 'phone', 
      label: 'Phone', 
      width: 120 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 120,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name', 
      width: 120 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 80,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'name_ru', 
      type: 'text' 
    },
    { 
      name: 'name_uz', 
      type: 'text' 
    },
    { 
      name: 'phone', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    }
  ],
  searchFields: ['name', 'name_uz', 'phone', 'login'],
  requiredFields: ['name', 'name_uz', 'phone', 'login', 'id', 'photo_sha', 'experience', 'specialization_ru', 'specialization', 'response_time', 'address', 'address_uz', 'installation_count', 'statisfied_clients', 'lat_lng', 'state_name', 'state', 'region_id', 'region_name'],
  extraColumns: ['id', 'login', 'experience', 'specialization_ru', 'specialization', 'response_time', 'state_name', 'installation_count', 'statisfied_clients', 'photo_sha'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.name,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.name),
      },
      {
        id: 'master_photos',
        label: 'master_photos',
        permission: 'fi.master_photos',
        onClick: (row) => console.log('master_photos:', row.name),
      },
      {
        id: 'link',
        label: 'link',
        permission: 'fi.link',
        onClick: (row) => console.log('link:', row.name),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.name),
      }
    ],
  },
};


/**
 * ApTmcModel List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_model_list.html
 */
export const apTmcModelListConfig: GridSchema<ApTmcModel> = {
  name: 'tmc_model_list',
  queryPath: 'ap/tmc_model_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    },
    { 
      name: 'country', 
      label: 'Country' 
    },
    { 
      name: 'delivery_interval_one_client', 
      label: 'Delivery Interval One Client' 
    },
    { 
      name: 'queue_percent', 
      label: 'Queue Percent' 
    },
    { 
      name: 'waiting_percent', 
      label: 'Waiting Percent' 
    },
    { 
      name: 'archive_percent', 
      label: 'Archive Percent' 
    }
  ],
  filters: [
    { 
      name: 'model_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'code', 'pcode'],
  requiredFields: ['model_id', 'country', 'name', 'code', 'state', 'photo_sha', 'pcode', 'delivery_interval_one_client', 'queue_percent', 'waiting_percent', 'archive_percent', 'model_type'],
  extraColumns: ['model_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'modifications',
        label: 'modifications',
        permission: 'fi.modifications',
        onClick: (row) => console.log('modifications:', row.model_id),
      },
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.model_id),
      },
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.model_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.model_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.model_id),
      }
    ],
  },
};


/**
 * ApTmcModificationColor List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_modification_color_list.html
 */
export const apTmcModificationColorListConfig: GridSchema<ApTmcModificationColor> = {
  name: 'tmc_modification_color_list',
  queryPath: 'ap/tmc_modification_color_list&table',
  columns: [
    { 
      name: 'color', 
      label: 'Color',
      asHtml: true 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['color_name'],
  requiredFields: ['color_id', 'color_name', 'hex_value', 'state', 'note', 'photo_sha'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.color_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.color_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.color_id),
      }
    ],
  },
};


/**
 * ApTmcModification List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_modification_list.html
 */
export const apTmcModificationListConfig: GridSchema<ApTmcModification> = {
  name: 'tmc_modification_list',
  queryPath: 'ap/tmc_modification_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'option_set', 
      label: 'Option Set' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'producing_name', 
      label: 'Producing Name' 
    },
    { 
      name: 'pcode', 
      label: 'Pcode' 
    },
    { 
      name: 'saddoptions', 
      label: 'Saddoptions' 
    }
  ],
  filters: [
    { 
      name: 'modification_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'factory_name', 
      type: 'text' 
    },
    { 
      name: 'option_set_id', 
      type: 'text',
      decorateWith: 'option_set' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'factory_name', 'code', 'model_name', 'pcode'],
  requiredFields: ['modification_id', 'name', 'factory_name', 'producing'],
  extraColumns: ['modification_id', 'factory_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.modification_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'colors',
        label: 'colors',
        permission: 'fi.colors',
        onClick: (row) => console.log('colors:', row.modification_id),
      },
      {
        id: 'ordering',
        label: 'ordering',
        permission: 'fi.ordering',
        onClick: (row) => console.log('ordering:', row.modification_id),
      },
      {
        id: 'change_producing',
        label: 'change_producing',
        permission: 'fi.change_producing',
        onClick: (row) => console.log('change_producing:', row.modification_id),
      },
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.modification_id),
      },
      {
        id: 'import_car',
        label: 'import_car',
        permission: 'fi.import_car',
        onClick: (row) => console.log('import_car:', row.modification_id),
      }
    ],
  },
};


/**
 * ApTmcMovingDd List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_moving_dd_list.html
 */
export const apTmcMovingDdListConfig: GridSchema<ApTmcMovingDd> = {
  name: 'tmc_moving_dd_list',
  queryPath: 'ap/tmc_moving_dd_list&table',
  columns: [
    { 
      name: 'code_moving', 
      label: 'Code Moving' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'from_dealer_name', 
      label: 'From Dealer Name' 
    },
    { 
      name: 'from_dealer_address', 
      label: 'From Dealer Address' 
    },
    { 
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'to_dealer_address', 
      label: 'To Dealer Address' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'contract', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    },
    { 
      name: 'date_invoice', 
      type: 'text' 
    }
  ],
  searchFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_dealer_name', 'to_dealer_address'],
  requiredFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_dealer_name', 'to_dealer_address', 'wtime', 'utime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'referencetmcmovin',
        label: 'referencetmcmovin',
        permission: 'fi.referencetmcmovin',
        onClick: (row) => console.log('referencetmcmovin:', row.id),
      },
      {
        id: 'acceptmoving',
        label: 'acceptmoving',
        permission: 'fi.acceptmoving',
        onClick: (row) => console.log('acceptmoving:', row.id),
      },
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'faktura',
        label: 'faktura',
        permission: 'fi.faktura',
        onClick: (row) => console.log('faktura:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      }
    ],
  },
};


/**
 * ApTmcMovingDs List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_moving_ds_list.html
 */
export const apTmcMovingDsListConfig: GridSchema<ApTmcMovingDs> = {
  name: 'tmc_moving_ds_list',
  queryPath: 'ap/tmc_moving_ds_list&table',
  columns: [
    { 
      name: 'code_moving', 
      label: 'Code Moving' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'from_dealer_name', 
      label: 'From Dealer Name' 
    },
    { 
      name: 'from_dealer_address', 
      label: 'From Dealer Address' 
    },
    { 
      name: 'to_store_name', 
      label: 'To Store Name' 
    },
    { 
      name: 'to_store_address', 
      label: 'To Store Address' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'code_moving', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'from_dealer_name', 
      type: 'text',
      decorateWith: 'from_dealer_name' 
    },
    { 
      name: 'to_store_name', 
      type: 'text' 
    }
  ],
  searchFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_store_name', 'to_store_address'],
  requiredFields: ['id', 'name_status', 'from_dealer_name', 'from_dealer_address', 'to_store_name', 'to_store_address', 'wtime', 'utime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'referencetmcmovin',
        label: 'referencetmcmovin',
        permission: 'fi.referencetmcmovin',
        onClick: (row) => console.log('referencetmcmovin:', row.id),
      },
      {
        id: 'acceptmoving',
        label: 'acceptmoving',
        permission: 'fi.acceptmoving',
        onClick: (row) => console.log('acceptmoving:', row.id),
      },
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'faktura',
        label: 'faktura',
        permission: 'fi.faktura',
        onClick: (row) => console.log('faktura:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      }
    ],
  },
};


/**
 * ApTmcMoving List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_moving_list.html
 */
export const apTmcMovingListConfig: GridSchema<ApTmcMoving> = {
  name: 'tmc_moving_list',
  queryPath: 'ap/tmc_moving_list&table',
  columns: [
    { 
      name: 'code_moving', 
      label: 'Code Moving' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'from_store_name', 
      label: 'From Store Name' 
    },
    { 
      name: 'from_store_address', 
      label: 'From Store Address' 
    },
    { 
      name: 'to_store_name', 
      label: 'To Store Name' 
    },
    { 
      name: 'to_store_address', 
      label: 'To Store Address' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'code_moving', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'from_store_name', 
      type: 'text',
      decorateWith: 'from_store_name' 
    },
    { 
      name: 'to_store_name', 
      type: 'text' 
    }
  ],
  searchFields: ['id', 'name_status', 'from_store_name', 'from_store_address', 'to_store_name', 'to_store_address'],
  requiredFields: ['id', 'name_status', 'from_store_name', 'from_store_address', 'to_store_name', 'to_store_address', 'wtime', 'utime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'referencetmcmovin',
        label: 'referencetmcmovin',
        permission: 'fi.referencetmcmovin',
        onClick: (row) => console.log('referencetmcmovin:', row.id),
      },
      {
        id: 'acceptmoving',
        label: 'acceptmoving',
        permission: 'fi.acceptmoving',
        onClick: (row) => console.log('acceptmoving:', row.id),
      },
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'faktura',
        label: 'faktura',
        permission: 'fi.faktura',
        onClick: (row) => console.log('faktura:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      }
    ],
  },
};


/**
 * ApTmcMovingSd List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_moving_sd_list.html
 */
export const apTmcMovingSdListConfig: GridSchema<ApTmcMovingSd> = {
  name: 'tmc_moving_sd_list',
  queryPath: 'ap/tmc_moving_sd_list&table',
  columns: [
    { 
      name: 'code_moving', 
      label: 'Code Moving' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status' 
    },
    { 
      name: 'from_store_name', 
      label: 'From Store Name' 
    },
    { 
      name: 'from_store_address', 
      label: 'From Store Address' 
    },
    { 
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'to_dealer_address', 
      label: 'To Dealer Address' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'contract', 
      type: 'text' 
    },
    { 
      name: 'invoice', 
      type: 'text' 
    },
    { 
      name: 'date_invoice', 
      type: 'text' 
    }
  ],
  searchFields: ['id', 'name_status', 'from_store_name', 'from_store_address', 'to_dealer_name', 'to_dealer_address'],
  requiredFields: ['id', 'name_status', 'from_store_name', 'from_store_address', 'to_dealer_name', 'to_dealer_address', 'wtime', 'utime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'referencetmcmovin',
        label: 'referencetmcmovin',
        permission: 'fi.referencetmcmovin',
        onClick: (row) => console.log('referencetmcmovin:', row.id),
      },
      {
        id: 'acceptmoving',
        label: 'acceptmoving',
        permission: 'fi.acceptmoving',
        onClick: (row) => console.log('acceptmoving:', row.id),
      },
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'faktura',
        label: 'faktura',
        permission: 'fi.faktura',
        onClick: (row) => console.log('faktura:', row.id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.id),
      }
    ],
  },
};


/**
 * ApTmcOrders List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_orders_list.html
 */
export const apTmcOrdersListConfig: GridSchema<ApTmcOrders> = {
  name: 'tmc_orders_list',
  queryPath: 'ap/tmc_orders_list&table',
  columns: [
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'action_name', 
      label: 'Action Name' 
    },
    { 
      name: 'count_change', 
      label: 'Count Change' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'paid_amount', 
      label: 'Paid Amount' 
    }
  ],
  filters: [
    { 
      name: 'contract_code', 
      type: 'equal' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'client_name', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    }
  ],
  searchFields: ['contract_code', 'dealer_name', 'name_status', 'client_name'],
  requiredFields: ['id', 'dealer_id', 'client_id', 'action_id', 'count_change', 'id_status', 'dealer_name', 'client_kind', 'client_name', 'action_name', 'name_status', 'contract_lang', 'contract_code', 'wtime', 'contract_approved'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view_contract',
        label: 'view_contract',
        permission: 'fi.view_contract',
        onClick: (row) => console.log('view_contract:', row.id),
      },
      {
        id: 'addorders',
        label: 'addorders',
        permission: 'fi.addorders',
        onClick: (row) => console.log('addorders:', row.id),
      },
      {
        id: 'editorders',
        label: 'editorders',
        permission: 'fi.editorders',
        onClick: (row) => console.log('editorders:', row.id),
      },
      {
        id: 'set_paid_amount',
        label: 'set_paid_amount',
        permission: 'fi.set_paid_amount',
        onClick: (row) => console.log('set_paid_amount:', row.id),
      },
      {
        id: 'gen_contract',
        label: 'gen_contract',
        permission: 'fi.gen_contract',
        onClick: (row) => console.log('gen_contract:', row.id),
      }
    ],
  },
};


/**
 * ApTmcParts List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_parts_list.html
 */
export const apTmcPartsListConfig: GridSchema<ApTmcParts> = {
  name: 'tmc_parts_list',
  queryPath: 'ap/tmc_parts_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'name_', 
      label: 'Name ' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['id', 'name_'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.id),
      }
    ],
  },
};


/**
 * ApTmcPart List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_part_list.html
 */
export const apTmcPartListConfig: GridSchema<ApTmcPart> = {
  name: 'tmc_part_list',
  queryPath: 'ap/tmc_part_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'oem', 
      label: 'Oem' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC',
      asHtml: true 
    },
    { 
      name: 'barcode', 
      label: 'Barcode' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'retail_price', 
      label: 'Retail Price' 
    },
    { 
      name: 'total_retail_price', 
      label: 'Total Retail Price' 
    },
    { 
      name: 'tracking_destination', 
      label: 'Tracking Destination' 
    },
    { 
      name: 'dealer_price', 
      label: 'Dealer Price' 
    },
    { 
      name: 'paid_per_item', 
      label: 'Paid Per Item' 
    },
    { 
      name: 'paid_status', 
      label: 'Paid Status',
      asHtml: true 
    },
    { 
      name: 'retail_nds', 
      label: 'Retail Nds' 
    },
    { 
      name: 'retail_wtih_nds', 
      label: 'Retail Wtih Nds' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'id', 
      label: 'Id' 
    },
    { 
      name: 'id_status_tmc', 
      label: 'Id Status Tmc' 
    },
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'orders_invoice', 
      label: 'Orders Invoice' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    }
  ],
  filters: [
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text',
      decorateWith: 'name_store' 
    },
    { 
      name: 'to_dealer_name', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'serial_number_second', 
      type: 'text',
      decorateWith: 'serial_number_second' 
    },
    { 
      name: 'paid_state', 
      type: 'text',
      decorateWith: 'paid_status' 
    },
    { 
      name: 'serial_number', 
      type: 'text',
      decorateWith: 'serial_number',
      extra: true 
    },
    { 
      name: 'contract_code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'barcode', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'orders_invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name_type', 
      type: 'text',
      decorateWith: 'name_type',
      extra: true 
    }
  ],
  searchFields: ['code_', 'barcode', 'to_dealer_name', 'invoice', 'name_rack', 'name_tmc', 'name_status', 'name_store', 'Name_type'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'barcode', 'to_dealer_id', 'to_dealer_name', 'id_status_tmc', 'utime', 'retail_price', 'total_retail_price', 'fio', 'name_rack', 'code_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'id_store', 'count_type', 'wtime'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'linkmovesd',
        label: 'linkmovesd',
        permission: 'fi.linkmovesd',
        onClick: (row) => console.log('linkmovesd:', row.id),
      },
      {
        id: 'linkmovedd',
        label: 'linkmovedd',
        permission: 'fi.linkmovedd',
        onClick: (row) => console.log('linkmovedd:', row.id),
      },
      {
        id: 'linkmoveds',
        label: 'linkmoveds',
        permission: 'fi.linkmoveds',
        onClick: (row) => console.log('linkmoveds:', row.id),
      },
      {
        id: 'updretailprice',
        label: 'updretailprice',
        permission: 'fi.updretailprice',
        onClick: (row) => console.log('updretailprice:', row.id),
      }
    ],
  },
};


/**
 * ApTmcPromotion List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_promotion_list.html
 */
export const apTmcPromotionListConfig: GridSchema<ApTmcPromotion> = {
  name: 'tmc_promotion_list',
  queryPath: 'ap/tmc_promotion_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'duration', 
      label: 'Duration' 
    },
    { 
      name: 'day_month_pay', 
      label: 'Day Month Pay' 
    },
    { 
      name: 'begin_date', 
      label: 'Begin Date' 
    },
    { 
      name: 'end_date', 
      label: 'End Date' 
    },
    { 
      name: 'prepayment', 
      label: 'Prepayment' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'prepayment', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'duration', 'prepayment'],
  requiredFields: ['id', 'name', 'duration', 'begin_date', 'end_date', 'prepayment', 'day_month_pay'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'link',
        label: 'link',
        permission: 'fi.link',
        onClick: (row) => console.log('link:', row.id),
      },
      {
        id: 'photos',
        label: 'photos',
        permission: 'fi.photos',
        onClick: (row) => console.log('photos:', row.id),
      }
    ],
  },
};


/**
 * ApTmcRequests List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_requests_list.html
 */
export const apTmcRequestsListConfig: GridSchema<ApTmcRequests> = {
  name: 'tmc_requests_list',
  queryPath: 'ap/tmc_requests_list&table',
  columns: [
    { 
      name: 'store_name', 
      label: 'Store Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'request_number', 
      label: 'Request Number' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'request_status', 
      label: 'Request Status',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'store_name', 
      type: 'text' 
    },
    { 
      name: 'dealer_name', 
      type: 'text' 
    },
    { 
      name: 'request_number', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'request_status', 
      type: 'text' 
    }
  ],
  searchFields: ['dealer_name', 'store_name', 'request_number'],
  requiredFields: ['id', 'dealer_id', 'store_id', 'dealer_name', 'request_number', 'movement_id', 'store_name', 'all_price', 'request_state', 'request_approved'],
  extraColumns: ['id', 'all_price', 'paid_amount'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkreginvoice',
        label: 'linkreginvoice',
        permission: 'fi.linkreginvoice',
        onClick: (row) => console.log('linkreginvoice:', row.id),
      },
      {
        id: 'editTmc',
        label: 'editTmc',
        permission: 'fi.editTmc',
        onClick: (row) => console.log('editTmc:', row.id),
      },
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.id),
      },
      {
        id: 'archive_request',
        label: 'archive_request',
        permission: 'fi.archive_request',
        onClick: (row) => console.log('archive_request:', row.id),
      },
      {
        id: 'cancel',
        label: 'cancel',
        permission: 'fi.cancel',
        onClick: (row) => console.log('cancel:', row.id),
      }
    ],
  },
};


/**
 * ApTmcReturned List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_returned_list.html
 */
export const apTmcReturnedListConfig: GridSchema<ApTmcReturned> = {
  name: 'tmc_returned_list',
  queryPath: 'ap/tmc_returned_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'to_dealer_name', 
      label: 'To Dealer Name' 
    },
    { 
      name: 'serial_number', 
      label: 'Serial Number' 
    },
    { 
      name: 'serial_number_second', 
      label: 'Serial Number Second' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC' 
    },
    { 
      name: 'barcode', 
      label: 'Barcode' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'retail_price', 
      label: 'Retail Price' 
    },
    { 
      name: 'total_retail_price', 
      label: 'Total Retail Price' 
    },
    { 
      name: 'paid_per_item', 
      label: 'Paid Per Item' 
    },
    { 
      name: 'paid_status', 
      label: 'Paid Status',
      asHtml: true 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'invoice', 
      label: 'Invoice' 
    },
    { 
      name: 'orders_invoice', 
      label: 'Orders Invoice' 
    },
    { 
      name: 'wtime', 
      label: 'Wtime' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    }
  ],
  filters: [
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text',
      decorateWith: 'name_store' 
    },
    { 
      name: 'to_dealer_name', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'serial_number_second', 
      type: 'text',
      decorateWith: 'serial_number_second' 
    },
    { 
      name: 'serial_number', 
      type: 'text',
      decorateWith: 'serial_number',
      extra: true 
    },
    { 
      name: 'contract_code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'barcode', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'orders_invoice', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'name_type', 
      type: 'text',
      decorateWith: 'name_type',
      extra: true 
    }
  ],
  searchFields: ['code_', 'barcode', 'serial_number', 'serial_number_second', 'to_dealer_name', 'invoice', 'name_rack', 'name_tmc', 'name_status', 'name_store', 'Name_type'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'barcode', 'to_dealer_id', 'to_dealer_name', 'serial_number_second', 'id_status_tmc', 'serial_number', 'utime', 'retail_price', 'total_retail_price', 'fio', 'name_rack', 'code_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'id_store', 'count_type', 'wtime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'linkmove',
        label: 'linkmove',
        permission: 'fi.linkmove',
        onClick: (row) => console.log('linkmove:', row.id),
      },
      {
        id: 'linkmoveSD',
        label: 'linkmoveSD',
        permission: 'fi.linkmoveSD',
        onClick: (row) => console.log('linkmoveSD:', row.id),
      },
      {
        id: 'linkmovedd',
        label: 'linkmovedd',
        permission: 'fi.linkmovedd',
        onClick: (row) => console.log('linkmovedd:', row.id),
      },
      {
        id: 'linkmoveds',
        label: 'linkmoveds',
        permission: 'fi.linkmoveds',
        onClick: (row) => console.log('linkmoveds:', row.id),
      },
      {
        id: 'updretailprice',
        label: 'updretailprice',
        permission: 'fi.updretailprice',
        onClick: (row) => console.log('updretailprice:', row.id),
      }
    ],
  },
};


/**
 * ApTmcServiceMileage List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_service_mileage_list.html
 */
export const apTmcServiceMileageListConfig: GridSchema<ApTmcServiceMileage> = {
  name: 'tmc_service_mileage_list',
  queryPath: 'ap/tmc_service_mileage_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'note'],
  requiredFields: ['id', 'name', 'note'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcServiceSource List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_service_source_list.html
 */
export const apTmcServiceSourceListConfig: GridSchema<ApTmcServiceSource> = {
  name: 'tmc_service_source_list',
  queryPath: 'ap/tmc_service_source_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcServiceStatus List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_service_status_list.html
 */
export const apTmcServiceStatusListConfig: GridSchema<ApTmcServiceStatus> = {
  name: 'tmc_service_status_list',
  queryPath: 'ap/tmc_service_status_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'code', 
      label: 'Code',
      asHtml: true,
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note', 'code'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcStatus List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_status_list.html
 */
export const apTmcStatusListConfig: GridSchema<ApTmcStatus> = {
  name: 'tmc_status_list',
  queryPath: 'ap/tmc_status_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    }
  ],
  searchFields: ['name_', 'note'],
  requiredFields: ['id', 'name_', 'note'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcStore List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_store_list.html
 */
export const apTmcStoreListConfig: GridSchema<ApTmcStore> = {
  name: 'tmc_store_list',
  queryPath: 'ap/tmc_store_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'is_used_allocation_name', 
      label: 'Is Used Allocation Name' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'is_used_allocation', 
      type: 'text',
      decorateWith: 'is_used_allocation_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['id', 'name', 'code', 'filial_id', 'state', 'state_name', 'is_used_allocation', 'is_used_allocation_name'],
  extraColumns: ['id', 'filial_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.id),
      }
    ],
  },
};


/**
 * ApTmcType List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_type_list.html
 */
export const apTmcTypeListConfig: GridSchema<ApTmcType> = {
  name: 'tmc_type_list',
  queryPath: 'ap/tmc_type_list&table',
  columns: [
    { 
      name: 'name_', 
      label: 'Name ' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'state_site_name', 
      label: 'State Site Name' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'name_', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'state_site', 
      type: 'text',
      decorateWith: 'state__site_name' 
    }
  ],
  searchFields: ['name_'],
  requiredFields: ['id', 'name_', 'state', 'state_site', 'photo_sha'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApTmcUserDealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_user_dealer_list.html
 */
export const apTmcUserDealerListConfig: GridSchema<ApTmcUserDealer> = {
  name: 'tmc_user_dealer_list',
  queryPath: 'ap/tmc_user_dealer_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 280,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name', 
      width: 240 
    },
    { 
      name: 'gender_name', 
      label: 'Gender Name', 
      width: 120 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 160,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.user_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.user_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      }
    ],
  },
};


/**
 * ApTmcWriteOff List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\tmc_write_off_list.html
 */
export const apTmcWriteOffListConfig: GridSchema<ApTmcWriteOff> = {
  name: 'tmc_write_off_list',
  queryPath: 'ap/tmc_write_off_list&table',
  columns: [
    { 
      name: 'code_', 
      label: 'Code ' 
    },
    { 
      name: 'Name_type', 
      label: 'Name Type' 
    },
    { 
      name: 'name_tmc', 
      label: 'Name Tmc' 
    },
    { 
      name: 'name_status', 
      label: 'Name Status',
      asHtml: true 
    },
    { 
      name: 'name_store', 
      label: 'Name Store' 
    },
    { 
      name: 'name_rack', 
      label: 'Name Rack' 
    },
    { 
      name: 'utime', 
      label: 'Utime' 
    },
    { 
      name: 'COUNT_TMC', 
      label: 'COUNT TMC' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'retail_price', 
      label: 'Retail Price' 
    },
    { 
      name: 'total_retail_price', 
      label: 'Total Retail Price' 
    }
  ],
  filters: [
    { 
      name: 'code_', 
      type: 'text' 
    },
    { 
      name: 'name_store', 
      type: 'text',
      decorateWith: 'name_store' 
    },
    { 
      name: 'name_rack', 
      type: 'text',
      decorateWith: 'name_rack' 
    },
    { 
      name: 'name_tmc', 
      type: 'text' 
    },
    { 
      name: 'utime', 
      type: 'text' 
    },
    { 
      name: 'wtime', 
      type: 'text' 
    },
    { 
      name: 'name_status', 
      type: 'text',
      decorateWith: 'name_status' 
    },
    { 
      name: 'name_type', 
      type: 'text',
      decorateWith: 'name_type',
      extra: true 
    }
  ],
  searchFields: ['code_', 'name_rack', 'name_tmc', 'name_status', 'name_store', 'Name_type'],
  requiredFields: ['id', 'ID_RACK', 'ID_TMC', 'COUNT_TMC', 'id_status_tmc', 'utime', 'retail_price', 'total_retail_price', 'fio', 'name_rack', 'code_', 'name_tmc', 'Name_type', 'name_store', 'name_status', 'id_store', 'count_type', 'wtime'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * ApUserDealer List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\user_dealer_list.html
 */
export const apUserDealerListConfig: GridSchema<ApUserDealer> = {
  name: 'user_dealer_list',
  queryPath: 'ap/user_dealer_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'region_name', 
      label: 'Region Name' 
    },
    { 
      name: 'address', 
      label: 'Address' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'dealer_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'region_id', 
      type: 'text',
      decorateWith: 'region_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['dealer_id', 'name'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.dealer_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.dealer_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\user_list.html
 */
export const apUserListConfig: GridSchema<ApUser> = {
  name: 'user_list',
  queryPath: 'ap/user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Role Names' 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_dealers',
        label: 'bind_dealers',
        permission: 'fi.bind_dealers',
        onClick: (row) => console.log('bind_dealers:', row.user_id),
      },
      {
        id: 'bind_tmc_dealers',
        label: 'bind_tmc_dealers',
        permission: 'fi.bind_tmc_dealers',
        onClick: (row) => console.log('bind_tmc_dealers:', row.user_id),
      },
      {
        id: 'bind_models',
        label: 'bind_models',
        permission: 'fi.bind_models',
        onClick: (row) => console.log('bind_models:', row.user_id),
      },
      {
        id: 'bind_parts',
        label: 'bind_parts',
        permission: 'fi.bind_parts',
        onClick: (row) => console.log('bind_parts:', row.user_id),
      },
      {
        id: 'bind_warehouses',
        label: 'bind_warehouses',
        permission: 'fi.bind_warehouses',
        onClick: (row) => console.log('bind_warehouses:', row.user_id),
      }
    ],
  },
};


/**
 * ApUserModel List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\user_model_list.html
 */
export const apUserModelListConfig: GridSchema<ApUserModel> = {
  name: 'user_model_list',
  queryPath: 'ap/user_model_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'model_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['model_id', 'name'],
  extraColumns: ['address', 'fax', 'note'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.model_id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.model_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.model_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.model_id),
      }
    ],
  },
};


/**
 * ApUserStore List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\user_store_list.html
 */
export const apUserStoreListConfig: GridSchema<ApUserStore> = {
  name: 'user_store_list',
  queryPath: 'ap/user_store_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['id', 'name'],
  extraColumns: ['code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.id),
      }
    ],
  },
};


/**
 * ApUserWarehouse List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\user_warehouse_list.html
 */
export const apUserWarehouseListConfig: GridSchema<ApUserWarehouse> = {
  name: 'user_warehouse_list',
  queryPath: 'ap/user_warehouse_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'warehouse_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['warehouse_id', 'name'],
  extraColumns: ['code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.warehouse_id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.warehouse_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.warehouse_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.warehouse_id),
      }
    ],
  },
};


/**
 * ApWarehouse List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\warehouse_list.html
 */
export const apWarehouseListConfig: GridSchema<ApWarehouse> = {
  name: 'warehouse_list',
  queryPath: 'ap/warehouse_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'is_used_allocation_name', 
      label: 'Is Used Allocation Name' 
    }
  ],
  filters: [
    { 
      name: 'warehouse_id', 
      type: 'equal' 
    },
    { 
      name: 'code', 
      type: 'text' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'is_used_allocation', 
      type: 'text',
      decorateWith: 'is_used_allocation_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['warehouse_id', 'name', 'code', 'filial_id', 'state', 'state_name', 'is_used_allocation', 'is_used_allocation_name'],
  extraColumns: ['warehouse_id', 'filial_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.warehouse_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'audit',
        label: 'audit',
        permission: 'fi.audit',
        onClick: (row) => console.log('audit:', row.warehouse_id),
      },
      {
        id: 'import',
        label: 'import',
        permission: 'fi.import',
        onClick: (row) => console.log('import:', row.warehouse_id),
      }
    ],
  },
};


/**
 * ApWholesale List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\wholesale_list.html
 */
export const apWholesaleListConfig: GridSchema<ApWholesale> = {
  name: 'wholesale_list',
  queryPath: 'ap/wholesale_list&table',
  columns: [
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'order_date', 
      label: 'Order Date' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'view_state_name', 
      label: 'View State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['view_state']) 
    },
    { 
      name: 'producing_date', 
      label: 'Producing Date',
      asHtml: true 
    },
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    },
    { 
      name: 'price_first', 
      label: 'Price First' 
    },
    { 
      name: 'paidinfolastamount', 
      label: 'Paidinfolastamount' 
    },
    { 
      name: 'paidinfofirstamount', 
      label: 'Paidinfofirstamount' 
    },
    { 
      name: 'prepayment_amount', 
      label: 'Prepayment Amount' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'remain_amount', 
      label: 'Remain Amount' 
    },
    { 
      name: 'paid_amount', 
      label: 'Paid Amount' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'faktura_document_id', 
      label: 'Faktura Document Id' 
    },
    { 
      name: 'hold', 
      label: 'Hold' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'order_date', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'order_kind', 
      type: 'text',
      decorateWith: 'order_kind_name' 
    },
    { 
      name: 'view_state', 
      type: 'text',
      decorateWith: 'view_state_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'order_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'contract_approved', 
      type: 'text',
      decorateWith: 'contract_approved_name',
      extra: true 
    },
    { 
      name: 'contract_generated', 
      type: 'text',
      decorateWith: 'contract_generated_name',
      extra: true 
    },
    { 
      name: 'dealer_approved', 
      type: 'text',
      decorateWith: 'dealer_approved_name',
      extra: true 
    },
    { 
      name: 'paid_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'remain_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'producing_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'expecting_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'user_kind', 
      type: 'text',
      decorateWith: 'user_kind_name' 
    },
    { 
      name: 'action_id', 
      type: 'text',
      decorateWith: 'action_name',
      extra: true 
    },
    { 
      name: 'prepayment_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'client_lizing_inn', 
      type: 'text' 
    },
    { 
      name: 'client_lizing_name', 
      type: 'text' 
    },
    { 
      name: 'sagentdealer', 
      type: 'text' 
    },
    { 
      name: 'state_sap', 
      type: 'text',
      decorateWith: 'state_sap_name' 
    },
    { 
      name: 'hold', 
      type: 'text',
      decorateWith: 'hold_name' 
    }
  ],
  searchFields: ['vin_code', 'client_name', 'model_name', 'contract_code', 'client_inn', 'client_lizing_name', 'client_lizing_inn', 'group_code', 'sagentdealer'],
  requiredFields: ['dealer_id', 'order_id', 'model_id', 'state', 'contract_code', 'client_id', 'contract_date', 'contract_approved', 'contract_generated', 'vin_code', 'code', 'hold', 'return_state', 'order_kind', 'pickup_to', 'contract_regenerate', 'sagentdealer', 'state_sap', 'faktura_document_id'],
  extraColumns: ['vin_code', 'contract_lang', 'order_id', 'option_set', 'real_option_set', 'contract_approved_name', 'state_expired_on', 'region_name', 'state_changed_on', 't_timestamp', 'contract_generated_name', 'dealer_approved_name', 'queue_no', 'client_kind_name', 'pickup_from_name', 'pickup_to_name', 'user_kind', 'client_passport', 'expecting_date', 'action_name', 'payment_months', 'cmonth_amount', 'prepayment_amount', 'client_lizing_name', 'sagentdealer', 'client_lizing_inn', 'group_code', 'paidinfofirstamount', 'paidinfolastamount', 'paidinfofirstdate', 'paidinfolastdate', 'paidpersent'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.dealer_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.dealer_id),
      },
      {
        id: 'approve_contract',
        label: 'approve_contract',
        permission: 'fi.approve_contract',
        onClick: (row) => console.log('approve_contract:', row.dealer_id),
      },
      {
        id: 'cancel_order',
        label: 'cancel_order',
        permission: 'fi.cancel_order',
        onClick: (row) => console.log('cancel_order:', row.dealer_id),
      },
      {
        id: 'send_sms_reminder',
        label: 'send_sms_reminder',
        permission: 'fi.send_sms_reminder',
        onClick: (row) => console.log('send_sms_reminder:', row.dealer_id),
      },
      {
        id: 'unhold',
        label: 'unhold',
        permission: 'fi.unhold',
        onClick: (row) => console.log('unhold:', row.dealer_id),
      }
    ],
  },
};


/**
 * ApZOrder List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\ap\z_order_list.html
 */
export const apZOrderListConfig: GridSchema<ApZOrder> = {
  name: 'z_order_list',
  queryPath: 'ap/z_order_list&table',
  columns: [
    { 
      name: 'client_inn', 
      label: 'Client Inn' 
    },
    { 
      name: 'client_name', 
      label: 'Client Name' 
    },
    { 
      name: 'model_name', 
      label: 'Model Name' 
    },
    { 
      name: 'modification_name', 
      label: 'Modification Name' 
    },
    { 
      name: 'color_name', 
      label: 'Color Name' 
    },
    { 
      name: 'dealer_name', 
      label: 'Dealer Name' 
    },
    { 
      name: 'order_date', 
      label: 'Order Date' 
    },
    { 
      name: 'contract_code', 
      label: 'Contract Code' 
    },
    { 
      name: 'view_state_name', 
      label: 'View State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['view_state']) 
    },
    { 
      name: 'producing_date', 
      label: 'Producing Date',
      asHtml: true 
    },
    { 
      name: 'sagentdealer', 
      label: 'Sagentdealer' 
    },
    { 
      name: 'sdirectordealer', 
      label: 'Sdirectordealer' 
    },
    { 
      name: 'price_first', 
      label: 'Price First' 
    },
    { 
      name: 'paidinfolastamount', 
      label: 'Paidinfolastamount' 
    },
    { 
      name: 'paidinfofirstamount', 
      label: 'Paidinfofirstamount' 
    },
    { 
      name: 'prepayment_amount', 
      label: 'Prepayment Amount' 
    },
    { 
      name: 'price', 
      label: 'Price' 
    },
    { 
      name: 'remain_amount', 
      label: 'Remain Amount' 
    },
    { 
      name: 'paid_amount', 
      label: 'Paid Amount' 
    },
    { 
      name: 'phone_number', 
      label: 'Phone Number' 
    },
    { 
      name: 'hold', 
      label: 'Hold' 
    },
    { 
      name: 'faktura_document_id', 
      label: 'Faktura Document Id' 
    },
    { 
      name: 'send_faktura_state', 
      label: 'Send Faktura State' 
    },
    { 
      name: 'state_sap', 
      label: 'State Sap',
      asHtml: true 
    }
  ],
  filters: [
    { 
      name: 'vin_code', 
      type: 'equal' 
    },
    { 
      name: 'contract_code', 
      type: 'text' 
    },
    { 
      name: 'client_inn', 
      type: 'text' 
    },
    { 
      name: 'client_id', 
      type: 'text',
      decorateWith: 'client_name' 
    },
    { 
      name: 'order_date', 
      type: 'text' 
    },
    { 
      name: 'order_kind', 
      type: 'text',
      decorateWith: 'order_kind_name' 
    },
    { 
      name: 'view_state', 
      type: 'text',
      decorateWith: 'view_state_name' 
    },
    { 
      name: 'dealer_id', 
      type: 'text',
      decorateWith: 'dealer_name' 
    },
    { 
      name: 'model_id', 
      type: 'text',
      decorateWith: 'model_name' 
    },
    { 
      name: 'modification_id', 
      type: 'text',
      decorateWith: 'modification_name' 
    },
    { 
      name: 'color_id', 
      type: 'text',
      decorateWith: 'color_name' 
    },
    { 
      name: 'code', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'order_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'user_id', 
      type: 'text',
      decorateWith: 'user_name',
      extra: true 
    },
    { 
      name: 'contract_approved', 
      type: 'text',
      decorateWith: 'contract_approved_name',
      extra: true 
    },
    { 
      name: 'contract_generated', 
      type: 'text',
      decorateWith: 'contract_generated_name',
      extra: true 
    },
    { 
      name: 'dealer_approved', 
      type: 'text',
      decorateWith: 'dealer_approved_name',
      extra: true 
    },
    { 
      name: 'paid_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'remain_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'client_kind', 
      type: 'text',
      decorateWith: 'client_kind_name',
      extra: true 
    },
    { 
      name: 'producing_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'expecting_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'send_faktura_state', 
      type: 'text',
      decorateWith: 'faktura_state',
      extra: true 
    },
    { 
      name: 'user_kind', 
      type: 'text',
      decorateWith: 'user_kind_name' 
    },
    { 
      name: 'action_id', 
      type: 'text',
      decorateWith: 'action_name',
      extra: true 
    },
    { 
      name: 'prepayment_amount', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'client_lizing_inn', 
      type: 'text' 
    },
    { 
      name: 'client_lizing_name', 
      type: 'text' 
    },
    { 
      name: 'sagentdealer', 
      type: 'text' 
    },
    { 
      name: 'state_sap', 
      type: 'text',
      decorateWith: 'state_sap_name' 
    },
    { 
      name: 'hold', 
      type: 'text',
      decorateWith: 'hold_name' 
    }
  ],
  searchFields: ['vin_code', 'client_name', 'model_name', 'contract_code', 'client_inn', 'client_lizing_name', 'client_lizing_inn', 'group_code', 'sagentdealer'],
  requiredFields: ['paid_amount', 'dealer_id', 'order_id', 'model_id', 'action_id', 'state', 'contract_code', 'contract_date', 'contract_approved', 'contract_generated', 'vin_code', 'code', 'return_state', 'order_kind', 'pickup_to', 'contract_regenerate', 'sagentdealer', 'sdirectordealer', 'state_sap', 'hold', 'faktura_document_id', 'client_kind', 'description', 'g7a', 'g7b', 'g7c'],
  extraColumns: ['vin_code', 'contract_lang', 'description', 'order_id', 'option_set', 'real_option_set', 'contract_approved_name', 'client_address', 'state_expired_on', 'region_name', 'state_changed_on', 'user_name', 'contract_generated_name', 'dealer_approved_name', 'queue_no', 'client_kind_name', 'pickup_from_name', 'pickup_to_name', 'user_kind', 'client_passport', 'expecting_date', 'action_name', 'payment_months', 'cmonth_amount', 'prepayment_amount', 'client_lizing_name', 'sagentdealer', 'client_lizing_inn', 'group_code', 'paidinfofirstamount', 'paidinfolastamount', 'paidinfofirstdate', 'paidinfolastdate', 'paidpersent'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.paid_amount,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.paid_amount),
      },
      {
        id: 'approve_contract',
        label: 'approve_contract',
        permission: 'fi.approve_contract',
        onClick: (row) => console.log('approve_contract:', row.paid_amount),
      },
      {
        id: 'cancel_order',
        label: 'cancel_order',
        permission: 'fi.cancel_order',
        onClick: (row) => console.log('cancel_order:', row.paid_amount),
      },
      {
        id: 'send_sms_reminder',
        label: 'send_sms_reminder',
        permission: 'fi.send_sms_reminder',
        onClick: (row) => console.log('send_sms_reminder:', row.paid_amount),
      },
      {
        id: 'unhold',
        label: 'unhold',
        permission: 'fi.unhold',
        onClick: (row) => console.log('unhold:', row.paid_amount),
      }
    ],
  },
};


/**
 * MaAudit List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ma\audit_list.html
 */
export const maAuditListConfig: GridSchema<MaAudit> = {
  name: 'audit_list',
  queryPath: 'ma/audit_list&table',
  columns: [
    { 
      name: 'table_name', 
      label: 'Table Name', 
      width: 240 
    },
    { 
      name: 't_user_name', 
      label: 'T User Name', 
      width: 240 
    },
    { 
      name: 't_event_name', 
      label: 'T Event Name', 
      width: 240 
    },
    { 
      name: 't_timestamp', 
      label: 'T Timestamp', 
      width: 240 
    }
  ],
  filters: [
    { 
      name: 't_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'table_name', 
      type: 'text' 
    },
    { 
      name: 't_user_id', 
      type: 'text',
      decorateWith: 't_user_name' 
    },
    { 
      name: 't_event', 
      type: 'text',
      decorateWith: 't_event_name' 
    },
    { 
      name: 't_timestamp', 
      type: 'text' 
    }
  ],
  searchFields: ['table_name', 't_user_name', 't_event_name'],
  requiredFields: ['t_id', 't_timestamp', 'form'],
  extraColumns: ['t_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.t_id,
  actions: {
    row: [
      {
        id: 'detail',
        label: 'detail',
        permission: 'fi.detail',
        onClick: (row) => console.log('detail:', row.t_id),
      }
    ],
  },
};


/**
 * DevForm List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\form_list.html
 */
export const devFormListConfig: GridSchema<DevForm> = {
  name: 'form_list',
  queryPath: 'dev/form_list&table',
  columns: [
    { 
      name: 'path_code', 
      label: 'Path Code' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'form_name', 
      label: 'Form Name' 
    },
    { 
      name: 'form', 
      label: 'Form' 
    },
    { 
      name: 'form_type_names', 
      label: 'Form Type Names' 
    },
    { 
      name: 'access_position_name', 
      label: 'Access Position Name' 
    },
    { 
      name: 'flag_names', 
      label: 'Flag Names' 
    },
    { 
      name: 'filial_access_name', 
      label: 'Filial Access Name' 
    },
    { 
      name: 'has_html_name', 
      label: 'Has Html Name', 
      width: 40 
    }
  ],
  filters: [
    { 
      name: 'path_code', 
      type: 'equal' 
    },
    { 
      name: 'form', 
      type: 'text' 
    },
    { 
      name: 'filial_access', 
      type: 'text',
      decorateWith: 'filial_access_name' 
    },
    { 
      name: 'access_position', 
      type: 'text',
      decorateWith: 'access_position_name' 
    },
    { 
      name: 'flag_codes', 
      type: 'text',
      decorateWith: 'flag_names' 
    },
    { 
      name: 'has_html', 
      type: 'text',
      decorateWith: 'has_html_name' 
    },
    { 
      name: 'kind', 
      type: 'text',
      decorateWith: 'kind_name' 
    },
    { 
      name: 'form_types', 
      type: 'text',
      decorateWith: 'form_type_names' 
    }
  ],
  searchFields: ['form', 'code', 'form_name'],
  requiredFields: ['form', 'form_name', 'has_html_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.form,
  actions: {
  },
};


/**
 * DevMenu List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\menu_list.html
 */
export const devMenuListConfig: GridSchema<DevMenu> = {
  name: 'menu_list',
  queryPath: 'dev/menu_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'menu_name', 
      label: 'Menu Name' 
    },
    { 
      name: 'order_no', 
      label: 'Order No' 
    }
  ],
  filters: [
    { 
      name: 'menu_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'menu_name', 
      type: 'text' 
    }
  ],
  searchFields: ['name', 'menu_name'],
  requiredFields: ['project_code', 'menu_id', 'parent_id', 'name', 'order_no'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.project_code,
  actions: {
  },
};


/**
 * DevPath List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\path_list.html
 */
export const devPathListConfig: GridSchema<DevPath> = {
  name: 'path_list',
  queryPath: 'dev/path_list&table',
  columns: [
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'path', 
      label: 'Path' 
    }
  ],
  filters: [
    { 
      name: 'code', 
      type: 'equal' 
    },
    { 
      name: 'path', 
      type: 'text' 
    }
  ],
  searchFields: ['path', 'code'],
  requiredFields: ['path', 'code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  sticky: true,
  getRowId: (row) => row.path,
  actions: {
  },
};


/**
 * DevProject List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\project_list.html
 */
export const devProjectListConfig: GridSchema<DevProject> = {
  name: 'project_list',
  queryPath: 'dev/project_list&table',
  columns: [
    { 
      name: 'project_code', 
      label: 'Project Code' 
    },
    { 
      name: 'project_name', 
      label: 'Project Name' 
    },
    { 
      name: 'parent_code', 
      label: 'Parent Code' 
    },
    { 
      name: 'parent_name', 
      label: 'Parent Name' 
    }
  ],
  filters: [
    { 
      name: 'project_code', 
      type: 'equal' 
    },
    { 
      name: 'project_name', 
      type: 'text' 
    },
    { 
      name: 'parent_code', 
      type: 'equal' 
    },
    { 
      name: 'parent_name', 
      type: 'text' 
    }
  ],
  searchFields: ['project_name'],
  requiredFields: ['project_code'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.project_code,
  actions: {
  },
};


/**
 * DevReleaseForm List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\release_form_list.html
 */
export const devReleaseFormListConfig: GridSchema<DevReleaseForm> = {
  name: 'release_form_list',
  queryPath: 'dev/release_form_list&table',
  columns: [
    { 
      name: 'form', 
      label: 'Form', 
      width: 200 
    },
    { 
      name: 'form_name', 
      label: 'Form Name', 
      width: 240 
    },
    { 
      name: 'released', 
      label: 'Released', 
      width: 240 
    },
    { 
      name: 'ready', 
      label: 'Ready', 
      width: 240 
    }
  ],
  filters: [
    { 
      name: 'form', 
      type: 'text' 
    },
    { 
      name: 'form_name', 
      type: 'text' 
    },
    { 
      name: 'released', 
      type: 'text' 
    },
    { 
      name: 'ready', 
      type: 'text' 
    }
  ],
  searchFields: ['form_name', 'form', 'released', 'ready'],
  requiredFields: ['form', 'form_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  getRowId: (row) => row.form,
  actions: {
  },
};


/**
 * DevRoute List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\route_list.html
 */
export const devRouteListConfig: GridSchema<DevRoute> = {
  name: 'route_list',
  queryPath: 'dev/route_list&table',
  columns: [
    { 
      name: 'uri', 
      label: 'Uri' 
    },
    { 
      name: 'action_name', 
      label: 'Action Name' 
    },
    { 
      name: 'access_type_name', 
      label: 'Access Type Name' 
    }
  ],
  filters: [
    { 
      name: 'uri', 
      type: 'text' 
    },
    { 
      name: 'action_name', 
      type: 'text' 
    },
    { 
      name: 'access_type', 
      type: 'text',
      decorateWith: 'access_type_name' 
    }
  ],
  searchFields: ['uri', 'action_name'],
  requiredFields: ['uri'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.uri,
  actions: {
  },
};


/**
 * DevTranslateZpackage List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\dev\translate_zpackage_list.html
 */
export const devTranslateZpackageListConfig: GridSchema<DevTranslateZpackage> = {
  name: 'translate_zpackage_list',
  queryPath: 'dev/translate_zpackage_list&table',
  columns: [
    { 
      name: 'table_name', 
      label: 'Table Name' 
    },
    { 
      name: 'trans_count', 
      label: 'Trans Count' 
    }
  ],
  filters: [
    { 
      name: 'table_name', 
      type: 'text' 
    }
  ],
  searchFields: ['table_name'],
  requiredFields: ['table_name'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.table_name,
  actions: {
  },
};


/**
 * MdFilial List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\filial_list.html
 */
export const mdFilialListConfig: GridSchema<MdFilial> = {
  name: 'filial_list',
  queryPath: 'md/filial_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'timezone_name', 
      label: 'Timezone Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'filial_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'timezone_code', 
      type: 'text',
      decorateWith: 'timezone_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['filial_id', 'name', 'timezone_code', 'timezone_name', 'state'],
  extraColumns: ['filial_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.filial_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.filial_id),
      }
    ],
  },
};


/**
 * MdFilialUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\filial_user_list.html
 */
export const mdFilialUserListConfig: GridSchema<MdFilialUser> = {
  name: 'filial_user_list',
  queryPath: 'md/filial_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 200,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name', 
      width: 200 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 200,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Role Names', 
      width: 160 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 160,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'manager_name', 'login'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    row: [
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      },
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.user_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.user_id),
      }
    ],
  },
};


/**
 * MdRegion List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\region_list.html
 */
export const mdRegionListConfig: GridSchema<MdRegion> = {
  name: 'region_list',
  queryPath: 'md/region_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'count', 
      label: 'Count' 
    }
  ],
  filters: [
    { 
      name: 'region_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['region_id', 'name'],
  requiredFields: ['region_id', 'name', 'region_kind', 'parent_id', 'state', 'latlng'],
  extraColumns: ['region_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.region_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'child',
        label: 'child',
        permission: 'fi.child',
        onClick: (row) => console.log('child:', row.region_id),
      },
      {
        id: 'select',
        label: 'select',
        permission: 'fi.select',
        onClick: (row) => console.log('select:', row.region_id),
      }
    ],
  },
};


/**
 * MdRoleForm List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\role_form_list.html
 */
export const mdRoleFormListConfig: GridSchema<MdRoleForm> = {
  name: 'role_form_list',
  queryPath: 'md/role_form_list&table',
  columns: [
    { 
      name: 'form_name', 
      label: 'Form Name' 
    },
    { 
      name: 'menu_names', 
      label: 'Menu Names',
      sortBy: 'menu_order' 
    },
    { 
      name: 'filial_access_name', 
      label: 'Filial Access Name' 
    },
    { 
      name: 'a_kind', 
      label: 'A Kind' 
    },
    { 
      name: 'g_kind', 
      label: 'G Kind' 
    },
    { 
      name: 'o_kind', 
      label: 'O Kind' 
    }
  ],
  filters: [
    { 
      name: 'form_name', 
      type: 'text' 
    },
    { 
      name: 'form_types', 
      type: 'text',
      decorateWith: 'form_type_names' 
    },
    { 
      name: 'menu_codes', 
      type: 'text',
      decorateWith: 'menu_names' 
    },
    { 
      name: 'has_action', 
      type: 'text',
      decorateWith: 'has_action_name' 
    },
    { 
      name: 'filial_access', 
      type: 'text',
      decorateWith: 'filial_access_name' 
    }
  ],
  searchFields: ['form_name', 'code'],
  requiredFields: ['form', 'form_name', 'has_action', 'access_type'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.form,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.form),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.form),
      },
      {
        id: 'next',
        label: 'next',
        permission: 'fi.next',
        onClick: (row) => console.log('next:', row.form),
      },
      {
        id: 'access_generate_all',
        label: 'access_generate_all',
        permission: 'fi.access_generate_all',
        onClick: (row) => console.log('access_generate_all:', row.form),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.form),
      }
    ],
  },
};


/**
 * MdRole List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\role_list.html
 */
export const mdRoleListConfig: GridSchema<MdRole> = {
  name: 'role_list',
  queryPath: 'md/role_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'user_count', 
      label: 'User Count' 
    },
    { 
      name: 'form_count', 
      label: 'Form Count' 
    }
  ],
  filters: [
    { 
      name: 'role_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'state_name'],
  requiredFields: ['role_id', 'name', 'state', 'pcode'],
  extraColumns: ['role_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.role_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_users',
        label: 'bind_users',
        permission: 'fi.bind_users',
        onClick: (row) => console.log('bind_users:', row.role_id),
      },
      {
        id: 'bind_forms',
        label: 'bind_forms',
        permission: 'fi.bind_forms',
        onClick: (row) => console.log('bind_forms:', row.role_id),
      },
      {
        id: 'bind_projects',
        label: 'bind_projects',
        permission: 'fi.bind_projects',
        onClick: (row) => console.log('bind_projects:', row.role_id),
      },
      {
        id: 'bind_menus',
        label: 'bind_menus',
        permission: 'fi.bind_menus',
        onClick: (row) => console.log('bind_menus:', row.role_id),
      }
    ],
  },
};


/**
 * MdRoleUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\role_user_list.html
 */
export const mdRoleUserListConfig: GridSchema<MdRoleUser> = {
  name: 'role_user_list',
  queryPath: 'md/role_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'gender_name', 
      label: 'Gender Name' 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'gender', 
      type: 'text',
      decorateWith: 'gender_name' 
    }
  ],
  searchFields: ['name', 'login'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.user_id),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.user_id),
      },
      {
        id: 'open_attach',
        label: 'open_attach',
        permission: 'fi.open_attach',
        onClick: (row) => console.log('open_attach:', row.user_id),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.user_id),
      }
    ],
  },
};


/**
 * MdUserForm List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\user_form_list.html
 */
export const mdUserFormListConfig: GridSchema<MdUserForm> = {
  name: 'user_form_list',
  queryPath: 'md/user_form_list&table',
  columns: [
    { 
      name: 'form_name', 
      label: 'Form Name' 
    },
    { 
      name: 'code', 
      label: 'Code',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'menu_names', 
      label: 'Menu Names',
      sortBy: 'menu_order' 
    },
    { 
      name: 'filial_access_name', 
      label: 'Filial Access Name' 
    },
    { 
      name: 'a_kind', 
      label: 'A Kind' 
    },
    { 
      name: 'g_kind', 
      label: 'G Kind' 
    },
    { 
      name: 'o_kind', 
      label: 'O Kind' 
    }
  ],
  filters: [
    { 
      name: 'form_name', 
      type: 'text' 
    },
    { 
      name: 'form_types', 
      type: 'text',
      decorateWith: 'form_type_names' 
    },
    { 
      name: 'menu_codes', 
      type: 'text',
      decorateWith: 'menu_names' 
    },
    { 
      name: 'has_action', 
      type: 'text',
      decorateWith: 'has_action_name' 
    },
    { 
      name: 'filial_access', 
      type: 'text',
      decorateWith: 'filial_access_name' 
    }
  ],
  searchFields: ['form_name', 'code'],
  requiredFields: ['form', 'form_name', 'has_action', 'access_type'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.form,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    row: [
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.form),
      },
      {
        id: 'detach',
        label: 'detach',
        permission: 'fi.detach',
        onClick: (row) => console.log('detach:', row.form),
      },
      {
        id: 'next',
        label: 'next',
        permission: 'fi.next',
        onClick: (row) => console.log('next:', row.form),
      },
      {
        id: 'set_mode',
        label: 'set_mode',
        permission: 'fi.set_mode',
        onClick: (row) => console.log('set_mode:', row.form),
      }
    ],
  },
};


/**
 * MdUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\user_list.html
 */
export const mdUserListConfig: GridSchema<MdUser> = {
  name: 'user_list',
  queryPath: 'md/user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'login', 
      label: 'Login',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Role Names' 
    },
    { 
      name: 'manager_name', 
      label: 'Manager Name' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'user_id', 
      type: 'equal',
      extra: true 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    },
    { 
      name: 'manager_id', 
      type: 'text',
      decorateWith: 'manager_name' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'bind_forms',
        label: 'bind_forms',
        permission: 'fi.bind_forms',
        onClick: (row) => console.log('bind_forms:', row.user_id),
      },
      {
        id: 'tokens',
        label: 'tokens',
        permission: 'fi.tokens',
        onClick: (row) => console.log('tokens:', row.user_id),
      },
      {
        id: 'bind_device',
        label: 'bind_device',
        permission: 'fi.bind_device',
        onClick: (row) => console.log('bind_device:', row.user_id),
      }
    ],
  },
};


/**
 * MdUserToken List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\md\user_token_list.html
 */
export const mdUserTokenListConfig: GridSchema<MdUserToken> = {
  name: 'user_token_list',
  queryPath: 'md/user_token_list&table',
  columns: [
    { 
      name: 'token', 
      label: 'Token' 
    },
    { 
      name: 'note', 
      label: 'Note' 
    },
    { 
      name: 'last_seen', 
      label: 'Last Seen' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'soft_deadline', 
      label: 'Soft Deadline' 
    }
  ],
  filters: [
    { 
      name: 'last_seen', 
      type: 'text' 
    },
    { 
      name: 'created_on', 
      type: 'text' 
    }
  ],
  searchFields: ['token', 'note'],
  requiredFields: ['host_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  getRowId: (row) => row.host_id,
  actions: {
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'generate',
        label: 'generate',
        permission: 'fi.generate',
        onClick: (row) => console.log('generate:', row.host_id),
      }
    ],
  },
};


/**
 * MsNotification List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ms\notification_list.html
 */
export const msNotificationListConfig: GridSchema<MsNotification> = {
  name: 'notification_list',
  queryPath: 'ms/notification_list&table',
  columns: [
    { 
      name: 'filial_name', 
      label: 'Filial Name' 
    },
    { 
      name: 'notification_kind_name', 
      label: 'Notification Kind Name' 
    },
    { 
      name: 'uri', 
      label: 'Uri',
      asHtml: true 
    },
    { 
      name: 'title', 
      label: 'Title' 
    },
    { 
      name: 'created_by_name', 
      label: 'Created By Name' 
    },
    { 
      name: 'created_on', 
      label: 'Created On' 
    },
    { 
      name: 'viewed_name', 
      label: 'Viewed Name' 
    }
  ],
  filters: [
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'filial_id', 
      type: 'text',
      decorateWith: 'filial_name' 
    },
    { 
      name: 'viewed', 
      type: 'text',
      decorateWith: 'viewed_name' 
    },
    { 
      name: 'notification_kind', 
      type: 'text',
      decorateWith: 'notification_kind_name' 
    },
    { 
      name: 'created_by', 
      type: 'text',
      decorateWith: 'created_by_name' 
    }
  ],
  searchFields: ['title', 'viewed_name', 'created_by_name', 'filial_name'],
  requiredFields: ['notification_id', 'created_on'],
  extraColumns: ['notification_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.notification_id,
  actions: {
  },
};


/**
 * MsTaskGroup List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ms\task_group_list.html
 */
export const msTaskGroupListConfig: GridSchema<MsTaskGroup> = {
  name: 'task_group_list',
  queryPath: 'ms/task_group_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      sortable: true,
      searchable: true 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    },
    { 
      name: 'count_child', 
      label: 'Count Child' 
    }
  ],
  filters: [
    { 
      name: 'task_group_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['task_group_id', 'name'],
  extraColumns: ['task_group_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.task_group_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'child',
        label: 'child',
        permission: 'fi.child',
        onClick: (row) => console.log('child:', row.task_group_id),
      },
      {
        id: 'group_settings',
        label: 'group_settings',
        permission: 'fi.group_settings',
        onClick: (row) => console.log('group_settings:', row.task_group_id),
      }
    ],
  },
};


/**
 * MsTaskManager List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ms\task_manager_list.html
 */
export const msTaskManagerListConfig: GridSchema<MsTaskManager> = {
  name: 'task_manager_list',
  queryPath: 'ms/task_manager_list&table',
  columns: [
    { 
      name: 'group_name1', 
      label: 'Group Name1',
      asHtml: true 
    },
    { 
      name: 'group_name2', 
      label: 'Group Name2',
      asHtml: true 
    },
    { 
      name: 'group_name3', 
      label: 'Group Name3',
      asHtml: true 
    },
    { 
      name: 'group_name4', 
      label: 'Group Name4',
      asHtml: true 
    },
    { 
      name: 'group_name5', 
      label: 'Group Name5',
      asHtml: true 
    },
    { 
      name: 'task_id', 
      label: 'Task Id' 
    },
    { 
      name: 'title', 
      label: 'Title' 
    },
    { 
      name: 'comment_text', 
      label: 'Comment Text' 
    },
    { 
      name: 'participant_names', 
      label: 'Participant Names' 
    },
    { 
      name: 'begin_date', 
      label: 'Begin Date' 
    },
    { 
      name: 'end_date', 
      label: 'End Date' 
    },
    { 
      name: 'created_by_name', 
      label: 'Created By Name' 
    },
    { 
      name: 'created_date', 
      label: 'Created Date' 
    },
    { 
      name: 'state_name', 
      label: 'State Name',
      asHtml: true,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'task_id', 
      type: 'equal' 
    },
    { 
      name: 'title', 
      type: 'text' 
    },
    { 
      name: 'fil_begin_date', 
      type: 'text' 
    },
    { 
      name: 'fil_end_date', 
      type: 'text' 
    },
    { 
      name: 'responsible_ids', 
      type: 'text',
      decorateWith: 'responsible_names' 
    },
    { 
      name: 'participant_ids', 
      type: 'text',
      decorateWith: 'participant_names' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'group_id1', 
      type: 'text',
      decorateWith: 'group_name1' 
    },
    { 
      name: 'group_id2', 
      type: 'text',
      decorateWith: 'group_name2' 
    },
    { 
      name: 'group_id3', 
      type: 'text',
      decorateWith: 'group_name3' 
    },
    { 
      name: 'group_id4', 
      type: 'text',
      decorateWith: 'group_name4' 
    },
    { 
      name: 'group_id5', 
      type: 'text',
      decorateWith: 'group_name5' 
    },
    { 
      name: 'fil_created_date', 
      type: 'text',
      extra: true 
    },
    { 
      name: 'created_by', 
      type: 'text',
      decorateWith: 'created_by_name',
      extra: true 
    },
    { 
      name: 'observer_ids', 
      type: 'text',
      decorateWith: 'observer_names',
      extra: true 
    },
    { 
      name: 'object_ids', 
      type: 'text',
      decorateWith: 'object_names',
      extra: true 
    },
    { 
      name: 'viewed', 
      type: 'text',
      decorateWith: 'has_changes',
      extra: true 
    }
  ],
  searchFields: ['title', 'group_name1', 'group_name2', 'created_by_name', 'responsible_names'],
  requiredFields: ['task_id', 'title', 'state', 'created_by', 'participant_ids', 'responsible_ids', 'observer_ids', 'viewed'],
  extraColumns: ['task_id', 'participant_names', 'responsible_names', 'observer_names', 'object_names', 'group_name1', 'group_name2', 'group_name3', 'group_name4', 'group_name5'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.task_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view',
        label: 'view',
        permission: 'fi.view',
        onClick: (row) => console.log('view:', row.task_id),
      },
      {
        id: 'attach',
        label: 'attach',
        permission: 'fi.attach',
        onClick: (row) => console.log('attach:', row.task_id),
      },
      {
        id: 'restore',
        label: 'restore',
        permission: 'fi.restore',
        onClick: (row) => console.log('restore:', row.task_id),
      },
      {
        id: 'report',
        label: 'report',
        permission: 'fi.report',
        onClick: (row) => console.log('report:', row.task_id),
      }
    ],
  },
};


/**
 * MsTaskPerson List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ms\task_person_list.html
 */
export const msTaskPersonListConfig: GridSchema<MsTaskPerson> = {
  name: 'task_person_list',
  queryPath: 'ms/task_person_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 920,
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'person_id', 
      type: 'equal' 
    },
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['person_id', 'name'],
  extraColumns: ['person_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.person_id,
  actions: {
  },
};


/**
 * MsTaskType List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ms\task_type_list.html
 */
export const msTaskTypeListConfig: GridSchema<MsTaskType> = {
  name: 'task_type_list',
  queryPath: 'ms/task_type_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name',
      asHtml: true,
      sortable: true,
      searchable: true 
    }
  ],
  filters: [
    { 
      name: 'name', 
      type: 'text' 
    }
  ],
  searchFields: ['name'],
  requiredFields: ['task_type_id', 'name', 'text_color', 'background_color', 'task_group_id'],
  extraColumns: ['task_type_id', 'task_group_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.task_type_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * MsTaskUser List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\core\ms\task_user_list.html
 */
export const msTaskUserListConfig: GridSchema<MsTaskUser> = {
  name: 'task_user_list',
  queryPath: 'ms/task_user_list&table',
  columns: [
    { 
      name: 'name', 
      label: 'Name', 
      width: 200,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'filial_names', 
      label: 'Filial Names', 
      width: 160 
    },
    { 
      name: 'login', 
      label: 'Login', 
      width: 160,
      sortable: true,
      searchable: true 
    },
    { 
      name: 'role_names', 
      label: 'Role Names', 
      width: 160 
    },
    { 
      name: 'state_name', 
      label: 'State Name', 
      width: 120,
      render: (row) => renderStatusBadge(row, (row as unknown as Record<string, unknown>)['state']) 
    }
  ],
  filters: [
    { 
      name: 'filial_ids', 
      type: 'text',
      decorateWith: 'filial_names' 
    },
    { 
      name: 'name', 
      type: 'text' 
    },
    { 
      name: 'login', 
      type: 'text' 
    },
    { 
      name: 'state', 
      type: 'text',
      decorateWith: 'state_name' 
    },
    { 
      name: 'role_ids', 
      type: 'text',
      decorateWith: 'role_names' 
    }
  ],
  searchFields: ['name', 'login', 'role_names'],
  requiredFields: ['user_id', 'name', 'person_id'],
  extraColumns: ['user_id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  getRowId: (row) => row.user_id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtDocIn List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\doc_in_list.html
 */
export const prtDocInListConfig: GridSchema<PrtDocIn> = {
  name: 'doc_in_list',
  queryPath: 'prt/doc_in_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'dDate', 
      label: 'DDate' 
    },
    { 
      name: 'idOperationType_hl', 
      label: 'IdOperationType Hl' 
    },
    { 
      name: 'idPlacementFrom_hl', 
      label: 'IdPlacementFrom Hl' 
    },
    { 
      name: 'idRespPersonFrom_hl', 
      label: 'IdRespPersonFrom Hl' 
    },
    { 
      name: 'idPlacementTo_hl', 
      label: 'IdPlacementTo Hl' 
    },
    { 
      name: 'idRespPersonTo_hl', 
      label: 'IdRespPersonTo Hl' 
    },
    { 
      name: 'idPropertyType_hl', 
      label: 'IdPropertyType Hl' 
    }
  ],
  filters: [
    { 
      name: 'idoperationtype', 
      type: 'text',
      decorateWith: 'idoperationtype_hl' 
    },
    { 
      name: 'idplacementfrom', 
      type: 'text',
      decorateWith: 'idplacementfrom_hl' 
    },
    { 
      name: 'idresppersonfrom', 
      type: 'text',
      decorateWith: 'idresppersonfrom_hl' 
    },
    { 
      name: 'idplacementto', 
      type: 'text',
      decorateWith: 'idplacementto_hl' 
    },
    { 
      name: 'idresppersonto', 
      type: 'text',
      decorateWith: 'idresppersonto_hl' 
    },
    { 
      name: 'idpropertytype', 
      type: 'text',
      decorateWith: 'idpropertytype_hl' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  requiredFields: ['id'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtDoc List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\doc_list.html
 */
export const prtDocListConfig: GridSchema<PrtDoc> = {
  name: 'doc_list',
  queryPath: 'prt/doc_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'dDate', 
      label: 'DDate' 
    },
    { 
      name: 'idOperationType_hl', 
      label: 'IdOperationType Hl' 
    },
    { 
      name: 'idPlacementFrom_hl', 
      label: 'IdPlacementFrom Hl' 
    },
    { 
      name: 'idRespPersonFrom_hl', 
      label: 'IdRespPersonFrom Hl' 
    },
    { 
      name: 'idPlacementTo_hl', 
      label: 'IdPlacementTo Hl' 
    },
    { 
      name: 'idRespPersonTo_hl', 
      label: 'IdRespPersonTo Hl' 
    },
    { 
      name: 'idPropertyType_hl', 
      label: 'IdPropertyType Hl' 
    }
  ],
  filters: [
    { 
      name: 'idoperationtype', 
      type: 'text',
      decorateWith: 'idoperationtype_hl' 
    },
    { 
      name: 'idplacementfrom', 
      type: 'text',
      decorateWith: 'idplacementfrom_hl' 
    },
    { 
      name: 'idresppersonfrom', 
      type: 'text',
      decorateWith: 'idresppersonfrom_hl' 
    },
    { 
      name: 'idplacementto', 
      type: 'text',
      decorateWith: 'idplacementto_hl' 
    },
    { 
      name: 'idresppersonto', 
      type: 'text',
      decorateWith: 'idresppersonto_hl' 
    },
    { 
      name: 'idpropertytype', 
      type: 'text',
      decorateWith: 'idpropertytype_hl' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  requiredFields: ['id'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtDocMove List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\doc_move_list.html
 */
export const prtDocMoveListConfig: GridSchema<PrtDocMove> = {
  name: 'doc_move_list',
  queryPath: 'prt/doc_move_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'dDate', 
      label: 'DDate' 
    },
    { 
      name: 'idOperationType_hl', 
      label: 'IdOperationType Hl' 
    },
    { 
      name: 'idPlacementFrom_hl', 
      label: 'IdPlacementFrom Hl' 
    },
    { 
      name: 'idRespPersonFrom_hl', 
      label: 'IdRespPersonFrom Hl' 
    },
    { 
      name: 'idPlacementTo_hl', 
      label: 'IdPlacementTo Hl' 
    },
    { 
      name: 'idRespPersonTo_hl', 
      label: 'IdRespPersonTo Hl' 
    },
    { 
      name: 'idPropertyType_hl', 
      label: 'IdPropertyType Hl' 
    }
  ],
  filters: [
    { 
      name: 'idoperationtype', 
      type: 'text',
      decorateWith: 'idoperationtype_hl' 
    },
    { 
      name: 'idplacementfrom', 
      type: 'text',
      decorateWith: 'idplacementfrom_hl' 
    },
    { 
      name: 'idresppersonfrom', 
      type: 'text',
      decorateWith: 'idresppersonfrom_hl' 
    },
    { 
      name: 'idplacementto', 
      type: 'text',
      decorateWith: 'idplacementto_hl' 
    },
    { 
      name: 'idresppersonto', 
      type: 'text',
      decorateWith: 'idresppersonto_hl' 
    },
    { 
      name: 'idpropertytype', 
      type: 'text',
      decorateWith: 'idpropertytype_hl' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  requiredFields: ['id'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtDocOut List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\doc_out_list.html
 */
export const prtDocOutListConfig: GridSchema<PrtDocOut> = {
  name: 'doc_out_list',
  queryPath: 'prt/doc_out_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'dDate', 
      label: 'DDate' 
    },
    { 
      name: 'idOperationType_hl', 
      label: 'IdOperationType Hl' 
    },
    { 
      name: 'idPlacementFrom_hl', 
      label: 'IdPlacementFrom Hl' 
    },
    { 
      name: 'idRespPersonFrom_hl', 
      label: 'IdRespPersonFrom Hl' 
    },
    { 
      name: 'idPlacementTo_hl', 
      label: 'IdPlacementTo Hl' 
    },
    { 
      name: 'idRespPersonTo_hl', 
      label: 'IdRespPersonTo Hl' 
    },
    { 
      name: 'idPropertyType_hl', 
      label: 'IdPropertyType Hl' 
    }
  ],
  filters: [
    { 
      name: 'idoperationtype', 
      type: 'text',
      decorateWith: 'idoperationtype_hl' 
    },
    { 
      name: 'idplacementfrom', 
      type: 'text',
      decorateWith: 'idplacementfrom_hl' 
    },
    { 
      name: 'idresppersonfrom', 
      type: 'text',
      decorateWith: 'idresppersonfrom_hl' 
    },
    { 
      name: 'idplacementto', 
      type: 'text',
      decorateWith: 'idplacementto_hl' 
    },
    { 
      name: 'idresppersonto', 
      type: 'text',
      decorateWith: 'idresppersonto_hl' 
    },
    { 
      name: 'idpropertytype', 
      type: 'text',
      decorateWith: 'idpropertytype_hl' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  requiredFields: ['id'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtObj List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\obj_list.html
 */
export const prtObjListConfig: GridSchema<PrtObj> = {
  name: 'obj_list',
  queryPath: 'prt/obj_list&table',
  columns: [
    { 
      name: 'sCode', 
      label: 'SCode' 
    },
    { 
      name: 'idProperty_hl', 
      label: 'IdProperty Hl' 
    },
    { 
      name: 'sShortName', 
      label: 'SShortName' 
    },
    { 
      name: 'sFactoryNum', 
      label: 'SFactoryNum' 
    },
    { 
      name: 'idPlacement_hl', 
      label: 'IdPlacement Hl' 
    },
    { 
      name: 'idRespPerson_hl', 
      label: 'IdRespPerson Hl' 
    },
    { 
      name: 'idTakingType_hl', 
      label: 'IdTakingType Hl' 
    },
    { 
      name: 'idStateAccountancy_hl', 
      label: 'IdStateAccountancy Hl' 
    },
    { 
      name: 'propertytype_hl', 
      label: 'Propertytype Hl' 
    },
    { 
      name: 'nQty', 
      label: 'NQty' 
    }
  ],
  filters: [
    { 
      name: 'idproperty', 
      type: 'text',
      decorateWith: 'idproperty_hl' 
    },
    { 
      name: 'idplacement', 
      type: 'text',
      decorateWith: 'idplacement_hl' 
    },
    { 
      name: 'idrespperson', 
      type: 'text',
      decorateWith: 'idrespperson_hl' 
    },
    { 
      name: 'idstateaccountancy', 
      type: 'text',
      decorateWith: 'idstateaccountancy_hl' 
    },
    { 
      name: 'sshortname', 
      type: 'text' 
    },
    { 
      name: 'sfactorynum', 
      type: 'text' 
    }
  ],
  requiredFields: ['id', 'sshortname', 'sfactorynum'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    row: [
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      }
    ],
  },
};


/**
 * PrtOperationType List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\operation_type_list.html
 */
export const prtOperationTypeListConfig: GridSchema<PrtOperationType> = {
  name: 'operation_type_list',
  queryPath: 'prt/operation_type_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtPlacement List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\placement_list.html
 */
export const prtPlacementListConfig: GridSchema<PrtPlacement> = {
  name: 'placement_list',
  queryPath: 'prt/placement_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'snametree', 
      label: 'Snametree' 
    },
    { 
      name: 'spath', 
      label: 'Spath' 
    },
    { 
      name: 'placementtype_hl', 
      label: 'Placementtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'idplacementtype', 
      type: 'text',
      decorateWith: 'placementtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname', 'placementtype_hl', 'idplacementtype'],
  extraColumns: ['id', 'idplacementtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view_print',
        label: 'view_print',
        permission: 'fi.view_print',
        onClick: (row) => console.log('view_print:', row.id),
      },
      {
        id: 'view_group_contract',
        label: 'view_group_contract',
        permission: 'fi.view_group_contract',
        onClick: (row) => console.log('view_group_contract:', row.id),
      },
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      },
      {
        id: 'add_child',
        label: 'add_child',
        permission: 'fi.add_child',
        onClick: (row) => console.log('add_child:', row.id),
      }
    ],
  },
};


/**
 * PrtPlacementType List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\placement_type_list.html
 */
export const prtPlacementTypeListConfig: GridSchema<PrtPlacementType> = {
  name: 'placement_type_list',
  queryPath: 'prt/placement_type_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtProperty List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\property_list.html
 */
export const prtPropertyListConfig: GridSchema<PrtProperty> = {
  name: 'property_list',
  queryPath: 'prt/property_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    },
    { 
      name: 'sshortname', 
      label: 'Sshortname' 
    },
    { 
      name: 'sfactorynum', 
      label: 'Sfactorynum' 
    },
    { 
      name: 'propertytype_hl', 
      label: 'Propertytype Hl' 
    },
    { 
      name: 'idtakingtype_hl', 
      label: 'Idtakingtype Hl' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    },
    { 
      name: 'sshortname', 
      type: 'text' 
    },
    { 
      name: 'sfactorynum', 
      type: 'text' 
    },
    { 
      name: 'idpropertytype', 
      type: 'text',
      decorateWith: 'propertytype_hl' 
    },
    { 
      name: 'idtakingtype', 
      type: 'text',
      decorateWith: 'idtakingtype_hl' 
    }
  ],
  searchFields: ['scode', 'sname', 'sshortname'],
  requiredFields: ['id', 'scode', 'sname', 'sshortname', 'sfactorynum', 'propertytype_hl', 'idpropertytype', 'idtakingtype', 'idtakingtype_hl'],
  extraColumns: ['id', 'idpropertytype', 'idtakingtype'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
    row: [
      {
        id: 'view_print',
        label: 'view_print',
        permission: 'fi.view_print',
        onClick: (row) => console.log('view_print:', row.id),
      },
      {
        id: 'print',
        label: 'print',
        permission: 'fi.print',
        onClick: (row) => console.log('print:', row.id),
      }
    ],
  },
};


/**
 * PrtPropertyType List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\property_type_list.html
 */
export const prtPropertyTypeListConfig: GridSchema<PrtPropertyType> = {
  name: 'property_type_list',
  queryPath: 'prt/property_type_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtRespPerson List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\resp_person_list.html
 */
export const prtRespPersonListConfig: GridSchema<PrtRespPerson> = {
  name: 'resp_person_list',
  queryPath: 'prt/resp_person_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


/**
 * PrtStateaccountancy List Configuration
 * Generated from: D:\NewVersionCarsale\carsale\page\form\prt\stateaccountancy_list.html
 */
export const prtStateaccountancyListConfig: GridSchema<PrtStateaccountancy> = {
  name: 'stateaccountancy_list',
  queryPath: 'prt/stateaccountancy_list&table',
  columns: [
    { 
      name: 'scode', 
      label: 'Scode' 
    },
    { 
      name: 'sname', 
      label: 'Sname' 
    }
  ],
  filters: [
    { 
      name: 'id', 
      type: 'equal' 
    },
    { 
      name: 'scode', 
      type: 'text' 
    },
    { 
      name: 'sname', 
      type: 'text' 
    }
  ],
  searchFields: ['scode', 'sname'],
  requiredFields: ['id', 'scode', 'sname'],
  extraColumns: ['id'],
  defaultSort: ['name'],
  defaultLimit: 20,
  selectable: 'multi',
  onDblClick: 'edit',
  sticky: true,
  getRowId: (row) => row.id,
  actions: {
    add: {
      label: 'Добавить',
      permission: 'fi.add',
    },
    edit: {
      label: 'Редактировать',
      permission: 'fi.edit',
    },
    delete: {
      label: 'Удалить',
      permission: 'fi.delete',
      confirm: true,
    },
  },
};


// ============================================================================
// Registry
// ============================================================================

export const GENERATED_FORM_REGISTRY: Record<string, GridSchema<unknown>> = {
  'ap/action_list': apActionListConfig as GridSchema<unknown>,
  'ap/activity_list': apActivityListConfig as GridSchema<unknown>,
  'ap/addoption_list': apAddoptionListConfig as GridSchema<unknown>,
  'ap/addoption_price_list': apAddoptionPriceListConfig as GridSchema<unknown>,
  'ap/addoption_rule_list': apAddoptionRuleListConfig as GridSchema<unknown>,
  'ap/addoption_set_list': apAddoptionSetListConfig as GridSchema<unknown>,
  'ap/agent_dealer_list': apAgentDealerListConfig as GridSchema<unknown>,
  'ap/agent_list': apAgentListConfig as GridSchema<unknown>,
  'ap/akcii_list': apAkciiListConfig as GridSchema<unknown>,
  'ap/allocation_list': apAllocationListConfig as GridSchema<unknown>,
  'ap/ap_hoztovari_list': apApHoztovariListConfig as GridSchema<unknown>,
  'ap/ap_officemebel_list': apApOfficemebelListConfig as GridSchema<unknown>,
  'ap/ap_officetech_list': apApOfficetechListConfig as GridSchema<unknown>,
  'ap/ap_ref_list': apApRefListConfig as GridSchema<unknown>,
  'ap/ap_stationery_list': apApStationeryListConfig as GridSchema<unknown>,
  'ap/bankdealer_list': apBankdealerListConfig as GridSchema<unknown>,
  'ap/bank_detail_list': apBankDetailListConfig as GridSchema<unknown>,
  'ap/bank_list': apBankListConfig as GridSchema<unknown>,
  'ap/cargo_customs_declaration_list': apCargoCustomsDeclarationListConfig as GridSchema<unknown>,
  'ap/catalog_list': apCatalogListConfig as GridSchema<unknown>,
  'ap/color_list': apColorListConfig as GridSchema<unknown>,
  'ap/dealer_action_list': apDealerActionListConfig as GridSchema<unknown>,
  'ap/dealer_list': apDealerListConfig as GridSchema<unknown>,
  'ap/dealer_plans_list': apDealerPlansListConfig as GridSchema<unknown>,
  'ap/dealer_user_list': apDealerUserListConfig as GridSchema<unknown>,
  'ap/directordealer_list': apDirectordealerListConfig as GridSchema<unknown>,
  'ap/director_list': apDirectorListConfig as GridSchema<unknown>,
  'ap/distribution_list': apDistributionListConfig as GridSchema<unknown>,
  'ap/dop_dog_list': apDopDogListConfig as GridSchema<unknown>,
  'ap/filial_list': apFilialListConfig as GridSchema<unknown>,
  'ap/gepix_list': apGepixListConfig as GridSchema<unknown>,
  'ap/history_services_list': apHistoryServicesListConfig as GridSchema<unknown>,
  'ap/intetior_color_list': apIntetiorColorListConfig as GridSchema<unknown>,
  'ap/invoice_list': apInvoiceListConfig as GridSchema<unknown>,
  'ap/kpi3_list': apKpi3ListConfig as GridSchema<unknown>,
  'ap/kpicrm_list': apKpicrmListConfig as GridSchema<unknown>,
  'ap/kpiservice_list': apKpiserviceListConfig as GridSchema<unknown>,
  'ap/kpi_list': apKpiListConfig as GridSchema<unknown>,
  'ap/lead_source_list': apLeadSourceListConfig as GridSchema<unknown>,
  'ap/lead_status_list': apLeadStatusListConfig as GridSchema<unknown>,
  'ap/legal_client_list': apLegalClientListConfig as GridSchema<unknown>,
  'ap/lizing_client_list': apLizingClientListConfig as GridSchema<unknown>,
  'ap/location_list': apLocationListConfig as GridSchema<unknown>,
  'ap/log_list': apLogListConfig as GridSchema<unknown>,
  'ap/message_list': apMessageListConfig as GridSchema<unknown>,
  'ap/message_sent_list': apMessageSentListConfig as GridSchema<unknown>,
  'ap/model_color_list': apModelColorListConfig as GridSchema<unknown>,
  'ap/model_dealers_list': apModelDealersListConfig as GridSchema<unknown>,
  'ap/model_list': apModelListConfig as GridSchema<unknown>,
  'ap/modification_color_list': apModificationColorListConfig as GridSchema<unknown>,
  'ap/modification_list': apModificationListConfig as GridSchema<unknown>,
  'ap/modification_option_set_list': apModificationOptionSetListConfig as GridSchema<unknown>,
  'ap/modification_price_list': apModificationPriceListConfig as GridSchema<unknown>,
  'ap/modif_bank_detail_list': apModifBankDetailListConfig as GridSchema<unknown>,
  'ap/movement_dd_det_list': apMovementDdDetListConfig as GridSchema<unknown>,
  'ap/movement_dd_list': apMovementDdListConfig as GridSchema<unknown>,
  'ap/movement_dw_det_list': apMovementDwDetListConfig as GridSchema<unknown>,
  'ap/movement_dw_list': apMovementDwListConfig as GridSchema<unknown>,
  'ap/movement_wd_det_list': apMovementWdDetListConfig as GridSchema<unknown>,
  'ap/movement_wd_list': apMovementWdListConfig as GridSchema<unknown>,
  'ap/movement_ww_det_list': apMovementWwDetListConfig as GridSchema<unknown>,
  'ap/movement_ww_list': apMovementWwListConfig as GridSchema<unknown>,
  'ap/natural_client_list': apNaturalClientListConfig as GridSchema<unknown>,
  'ap/news_list': apNewsListConfig as GridSchema<unknown>,
  'ap/option_list': apOptionListConfig as GridSchema<unknown>,
  'ap/option_set_list': apOptionSetListConfig as GridSchema<unknown>,
  'ap/order_group_list': apOrderGroupListConfig as GridSchema<unknown>,
  'ap/order_his_list': apOrderHisListConfig as GridSchema<unknown>,
  'ap/order_payment_list': apOrderPaymentListConfig as GridSchema<unknown>,
  'ap/order_rate_list': apOrderRateListConfig as GridSchema<unknown>,
  'ap/payment_edit_list': apPaymentEditListConfig as GridSchema<unknown>,
  'ap/producing_plan_list': apProducingPlanListConfig as GridSchema<unknown>,
  'ap/rack_directory_list': apRackDirectoryListConfig as GridSchema<unknown>,
  'ap/responsible_directory_list': apResponsibleDirectoryListConfig as GridSchema<unknown>,
  'ap/sayt_list': apSaytListConfig as GridSchema<unknown>,
  'ap/service_director_list': apServiceDirectorListConfig as GridSchema<unknown>,
  'ap/service_mileage_list': apServiceMileageListConfig as GridSchema<unknown>,
  'ap/service_source_list': apServiceSourceListConfig as GridSchema<unknown>,
  'ap/service_status_list': apServiceStatusListConfig as GridSchema<unknown>,
  'ap/shipment_type_list': apShipmentTypeListConfig as GridSchema<unknown>,
  'ap/slayder_list': apSlayderListConfig as GridSchema<unknown>,
  'ap/soap_sap_list': apSoapSapListConfig as GridSchema<unknown>,
  'ap/spare_list': apSpareListConfig as GridSchema<unknown>,
  'ap/stock_list': apStockListConfig as GridSchema<unknown>,
  'ap/store_directory_list': apStoreDirectoryListConfig as GridSchema<unknown>,
  'ap/straxovka_list': apStraxovkaListConfig as GridSchema<unknown>,
  'ap/testdrive_list': apTestdriveListConfig as GridSchema<unknown>,
  'ap/tmc_agreement_list': apTmcAgreementListConfig as GridSchema<unknown>,
  'ap/tmc_client_list': apTmcClientListConfig as GridSchema<unknown>,
  'ap/tmc_cmr_list': apTmcCmrListConfig as GridSchema<unknown>,
  'ap/tmc_color_list': apTmcColorListConfig as GridSchema<unknown>,
  'ap/tmc_comming_list': apTmcCommingListConfig as GridSchema<unknown>,
  'ap/tmc_contract_list': apTmcContractListConfig as GridSchema<unknown>,
  'ap/tmc_dealer_list': apTmcDealerListConfig as GridSchema<unknown>,
  'ap/tmc_dealer_user_list': apTmcDealerUserListConfig as GridSchema<unknown>,
  'ap/tmc_directory_list': apTmcDirectoryListConfig as GridSchema<unknown>,
  'ap/tmc_gtd_list': apTmcGtdListConfig as GridSchema<unknown>,
  'ap/tmc_invoice_list': apTmcInvoiceListConfig as GridSchema<unknown>,
  'ap/tmc_invoice_reg_list': apTmcInvoiceRegListConfig as GridSchema<unknown>,
  'ap/tmc_kpiservice_list': apTmcKpiserviceListConfig as GridSchema<unknown>,
  'ap/tmc_list_list': apTmcListListConfig as GridSchema<unknown>,
  'ap/tmc_mark_list': apTmcMarkListConfig as GridSchema<unknown>,
  'ap/tmc_masters_list': apTmcMastersListConfig as GridSchema<unknown>,
  'ap/tmc_model_list': apTmcModelListConfig as GridSchema<unknown>,
  'ap/tmc_modification_color_list': apTmcModificationColorListConfig as GridSchema<unknown>,
  'ap/tmc_modification_list': apTmcModificationListConfig as GridSchema<unknown>,
  'ap/tmc_moving_dd_list': apTmcMovingDdListConfig as GridSchema<unknown>,
  'ap/tmc_moving_ds_list': apTmcMovingDsListConfig as GridSchema<unknown>,
  'ap/tmc_moving_list': apTmcMovingListConfig as GridSchema<unknown>,
  'ap/tmc_moving_sd_list': apTmcMovingSdListConfig as GridSchema<unknown>,
  'ap/tmc_orders_list': apTmcOrdersListConfig as GridSchema<unknown>,
  'ap/tmc_parts_list': apTmcPartsListConfig as GridSchema<unknown>,
  'ap/tmc_part_list': apTmcPartListConfig as GridSchema<unknown>,
  'ap/tmc_promotion_list': apTmcPromotionListConfig as GridSchema<unknown>,
  'ap/tmc_requests_list': apTmcRequestsListConfig as GridSchema<unknown>,
  'ap/tmc_returned_list': apTmcReturnedListConfig as GridSchema<unknown>,
  'ap/tmc_service_mileage_list': apTmcServiceMileageListConfig as GridSchema<unknown>,
  'ap/tmc_service_source_list': apTmcServiceSourceListConfig as GridSchema<unknown>,
  'ap/tmc_service_status_list': apTmcServiceStatusListConfig as GridSchema<unknown>,
  'ap/tmc_status_list': apTmcStatusListConfig as GridSchema<unknown>,
  'ap/tmc_store_list': apTmcStoreListConfig as GridSchema<unknown>,
  'ap/tmc_type_list': apTmcTypeListConfig as GridSchema<unknown>,
  'ap/tmc_user_dealer_list': apTmcUserDealerListConfig as GridSchema<unknown>,
  'ap/tmc_write_off_list': apTmcWriteOffListConfig as GridSchema<unknown>,
  'ap/user_dealer_list': apUserDealerListConfig as GridSchema<unknown>,
  'ap/user_list': apUserListConfig as GridSchema<unknown>,
  'ap/user_model_list': apUserModelListConfig as GridSchema<unknown>,
  'ap/user_store_list': apUserStoreListConfig as GridSchema<unknown>,
  'ap/user_warehouse_list': apUserWarehouseListConfig as GridSchema<unknown>,
  'ap/warehouse_list': apWarehouseListConfig as GridSchema<unknown>,
  'ap/wholesale_list': apWholesaleListConfig as GridSchema<unknown>,
  'ap/z_order_list': apZOrderListConfig as GridSchema<unknown>,
  'ma/audit_list': maAuditListConfig as GridSchema<unknown>,
  'dev/form_list': devFormListConfig as GridSchema<unknown>,
  'dev/menu_list': devMenuListConfig as GridSchema<unknown>,
  'dev/path_list': devPathListConfig as GridSchema<unknown>,
  'dev/project_list': devProjectListConfig as GridSchema<unknown>,
  'dev/release_form_list': devReleaseFormListConfig as GridSchema<unknown>,
  'dev/route_list': devRouteListConfig as GridSchema<unknown>,
  'dev/translate_zpackage_list': devTranslateZpackageListConfig as GridSchema<unknown>,
  'md/filial_list': mdFilialListConfig as GridSchema<unknown>,
  'md/filial_user_list': mdFilialUserListConfig as GridSchema<unknown>,
  'md/region_list': mdRegionListConfig as GridSchema<unknown>,
  'md/role_form_list': mdRoleFormListConfig as GridSchema<unknown>,
  'md/role_list': mdRoleListConfig as GridSchema<unknown>,
  'md/role_user_list': mdRoleUserListConfig as GridSchema<unknown>,
  'md/user_form_list': mdUserFormListConfig as GridSchema<unknown>,
  'md/user_list': mdUserListConfig as GridSchema<unknown>,
  'md/user_token_list': mdUserTokenListConfig as GridSchema<unknown>,
  'ms/notification_list': msNotificationListConfig as GridSchema<unknown>,
  'ms/task_group_list': msTaskGroupListConfig as GridSchema<unknown>,
  'ms/task_manager_list': msTaskManagerListConfig as GridSchema<unknown>,
  'ms/task_person_list': msTaskPersonListConfig as GridSchema<unknown>,
  'ms/task_type_list': msTaskTypeListConfig as GridSchema<unknown>,
  'ms/task_user_list': msTaskUserListConfig as GridSchema<unknown>,
  'prt/doc_in_list': prtDocInListConfig as GridSchema<unknown>,
  'prt/doc_list': prtDocListConfig as GridSchema<unknown>,
  'prt/doc_move_list': prtDocMoveListConfig as GridSchema<unknown>,
  'prt/doc_out_list': prtDocOutListConfig as GridSchema<unknown>,
  'prt/obj_list': prtObjListConfig as GridSchema<unknown>,
  'prt/operation_type_list': prtOperationTypeListConfig as GridSchema<unknown>,
  'prt/placement_list': prtPlacementListConfig as GridSchema<unknown>,
  'prt/placement_type_list': prtPlacementTypeListConfig as GridSchema<unknown>,
  'prt/property_list': prtPropertyListConfig as GridSchema<unknown>,
  'prt/property_type_list': prtPropertyTypeListConfig as GridSchema<unknown>,
  'prt/resp_person_list': prtRespPersonListConfig as GridSchema<unknown>,
  'prt/stateaccountancy_list': prtStateaccountancyListConfig as GridSchema<unknown>,
};
