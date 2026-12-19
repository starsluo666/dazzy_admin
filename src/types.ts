export interface CouponIssueBatch {
  public_id: string
  status: 'preview' | 'queued' | 'running' | 'partial' | 'completed'
  template: { name: string; face_amount: number; min_order_amount: number; valid_days: number; description: string }
  total: number
  total_face_amount: number
  pending: number
  issued: number
  failed: number
  skipped: number
  created_at: string
  confirmed_at: string | null
  finished_at: string | null
  preview_expires_at: string
}

export interface ProviderCommissionOverview {
  tiers: CommissionTier[]
  tiers_source: 'provider' | 'platform'
  period_source: 'provider' | 'platform'
  provider_bonus_configured_rate: string
  provider_bonus_turnover_amount: number
  provider_bonus_period: 'month' | 'quarter' | 'year' | 'never'
  provider_bonus_period_start: string | null
  provider_bonus_snapshot_at: string
  current_tier_index: number | null
  next_tier_remaining_amount: number | null
  categories: Array<{ category_id: number; category_name: string; base_provider_rate: string; provider_bonus_rate: string; provider_rate: string; platform_commission_rate: string }>
}

export interface AdminMe {
  user: { nickname: string; phone: string; avatar_url?: string }
  organization: { id?: number; name: string } | null
  role_name: string
  permissions: string[]
  data_scope: string
  city_codes: string[]
}

export type AdminPage = 'content_reviews' | 'finance_recovery' | 'reconciliation' | 'manual_refunds' | 'provider_invites' | 'coupon_campaigns' | 'dashboard' | 'users' | 'providers' | 'provider_reviews' | 'services' | 'assets' | 'platform_settings' | 'receiving_settings' | 'provider_rules' | 'provider_training' | 'activities' | 'activity_categories' | 'activity_reports' | 'orders' | 'after_sales' | 'settlements' | 'finance_alerts' | 'activity_finance' | 'wallets' | 'support_cases' | 'coupons' | 'coupon_records' | 'newcomer_gift' | 'invitation_rules' | 'invitation_records' | 'system' | 'tasks' | 'audit_logs'

export interface CouponCampaignRule {
  name: string; face_amount: number; min_order_amount: number; valid_days: number; description: string
}
export interface CouponCampaignInput {
  name: string; banner_id: string; template_public_id: string; starts_at: string; ends_at: string
  stock: number; sort_order: number; revision?: number
}
export interface AdminCouponCampaign extends CouponCampaignInput {
  public_id: string; banner_url: string; status: 'draft' | 'published' | 'offline'
  state: string; coupon: CouponCampaignRule; issued_count: number; remaining_count: number; used_count: number
  published_at: string | null; revision: number; updated_at: string
}
export interface CouponCampaignClaim {
  user_public_id: string; nickname: string; phone_masked: string; claimed_at: string
  coupon: { public_id: string; status: string; expires_at: string }
}

export interface TrainingCurriculum {
  title: string
  pass_score: number
  lessons: Array<{ id: string; title: string; content: string }>
  questions: Array<{ id: string; title: string; options: string[]; correct_index: number; explanation: string }>
}
export interface ProviderTrainingSetting {
  revision: number
  draft: TrainingCurriculum
  published: { version_id: number; title: string; published_at: string; lesson_count: number; question_count: number; pass_score: number } | null
}

export interface ReceivingWithdrawalForm {
  cash_type: '' | 'T1' | 'D1'
  out_fee_acct_type: '' | '01' | '02' | '05'
  fix_amt: string | null
  fee_rate: string | null
  weekday_fix_amt: string | null
  weekday_fee_rate: string | null
}

export interface ReceivingWithdrawalSetting {
  form: ReceivingWithdrawalForm
  source: 'admin' | 'environment' | 'unconfigured'
  revision: number
  updated_at: string | null
  updated_by: string | null
  checks: Array<{ key: string; label: string; ok: boolean; message: string }>
  onboarding_ready: boolean
  withdrawal_enabled: boolean
}

export interface ReceivingWithdrawalMutation extends ReceivingWithdrawalForm {
  revision: number
  confirmed: boolean
  reason: string
}

export interface RechargeDiscountTier {
  min_quantity: number
  discount_rate_bps: number
}

export interface RechargeCampaign {
  is_enabled: boolean
  unit_face_amount: number
  max_quantity_per_order: number
  rules_text: string
  tiers: RechargeDiscountTier[]
  updated_at: string
}

export interface AdminWallet {
  user_public_id: string
  nickname: string
  phone: string
  available_balance: number
  frozen_balance: number
  total_balance: number
  updated_at: string
}

export interface AdminRechargeOrder {
  discount_usage?: 'consumption' | 'recharge'
  discount_rate_bps?: number
  order_no: string
  nickname: string
  phone: string
  quantity: number
  credited_amount: number
  discount_amount: number
  payable_amount: number
  status: 'pending_payment' | 'paid' | 'closed'
  status_label: string
  paid_at: string | null
  created_at: string
}

export type AdminRoleDataScope = 'all' | 'organization' | 'city'

export interface AdminOrganization {
  id: number
  name: string
  code: string
  organization_type: 'platform' | 'regional_agent' | 'city_agent'
  organization_type_label: string
  city_codes: string[]
  status: 'active' | 'disabled'
  status_label: string
}

export interface AdminPermissionGroup {
  key: string
  label: string
  permissions: Array<{ code: string; label: string }>
}

export interface AdminRole {
  id: number
  organization: number | null
  organization_name: string | null
  name: string
  code: string
  permissions: string[]
  data_scope: AdminRoleDataScope
  data_scope_label: string
  is_system: boolean
  member_count: number
  created_at: string
  updated_at: string
}

