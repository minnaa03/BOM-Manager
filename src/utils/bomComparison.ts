import { BOMItem, BOMComparisonResult, ChangeType } from '../types';

export const compareBOMs = (oldItems: BOMItem[], newItems: BOMItem[]): BOMComparisonResult[] => {
  const results: BOMComparisonResult[] = [];

  // Group by Part Number and RefDes for better comparison
  // In many cases, RefDes is the primary key for a position on the PCB
  const oldMap = new Map(oldItems.map(item => [item.refDes, item]));
  const newMap = new Map(newItems.map(item => [item.refDes, item]));

  const allRefDes = new Set([...oldMap.keys(), ...newMap.keys()]);

  allRefDes.forEach(refDes => {
    const oldItem = oldMap.get(refDes);
    const newItem = newMap.get(refDes);

    if (!oldItem && newItem) {
      results.push({
        itemId: newItem.id,
        changeType: 'new',
        after: newItem,
        diffFields: []
      });
    } else if (oldItem && !newItem) {
      results.push({
        itemId: oldItem.id,
        changeType: 'deleted',
        before: oldItem,
        diffFields: []
      });
    } else if (oldItem && newItem) {
      const diffFields: string[] = [];
      if (oldItem.partNumber !== newItem.partNumber) diffFields.push('partNumber');
      if (oldItem.manufacturer !== newItem.manufacturer) diffFields.push('manufacturer');
      if (oldItem.description !== newItem.description) diffFields.push('description');
      if (oldItem.quantity !== newItem.quantity) diffFields.push('quantity');

      if (diffFields.length > 0) {
        results.push({
          itemId: newItem.id,
          changeType: 'modified',
          before: oldItem,
          after: newItem,
          diffFields
        });
      } else {
        results.push({
          itemId: newItem.id,
          changeType: 'unchanged',
          before: oldItem,
          after: newItem,
          diffFields: []
        });
      }
    }
  });

  return results;
};
