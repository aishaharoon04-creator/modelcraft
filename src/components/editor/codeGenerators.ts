import { Edge, Node } from '@xyflow/react';

function cleanIdentifier(raw: string, fallback: string) {
  const cleaned = raw.replace(/[^a-zA-Z0-9_]/g, '');
  return cleaned || fallback;
}

export function generateJavaAndPython(nodes: Node[], edges: Edge[]): { java: string; python: string } {
  const classNodes = nodes.filter((n) => n.type === 'umlClass');
  if (classNodes.length === 0) {
    return {
      java: '// Add at least one Class Box to the canvas to generate Java code.',
      python: '# Add at least one Class Box to the canvas to generate Python code.',
    };
  }

  // Find inheritance edges (child -> parent where label is extends/is-a)
  const parentMap: Record<string, string> = {};
  edges.forEach((e) => {
    const lbl = String(e.label ?? '').toLowerCase();
    if (lbl.includes('extend') || lbl.includes('is-a') || lbl.includes('inherit')) {
      const parentNode = classNodes.find((n) => n.id === e.target);
      if (parentNode) {
        parentMap[e.source] = cleanIdentifier(String(parentNode.data?.label ?? 'Parent'), 'Parent');
      }
    }
  });

  const javaBlocks: string[] = [];
  const pythonBlocks: string[] = [];

  classNodes.forEach((node) => {
    const className = cleanIdentifier(String(node.data?.label ?? 'MyClass'), 'MyClass');
    const parentName = parentMap[node.id];

    const attrLines = String(node.data?.attributes ?? '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const methodLines = String(node.data?.methods ?? '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    // JAVA
    const javaHeader = parentName
      ? `public class ${className} extends ${parentName} {`
      : `public class ${className} {`;

    const javaFields = attrLines.map((line) => {
      const vis = line.startsWith('+') ? 'public' : line.startsWith('#') ? 'protected' : 'private';
      const stripped = line.replace(/^[+\-#]\s*/, '');
      const [namePart, typePart] = stripped.split(':').map((s) => s.trim());
      const fieldName = cleanIdentifier(namePart || 'field', 'field');
      const javaType = typePart || 'String';
      return `    ${vis} ${javaType} ${fieldName};`;
    });

    const javaMethods = methodLines.map((line) => {
      const vis = line.startsWith('-') ? 'private' : line.startsWith('#') ? 'protected' : 'public';
      const stripped = line.replace(/^[+\-#]\s*/, '').replace(/\(\)$/, '');
      const mName = cleanIdentifier(stripped || 'action', 'action');
      return `    ${vis} void ${mName}() {\n        // TODO: implement ${mName}\n    }`;
    });

    javaBlocks.push([javaHeader, ...javaFields, '', ...javaMethods, '}'].join('\n'));

    // PYTHON
    const pyHeader = parentName
      ? `class ${className}(${parentName}):`
      : `class ${className}:`;

    const pyInitFields = attrLines.map((line) => {
      const prefix = line.startsWith('-') ? '__' : line.startsWith('#') ? '_' : '';
      const stripped = line.replace(/^[+\-#]\s*/, '');
      const [namePart] = stripped.split(':').map((s) => s.trim());
      const fieldName = cleanIdentifier(namePart || 'field', 'field');
      return `        self.${prefix}${fieldName} = None`;
    });

    const pyInit = [
      '    def __init__(self):',
      ...(parentName ? ['        super().__init__()'] : []),
      ...(pyInitFields.length > 0 ? pyInitFields : ['        pass']),
    ];

    const pyMethods = methodLines.map((line) => {
      const stripped = line.replace(/^[+\-#]\s*/, '').replace(/\(\)$/, '');
      const mName = cleanIdentifier(stripped || 'action', 'action');
      return `    def ${mName}(self):\n        pass`;
    });

    pythonBlocks.push([pyHeader, ...pyInit, '', ...pyMethods].join('\n'));
  });

  return {
    java: javaBlocks.join('\n\n'),
    python: pythonBlocks.join('\n\n'),
  };
}

export interface GeneratedTable {
  name: string;
  columns: Array<{ name: string; type: string; constraints: string }>;
}

export function generateSqlFromEr(
  nodes: Node[],
  edges: Edge[]
): { tables: GeneratedTable[]; sql: string } {
  const entities = nodes.filter((n) => n.type === 'erEntity');
  if (entities.length === 0) {
    return {
      tables: [],
      sql: '-- Add at least one Entity rectangle to generate SQL tables.',
    };
  }

  const tablesMap = new Map<string, GeneratedTable>();

  entities.forEach((ent) => {
    const rawName = String(ent.data?.label ?? 'Entity');
    const tableName = cleanIdentifier(rawName, 'Entity');
    const cols: GeneratedTable['columns'] = [];

    // Find connected PKs and Attributes
    const connectedNodeIds = new Set<string>();
    edges.forEach((e) => {
      if (e.source === ent.id) connectedNodeIds.add(e.target);
      if (e.target === ent.id) connectedNodeIds.add(e.source);
    });

    let hasPk = false;
    nodes.forEach((n) => {
      if (!connectedNodeIds.has(n.id)) return;
      if (n.type === 'erPk') {
        hasPk = true;
        cols.unshift({
          name: cleanIdentifier(String(n.data?.label ?? 'id'), 'id'),
          type: 'INT',
          constraints: 'PRIMARY KEY',
        });
      } else if (n.type === 'erAttr') {
        cols.push({
          name: cleanIdentifier(String(n.data?.label ?? 'attr'), 'attr'),
          type: 'VARCHAR(120)',
          constraints: 'NOT NULL',
        });
      }
    });

    if (!hasPk) {
      cols.unshift({
        name: `${tableName.toLowerCase()}_id`,
        type: 'INT',
        constraints: 'PRIMARY KEY',
      });
    }

    tablesMap.set(ent.id, { name: tableName, columns: cols });
  });

  // Resolve ER Relationship diamonds (1:N or M:N)
  const rels = nodes.filter((n) => n.type === 'erRel');
  rels.forEach((rel) => {
    const linkedEdges = edges.filter((e) => e.source === rel.id || e.target === rel.id);
    const connectedEntities: Array<{ entityId: string; card: string }> = [];

    linkedEdges.forEach((e) => {
      const otherId = e.source === rel.id ? e.target : e.source;
      if (tablesMap.has(otherId)) {
        connectedEntities.push({
          entityId: otherId,
          card: String(e.label ?? '').toUpperCase(),
        });
      }
    });

    if (connectedEntities.length === 2) {
      const [a, b] = connectedEntities;
      const tableA = tablesMap.get(a.entityId)!;
      const tableB = tablesMap.get(b.entityId)!;
      const relLabel = cleanIdentifier(String(rel.data?.label ?? `${tableA.name}_${tableB.name}`), 'Junction');

      const aIsMany = a.card.includes('M') || a.card.includes('N') || a.card.includes('*');
      const bIsMany = b.card.includes('M') || b.card.includes('N') || b.card.includes('*');

      if (aIsMany && bIsMany) {
        // M:N -> Junction table
        const pkA = tableA.columns.find((c) => c.constraints.includes('PRIMARY KEY'))?.name ?? 'id_a';
        const pkB = tableB.columns.find((c) => c.constraints.includes('PRIMARY KEY'))?.name ?? 'id_b';
        tablesMap.set(`junction-${rel.id}`, {
          name: relLabel,
          columns: [
            { name: pkA, type: 'INT', constraints: `PK, FK -> ${tableA.name}` },
            { name: pkB, type: 'INT', constraints: `PK, FK -> ${tableB.name}` },
          ],
        });
      } else if (aIsMany && !bIsMany) {
        // B (1) -> A (N) : FK on A
        const pkB = tableB.columns.find((c) => c.constraints.includes('PRIMARY KEY'))?.name ?? 'id_b';
        if (!tableA.columns.some((c) => c.name === pkB)) {
          tableA.columns.push({ name: pkB, type: 'INT', constraints: `FK -> ${tableB.name}` });
        }
      } else {
        // Default 1:N -> FK on B
        const pkA = tableA.columns.find((c) => c.constraints.includes('PRIMARY KEY'))?.name ?? 'id_a';
        if (!tableB.columns.some((c) => c.name === pkA)) {
          tableB.columns.push({ name: pkA, type: 'INT', constraints: `FK -> ${tableA.name}` });
        }
      }
    }
  });

  const tables = Array.from(tablesMap.values());
  const sql = tables
    .map((tbl) => {
      const pks = tbl.columns.filter((c) => c.constraints.includes('PK') || c.constraints.includes('PRIMARY KEY'));
      const lines = tbl.columns.map((col) => {
        if (col.constraints.includes('FK ->')) {
          const refTable = col.constraints.split('FK ->')[1].trim();
          return `  ${col.name} ${col.type} REFERENCES ${refTable}(${col.name})`;
        }
        return `  ${col.name} ${col.type} ${col.constraints}`;
      });
      if (pks.length > 1) {
        return `CREATE TABLE ${tbl.name} (\n${lines.map((l) => l.replace('PRIMARY KEY', '').trimEnd()).join(',\n')},\n  PRIMARY KEY (${pks.map((p) => p.name).join(', ')})\n);`;
      }
      return `CREATE TABLE ${tbl.name} (\n${lines.join(',\n')}\n);`;
    })
    .join('\n\n');

  return { tables, sql };
}