export interface AdminOrganizationMember {
  id: number
  user: number
  user_public_id: string
  user_name: string
  phone: string
  account_status: string
  organization: number
  organization_name: string
  role: number
  role_name: string
  role_code: string
  data_scope: AdminRoleDataScope
  data_scope_label: string
  is_system_role: boolean
  city_codes: string[]
  is_active: boolean
  is_self: boolean
  created_at: string
  updated_at: string
}

export interface ProviderOrderingSetting { location_report_interval_seconds: number; location_timeout_minutes: number; max_location_accuracy_m: number; acceptance_timeout_minutes: number; updated_at: string }

export interface PlatformOperationSetting {
  provider_cancellation_enabled: boolean
  provider_cancellation_config: { transit_minutes?: number; transit_early_amount?: number; transit_late_amount?: number; wait_minutes?: number; no_show_amount?: number; arrived_penalty_percent?: number }
  support_refund_single_limit: number
  support_refund_daily_limit: number
  discovery_cities: Array<{ city_code: string; city_name: string }>
  customer_service_phone: string
  provider_order_payment_timeout_minutes: number
  provider_order_renewal_travel_minutes: number
  provider_order_confirmation_timeout_days: number
  provider_order_early_tolerance_minutes: number
  provider_order_late_tolerance_minutes: number
  provider_order_departure_grace_minutes: number
  provider_order_no_departure_credit_penalty: number
  provider_order_review_timeout_days: number
  provider_order_settlement_freeze_days: number
  provider_commission_reset_period: 'month' | 'quarter' | 'year' | 'never'
  provider_commission_tiers: CommissionTier[]
  report_coupon_amount: number
  report_coupon_min_order_amount: number
  report_coupon_valid_days: number
  activity_payment_timeout_minutes: number
  activity_service_fee_rate: number
  activity_min_capacity: number
  activity_max_capacity: number
  activity_min_aa_principal_amount: number
  activity_max_aa_principal_amount: number
  default_activity_cover_id: string | null
  default_activity_cover_url: string | null
  activity_minimum_advance_hours: number
  activity_maximum_advance_days: number
  activity_settlement_confirmation_hours: number
  activity_settlement_risk_freeze_days: number
  updated_at: string
}

export interface AdminAuditLog {
  id: number
  actor_name: string
  organization_name: string | null
  action: string
  target_type: string
  target_id: string
  before: Record<string, unknown>
  after: Record<string, unknown>
  ip_address: string | null
  created_at: string
}

export type ScheduledTaskType =
  | 'provider_order_payment_expiry'
  | 'provider_acceptance_timeout'
  | 'provider_departure_reminder'
  | 'provider_departure_timeout'
  | 'provider_start_timeout'
  | 'provider_completion_timeout'
  | 'provider_rejection_support_timeout'
  | 'provider_order_confirmation_timeout'
  | 'provider_order_review_timeout'
  | 'provider_order_settlement'
  | 'provider_order_refund'
  | 'activity_publish_payment_expiry'
  | 'activity_participation_payment_expiry'
  | 'activity_participation_refund'
  | 'activity_formation_deadline'
  | 'activity_start'
  | 'activity_completion'
  | 'activity_settlement'
export type ScheduledTaskStatus = 'pending' | 'running' | 'succeeded' | 'failed' | 'cancelled'

export interface AdminScheduledTask {
  public_id: string
  task_type: ScheduledTaskType
  task_type_label: string
  business_type: string
  business_key: string
  status: ScheduledTaskStatus
  status_label: string
  scheduled_at: string
  available_at: string
  attempt_count: number
  max_attempts: number
  started_at: string | null
  finished_at: string | null
  last_error: string
  payload: Record<string, unknown>
  result: Record<string, unknown>
  created_at: string
  updated_at: string
}

export interface ScheduledTaskSummary {
  total: number
  pending: number
  running: number
  succeeded_today: number
  failed: number
  overdue: number
}

export type ActivityStatus = 'draft' | 'pending_review' | 'rejected' | 'recruiting' | 'formed' | 'in_progress' | 'completed' | 'cancelled' | 'failed_to_form'

export interface AdminActivityPublishOrder {
  order_no: string
  status: 'pending_payment' | 'paid' | 'cancelled' | 'partially_refunded' | 'refunded'
  status_label: string
  aa_principal_amount: number
  platform_service_fee_amount: number
  payable_amount: number
  pricing_snapshot: Record<string, unknown>
  paid_at: string | null
}

export interface AdminActivityRefundRecord {
  refund_no: string
  refund_type: 'review_rejection' | 'admin_cancellation' | 'organizer_cancellation' | 'failed_to_form'
  refund_type_label: string
  status: 'simulated_refunded'
  status_label: string
  principal_amount: number
  service_fee_amount: number
  refund_amount: number
  retained_principal_amount: number
  retained_service_fee_amount: number
  retained_principal_destination: string
  beneficiary_name: string
  reason: string
  operator_name: string | null
  refunded_at: string
}

export interface AdminActivityParticipant {
  public_id: string
  nickname: string
  phone_masked: string
  status: 'pending_payment' | 'active' | 'cancelled' | 'expired'
  status_label: string
  joined_at: string | null
  cancelled_at: string | null
  payment_expires_at?: string | null
  payable_amount?: number
  payment_orders?: Array<{
    order_no: string
    status: ActivityParticipationPaymentStatus
    status_label: string
    channel: ActivityPaymentChannel
    channel_label: string
    payable_amount: number
    expires_at: string
    paid_at: string | null
  }>
  refund_orders?: ActivityParticipationRefundSummary[]
  after_sales_cases?: Array<{
    case_no: string
    status: ActivityAfterSalesStatus
    status_label: string
    reason_label: string
  }>
}

