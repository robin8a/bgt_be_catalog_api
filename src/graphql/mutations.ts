/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createIndustry = /* GraphQL */ `mutation CreateIndustry(
  $input: CreateIndustryInput!
  $condition: ModelIndustryConditionInput
) {
  createIndustry(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateIndustryMutationVariables,
  APITypes.CreateIndustryMutation
>;
export const updateIndustry = /* GraphQL */ `mutation UpdateIndustry(
  $input: UpdateIndustryInput!
  $condition: ModelIndustryConditionInput
) {
  updateIndustry(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateIndustryMutationVariables,
  APITypes.UpdateIndustryMutation
>;
export const deleteIndustry = /* GraphQL */ `mutation DeleteIndustry(
  $input: DeleteIndustryInput!
  $condition: ModelIndustryConditionInput
) {
  deleteIndustry(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteIndustryMutationVariables,
  APITypes.DeleteIndustryMutation
>;
export const createClientNeed = /* GraphQL */ `mutation CreateClientNeed(
  $input: CreateClientNeedInput!
  $condition: ModelClientNeedConditionInput
) {
  createClientNeed(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateClientNeedMutationVariables,
  APITypes.CreateClientNeedMutation
>;
export const updateClientNeed = /* GraphQL */ `mutation UpdateClientNeed(
  $input: UpdateClientNeedInput!
  $condition: ModelClientNeedConditionInput
) {
  updateClientNeed(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateClientNeedMutationVariables,
  APITypes.UpdateClientNeedMutation
>;
export const deleteClientNeed = /* GraphQL */ `mutation DeleteClientNeed(
  $input: DeleteClientNeedInput!
  $condition: ModelClientNeedConditionInput
) {
  deleteClientNeed(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteClientNeedMutationVariables,
  APITypes.DeleteClientNeedMutation
>;
export const createFeatureType = /* GraphQL */ `mutation CreateFeatureType(
  $input: CreateFeatureTypeInput!
  $condition: ModelFeatureTypeConditionInput
) {
  createFeatureType(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateFeatureTypeMutationVariables,
  APITypes.CreateFeatureTypeMutation
>;
export const updateFeatureType = /* GraphQL */ `mutation UpdateFeatureType(
  $input: UpdateFeatureTypeInput!
  $condition: ModelFeatureTypeConditionInput
) {
  updateFeatureType(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateFeatureTypeMutationVariables,
  APITypes.UpdateFeatureTypeMutation
>;
export const deleteFeatureType = /* GraphQL */ `mutation DeleteFeatureType(
  $input: DeleteFeatureTypeInput!
  $condition: ModelFeatureTypeConditionInput
) {
  deleteFeatureType(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteFeatureTypeMutationVariables,
  APITypes.DeleteFeatureTypeMutation
>;
export const createUnitOfMeasure = /* GraphQL */ `mutation CreateUnitOfMeasure(
  $input: CreateUnitOfMeasureInput!
  $condition: ModelUnitOfMeasureConditionInput
) {
  createUnitOfMeasure(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateUnitOfMeasureMutationVariables,
  APITypes.CreateUnitOfMeasureMutation
>;
export const updateUnitOfMeasure = /* GraphQL */ `mutation UpdateUnitOfMeasure(
  $input: UpdateUnitOfMeasureInput!
  $condition: ModelUnitOfMeasureConditionInput
) {
  updateUnitOfMeasure(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateUnitOfMeasureMutationVariables,
  APITypes.UpdateUnitOfMeasureMutation
>;
export const deleteUnitOfMeasure = /* GraphQL */ `mutation DeleteUnitOfMeasure(
  $input: DeleteUnitOfMeasureInput!
  $condition: ModelUnitOfMeasureConditionInput
) {
  deleteUnitOfMeasure(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteUnitOfMeasureMutationVariables,
  APITypes.DeleteUnitOfMeasureMutation
>;
export const createProductImage = /* GraphQL */ `mutation CreateProductImage(
  $input: CreateProductImageInput!
  $condition: ModelProductImageConditionInput
) {
  createProductImage(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateProductImageMutationVariables,
  APITypes.CreateProductImageMutation
>;
export const updateProductImage = /* GraphQL */ `mutation UpdateProductImage(
  $input: UpdateProductImageInput!
  $condition: ModelProductImageConditionInput
) {
  updateProductImage(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateProductImageMutationVariables,
  APITypes.UpdateProductImageMutation
>;
export const deleteProductImage = /* GraphQL */ `mutation DeleteProductImage(
  $input: DeleteProductImageInput!
  $condition: ModelProductImageConditionInput
) {
  deleteProductImage(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteProductImageMutationVariables,
  APITypes.DeleteProductImageMutation
>;
export const createCatalog = /* GraphQL */ `mutation CreateCatalog(
  $input: CreateCatalogInput!
  $condition: ModelCatalogConditionInput
) {
  createCatalog(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateCatalogMutationVariables,
  APITypes.CreateCatalogMutation
>;
export const updateCatalog = /* GraphQL */ `mutation UpdateCatalog(
  $input: UpdateCatalogInput!
  $condition: ModelCatalogConditionInput
) {
  updateCatalog(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateCatalogMutationVariables,
  APITypes.UpdateCatalogMutation
>;
export const deleteCatalog = /* GraphQL */ `mutation DeleteCatalog(
  $input: DeleteCatalogInput!
  $condition: ModelCatalogConditionInput
) {
  deleteCatalog(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteCatalogMutationVariables,
  APITypes.DeleteCatalogMutation
>;
export const createProduct = /* GraphQL */ `mutation CreateProduct(
  $input: CreateProductInput!
  $condition: ModelProductConditionInput
) {
  createProduct(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateProductMutationVariables,
  APITypes.CreateProductMutation
>;
export const updateProduct = /* GraphQL */ `mutation UpdateProduct(
  $input: UpdateProductInput!
  $condition: ModelProductConditionInput
) {
  updateProduct(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateProductMutationVariables,
  APITypes.UpdateProductMutation
>;
export const deleteProduct = /* GraphQL */ `mutation DeleteProduct(
  $input: DeleteProductInput!
  $condition: ModelProductConditionInput
) {
  deleteProduct(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteProductMutationVariables,
  APITypes.DeleteProductMutation
>;
export const createFeature = /* GraphQL */ `mutation CreateFeature(
  $input: CreateFeatureInput!
  $condition: ModelFeatureConditionInput
) {
  createFeature(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateFeatureMutationVariables,
  APITypes.CreateFeatureMutation
>;
export const updateFeature = /* GraphQL */ `mutation UpdateFeature(
  $input: UpdateFeatureInput!
  $condition: ModelFeatureConditionInput
) {
  updateFeature(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateFeatureMutationVariables,
  APITypes.UpdateFeatureMutation
>;
export const deleteFeature = /* GraphQL */ `mutation DeleteFeature(
  $input: DeleteFeatureInput!
  $condition: ModelFeatureConditionInput
) {
  deleteFeature(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteFeatureMutationVariables,
  APITypes.DeleteFeatureMutation
>;
export const createProductIndustry = /* GraphQL */ `mutation CreateProductIndustry(
  $input: CreateProductIndustryInput!
  $condition: ModelProductIndustryConditionInput
) {
  createProductIndustry(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateProductIndustryMutationVariables,
  APITypes.CreateProductIndustryMutation
>;
export const updateProductIndustry = /* GraphQL */ `mutation UpdateProductIndustry(
  $input: UpdateProductIndustryInput!
  $condition: ModelProductIndustryConditionInput
) {
  updateProductIndustry(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateProductIndustryMutationVariables,
  APITypes.UpdateProductIndustryMutation
>;
export const deleteProductIndustry = /* GraphQL */ `mutation DeleteProductIndustry(
  $input: DeleteProductIndustryInput!
  $condition: ModelProductIndustryConditionInput
) {
  deleteProductIndustry(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteProductIndustryMutationVariables,
  APITypes.DeleteProductIndustryMutation
>;
export const createProductClientNeed = /* GraphQL */ `mutation CreateProductClientNeed(
  $input: CreateProductClientNeedInput!
  $condition: ModelProductClientNeedConditionInput
) {
  createProductClientNeed(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateProductClientNeedMutationVariables,
  APITypes.CreateProductClientNeedMutation
>;
export const updateProductClientNeed = /* GraphQL */ `mutation UpdateProductClientNeed(
  $input: UpdateProductClientNeedInput!
  $condition: ModelProductClientNeedConditionInput
) {
  updateProductClientNeed(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateProductClientNeedMutationVariables,
  APITypes.UpdateProductClientNeedMutation
>;
export const deleteProductClientNeed = /* GraphQL */ `mutation DeleteProductClientNeed(
  $input: DeleteProductClientNeedInput!
  $condition: ModelProductClientNeedConditionInput
) {
  deleteProductClientNeed(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteProductClientNeedMutationVariables,
  APITypes.DeleteProductClientNeedMutation
>;
export const createProductFeature = /* GraphQL */ `mutation CreateProductFeature(
  $input: CreateProductFeatureInput!
  $condition: ModelProductFeatureConditionInput
) {
  createProductFeature(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateProductFeatureMutationVariables,
  APITypes.CreateProductFeatureMutation
>;
export const updateProductFeature = /* GraphQL */ `mutation UpdateProductFeature(
  $input: UpdateProductFeatureInput!
  $condition: ModelProductFeatureConditionInput
) {
  updateProductFeature(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateProductFeatureMutationVariables,
  APITypes.UpdateProductFeatureMutation
>;
export const deleteProductFeature = /* GraphQL */ `mutation DeleteProductFeature(
  $input: DeleteProductFeatureInput!
  $condition: ModelProductFeatureConditionInput
) {
  deleteProductFeature(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteProductFeatureMutationVariables,
  APITypes.DeleteProductFeatureMutation
>;
export const createCatalogProduct = /* GraphQL */ `mutation CreateCatalogProduct(
  $input: CreateCatalogProductInput!
  $condition: ModelCatalogProductConditionInput
) {
  createCatalogProduct(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateCatalogProductMutationVariables,
  APITypes.CreateCatalogProductMutation
>;
export const updateCatalogProduct = /* GraphQL */ `mutation UpdateCatalogProduct(
  $input: UpdateCatalogProductInput!
  $condition: ModelCatalogProductConditionInput
) {
  updateCatalogProduct(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateCatalogProductMutationVariables,
  APITypes.UpdateCatalogProductMutation
>;
export const deleteCatalogProduct = /* GraphQL */ `mutation DeleteCatalogProduct(
  $input: DeleteCatalogProductInput!
  $condition: ModelCatalogProductConditionInput
) {
  deleteCatalogProduct(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteCatalogProductMutationVariables,
  APITypes.DeleteCatalogProductMutation
>;
