import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileComplianceDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentTitle: {
      displayName: 'DocumentTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentType: {
      displayName: 'DocumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFiled: {
      displayName: 'IsFiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionDeadline: {
      displayName: 'SubmissionDeadline';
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
   * Mark a compliance document as filed, recording the filing date and updating the isFiled status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentTitle: ActionParam.PrimitiveType<'string'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionDeadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a compliance document as filed, recording the filing date and updating the isFiled status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileComplianceDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileComplianceDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a compliance document as filed, recording the filing date and updating the isFiled status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentTitle
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filingDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFiled]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDeadline
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileComplianceDocument extends ActionDefinition<fileComplianceDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileComplianceDocument';
    description: 'Mark a compliance document as filed, recording the filing date and updating the isFiled status.';
    displayName: 'File Compliance Document';
    modifiedEntities: {
      ComplianceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: fileComplianceDocument.ParamsDefinition;
    rid: 'ri.action.file-compliance-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-compliance-document';

    signatures: fileComplianceDocument.Signatures;
  };
  apiName: 'fileComplianceDocument';
  type: 'action';
  unsanitizedApiName: 'file-compliance-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileComplianceDocument: fileComplianceDocument = {
  apiName: 'fileComplianceDocument',
  type: 'action',
  unsanitizedApiName: 'file-compliance-document',
  osdkMetadata: $osdkMetadata,
};
