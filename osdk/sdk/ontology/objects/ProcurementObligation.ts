import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryCitation } from './RegulatoryCitation.js';
import type { ComplianceDocument } from './ComplianceDocument.js';
import type { MarketParticipant } from './MarketParticipant.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcurementObligation {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBuyerObligation'
    | 'isDesignatorObligation'
    | 'obligationCode'
    | 'obligationDescription'
    | 'regulatoryCfrChapter'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly requiredDocuments: ComplianceDocument.ObjectSet;
    readonly subjectParticipants: $SingleLinkAccessor<MarketParticipant>;
    readonly supportingCitations: $SingleLinkAccessor<RegulatoryCitation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBuyerObligation'
     */
    readonly isBuyerObligation: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDesignatorObligation'
     */
    readonly isDesignatorObligation: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObligationCode'
     */
    readonly obligationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObligationDescription'
     */
    readonly obligationDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryCfrChapter'
     */
    readonly regulatoryCfrChapter: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcurementObligation, ProcurementObligation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementObligation.Props = keyof ProcurementObligation.Props,
  > = $Osdk.Instance<ProcurementObligation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementObligation.Props = keyof ProcurementObligation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementObligation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementObligation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementObligation.ObjectSet;
    props: ProcurementObligation.Props;
    linksType: ProcurementObligation.Links;
    strictProps: ProcurementObligation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProcurementObligation';
    description: 'A procurement or regulatory obligation imposed by EPA on market participants, such as EPAAR (48 CFR chapter 15) requirements.';
    displayName: 'Procurement Obligation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      requiredDocuments: $ObjectMetadata.Link<ComplianceDocument, true>;
      subjectParticipants: $ObjectMetadata.Link<MarketParticipant, false>;
      supportingCitations: $ObjectMetadata.Link<RegulatoryCitation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBuyerObligation'
       */
      isBuyerObligation: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDesignatorObligation'
       */
      isDesignatorObligation: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObligationCode'
       */
      obligationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObligationDescription'
       */
      obligationDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryCfrChapter'
       */
      regulatoryCfrChapter: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProcurementObligation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementObligation = {
  type: 'object',
  apiName: 'ProcurementObligation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementObligation',
  },
} satisfies ProcurementObligation & { internalDoNotUseMetadata: { rid: string } } as ProcurementObligation;
