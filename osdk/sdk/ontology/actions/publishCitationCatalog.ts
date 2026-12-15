import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishCitationCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogStatus: {
      displayName: 'CatalogStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkedAbsenceCount: {
      displayName: 'CheckedAbsenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedDate: {
      displayName: 'LastVerifiedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    parentIso3166Code: {
      displayName: 'ParentIso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCitationCount: {
      displayName: 'TotalCitationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Transition the citation catalog status from verified to published, making it available for downstream consumers.
   */
  export interface Params {
    readonly catalogStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkedAbsenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly parentIso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly totalCitationCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition the citation catalog status from verified to published, making it available for downstream consumers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishCitationCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishCitationCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition the citation catalog status from verified to published, making it available for downstream consumers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogStatus]
 * @param {ActionParam.PrimitiveType<"integer">} [checkedAbsenceCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedDate]
 * @param {ActionParam.PrimitiveType<"string">} parentIso3166Code
 * @param {ActionParam.PrimitiveType<"integer">} totalCitationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishCitationCatalog extends ActionDefinition<publishCitationCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishCitationCatalog';
    description: 'Transition the citation catalog status from verified to published, making it available for downstream consumers.';
    displayName: 'Publish Citation Catalog';
    modifiedEntities: {
      CitationCatalog: {
        created: true;
        modified: false;
      };
    };
    parameters: publishCitationCatalog.ParamsDefinition;
    rid: 'ri.action.publish-citation-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-citation-catalog';

    signatures: publishCitationCatalog.Signatures;
  };
  apiName: 'publishCitationCatalog';
  type: 'action';
  unsanitizedApiName: 'publish-citation-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishCitationCatalog: publishCitationCatalog = {
  apiName: 'publishCitationCatalog',
  type: 'action',
  unsanitizedApiName: 'publish-citation-catalog',
  osdkMetadata: $osdkMetadata,
};
