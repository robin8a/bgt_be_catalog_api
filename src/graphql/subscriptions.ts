/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateIndustry = /* GraphQL */ `subscription OnCreateIndustry($filter: ModelSubscriptionIndustryFilterInput) {
  onCreateIndustry(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateIndustrySubscriptionVariables,
  APITypes.OnCreateIndustrySubscription
>;
export const onUpdateIndustry = /* GraphQL */ `subscription OnUpdateIndustry($filter: ModelSubscriptionIndustryFilterInput) {
  onUpdateIndustry(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateIndustrySubscriptionVariables,
  APITypes.OnUpdateIndustrySubscription
>;
export const onDeleteIndustry = /* GraphQL */ `subscription OnDeleteIndustry($filter: ModelSubscriptionIndustryFilterInput) {
  onDeleteIndustry(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteIndustrySubscriptionVariables,
  APITypes.OnDeleteIndustrySubscription
>;
export const onCreateClientNeed = /* GraphQL */ `subscription OnCreateClientNeed(
  $filter: ModelSubscriptionClientNeedFilterInput
) {
  onCreateClientNeed(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateClientNeedSubscriptionVariables,
  APITypes.OnCreateClientNeedSubscription
>;
export const onUpdateClientNeed = /* GraphQL */ `subscription OnUpdateClientNeed(
  $filter: ModelSubscriptionClientNeedFilterInput
) {
  onUpdateClientNeed(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateClientNeedSubscriptionVariables,
  APITypes.OnUpdateClientNeedSubscription
>;
export const onDeleteClientNeed = /* GraphQL */ `subscription OnDeleteClientNeed(
  $filter: ModelSubscriptionClientNeedFilterInput
) {
  onDeleteClientNeed(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteClientNeedSubscriptionVariables,
  APITypes.OnDeleteClientNeedSubscription
>;
export const onCreateFeatureType = /* GraphQL */ `subscription OnCreateFeatureType(
  $filter: ModelSubscriptionFeatureTypeFilterInput
) {
  onCreateFeatureType(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateFeatureTypeSubscriptionVariables,
  APITypes.OnCreateFeatureTypeSubscription
>;
export const onUpdateFeatureType = /* GraphQL */ `subscription OnUpdateFeatureType(
  $filter: ModelSubscriptionFeatureTypeFilterInput
) {
  onUpdateFeatureType(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateFeatureTypeSubscriptionVariables,
  APITypes.OnUpdateFeatureTypeSubscription
>;
export const onDeleteFeatureType = /* GraphQL */ `subscription OnDeleteFeatureType(
  $filter: ModelSubscriptionFeatureTypeFilterInput
) {
  onDeleteFeatureType(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteFeatureTypeSubscriptionVariables,
  APITypes.OnDeleteFeatureTypeSubscription
>;
export const onCreateUnitOfMeasure = /* GraphQL */ `subscription OnCreateUnitOfMeasure(
  $filter: ModelSubscriptionUnitOfMeasureFilterInput
) {
  onCreateUnitOfMeasure(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateUnitOfMeasureSubscriptionVariables,
  APITypes.OnCreateUnitOfMeasureSubscription
>;
export const onUpdateUnitOfMeasure = /* GraphQL */ `subscription OnUpdateUnitOfMeasure(
  $filter: ModelSubscriptionUnitOfMeasureFilterInput
) {
  onUpdateUnitOfMeasure(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateUnitOfMeasureSubscriptionVariables,
  APITypes.OnUpdateUnitOfMeasureSubscription
>;
export const onDeleteUnitOfMeasure = /* GraphQL */ `subscription OnDeleteUnitOfMeasure(
  $filter: ModelSubscriptionUnitOfMeasureFilterInput
) {
  onDeleteUnitOfMeasure(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteUnitOfMeasureSubscriptionVariables,
  APITypes.OnDeleteUnitOfMeasureSubscription
>;
export const onCreateProductImage = /* GraphQL */ `subscription OnCreateProductImage(
  $filter: ModelSubscriptionProductImageFilterInput
) {
  onCreateProductImage(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateProductImageSubscriptionVariables,
  APITypes.OnCreateProductImageSubscription
>;
export const onUpdateProductImage = /* GraphQL */ `subscription OnUpdateProductImage(
  $filter: ModelSubscriptionProductImageFilterInput
) {
  onUpdateProductImage(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateProductImageSubscriptionVariables,
  APITypes.OnUpdateProductImageSubscription
>;
export const onDeleteProductImage = /* GraphQL */ `subscription OnDeleteProductImage(
  $filter: ModelSubscriptionProductImageFilterInput
) {
  onDeleteProductImage(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteProductImageSubscriptionVariables,
  APITypes.OnDeleteProductImageSubscription
>;
export const onCreateCatalog = /* GraphQL */ `subscription OnCreateCatalog($filter: ModelSubscriptionCatalogFilterInput) {
  onCreateCatalog(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateCatalogSubscriptionVariables,
  APITypes.OnCreateCatalogSubscription
>;
export const onUpdateCatalog = /* GraphQL */ `subscription OnUpdateCatalog($filter: ModelSubscriptionCatalogFilterInput) {
  onUpdateCatalog(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateCatalogSubscriptionVariables,
  APITypes.OnUpdateCatalogSubscription
>;
export const onDeleteCatalog = /* GraphQL */ `subscription OnDeleteCatalog($filter: ModelSubscriptionCatalogFilterInput) {
  onDeleteCatalog(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteCatalogSubscriptionVariables,
  APITypes.OnDeleteCatalogSubscription
>;
export const onCreateProduct = /* GraphQL */ `subscription OnCreateProduct($filter: ModelSubscriptionProductFilterInput) {
  onCreateProduct(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateProductSubscriptionVariables,
  APITypes.OnCreateProductSubscription
>;
export const onUpdateProduct = /* GraphQL */ `subscription OnUpdateProduct($filter: ModelSubscriptionProductFilterInput) {
  onUpdateProduct(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateProductSubscriptionVariables,
  APITypes.OnUpdateProductSubscription
>;
export const onDeleteProduct = /* GraphQL */ `subscription OnDeleteProduct($filter: ModelSubscriptionProductFilterInput) {
  onDeleteProduct(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteProductSubscriptionVariables,
  APITypes.OnDeleteProductSubscription
>;
export const onCreateFeature = /* GraphQL */ `subscription OnCreateFeature($filter: ModelSubscriptionFeatureFilterInput) {
  onCreateFeature(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateFeatureSubscriptionVariables,
  APITypes.OnCreateFeatureSubscription
>;
export const onUpdateFeature = /* GraphQL */ `subscription OnUpdateFeature($filter: ModelSubscriptionFeatureFilterInput) {
  onUpdateFeature(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateFeatureSubscriptionVariables,
  APITypes.OnUpdateFeatureSubscription
>;
export const onDeleteFeature = /* GraphQL */ `subscription OnDeleteFeature($filter: ModelSubscriptionFeatureFilterInput) {
  onDeleteFeature(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteFeatureSubscriptionVariables,
  APITypes.OnDeleteFeatureSubscription
>;
export const onCreateProductIndustry = /* GraphQL */ `subscription OnCreateProductIndustry(
  $filter: ModelSubscriptionProductIndustryFilterInput
) {
  onCreateProductIndustry(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateProductIndustrySubscriptionVariables,
  APITypes.OnCreateProductIndustrySubscription
>;
export const onUpdateProductIndustry = /* GraphQL */ `subscription OnUpdateProductIndustry(
  $filter: ModelSubscriptionProductIndustryFilterInput
) {
  onUpdateProductIndustry(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateProductIndustrySubscriptionVariables,
  APITypes.OnUpdateProductIndustrySubscription
>;
export const onDeleteProductIndustry = /* GraphQL */ `subscription OnDeleteProductIndustry(
  $filter: ModelSubscriptionProductIndustryFilterInput
) {
  onDeleteProductIndustry(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteProductIndustrySubscriptionVariables,
  APITypes.OnDeleteProductIndustrySubscription
>;
export const onCreateProductClientNeed = /* GraphQL */ `subscription OnCreateProductClientNeed(
  $filter: ModelSubscriptionProductClientNeedFilterInput
) {
  onCreateProductClientNeed(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateProductClientNeedSubscriptionVariables,
  APITypes.OnCreateProductClientNeedSubscription
>;
export const onUpdateProductClientNeed = /* GraphQL */ `subscription OnUpdateProductClientNeed(
  $filter: ModelSubscriptionProductClientNeedFilterInput
) {
  onUpdateProductClientNeed(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateProductClientNeedSubscriptionVariables,
  APITypes.OnUpdateProductClientNeedSubscription
>;
export const onDeleteProductClientNeed = /* GraphQL */ `subscription OnDeleteProductClientNeed(
  $filter: ModelSubscriptionProductClientNeedFilterInput
) {
  onDeleteProductClientNeed(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteProductClientNeedSubscriptionVariables,
  APITypes.OnDeleteProductClientNeedSubscription
>;
export const onCreateProductFeature = /* GraphQL */ `subscription OnCreateProductFeature(
  $filter: ModelSubscriptionProductFeatureFilterInput
) {
  onCreateProductFeature(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateProductFeatureSubscriptionVariables,
  APITypes.OnCreateProductFeatureSubscription
>;
export const onUpdateProductFeature = /* GraphQL */ `subscription OnUpdateProductFeature(
  $filter: ModelSubscriptionProductFeatureFilterInput
) {
  onUpdateProductFeature(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateProductFeatureSubscriptionVariables,
  APITypes.OnUpdateProductFeatureSubscription
>;
export const onDeleteProductFeature = /* GraphQL */ `subscription OnDeleteProductFeature(
  $filter: ModelSubscriptionProductFeatureFilterInput
) {
  onDeleteProductFeature(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteProductFeatureSubscriptionVariables,
  APITypes.OnDeleteProductFeatureSubscription
>;
export const onCreateCatalogProduct = /* GraphQL */ `subscription OnCreateCatalogProduct(
  $filter: ModelSubscriptionCatalogProductFilterInput
) {
  onCreateCatalogProduct(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateCatalogProductSubscriptionVariables,
  APITypes.OnCreateCatalogProductSubscription
>;
export const onUpdateCatalogProduct = /* GraphQL */ `subscription OnUpdateCatalogProduct(
  $filter: ModelSubscriptionCatalogProductFilterInput
) {
  onUpdateCatalogProduct(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateCatalogProductSubscriptionVariables,
  APITypes.OnUpdateCatalogProductSubscription
>;
export const onDeleteCatalogProduct = /* GraphQL */ `subscription OnDeleteCatalogProduct(
  $filter: ModelSubscriptionCatalogProductFilterInput
) {
  onDeleteCatalogProduct(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteCatalogProductSubscriptionVariables,
  APITypes.OnDeleteCatalogProductSubscription
>;
