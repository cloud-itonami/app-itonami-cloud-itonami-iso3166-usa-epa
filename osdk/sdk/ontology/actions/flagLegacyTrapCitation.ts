import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagLegacyTrapCitation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationHat: {
      displayName: 'CitationHat';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    citationTopic: {
      displayName: 'CitationTopic';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isLegacyTrap: {
      displayName: 'IsLegacyTrap';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    labelDescription: {
      displayName: 'LabelDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    machineEndpoint: {
      displayName: 'MachineEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievalDate: {
      displayName: 'RetrievalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Mark a citation as a legacy trap entry, indicating it may contain outdated or misleading regulatory information.
   */
  export interface Params {
    readonly citationHat?: ActionParam.PrimitiveType<'string'> | null;

    readonly citationTopic?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLegacyTrap?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly labelDescription: ActionParam.PrimitiveType<'string'>;

    readonly machineEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly retrievalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a citation as a legacy trap entry, indicating it may contain outdated or misleading regulatory information.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagLegacyTrapCitation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagLegacyTrapCitation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a citation as a legacy trap entry, indicating it may contain outdated or misleading regulatory information.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [citationHat]
 * @param {ActionParam.PrimitiveType<"string">} [citationTopic]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLegacyTrap]
 * @param {ActionParam.PrimitiveType<"string">} labelDescription
 * @param {ActionParam.PrimitiveType<"string">} machineEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievalDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagLegacyTrapCitation extends ActionDefinition<flagLegacyTrapCitation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagLegacyTrapCitation';
    description: 'Mark a citation as a legacy trap entry, indicating it may contain outdated or misleading regulatory information.';
    displayName: 'Flag Legacy Trap Citation';
    modifiedEntities: {
      RegulatoryCitation: {
        created: true;
        modified: false;
      };
    };
    parameters: flagLegacyTrapCitation.ParamsDefinition;
    rid: 'ri.action.flag-legacy-trap-citation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-legacy-trap-citation';

    signatures: flagLegacyTrapCitation.Signatures;
  };
  apiName: 'flagLegacyTrapCitation';
  type: 'action';
  unsanitizedApiName: 'flag-legacy-trap-citation';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagLegacyTrapCitation: flagLegacyTrapCitation = {
  apiName: 'flagLegacyTrapCitation',
  type: 'action',
  unsanitizedApiName: 'flag-legacy-trap-citation',
  osdkMetadata: $osdkMetadata,
};
