const commerceConnectorIds = new Set([
  "commercetools",
  "shopify",
  "bigcommerce",
  "sap-commerce-cloud"
]);

export const COMMERCE_SETUP_MESSAGE =
  "Please contact your superadmin to set up or reconfigure your commerce platform.";

export function isCommerceConnector(id: string, category?: string) {
  return (
    commerceConnectorIds.has(id) ||
    category?.trim().toLowerCase().replace(/[-_]+/g, " ") === "commerce platform"
  );
}