export type ActivityPaymentChannel = 'mock_wechat' | 'mock_alipay' | 'wechat' | 'alipay'
export type ActivityParticipationPaymentStatus = 'pending_payment' | 'paid' | 'closed' | 'partially_refunded' | 'refunded'
export type ActivityParticipationRefundStatus = 'pending' | 'processing' | 'succeeded' | 'failed'
export type ActivityAfterSalesStatus = 'pending' | 'processing' | 'approved' | 'rejected'
export type ActivitySettlementStatus = 'confirming' | 'risk_frozen' | 'dispute_frozen' | 'settled'

export interface ActivityParticipationRefundSummary {
  refund_no: string
  refund_type: string
  refund_type_label: string
  status: ActivityParticipationRefundStatus
  status_label: string
  principal_refund_amount: number
  service_fee_refund_amount: number
  refund_amount: number
  retained_principal_amount: number
  retained_service_fee_amount: number
  retained_principal_destination: 'none' | 'organizer' | 'platform'
  retained_principal_destination_label?: string
  reason: string
  failure_reason: string
  requested_at: string
  refunded_at: string | null
}

export interface AdminActivityParticipationPayment {
  order_no: string
  activity_id: number
  activity_title: string
  city_code: string
  city_name: string
  payer_name: string
  payer_phone_masked: string
  aa_principal_amount: number
  platform_service_fee_amount: number
  payable_amount: number
  channel: ActivityPaymentChannel
  channel_label: string
  status: ActivityParticipationPaymentStatus
  status_label: string
  gateway_trade_no: string
  expires_at: string
  paid_at: string | null
  closed_at: string | null
  created_at: string
  updated_at: string
}

export interface AdminActivityParticipationRefund extends ActivityParticipationRefundSummary {
  payment_order_no: string
  activity_id: number
  activity_title: string
  city_code: string
  city_name: string
  beneficiary_name: string
  beneficiary_phone_masked: string
  operator_name: string | null
  created_at: string
  updated_at: string
}

export interface AdminActivityAfterSales {
  payment_order_no?: string
  requires_supervisor?: boolean
  escalation_reason?: string
  created_by_operator_name?: string | null
  case_no: string
  activity_id: number
  activity_title: string
  city_code: string
  city_name: string
  applicant_name: string
  applicant_phone_masked: string
  reason: string
  reason_label: string
  description: string
  evidence_count: number
  status: ActivityAfterSalesStatus
  status_label: string
  requested_principal_amount: number
  requested_service_fee_amount: number
  requested_amount: number
  approved_principal_amount: number | null
  approved_service_fee_amount: number | null
  approved_amount: number | null
  result_note: string
  reviewed_by_name: string | null
  reviewed_at: string | null
  refund_order: ActivityParticipationRefundSummary | null
  created_at: string
  updated_at: string
}

export interface AdminActivityFinanceSummary {
  paid_count: number
  pending_payment_count: number
  refund_count: number
  refunded_amount: number
  open_after_sales_count: number
  confirming_settlement_count: number
  frozen_settlement_count: number
  disputed_settlement_count: number
  settled_count: number
  settled_amount: number
}

export interface AdminActivitySettlement {
  settlement_no: string
  activity_id: number
  activity_title: string
  city_code: string
  city_name: string
  beneficiary_name: string
  beneficiary_phone_masked: string
  status: ActivitySettlementStatus
  status_label: string
  organizer_principal_amount: number
  participant_principal_amount: number
  retained_participant_principal_amount: number
  settlement_amount: number
  platform_service_fee_amount: number
  available_balance_amount: number
  confirmation_started_at: string
  confirmation_deadline: string
  risk_frozen_at: string | null
  freeze_until: string
  dispute_source: '' | 'after_sales' | 'admin'
  dispute_source_label: string
  dispute_reason: string
  calculation_snapshot: Record<string, unknown>
  settled_at: string | null
  created_at: string
  updated_at: string
}

export interface AdminActivity {
  id: number
  title: string
  status: ActivityStatus
  status_label: string
  category_name: string
  category_slug: string
  tags: Array<{ name: string; slug: string }>
  organizer_public_id: string
  organizer_name: string
  organizer_phone_masked: string
  organizer_account_status: AccountStatus
  organizer_account_status_label: string
  cover_url: string | null
  city_code: string
  city_name: string
  starts_at: string
  ends_at: string
  formation_deadline: string
  meeting_place_name: string
  meeting_address: string
  source_longitude: string | number
  source_latitude: string | number
  capacity: number
  min_participants: number
  participant_count: number
  description: string
  participation_rules: string
  aa_principal_amount: number
  refund_template_version: string
  refund_rule_snapshot: Record<string, unknown>
  publish_order: AdminActivityPublishOrder | null
  published_at: string | null
  reviewed_by_name: string | null
  reviewed_at: string | null
  rejection_reason: string
  cancellation_reason: string
  cancelled_by_name: string | null
  cancelled_at: string | null
  refund_records: AdminActivityRefundRecord[]
  report_count: number
  settlement?: AdminActivitySettlement | null
  participants: AdminActivityParticipant[]
  created_at: string
  updated_at: string
}

export interface AdminActivitySummary {
  total: number
  pending_review: number
  active: number
  ended: number
}

export interface AdminActivityCategory {
  id: number
  name: string
  slug: string
  icon_object_key: string
  icon_asset_id: string | null
  icon_url: string | null
  city_codes: string[]
  min_capacity: number
  max_capacity: number
  min_aa_principal_amount: number
  max_aa_principal_amount: number
  content_guidance: string
  sort_order: number
  is_active: boolean
  activity_count: number
  active_activity_count: number
  created_at: string
  updated_at: string
}

