import { DataSource, EntityTarget, ObjectLiteral, SelectQueryBuilder } from "typeorm";

// Supported operators mapping
const operatorMap: Record<string, string> = {
  "=": "=",
  ">": ">",
  "<": "<",
  ">=": ">=",
  "<=": "<=",
  "~": "LIKE",
  "in": "IN"
};

export function buildDynamicQuery<T extends ObjectLiteral>(
  dataSource: DataSource,
  entity: EntityTarget<T>,
  queryParams: Record<string, any>,
  alias: string = "entity"
): SelectQueryBuilder<T> {
  const qb = dataSource.getRepository(entity).createQueryBuilder(alias);

  // Pagination defaults
  const page = parseInt(queryParams.page) || 1;
  const limit = parseInt(queryParams.limit) || 10;
  const offset = (page - 1) * limit;

  // Sorting
  if (queryParams.sort) {
    const sortFields = queryParams.sort.split(",");
    sortFields.forEach((field: string) => {
      const order = field.startsWith("-") ? "DESC" : "ASC";
      const cleanField = field.replace(/^[-+]/, "");
      qb.addOrderBy(`${alias}.${cleanField}`, order as "ASC" | "DESC");
    });
  }

  // Filtering
  Object.entries(queryParams).forEach(([key, value]) => {
    if (["page", "limit", "sort"].includes(key)) return; // skip meta params

    let operator = "="; // default
    let column = key;

    // Detect operator from key suffix/prefix
    const matchedOp = Object.keys(operatorMap).find(op =>
      key.includes(op) && op !== "in"
    );

    if (matchedOp) {
      operator = operatorMap[matchedOp];
      column = key.replace(matchedOp, "");
    }

    // Handle LIKE operator
    if (operator === "LIKE") {
      value = `%${value}%`;
    }

    // Handle IN operator
    if (Array.isArray(value) || typeof value === "string" && value.includes(",")) {
      operator = "IN";
      value = Array.isArray(value) ? value : value.split(",");
      qb.andWhere(`${alias}.${column} IN (:...${column})`, { [column]: value });
      return;
    }

    // Default
    qb.andWhere(`${alias}.${column} ${operator} :${column}`, { [column]: value });
  });

  return qb.skip(offset).take(limit);
}
