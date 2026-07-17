/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BOMItem {
  id: string;
  itemNo?: string;
  refDes: string;
  partNumber: string;
  internalPartNumber?: string;
  description: string;
  manufacturer: string;
  quantity: number;
  package?: string;
  remarks?: string;
  riskStatus?: 'low' | 'medium' | 'high' | 'unknown';
  riskReason?: string;
}

export interface BOMRevision {
  id: string;
  projectId: string;
  revision: string;
  items: BOMItem[];
  uploadedAt: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export type ChangeType = 'new' | 'deleted' | 'modified' | 'unchanged';

export interface BOMComparisonResult {
  itemId: string;
  changeType: ChangeType;
  before?: BOMItem;
  after?: BOMItem;
  diffFields: string[];
}

export interface RiskAnalysisResult {
  partNumber: string;
  riskStatus: 'low' | 'medium' | 'high' | 'unknown';
  reason: string;
}
