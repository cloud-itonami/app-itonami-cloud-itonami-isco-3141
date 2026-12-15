import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeasurementRecord } from './MeasurementRecord.js';
import type { FieldLabActor } from './FieldLabActor.js';
import type { FieldLabSite } from './FieldLabSite.js';
import type { ChainCustodyEntry } from './ChainCustodyEntry.js';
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

export namespace FieldSample {
  export type PropertyKeys =
    | 'actorId'
    | 'chainCustodySealed'
    | 'collectedAt'
    | 'collectionSite'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'robotId'
    | 'sampleId'
    | 'sampleType'
    | 'siteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly collectingActor: $SingleLinkAccessor<FieldLabActor>;
    readonly custodyEntries: ChainCustodyEntry.ObjectSet;
    readonly measurements: MeasurementRecord.ObjectSet;
    readonly originatingSite: $SingleLinkAccessor<FieldLabSite>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorId'
     */
    readonly actorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainCustodySealed'
     */
    readonly chainCustodySealed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectedAt'
     */
    readonly collectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CollectionSite'
     */
    readonly collectionSite: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleId'
     */
    readonly sampleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SampleType'
     */
    readonly sampleType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FieldSample, FieldSample.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldSample.Props = keyof FieldSample.Props,
  > = $Osdk.Instance<FieldSample, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldSample.Props = keyof FieldSample.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldSample extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldSample';
  primaryKeyApiName: 'sampleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldSample.ObjectSet;
    props: FieldSample.Props;
    linksType: FieldSample.Links;
    strictProps: FieldSample.StrictProps;
    requiredProps: 'sampleId';
    apiName: 'FieldSample';
    description: 'A physical soil, water, or crop sample collected by the field-sampling robot and tracked through chain-of-custody.';
    displayName: 'Field Sample';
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
      collectingActor: $ObjectMetadata.Link<FieldLabActor, false>;
      custodyEntries: $ObjectMetadata.Link<ChainCustodyEntry, true>;
      measurements: $ObjectMetadata.Link<MeasurementRecord, true>;
      originatingSite: $ObjectMetadata.Link<FieldLabSite, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sampleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorId'
       */
      actorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainCustodySealed'
       */
      chainCustodySealed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectedAt'
       */
      collectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectionSite'
       */
      collectionSite: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleId'
       */
      sampleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleType'
       */
      sampleType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FieldSample';
    status: 'ACTIVE';
    titleProperty: 'sampleId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldSample = {
  type: 'object',
  apiName: 'FieldSample',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sampleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldSample',
  },
} satisfies FieldSample & { internalDoNotUseMetadata: { rid: string } } as FieldSample;
