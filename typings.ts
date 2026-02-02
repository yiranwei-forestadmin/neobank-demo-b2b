/* eslint-disable */
import {
  CollectionCustomizer,
  TAggregation,
  TConditionTree,
  TPaginatedFilter,
  TPartialRow,
  TSortClause
} from '@forestadmin/agent';

export type BeneficiariesCustomizer = CollectionCustomizer<Schema, 'beneficiaries'>;
export type BeneficiariesRecord = TPartialRow<Schema, 'beneficiaries'>;
export type BeneficiariesConditionTree = TConditionTree<Schema, 'beneficiaries'>;
export type BeneficiariesFilter = TPaginatedFilter<Schema, 'beneficiaries'>;
export type BeneficiariesSortClause = TSortClause<Schema, 'beneficiaries'>;
export type BeneficiariesAggregation = TAggregation<Schema, 'beneficiaries'>;

export type CompaniesCustomizer = CollectionCustomizer<Schema, 'companies'>;
export type CompaniesRecord = TPartialRow<Schema, 'companies'>;
export type CompaniesConditionTree = TConditionTree<Schema, 'companies'>;
export type CompaniesFilter = TPaginatedFilter<Schema, 'companies'>;
export type CompaniesSortClause = TSortClause<Schema, 'companies'>;
export type CompaniesAggregation = TAggregation<Schema, 'companies'>;

export type KycRemediationsCustomizer = CollectionCustomizer<Schema, 'kyc_remediations'>;
export type KycRemediationsRecord = TPartialRow<Schema, 'kyc_remediations'>;
export type KycRemediationsConditionTree = TConditionTree<Schema, 'kyc_remediations'>;
export type KycRemediationsFilter = TPaginatedFilter<Schema, 'kyc_remediations'>;
export type KycRemediationsSortClause = TSortClause<Schema, 'kyc_remediations'>;
export type KycRemediationsAggregation = TAggregation<Schema, 'kyc_remediations'>;

export type OnboardingDocumentsCustomizer = CollectionCustomizer<Schema, 'onboarding_documents'>;
export type OnboardingDocumentsRecord = TPartialRow<Schema, 'onboarding_documents'>;
export type OnboardingDocumentsConditionTree = TConditionTree<Schema, 'onboarding_documents'>;
export type OnboardingDocumentsFilter = TPaginatedFilter<Schema, 'onboarding_documents'>;
export type OnboardingDocumentsSortClause = TSortClause<Schema, 'onboarding_documents'>;
export type OnboardingDocumentsAggregation = TAggregation<Schema, 'onboarding_documents'>;

export type OperatorsCustomizer = CollectionCustomizer<Schema, 'operators'>;
export type OperatorsRecord = TPartialRow<Schema, 'operators'>;
export type OperatorsConditionTree = TConditionTree<Schema, 'operators'>;
export type OperatorsFilter = TPaginatedFilter<Schema, 'operators'>;
export type OperatorsSortClause = TSortClause<Schema, 'operators'>;
export type OperatorsAggregation = TAggregation<Schema, 'operators'>;

export type PgStatStatementsCustomizer = CollectionCustomizer<Schema, 'pg_stat_statements'>;
export type PgStatStatementsRecord = TPartialRow<Schema, 'pg_stat_statements'>;
export type PgStatStatementsConditionTree = TConditionTree<Schema, 'pg_stat_statements'>;
export type PgStatStatementsFilter = TPaginatedFilter<Schema, 'pg_stat_statements'>;
export type PgStatStatementsSortClause = TSortClause<Schema, 'pg_stat_statements'>;
export type PgStatStatementsAggregation = TAggregation<Schema, 'pg_stat_statements'>;

export type PgStatStatementsInfoCustomizer = CollectionCustomizer<Schema, 'pg_stat_statements_info'>;
export type PgStatStatementsInfoRecord = TPartialRow<Schema, 'pg_stat_statements_info'>;
export type PgStatStatementsInfoConditionTree = TConditionTree<Schema, 'pg_stat_statements_info'>;
export type PgStatStatementsInfoFilter = TPaginatedFilter<Schema, 'pg_stat_statements_info'>;
export type PgStatStatementsInfoSortClause = TSortClause<Schema, 'pg_stat_statements_info'>;
export type PgStatStatementsInfoAggregation = TAggregation<Schema, 'pg_stat_statements_info'>;


