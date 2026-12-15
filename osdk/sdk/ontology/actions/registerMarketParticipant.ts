import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketParticipant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isEligibleForAcquisition: {
      displayName: 'IsEligibleForAcquisition';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ociDisclosureStatus: {
      displayName: 'OciDisclosureStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    participantName: {
      displayName: 'ParticipantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    participantType: {
      displayName: 'ParticipantType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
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
   * Register a new market participant in the EPA procurement system, establishing eligibility and OCI disclosure tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligibleForAcquisition: ActionParam.PrimitiveType<'boolean'>;

    readonly ociDisclosureStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly participantName: ActionParam.PrimitiveType<'string'>;

    readonly participantType: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new market participant in the EPA procurement system, establishing eligibility and OCI disclosure tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketParticipant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketParticipant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new market participant in the EPA procurement system, establishing eligibility and OCI disclosure tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEligibleForAcquisition
 * @param {ActionParam.PrimitiveType<"string">} [ociDisclosureStatus]
 * @param {ActionParam.PrimitiveType<"string">} participantName
 * @param {ActionParam.PrimitiveType<"string">} participantType
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketParticipant extends ActionDefinition<registerMarketParticipant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketParticipant';
    description: 'Register a new market participant in the EPA procurement system, establishing eligibility and OCI disclosure tracking.';
    displayName: 'Register Market Participant';
    modifiedEntities: {
      MarketParticipant: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketParticipant.ParamsDefinition;
    rid: 'ri.action.register-market-participant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-participant';

    signatures: registerMarketParticipant.Signatures;
  };
  apiName: 'registerMarketParticipant';
  type: 'action';
  unsanitizedApiName: 'register-market-participant';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketParticipant: registerMarketParticipant = {
  apiName: 'registerMarketParticipant',
  type: 'action',
  unsanitizedApiName: 'register-market-participant',
  osdkMetadata: $osdkMetadata,
};
