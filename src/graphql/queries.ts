/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getIndustry = /* GraphQL */ `query GetIndustry($id: ID!) {
  getIndustry(id: $id) {
    id
    name
    icon_source
    description
    products {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetIndustryQueryVariables,
  APITypes.GetIndustryQuery
>;
export const listIndustries = /* GraphQL */ `query ListIndustries(
  $filter: ModelIndustryFilterInput
  $limit: Int
  $nextToken: String
) {
  listIndustries(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      icon_source
      description
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListIndustriesQueryVariables,
  APITypes.ListIndustriesQuery
>;
export const getClientNeed = /* GraphQL */ `query GetClientNeed($id: ID!) {
  getClientNeed(id: $id) {
    id
    name
    icon_source
    description
    products {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetClientNeedQueryVariables,
  APITypes.GetClientNeedQuery
>;
export const listClientNeeds = /* GraphQL */ `query ListClientNeeds(
  $filter: ModelClientNeedFilterInput
  $limit: Int
  $nextToken: String
) {
  listClientNeeds(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      icon_source
      description
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListClientNeedsQueryVariables,
  APITypes.ListClientNeedsQuery
>;
export const getFeatureType = /* GraphQL */ `query GetFeatureType($id: ID!) {
  getFeatureType(id: $id) {
    id
    name
    description
    order
    is_highlighted
    highlighted_style
    features {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetFeatureTypeQueryVariables,
  APITypes.GetFeatureTypeQuery
>;
export const listFeatureTypes = /* GraphQL */ `query ListFeatureTypes(
  $filter: ModelFeatureTypeFilterInput
  $limit: Int
  $nextToken: String
) {
  listFeatureTypes(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      description
      order
      is_highlighted
      highlighted_style
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListFeatureTypesQueryVariables,
  APITypes.ListFeatureTypesQuery
>;
export const getUnitOfMeasure = /* GraphQL */ `query GetUnitOfMeasure($id: ID!) {
  getUnitOfMeasure(id: $id) {
    id
    engineering_unit
    is_float
    features {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetUnitOfMeasureQueryVariables,
  APITypes.GetUnitOfMeasureQuery
>;
export const listUnitOfMeasures = /* GraphQL */ `query ListUnitOfMeasures(
  $filter: ModelUnitOfMeasureFilterInput
  $limit: Int
  $nextToken: String
) {
  listUnitOfMeasures(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      engineering_unit
      is_float
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListUnitOfMeasuresQueryVariables,
  APITypes.ListUnitOfMeasuresQuery
>;
export const getProductImage = /* GraphQL */ `query GetProductImage($id: ID!) {
  getProductImage(id: $id) {
    id
    name
    alt_text
    caption
    display_order
    is_primary
    s3_key
    s3_url
    file_size
    file_type
    product {
      id
      name
      description
      status
      origin
      createdAt
      updatedAt
      __typename
    }
    createdAt
    updatedAt
    productProductImagesId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetProductImageQueryVariables,
  APITypes.GetProductImageQuery
>;
export const listProductImages = /* GraphQL */ `query ListProductImages(
  $filter: ModelProductImageFilterInput
  $limit: Int
  $nextToken: String
) {
  listProductImages(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      alt_text
      caption
      display_order
      is_primary
      s3_key
      s3_url
      file_size
      file_type
      createdAt
      updatedAt
      productProductImagesId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProductImagesQueryVariables,
  APITypes.ListProductImagesQuery
>;
export const getCatalog = /* GraphQL */ `query GetCatalog($id: ID!) {
  getCatalog(id: $id) {
    id
    name
    description
    status
    catalogProducts {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCatalogQueryVariables,
  APITypes.GetCatalogQuery
>;
export const listCatalogs = /* GraphQL */ `query ListCatalogs(
  $filter: ModelCatalogFilterInput
  $limit: Int
  $nextToken: String
) {
  listCatalogs(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      description
      status
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCatalogsQueryVariables,
  APITypes.ListCatalogsQuery
>;
export const getProduct = /* GraphQL */ `query GetProduct($id: ID!) {
  getProduct(id: $id) {
    id
    name
    description
    status
    origin
    ProductImages {
      nextToken
      __typename
    }
    ProductFeatures {
      nextToken
      __typename
    }
    ProductIndustries {
      nextToken
      __typename
    }
    ProductClientNeeds {
      nextToken
      __typename
    }
    CatalogProducts {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetProductQueryVariables,
  APITypes.GetProductQuery
>;
export const listProducts = /* GraphQL */ `query ListProducts(
  $filter: ModelProductFilterInput
  $limit: Int
  $nextToken: String
) {
  listProducts(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      description
      status
      origin
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProductsQueryVariables,
  APITypes.ListProductsQuery
>;
export const getFeature = /* GraphQL */ `query GetFeature($id: ID!) {
  getFeature(id: $id) {
    id
    name
    description
    is_template
    has_default_value
    default_value
    order
    icon_source
    UnitOfMeasure {
      id
      engineering_unit
      is_float
      createdAt
      updatedAt
      __typename
    }
    FeatureType {
      id
      name
      description
      order
      is_highlighted
      highlighted_style
      createdAt
      updatedAt
      __typename
    }
    ProductFeatures {
      nextToken
      __typename
    }
    createdAt
    updatedAt
    featureTypeFeaturesId
    unitOfMeasureFeaturesId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetFeatureQueryVariables,
  APITypes.GetFeatureQuery
>;
export const listFeatures = /* GraphQL */ `query ListFeatures(
  $filter: ModelFeatureFilterInput
  $limit: Int
  $nextToken: String
) {
  listFeatures(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      description
      is_template
      has_default_value
      default_value
      order
      icon_source
      createdAt
      updatedAt
      featureTypeFeaturesId
      unitOfMeasureFeaturesId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListFeaturesQueryVariables,
  APITypes.ListFeaturesQuery
>;
export const getProductIndustry = /* GraphQL */ `query GetProductIndustry($id: ID!) {
  getProductIndustry(id: $id) {
    id
    product {
      id
      name
      description
      status
      origin
      createdAt
      updatedAt
      __typename
    }
    industry {
      id
      name
      icon_source
      description
      createdAt
      updatedAt
      __typename
    }
    createdAt
    updatedAt
    industryProductsId
    productProductIndustriesId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetProductIndustryQueryVariables,
  APITypes.GetProductIndustryQuery
>;
export const listProductIndustries = /* GraphQL */ `query ListProductIndustries(
  $filter: ModelProductIndustryFilterInput
  $limit: Int
  $nextToken: String
) {
  listProductIndustries(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      createdAt
      updatedAt
      industryProductsId
      productProductIndustriesId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProductIndustriesQueryVariables,
  APITypes.ListProductIndustriesQuery
>;
export const getProductClientNeed = /* GraphQL */ `query GetProductClientNeed($id: ID!) {
  getProductClientNeed(id: $id) {
    id
    product {
      id
      name
      description
      status
      origin
      createdAt
      updatedAt
      __typename
    }
    clientNeed {
      id
      name
      icon_source
      description
      createdAt
      updatedAt
      __typename
    }
    createdAt
    updatedAt
    clientNeedProductsId
    productProductClientNeedsId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetProductClientNeedQueryVariables,
  APITypes.GetProductClientNeedQuery
>;
export const listProductClientNeeds = /* GraphQL */ `query ListProductClientNeeds(
  $filter: ModelProductClientNeedFilterInput
  $limit: Int
  $nextToken: String
) {
  listProductClientNeeds(
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      createdAt
      updatedAt
      clientNeedProductsId
      productProductClientNeedsId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProductClientNeedsQueryVariables,
  APITypes.ListProductClientNeedsQuery
>;
export const getProductFeature = /* GraphQL */ `query GetProductFeature($id: ID!) {
  getProductFeature(id: $id) {
    id
    value
    product {
      id
      name
      description
      status
      origin
      createdAt
      updatedAt
      __typename
    }
    feature {
      id
      name
      description
      is_template
      has_default_value
      default_value
      order
      icon_source
      createdAt
      updatedAt
      featureTypeFeaturesId
      unitOfMeasureFeaturesId
      __typename
    }
    createdAt
    updatedAt
    productProductFeaturesId
    featureProductFeaturesId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetProductFeatureQueryVariables,
  APITypes.GetProductFeatureQuery
>;
export const listProductFeatures = /* GraphQL */ `query ListProductFeatures(
  $filter: ModelProductFeatureFilterInput
  $limit: Int
  $nextToken: String
) {
  listProductFeatures(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      value
      createdAt
      updatedAt
      productProductFeaturesId
      featureProductFeaturesId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListProductFeaturesQueryVariables,
  APITypes.ListProductFeaturesQuery
>;
export const getCatalogProduct = /* GraphQL */ `query GetCatalogProduct($id: ID!) {
  getCatalogProduct(id: $id) {
    id
    product {
      id
      name
      description
      status
      origin
      createdAt
      updatedAt
      __typename
    }
    catalog {
      id
      name
      description
      status
      createdAt
      updatedAt
      __typename
    }
    createdAt
    updatedAt
    catalogCatalogProductsId
    productCatalogProductsId
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCatalogProductQueryVariables,
  APITypes.GetCatalogProductQuery
>;
export const listCatalogProducts = /* GraphQL */ `query ListCatalogProducts(
  $filter: ModelCatalogProductFilterInput
  $limit: Int
  $nextToken: String
) {
  listCatalogProducts(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      createdAt
      updatedAt
      catalogCatalogProductsId
      productCatalogProductsId
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCatalogProductsQueryVariables,
  APITypes.ListCatalogProductsQuery
>;