export type Schema = {
  'beneficiaries': {
    plain: {
      'company_id': string | null;
      'equity_percentage': number | null;
      'first_name': string | null;
      'id': string;
      'id_verification_status': string | null;
      'last_name': string | null;
      'nationality': string | null;
    };
    nested: {
      'company': Schema['companies']['plain'] & Schema['companies']['nested'];
    };
    flat: {
      'company:country_code': string | null;
      'company:created_at': string | null;
      'company:id': string;
      'company:legal_name': string;
      'company:onboarding_status': string | null;
      'company:registration_number': string | null;
      'company:risk_level': string | null;
    };
  };
  'companies': {
    plain: {
      'country_code': string | null;
      'created_at': string | null;
      'id': string;
      'legal_name': string;
      'onboarding_status': string | null;
      'registration_number': string | null;
      'risk_level': string | null;
    };
    nested: {};
    flat: {};
  };
  'kyc_remediations': {
    plain: {
      'analyzed_at': string | null;
      'analyzed_by': string | null;
      'assigned_operator_id': number | null;
      'comment': string | null;
      'company_id': string | null;
      'id': string;
      'started_ops_at': string | null;
      'started_ops_by': string | null;
      'status': string | null;
      'updated_at': string | null;
    };
    nested: {
      'assigned_operator': Schema['operators']['plain'] & Schema['operators']['nested'];
      'company': Schema['companies']['plain'] & Schema['companies']['nested'];
    };
    flat: {
      'assigned_operator:created_at': string | null;
      'assigned_operator:email': string | null;
      'assigned_operator:id': number;
      'assigned_operator:is_active': boolean | null;
      'assigned_operator:name': string;
      'assigned_operator:team': string | null;
      'company:country_code': string | null;
      'company:created_at': string | null;
      'company:id': string;
      'company:legal_name': string;
      'company:onboarding_status': string | null;
      'company:registration_number': string | null;
      'company:risk_level': string | null;
    };
  };
  'onboarding_documents': {
    plain: {
      'file_url': string | null;
      'id': string;
      'remediation_id': string | null;
      'status': string | null;
      'type': string | null;
      'uploaded_at': string | null;
    };
    nested: {
      'remediation': Schema['kyc_remediations']['plain'] & Schema['kyc_remediations']['nested'];
    };
    flat: {
      'remediation:analyzed_at': string | null;
      'remediation:analyzed_by': string | null;
      'remediation:assigned_operator_id': number | null;
      'remediation:comment': string | null;
      'remediation:company_id': string | null;
      'remediation:id': string;
      'remediation:started_ops_at': string | null;
      'remediation:started_ops_by': string | null;
      'remediation:status': string | null;
      'remediation:updated_at': string | null;
      'remediation:assigned_operator:created_at': string | null;
      'remediation:assigned_operator:email': string | null;
      'remediation:assigned_operator:id': number;
      'remediation:assigned_operator:is_active': boolean | null;
      'remediation:assigned_operator:name': string;
      'remediation:assigned_operator:team': string | null;
      'remediation:company:country_code': string | null;
      'remediation:company:created_at': string | null;
      'remediation:company:id': string;
      'remediation:company:legal_name': string;
      'remediation:company:onboarding_status': string | null;
      'remediation:company:registration_number': string | null;
      'remediation:company:risk_level': string | null;
    };
  };
  'operators': {
    plain: {
      'created_at': string | null;
      'email': string | null;
      'id': number;
      'is_active': boolean | null;
      'name': string;
      'team': string | null;
    };
    nested: {};
    flat: {};
  };
  'pg_stat_statements': {
    plain: {
      'calls': number | null;
      'jit_deform_count': number | null;
      'jit_deform_time': number | null;
      'jit_emission_count': number | null;
      'jit_emission_time': number | null;
      'jit_functions': number | null;
      'jit_generation_time': number | null;
      'jit_inlining_count': number | null;
      'jit_inlining_time': number | null;
      'jit_optimization_count': number | null;
      'jit_optimization_time': number | null;
      'local_blk_read_time': number | null;
      'local_blk_write_time': number | null;
      'local_blks_dirtied': number | null;
      'local_blks_hit': number | null;
      'local_blks_read': number | null;
      'local_blks_written': number | null;
      'max_exec_time': number | null;
      'max_plan_time': number | null;
      'mean_exec_time': number | null;
      'mean_plan_time': number | null;
      'min_exec_time': number | null;
      'min_plan_time': number | null;
      'minmax_stats_since': string | null;
      'plans': number | null;
      'query': string | null;
      'queryid': number | null;
      'rows': number | null;
      'shared_blk_read_time': number | null;
      'shared_blk_write_time': number | null;
      'shared_blks_dirtied': number | null;
      'shared_blks_hit': number | null;
      'shared_blks_read': number | null;
      'shared_blks_written': number | null;
      'stats_since': string | null;
      'stddev_exec_time': number | null;
      'stddev_plan_time': number | null;
      'temp_blk_read_time': number | null;
      'temp_blk_write_time': number | null;
      'temp_blks_read': number | null;
      'temp_blks_written': number | null;
      'toplevel': boolean;
      'total_exec_time': number | null;
      'total_plan_time': number | null;
      'wal_bytes': number | null;
      'wal_fpi': number | null;
      'wal_records': number | null;
    };
    nested: {};
    flat: {};
  };
  'pg_stat_statements_info': {
    plain: {
      'dealloc': number;
      'stats_reset': string | null;
    };
    nested: {};
    flat: {};
  };
};