export interface AdminActivityCategorySummary {
  total: number
  active: number
  inactive: number
  active_activities: number
}

export interface AdminActivityCategoryMutation {
  name: string
  slug: string
  icon_asset_id: string | null
  city_codes: string[]
  min_capacity: number
  max_capacity: number
  min_aa_principal_amount: number
  max_aa_principal_amount: number
  content_guidance: string
  sort_order: number
  is_active: boolean
}

export type ActivityReportStatus = 'pending' | 'processing' | 'resolved' | 'rejected'

export interface AdminActivityReport {
  case_no: string
  activity_id: number
  activity_title: string
  activity_status: ActivityStatus
  city_code: string
  city_name: string
  organizer_name: string
  reporter_name: string
  reporter_phone_masked: string
  reason: string
  reason_label: string
  description: string
  status: ActivityReportStatus
  status_label: string
  result_note: string
  reviewed_by_name: string | null
  reviewed_at: string | null
  created_at: string
  updated_at: string
}

export interface AdminActivityReportSummary {
  total: number
  pending: number
  processing: number
  resolved: number
}

export interface AdminServiceCategory {
  id: number
  name: string
  slug: string
  icon_object_key: string
  icon_asset_id: string | null
  icon_url: string | null
  city_codes: string[]
  sort_order: number
  is_active: boolean
  platform_commission_rate: string
  hourly_min_price_amount: number
  hourly_max_price_amount: number
  per_session_min_price_amount: number
  per_session_max_price_amount: number
  service_count: number
  active_service_count: number
  provider_count: number
  created_at: string
  updated_at: string
}

export interface AdminServiceCategorySummary {
  total: number
  active: number
  inactive: number
  active_services: number
}

export interface AdminServiceCategoryMutation {
  name: string
  slug: string
  icon_asset_id: string | null
  city_codes: string[]
  sort_order: number
  is_active: boolean
  platform_commission_rate: number
  hourly_min_price_amount: number
  hourly_max_price_amount: number
  per_session_min_price_amount: number
  per_session_max_price_amount: number
}

export type ProviderApplicationStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'suspended'
export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected'
export type ProviderIdentityStatus = VerificationStatus
export type Gender = 'unspecified' | 'male' | 'female'
export type AccountStatus = 'active' | 'restricted' | 'suspended' | 'closure_pending' | 'closed'
export type UserRiskLevel = 'low' | 'medium' | 'high'

export interface AdminUserRiskFlag {
  level: UserRiskLevel
  level_label: string
  reason: string
  is_active: boolean
  marked_by_name: string
  marked_at: string
  cleared_by_name: string | null
  cleared_at: string | null
  updated_at: string
}

export interface AdminUserRecentOrder {
  order_no: string
  service_name: string
  provider_name: string
  status: ProviderOrderStatus
  status_label: string
  payable_amount: number
  created_at: string
}

export interface AdminUserRecentActivity {
  id: number
  title: string
  status: string
  status_label: string
  starts_at: string
}

export interface AdminUserAddress {
  id: number
  name: string
  address: string
  city_name: string
  contact_name: string
  contact_gender: 'mr' | 'ms' | ''
  contact_gender_label: string
  contact_phone: string
  longitude: string | number
  latitude: string | number
  is_default: boolean
  updated_at: string
}

export interface AdminAssetReference {
  type: 'service_category' | 'activity_category' | 'default_avatar'
  id: number | string
  name: string
}

export interface AdminAsset {
  id: string
  name: string
  kind: 'icon' | 'image'
  object_key: string
  url: string
  content_type: string
  size_bytes: number | null
  status: 'active' | 'trash'
  uploaded_at: string | null
  reference_count: number
  references: AdminAssetReference[]
}

export interface CommissionTier {
  threshold_amount: number
  bonus_rate: string
}

export interface AdminCoupon {
  public_id: string
  template_public_id: string | null
  template_name: string
  user_public_id: string
  user_name: string
  user_phone_masked: string
  face_amount: number
  min_order_amount: number
  expires_at: string
  status: string
  source: string
  issued_by: string | null
  revoked_by: string | null
  revoked_at: string | null
  revoke_reason: string
  created_at: string
}

export interface AdminCouponTemplate {
  public_id: string
  name: string
  description: string
  face_amount: number
  min_order_amount: number
  valid_days: number
  is_active: boolean
  issued_count: number
  created_at: string
  updated_at: string
}

export interface AdminCouponTemplateMutation {
  name: string
  description: string
  face_amount: number
  min_order_amount: number
  valid_days: number
  is_active: boolean
}

export interface AdminCouponQuery {
  search?: string
  template_public_id?: string
  status?: '' | 'available' | 'reserved' | 'used' | 'expired' | 'revoked'
  source?: '' | 'manual' | 'report_reward' | 'customer_service' | 'newcomer_gift' | 'invite_registration' | 'invite_first_order'
  issued_by_search?: string
  created_from?: string
  created_to?: string
  page?: number
  page_size?: number
}

export interface GrowthCouponTemplate {
  public_id: string
  name: string
  description: string
  face_amount: number
  min_order_amount: number
  valid_days: number
  is_active: boolean
}

export interface GrowthCampaignConfig {
  newcomer_gift_enabled: boolean
  invitation_enabled: boolean
  newcomer_gift_templates: GrowthCouponTemplate[]
  registration_reward_template: GrowthCouponTemplate | null
  first_order_reward_template: GrowthCouponTemplate | null
  updated_at: string | null
}

export interface GrowthCampaignMutation {
  newcomer_gift_enabled?: boolean
  invitation_enabled?: boolean
  newcomer_gift_template_public_ids?: string[]
  registration_reward_template_public_id?: string | null
  first_order_reward_template_public_id?: string | null
}

export interface AdminInvitationRecord {
  public_id: string
  inviter_public_id: string
  inviter_name: string
  inviter_phone_masked: string
  invitee_public_id: string
  invitee_name: string
  invitee_phone_masked: string
  status: 'registered' | 'first_order_rewarded'
  registration_rewarded: boolean
  first_order_rewarded: boolean
  registered_at: string
  first_order_completed_at: string | null
  order_no: string
}

export interface AdminInvitationQuery {
  search?: string
  status?: '' | 'registered' | 'first_order_rewarded'
  page?: number
  page_size?: number
}

export interface AdminUserBrowsingRecord {
  id: number
  target_type: 'provider' | 'activity'
  target_type_label: string
  target_id: string
  title: string
  city_name: string
  view_count: number
  first_viewed_at: string
  last_viewed_at: string
}

export interface AdminUserReviewRecord {
  id: number
  order_no: string
  provider_name: string
  service_name: string
  rating: number
  content: string
  audit_status: 'pending' | 'approved' | 'rejected'
  audit_status_label: string
  is_visible: boolean
  created_at: string
}

export type UserRestrictedFunction = 'provider_order' | 'activity_publish' | 'review'

export interface UserFunctionRestriction {
  function: UserRestrictedFunction
  function_label: string
  reason: string
  restricted_at: string
  restricted_by_name: string
}

export interface AdminUser {
  public_id: string
  nickname: string
  phone_masked: string
  avatar_url: string | null
  gender: Gender
  gender_label: string
  birth_date: string | null
  account_status: AccountStatus
  account_status_label: string
  identity: 'user' | 'provider' | 'store'
  provider_status: ProviderApplicationStatus | null
  provider_status_label: string | null
  risk_flag: AdminUserRiskFlag | null
  function_restrictions?: UserFunctionRestriction[]
  order_count: number
  activity_count: number
  browsing_count: number
  review_count: number
  date_joined: string
  last_login: string | null
  recent_orders?: AdminUserRecentOrder[]
  recent_activities?: AdminUserRecentActivity[]
  addresses?: AdminUserAddress[]
  browsing_history?: AdminUserBrowsingRecord[]
  reviews?: AdminUserReviewRecord[]
}

export interface AdminUserSummary {
  total: number
  providers: number
  flagged: number
  suspended: number
}

export interface AdminInvitationUser {
  public_id: string
  nickname: string
  phone_masked: string
  invited_at: string
}

export interface AdminUserInvitations {
  inviter: AdminInvitationUser | null
  inviter_restricted: boolean
  items: Array<AdminInvitationUser & { order_count: number; latest_order_at: string | null }>
  summary: { invitee_count: number; ordering_user_count: number; order_count: number }
  pagination: { page: number; page_size: number; total: number }
  filters: { date_from: string | null; date_to: string | null; timezone: string }
  data_scope: 'all' | 'cities'
}

export interface ProviderApplication {
  id: number
  public_id: string
  nickname: string
  application_real_name: string
  phone: string
  gender: Gender
  birth_date: string | null
  status: ProviderApplicationStatus
  lifestyle_photo_url: string | null
  service_city_code: string
  service_city_name: string
  bio: string
  max_service_radius_km: number
  service_names: string[]
  allowed_categories: Array<{ id: number; name: string }>
  onboarding_status: 'incomplete' | 'pending_review' | 'approved' | 'rejected'
  onboarding_submitted_at: string | null
  submitted_at: string | null
  reviewed_at: string | null
  rejection_reason: string
}

export type ProviderChangeReviewKind = 'onboarding' | 'profile' | 'service'

export interface ProviderMedia { id: string; type: 'image' | 'video'; url: string }

export interface ProviderProfileRevisionReview {
  media: ProviderMedia[]
  id: number
  display_name: string
  bio: string
  lifestyle_photo_url: string | null
  service_city_code: string
  service_city_name: string
  max_service_radius_km: number
  status: string
  rejection_reason: string
  submitted_at: string
}

export interface ProviderServiceRevisionReview {
  id: number
  service_id: number | null
  action: 'create' | 'update' | 'reactivate'
  action_label: string
  category_id: number
  category_name: string
  billing_type: 'hourly' | 'per_session'
  billing_type_label: string
  price_amount: number
  min_price_amount: number
  max_price_amount: number
  estimated_duration_minutes: number | null
  description: string
  status: string
  rejection_reason: string
  submitted_at: string
}

export interface IdentityVerificationSummary {
  enabled: boolean
  required: boolean
  status: 'not_checked' | 'processing' | 'passed' | 'failed' | 'error'
  status_label: string
  message: string
  checked_at: string | null
  request_id: string
  result_code: string
  similarity: string | null
}

export interface ProviderChangeReview {
  id: number
  kind: ProviderChangeReviewKind
  provider_id: number
  provider_name: string
  application_real_name: string
  identity_real_name: string
  identity_name_matches: boolean
  phone: string
  service_city_name: string
  status: string
  submitted_at: string | null
  rejection_reason: string
  identity?: {
    status: string
    verification?: IdentityVerificationSummary
    number_masked: string
    front_photo_url: string | null
    back_photo_url: string | null
    face_photo_url: string | null
  }
  profile_revision: ProviderProfileRevisionReview | null
  service_revisions: ProviderServiceRevisionReview[]
}

export interface AdminProviderService {
  id: number
  category: string
  billing_type: 'hourly' | 'per_session'
  billing_type_label: string
  price_amount: number
  estimated_duration_minutes: number | null
  description: string
  is_active: boolean
}

export interface AdminProviderAvailability {
  weekday: number
  weekday_label: string
  starts_at: string
  ends_at: string
  is_active: boolean
}

export interface AdminProviderCreditAdjustment {
  id: number
  delta: number
  before_score: number
  after_score: number
  reason: string
  operator_name: string
  organization_name: string | null
  created_at: string
}

export interface AdminProviderRecentOrder {
  order_no: string
  customer_name: string
  service_name: string
  status: ProviderOrderStatus
  status_label: string
  payable_amount: number
  created_at: string
}

export interface AdminProvider {
  commission_overview?: ProviderCommissionOverview | null
  id: number
  public_id: string
  nickname: string
  phone_masked: string
  gender: Gender
  gender_label: string
  birth_date: string | null
  identity_status: ProviderIdentityStatus
  identity_status_label: string
  account_status: AccountStatus
  account_status_label: string
  status: ProviderApplicationStatus
  status_label: string
  bio: string
  lifestyle_photo_available: boolean
  media: ProviderMedia[]
  lifestyle_photo_url: string | null
  service_city_code: string
  service_city_name: string
  is_online: boolean
  has_live_location: boolean
  current_longitude: string | null
  current_latitude: string | null
  location_accuracy_m: string | null
  location_updated_at: string | null
  location_expires_at: string | null
  max_service_radius_km: number
  rating: string
  service_count: number
  commission_reset_period_override: '' | 'month' | 'quarter' | 'year' | 'never'
  commission_tiers_override: CommissionTier[] | null
  order_count: number
  credit_score: number
  is_accepting_orders: boolean
  admin_order_restricted: boolean
  admin_restriction_reason: string
  service_names: string[]
  services: AdminProviderService[]
  weekly_availability: AdminProviderAvailability[]
  credit_adjustments: AdminProviderCreditAdjustment[]
  recent_orders?: AdminProviderRecentOrder[]
  submitted_at: string | null
  reviewed_at: string | null
  rejection_reason: string
  application_real_name: string
  identity_real_name: string
  identity_number_masked: string
  identity_verification?: IdentityVerificationSummary | null
  identity_front_photo_url: string | null
  identity_back_photo_url: string | null
  identity_face_photo_url: string | null
  identity_submitted_at: string | null
  identity_reviewed_at: string | null
  identity_rejection_reason: string
  is_profile_complete: boolean
  receiving_account?: {
    materials_saved: boolean
    status_label: string
    channel_status: 'not_connected' | 'registering' | 'registered' | 'configuring' | 'pending' | 'active' | 'rejected' | 'attention'
    channel_notice: string
    audit_status: string
    card_status: string
    settlement_status: string
    cash_status: string
    automatic_settlement_disabled: boolean | null
    channel_checked_at: string | null
    bank_card_masked: string
    bank_name: string
    bank_province: string
    bank_city: string
    mobile_masked: string
    updated_at: string | null
  } | null
  created_at: string
  updated_at: string
}

export interface AdminProviderSummary {
  total: number
  accepting: number
  restricted: number
  suspended: number
  pending: number
}

export type ProviderOrderStatus =
  | 'terminated'
  | 'pending_payment'
  | 'pending_acceptance'
  | 'pending_support'
  | 'pending_service'
  | 'departed'
  | 'in_service'
  | 'pending_confirmation'
  | 'pending_review'
  | 'completed'
  | 'cancelled'
  | 'after_sales'
  | 'refunded'

export type FulfillmentStage = 'all' | 'active' | 'pending_confirmation' | 'ended'
export type FulfillmentAnomalyFilter =
  | 'all'
  | 'any'
  | 'missing_evidence'
  | 'timeline_gap'
  | 'confirmation_overdue'
  | 'support_contact_overdue'
  | 'fulfillment_review'
  | 'fulfillment_resolved'
  | 'legacy_overdue'
  | 'departure_timeout'
  | 'refund_failed'

export interface FulfillmentAnomaly {
  code: Exclude<FulfillmentAnomalyFilter, 'all' | 'any'>
  label: string
}

export interface ProviderOrderSupportNote {
  id: number
  author_name: string
  organization_name: string | null
  content: string
  created_at: string
}

export type AfterSalesCaseType = 'refund' | 'service_dispute' | 'provider_cancel' | 'other' | 'early_termination' | 'fulfillment_dispute'
export type AfterSalesCaseStatus = 'pending' | 'processing' | 'approved' | 'refunded' | 'rejected' | 'resolved'

export interface TerminationSummary {
  requested_by: 'customer' | 'provider'
  reported_ended_at: string
  service_started_at: string
  scheduled_ends_at: string
  refundable_components: { service: number; transport: number; other: number }
  finance_state: string
  finance_label: string
  decision?: {
    ended_at: string
    responsibility: 'provider' | 'customer' | 'both' | 'neither'
    responsibility_label: string
    component_refunds: { service: number; transport: number; other: number }
  }
}

export type ProviderPaymentStatus = 'pending_payment' | 'paid' | 'closed' | 'partially_refunded' | 'refunded'
export type ProviderRefundStatus = 'pending' | 'processing' | 'succeeded' | 'failed'
export type ProviderSettlementStatus = 'risk_frozen' | 'dispute_frozen' | 'settled' | 'cancelled'

export interface ProviderOrderPaymentRecord {
  payment_no: string
  order_no: string
  customer_name: string
  provider_name: string
  service_name: string
  city_code: string
  city_name: string
  channel: string
  channel_label: string
  status: ProviderPaymentStatus
  status_label: string
  service_fee_amount: number
  transport_fee_amount: number
  other_fee_amount: number
  discount_amount: number
  payable_amount: number
  gateway_trade_no: string
  expires_at: string
  paid_at: string | null
  closed_at: string | null
  created_at: string
  updated_at: string
}

export interface ProviderOrderRefundRecord {
  refund_no: string
  order_no: string
  payment_no: string
  customer_name: string
  provider_name: string
  service_name: string
  city_code: string
  city_name: string
  source_type: string
  source_type_label: string
  source_reference: string
  status: ProviderRefundStatus
  status_label: string
  service_fee_refund_amount: number
  transport_fee_refund_amount: number
  other_fee_refund_amount: number
  refund_amount: number
  gateway_refund_no: string
  reason: string
  operator_name: string | null
  requested_at: string
  refunded_at: string | null
  failure_reason: string
  created_at: string
  updated_at: string
}

export interface ProviderWalletSettlementPreparation {
  version: string
  status: 'not_required' | 'blocked' | 'awaiting_channel'
  status_label: string
  execution_enabled: false
  channel_funds_verified: false
  channel_transfer_amount: null
  channel_fee_amount: null
  wallet_remaining_amount: number | null
  external_remaining_amount: number | null
  traceable_wallet_amount: number | null
  untraced_wallet_amount: number | null
  provider_receivable_amount: number
  platform_gross_amount: number
  sources: Array<{
    recharge_no: string
    debited_amount: number
    restored_amount: number
    remaining_amount: number
    record_complete: boolean
    evidence_digest: string
  }>
  sources_truncated: boolean
  external_payment: {
    payment_no: string
    paid_amount: number | null
    refunded_amount: number | null
    remaining_amount: number | null
    delay_acct_flag: string
    record_complete: boolean
    evidence_digest: string
  } | null
  source_issues: Array<{ code: string; message: string }>
  business_blockers: Array<{ code: string; message: string }>
  pending_confirmations: string[]
}

export interface ProviderOrderSettlementPlan {
  plan_no: string
  status: 'waiting' | 'ready' | 'blocked' | 'cancelled'
  status_label: string
  funding_type: 'unknown' | 'external' | 'wallet' | 'mixed'
  funding_type_label: string
  paid_amount: number
  refunded_amount: number
  provider_amount: number
  platform_amount: number
  fee_policy_snapshot?: {
    version?: string
    bearer?: 'platform'
    scope?: string[]
    provider_fee_amount?: number
    provider_receivable_amount?: number
    platform_gross_amount?: number
    payment_fee_amount?: number | null
    split_fee_amount?: number | null
    bank_settlement_fee_amount?: number | null
    total_fee_amount?: number | null
    platform_net_amount?: number | null
    platform_shortfall_amount?: number | null
  }
  funding_snapshot: {
    locally_reconciled: boolean
    channel_funds_verified: boolean
    wallet_settlement_preparation?: ProviderWalletSettlementPreparation
    wallet_paid_amount: number | null
    external_paid_amount: number | null
    wallet_refunded_amount: number | null
    external_refunded_amount: number | null
    payment_no: string
    payment_req_date: string
    payment_req_seq_id: string
    payment_gateway_trade_no: string
  }
  blockers: Array<{ code: string; message: string }>
  requires_manual_review: boolean
  revision: number
  evaluated_at: string
  execution_enabled: false
}

export interface ProviderOrderSettlementRecord {
  settlement_no: string
  order_no: string
  provider_name: string
  service_name: string
  city_code: string
  city_name: string
  status: ProviderSettlementStatus
  status_label: string
  paid_amount: number
  refunded_amount: number
  net_service_fee_amount: number
  net_transport_fee_amount: number
  net_other_fee_amount: number
  platform_commission_rate: string
  platform_commission_amount: number
  provider_service_income_amount: number
  provider_settlement_amount: number
  distribution_plan?: ProviderOrderSettlementPlan | null
  distribution_preflight?: {
    status: 'deferred' | 'blocked' | 'registered'
    status_label: string
    reason_code: string
    reason_message: string
    failure_count: number
    checked_at: string
    next_retry_at: string | null
  } | null
  distribution?: {
    route?: 'delayed' | 'balance'
    route_label?: string
    req_date: string
    req_seq_id: string
    status: 'submitting' | 'unknown' | 'processing' | 'succeeded' | 'failed'
    status_label: string
    provider_amount: number
    platform_amount: number
    payment_fee_flag: '1' | '2' | ''
    split_status_label?: string
    provider_split_amount?: number
    transport_amount?: number
    transport_req_seq_id?: string
    transport_status_label?: string
    transport_response_code?: string
    refund_fee_amount?: number | null
    platform_split_amount: number | null
    split_amount: number | null
    payment_fee_amount: number | null
    split_fee_amount: number | null
    account_payment_fee_amount?: number | null
    account_payment_amount?: number | null
    funds_reserved_amount?: number | null
    bank_settlement_fee_amount: number | null
    bank_arrival_verified: false
    response_code: string
    attention_reason: string
    evidence_conflict_code: string
    last_queried_at: string | null
    created_at: string
  } | null
  frozen_at: string
  freeze_until: string
  dispute_reason: string
  settled_at: string | null
  cancelled_at: string | null
  created_at: string
  updated_at: string
}

export interface ProviderOrderFinanceSummary {
  paid_amount: number
  refunded_amount: number
  pending_settlement_amount: number
  settled_amount: number
  exception_count: number
}

export interface AdminAfterSalesCase {
  fulfillment?: {
    revision: number
    finance_state: string
    finance_label: string
    decision: {
      responsibility_label: string; occurred_at: string; label: string
      component_refunds: { service: number; transport: number; other: number }
      refund_amount: number; remaining_amount: number
    } | null
  } | null
  termination?: TerminationSummary | null
  requires_supervisor?: boolean
  escalation_reason?: string
  public_id: string
  case_no: string
  case_type: AfterSalesCaseType
  case_type_label: string
  status: AfterSalesCaseStatus
  status_label: string
  order_no: string
  order_status: ProviderOrderStatus
  order_status_label: string
  order_payable_amount: number
  customer_name: string
  provider_name: string
  service_name: string
  service_city_code: string
  service_city_name: string
  requested_amount: number
  approved_amount: number | null
  reason: string
  evidence_urls: string[]
  result_note: string
  creator_name: string
  organization_name: string | null
  reviewed_by_name: string | null
  reviewed_at: string | null
  created_at: string
  updated_at: string
  refund_order: ProviderOrderRefundRecord | null
}

export interface AfterSalesSummary {
  total: number
  pending: number
  processing: number
  approved: number
  refunded: number
}

export type SupportCaseType = 'consultation' | 'complaint' | 'report'
export type SupportTargetType = 'general' | 'provider' | 'provider_order' | 'activity' | 'review'
export type SupportCaseStatus = 'pending' | 'processing' | 'reviewing' | 'resolved' | 'rejected' | 'closed'

export interface AdminSupportCaseRecord {
  id: number
  record_type: 'created' | 'user_reply' | 'operator_reply' | 'status_changed' | 'review_requested'
  record_type_label: string
  actor_name: string
  content: string
  from_status: string
  to_status: string
  created_at: string
}

export interface AdminSupportCase {
  public_id: string
  case_no: string
  case_type: SupportCaseType
  case_type_label: string
  target_type: SupportTargetType
  target_type_label: string
  target_id: string
  target_title: string
  target_subtitle: string
  reason: string
  reason_label: string
  description: string
  attachment_urls: string[]
  city_code: string
  city_name: string
  status: SupportCaseStatus
  status_label: string
  assignee_name: string | null
  result_note: string
  resolved_at: string | null
  review_requested_at: string | null
  review_reason: string
  records: AdminSupportCaseRecord[]
  reporter_name: string
  reporter_phone: string
  reward_eligible?: boolean
  reward_issued?: boolean
  created_at: string
  updated_at: string
}

export interface SupportCaseSummary {
  total: number
  pending: number
  processing: number
  reviewing: number
  resolved: number
}

export interface AdminProviderOrder {
  cancellation?: {
    policy: { version?: string; clauses?: string[] }; transport_mode_label: string; arrived_at: string | null
    wait_state: string; wait_deadline_at: string | null; finance_notice: string
    decision: { rule?: string; label?: string; refund_amount?: number; retained_amount?: number; retained_travel_amount?: number; compensation_amount?: number; retained_service_amount?: number }
  }
  timeout?: {
    departure_deadline_at: string | null
    timed_out_at: string | null
    reason: string
    refund_label: string
    credit_points: number
    credit_reversed_at: string | null
    configured_credit_penalty: number | null
  }
  provider_contact_initiated_at: string | null
  departure_contact_confirmed_at: string | null
  fulfillment_review_required: boolean
  fulfillment_revision: number
  fulfillment_policy: { version?: number; early_minutes?: number; late_minutes?: number }
  fulfillment_issues: { code: string; label: string; revision: number; recorded_at: string; expected_at: string; resolved_at: string | null; delta_seconds: number }[]
  fulfillment_reviews: { revision: number; reason: string; reviewed_at: string; reviewer_name: string; outcome?: string; case_no?: string }[]
  confirmation_remaining_seconds: number | null
  completion_location: null | { longitude: string; latitude: string; accuracy_m: string | null }
  public_id: string
  order_no: string
  status: ProviderOrderStatus
  status_label: string
  customer_public_id: string
  customer_name: string
  customer_phone_masked: string
  provider_public_id: string
  provider_name: string
  provider_phone_masked: string
  service_name: string
  service_city_code: string
  service_city_name: string
  starts_at: string
  ends_at: string
  duration_minutes: number
  meeting_location_name: string
  meeting_address: string
  contact_name: string
  contact_gender: 'mr' | 'ms' | ''
  contact_gender_label: string
  contact_phone_masked: string
  note: string
  unit_price_amount: number
  service_fee_amount: number
  transport_fee_amount: number
  other_fee_amount: number
  discount_amount: number
  payable_amount: number
  paid_at: string | null
  accepted_at: string | null
  provider_rejected_at: string | null
  support_contact_deadline_at: string | null
  support_contacted_at: string | null
  support_contacted_by_name: string | null
  provider_rejection_refund: null | {
    refund_no: string
    status: ProviderRefundStatus
    status_label: string
    refund_amount: number
    failure_reason: string
    requested_at: string
    refunded_at: string | null
  }
  departed_at: string | null
  arrival_photo_available: boolean
  arrival_photo_uploaded_at: string | null
  arrival_location: null | {
    longitude: string
    latitude: string
    accuracy_m: string | null
  }
  service_started_at: string | null
  completion_submitted_at: string | null
  confirmation_expires_at: string | null
  customer_confirmed_at: string | null
  auto_confirmed_at: string | null
  cancelled_at: string | null
  created_at: string
  updated_at: string
  anomalies: FulfillmentAnomaly[]
  support_notes: ProviderOrderSupportNote[]
  after_sales_cases: AdminAfterSalesCase[]
  review: {
    rating: number
    content: string
    customer_name: string
    is_anonymous: boolean
    image_urls: string[]
    created_at: string
    is_visible: boolean
    audit_status: 'pending' | 'approved' | 'rejected'
    audit_status_label: string
    audit_rejection_reason: string
    audited_by_name: string | null
    audited_at: string | null
  } | null
}

export interface ProviderOrderSummary {
  total: number
  active: number
  pending_confirmation: number
  anomalies: number
  pending_reviews: number
}
