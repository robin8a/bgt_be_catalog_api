/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreateIndustryInput = {
  id?: string | null,
  name: string,
  icon_source: string,
  description: string,
};

export type ModelIndustryConditionInput = {
  name?: ModelStringInput | null,
  icon_source?: ModelStringInput | null,
  description?: ModelStringInput | null,
  and?: Array< ModelIndustryConditionInput | null > | null,
  or?: Array< ModelIndustryConditionInput | null > | null,
  not?: ModelIndustryConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null",
}


export type ModelSizeInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
};

export type Industry = {
  __typename: "Industry",
  id: string,
  name: string,
  icon_source: string,
  description: string,
  products?: ModelProductIndustryConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelProductIndustryConnection = {
  __typename: "ModelProductIndustryConnection",
  items:  Array<ProductIndustry | null >,
  nextToken?: string | null,
};

export type ProductIndustry = {
  __typename: "ProductIndustry",
  id: string,
  product?: Product | null,
  industry?: Industry | null,
  createdAt: string,
  updatedAt: string,
  industryProductsId?: string | null,
  productProductIndustriesId?: string | null,
};

export type Product = {
  __typename: "Product",
  id: string,
  name: string,
  description: string,
  status: string,
  origin?: string | null,
  ProductImages?: ModelProductImageConnection | null,
  ProductFeatures?: ModelProductFeatureConnection | null,
  ProductIndustries?: ModelProductIndustryConnection | null,
  ProductClientNeeds?: ModelProductClientNeedConnection | null,
  CatalogProducts?: ModelCatalogProductConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelProductImageConnection = {
  __typename: "ModelProductImageConnection",
  items:  Array<ProductImage | null >,
  nextToken?: string | null,
};

export type ProductImage = {
  __typename: "ProductImage",
  id: string,
  name: string,
  alt_text?: string | null,
  caption?: string | null,
  display_order?: number | null,
  is_primary?: boolean | null,
  s3_key?: string | null,
  s3_url?: string | null,
  file_size?: string | null,
  file_type?: string | null,
  product?: Product | null,
  createdAt: string,
  updatedAt: string,
  productProductImagesId?: string | null,
};

export type ModelProductFeatureConnection = {
  __typename: "ModelProductFeatureConnection",
  items:  Array<ProductFeature | null >,
  nextToken?: string | null,
};

export type ProductFeature = {
  __typename: "ProductFeature",
  id: string,
  value: string,
  product?: Product | null,
  feature?: Feature | null,
  createdAt: string,
  updatedAt: string,
  productProductFeaturesId?: string | null,
  featureProductFeaturesId?: string | null,
};

export type Feature = {
  __typename: "Feature",
  id: string,
  name: string,
  description: string,
  is_template: boolean,
  has_default_value: boolean,
  default_value?: string | null,
  order?: number | null,
  icon_source?: string | null,
  UnitOfMeasure?: UnitOfMeasure | null,
  FeatureType?: FeatureType | null,
  ProductFeatures?: ModelProductFeatureConnection | null,
  createdAt: string,
  updatedAt: string,
  featureTypeFeaturesId?: string | null,
  unitOfMeasureFeaturesId?: string | null,
};

export type UnitOfMeasure = {
  __typename: "UnitOfMeasure",
  id: string,
  engineering_unit: string,
  is_float?: boolean | null,
  features?: ModelFeatureConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelFeatureConnection = {
  __typename: "ModelFeatureConnection",
  items:  Array<Feature | null >,
  nextToken?: string | null,
};

export type FeatureType = {
  __typename: "FeatureType",
  id: string,
  name: string,
  description?: string | null,
  order?: number | null,
  is_highlighted?: boolean | null,
  highlighted_style?: string | null,
  features?: ModelFeatureConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelProductClientNeedConnection = {
  __typename: "ModelProductClientNeedConnection",
  items:  Array<ProductClientNeed | null >,
  nextToken?: string | null,
};

export type ProductClientNeed = {
  __typename: "ProductClientNeed",
  id: string,
  product?: Product | null,
  clientNeed?: ClientNeed | null,
  createdAt: string,
  updatedAt: string,
  clientNeedProductsId?: string | null,
  productProductClientNeedsId?: string | null,
};

export type ClientNeed = {
  __typename: "ClientNeed",
  id: string,
  name: string,
  icon_source: string,
  description: string,
  products?: ModelProductClientNeedConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type ModelCatalogProductConnection = {
  __typename: "ModelCatalogProductConnection",
  items:  Array<CatalogProduct | null >,
  nextToken?: string | null,
};

export type CatalogProduct = {
  __typename: "CatalogProduct",
  id: string,
  product?: Product | null,
  catalog?: Catalog | null,
  createdAt: string,
  updatedAt: string,
  catalogCatalogProductsId?: string | null,
  productCatalogProductsId?: string | null,
};

export type Catalog = {
  __typename: "Catalog",
  id: string,
  name: string,
  description?: string | null,
  status?: string | null,
  catalogProducts?: ModelCatalogProductConnection | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateIndustryInput = {
  id: string,
  name?: string | null,
  icon_source?: string | null,
  description?: string | null,
};

export type DeleteIndustryInput = {
  id: string,
};

export type CreateClientNeedInput = {
  id?: string | null,
  name: string,
  icon_source: string,
  description: string,
};

export type ModelClientNeedConditionInput = {
  name?: ModelStringInput | null,
  icon_source?: ModelStringInput | null,
  description?: ModelStringInput | null,
  and?: Array< ModelClientNeedConditionInput | null > | null,
  or?: Array< ModelClientNeedConditionInput | null > | null,
  not?: ModelClientNeedConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateClientNeedInput = {
  id: string,
  name?: string | null,
  icon_source?: string | null,
  description?: string | null,
};

export type DeleteClientNeedInput = {
  id: string,
};

export type CreateFeatureTypeInput = {
  id?: string | null,
  name: string,
  description?: string | null,
  order?: number | null,
  is_highlighted?: boolean | null,
  highlighted_style?: string | null,
};

export type ModelFeatureTypeConditionInput = {
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  order?: ModelIntInput | null,
  is_highlighted?: ModelBooleanInput | null,
  highlighted_style?: ModelStringInput | null,
  and?: Array< ModelFeatureTypeConditionInput | null > | null,
  or?: Array< ModelFeatureTypeConditionInput | null > | null,
  not?: ModelFeatureTypeConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type ModelBooleanInput = {
  ne?: boolean | null,
  eq?: boolean | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
};

export type UpdateFeatureTypeInput = {
  id: string,
  name?: string | null,
  description?: string | null,
  order?: number | null,
  is_highlighted?: boolean | null,
  highlighted_style?: string | null,
};

export type DeleteFeatureTypeInput = {
  id: string,
};

export type CreateUnitOfMeasureInput = {
  id?: string | null,
  engineering_unit: string,
  is_float?: boolean | null,
};

export type ModelUnitOfMeasureConditionInput = {
  engineering_unit?: ModelStringInput | null,
  is_float?: ModelBooleanInput | null,
  and?: Array< ModelUnitOfMeasureConditionInput | null > | null,
  or?: Array< ModelUnitOfMeasureConditionInput | null > | null,
  not?: ModelUnitOfMeasureConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateUnitOfMeasureInput = {
  id: string,
  engineering_unit?: string | null,
  is_float?: boolean | null,
};

export type DeleteUnitOfMeasureInput = {
  id: string,
};

export type CreateProductImageInput = {
  id?: string | null,
  name: string,
  alt_text?: string | null,
  caption?: string | null,
  display_order?: number | null,
  is_primary?: boolean | null,
  s3_key?: string | null,
  s3_url?: string | null,
  file_size?: string | null,
  file_type?: string | null,
  productProductImagesId?: string | null,
};

export type ModelProductImageConditionInput = {
  name?: ModelStringInput | null,
  alt_text?: ModelStringInput | null,
  caption?: ModelStringInput | null,
  display_order?: ModelIntInput | null,
  is_primary?: ModelBooleanInput | null,
  s3_key?: ModelStringInput | null,
  s3_url?: ModelStringInput | null,
  file_size?: ModelStringInput | null,
  file_type?: ModelStringInput | null,
  and?: Array< ModelProductImageConditionInput | null > | null,
  or?: Array< ModelProductImageConditionInput | null > | null,
  not?: ModelProductImageConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  productProductImagesId?: ModelIDInput | null,
};

export type ModelIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export type UpdateProductImageInput = {
  id: string,
  name?: string | null,
  alt_text?: string | null,
  caption?: string | null,
  display_order?: number | null,
  is_primary?: boolean | null,
  s3_key?: string | null,
  s3_url?: string | null,
  file_size?: string | null,
  file_type?: string | null,
  productProductImagesId?: string | null,
};

export type DeleteProductImageInput = {
  id: string,
};

export type CreateCatalogInput = {
  id?: string | null,
  name: string,
  description?: string | null,
  status?: string | null,
};

export type ModelCatalogConditionInput = {
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  status?: ModelStringInput | null,
  and?: Array< ModelCatalogConditionInput | null > | null,
  or?: Array< ModelCatalogConditionInput | null > | null,
  not?: ModelCatalogConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateCatalogInput = {
  id: string,
  name?: string | null,
  description?: string | null,
  status?: string | null,
};

export type DeleteCatalogInput = {
  id: string,
};

export type CreateProductInput = {
  id?: string | null,
  name: string,
  description: string,
  status: string,
  origin?: string | null,
};

export type ModelProductConditionInput = {
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  status?: ModelStringInput | null,
  origin?: ModelStringInput | null,
  and?: Array< ModelProductConditionInput | null > | null,
  or?: Array< ModelProductConditionInput | null > | null,
  not?: ModelProductConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type UpdateProductInput = {
  id: string,
  name?: string | null,
  description?: string | null,
  status?: string | null,
  origin?: string | null,
};

export type DeleteProductInput = {
  id: string,
};

export type CreateFeatureInput = {
  id?: string | null,
  name: string,
  description: string,
  is_template: boolean,
  has_default_value: boolean,
  default_value?: string | null,
  order?: number | null,
  icon_source?: string | null,
  featureTypeFeaturesId?: string | null,
  unitOfMeasureFeaturesId?: string | null,
};

export type ModelFeatureConditionInput = {
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  is_template?: ModelBooleanInput | null,
  has_default_value?: ModelBooleanInput | null,
  default_value?: ModelStringInput | null,
  order?: ModelIntInput | null,
  icon_source?: ModelStringInput | null,
  and?: Array< ModelFeatureConditionInput | null > | null,
  or?: Array< ModelFeatureConditionInput | null > | null,
  not?: ModelFeatureConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  featureTypeFeaturesId?: ModelIDInput | null,
  unitOfMeasureFeaturesId?: ModelIDInput | null,
};

export type UpdateFeatureInput = {
  id: string,
  name?: string | null,
  description?: string | null,
  is_template?: boolean | null,
  has_default_value?: boolean | null,
  default_value?: string | null,
  order?: number | null,
  icon_source?: string | null,
  featureTypeFeaturesId?: string | null,
  unitOfMeasureFeaturesId?: string | null,
};

export type DeleteFeatureInput = {
  id: string,
};

export type CreateProductIndustryInput = {
  id?: string | null,
  industryProductsId?: string | null,
  productProductIndustriesId?: string | null,
};

export type ModelProductIndustryConditionInput = {
  and?: Array< ModelProductIndustryConditionInput | null > | null,
  or?: Array< ModelProductIndustryConditionInput | null > | null,
  not?: ModelProductIndustryConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  industryProductsId?: ModelIDInput | null,
  productProductIndustriesId?: ModelIDInput | null,
};

export type UpdateProductIndustryInput = {
  id: string,
  industryProductsId?: string | null,
  productProductIndustriesId?: string | null,
};

export type DeleteProductIndustryInput = {
  id: string,
};

export type CreateProductClientNeedInput = {
  id?: string | null,
  clientNeedProductsId?: string | null,
  productProductClientNeedsId?: string | null,
};

export type ModelProductClientNeedConditionInput = {
  and?: Array< ModelProductClientNeedConditionInput | null > | null,
  or?: Array< ModelProductClientNeedConditionInput | null > | null,
  not?: ModelProductClientNeedConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  clientNeedProductsId?: ModelIDInput | null,
  productProductClientNeedsId?: ModelIDInput | null,
};

export type UpdateProductClientNeedInput = {
  id: string,
  clientNeedProductsId?: string | null,
  productProductClientNeedsId?: string | null,
};

export type DeleteProductClientNeedInput = {
  id: string,
};

export type CreateProductFeatureInput = {
  id?: string | null,
  value: string,
  productProductFeaturesId?: string | null,
  featureProductFeaturesId?: string | null,
};

export type ModelProductFeatureConditionInput = {
  value?: ModelStringInput | null,
  and?: Array< ModelProductFeatureConditionInput | null > | null,
  or?: Array< ModelProductFeatureConditionInput | null > | null,
  not?: ModelProductFeatureConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  productProductFeaturesId?: ModelIDInput | null,
  featureProductFeaturesId?: ModelIDInput | null,
};

export type UpdateProductFeatureInput = {
  id: string,
  value?: string | null,
  productProductFeaturesId?: string | null,
  featureProductFeaturesId?: string | null,
};

export type DeleteProductFeatureInput = {
  id: string,
};

export type CreateCatalogProductInput = {
  id?: string | null,
  catalogCatalogProductsId?: string | null,
  productCatalogProductsId?: string | null,
};

export type ModelCatalogProductConditionInput = {
  and?: Array< ModelCatalogProductConditionInput | null > | null,
  or?: Array< ModelCatalogProductConditionInput | null > | null,
  not?: ModelCatalogProductConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  catalogCatalogProductsId?: ModelIDInput | null,
  productCatalogProductsId?: ModelIDInput | null,
};

export type UpdateCatalogProductInput = {
  id: string,
  catalogCatalogProductsId?: string | null,
  productCatalogProductsId?: string | null,
};

export type DeleteCatalogProductInput = {
  id: string,
};

export type ModelIndustryFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  icon_source?: ModelStringInput | null,
  description?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelIndustryFilterInput | null > | null,
  or?: Array< ModelIndustryFilterInput | null > | null,
  not?: ModelIndustryFilterInput | null,
};

export type ModelIndustryConnection = {
  __typename: "ModelIndustryConnection",
  items:  Array<Industry | null >,
  nextToken?: string | null,
};

export type ModelClientNeedFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  icon_source?: ModelStringInput | null,
  description?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelClientNeedFilterInput | null > | null,
  or?: Array< ModelClientNeedFilterInput | null > | null,
  not?: ModelClientNeedFilterInput | null,
};

export type ModelClientNeedConnection = {
  __typename: "ModelClientNeedConnection",
  items:  Array<ClientNeed | null >,
  nextToken?: string | null,
};

export type ModelFeatureTypeFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  order?: ModelIntInput | null,
  is_highlighted?: ModelBooleanInput | null,
  highlighted_style?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelFeatureTypeFilterInput | null > | null,
  or?: Array< ModelFeatureTypeFilterInput | null > | null,
  not?: ModelFeatureTypeFilterInput | null,
};

export type ModelFeatureTypeConnection = {
  __typename: "ModelFeatureTypeConnection",
  items:  Array<FeatureType | null >,
  nextToken?: string | null,
};

export type ModelUnitOfMeasureFilterInput = {
  id?: ModelIDInput | null,
  engineering_unit?: ModelStringInput | null,
  is_float?: ModelBooleanInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelUnitOfMeasureFilterInput | null > | null,
  or?: Array< ModelUnitOfMeasureFilterInput | null > | null,
  not?: ModelUnitOfMeasureFilterInput | null,
};

export type ModelUnitOfMeasureConnection = {
  __typename: "ModelUnitOfMeasureConnection",
  items:  Array<UnitOfMeasure | null >,
  nextToken?: string | null,
};

export type ModelProductImageFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  alt_text?: ModelStringInput | null,
  caption?: ModelStringInput | null,
  display_order?: ModelIntInput | null,
  is_primary?: ModelBooleanInput | null,
  s3_key?: ModelStringInput | null,
  s3_url?: ModelStringInput | null,
  file_size?: ModelStringInput | null,
  file_type?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelProductImageFilterInput | null > | null,
  or?: Array< ModelProductImageFilterInput | null > | null,
  not?: ModelProductImageFilterInput | null,
  productProductImagesId?: ModelIDInput | null,
};

export type ModelCatalogFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  status?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelCatalogFilterInput | null > | null,
  or?: Array< ModelCatalogFilterInput | null > | null,
  not?: ModelCatalogFilterInput | null,
};

export type ModelCatalogConnection = {
  __typename: "ModelCatalogConnection",
  items:  Array<Catalog | null >,
  nextToken?: string | null,
};

export type ModelProductFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  status?: ModelStringInput | null,
  origin?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelProductFilterInput | null > | null,
  or?: Array< ModelProductFilterInput | null > | null,
  not?: ModelProductFilterInput | null,
};

export type ModelProductConnection = {
  __typename: "ModelProductConnection",
  items:  Array<Product | null >,
  nextToken?: string | null,
};

export type ModelFeatureFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  description?: ModelStringInput | null,
  is_template?: ModelBooleanInput | null,
  has_default_value?: ModelBooleanInput | null,
  default_value?: ModelStringInput | null,
  order?: ModelIntInput | null,
  icon_source?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelFeatureFilterInput | null > | null,
  or?: Array< ModelFeatureFilterInput | null > | null,
  not?: ModelFeatureFilterInput | null,
  featureTypeFeaturesId?: ModelIDInput | null,
  unitOfMeasureFeaturesId?: ModelIDInput | null,
};

export type ModelProductIndustryFilterInput = {
  id?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelProductIndustryFilterInput | null > | null,
  or?: Array< ModelProductIndustryFilterInput | null > | null,
  not?: ModelProductIndustryFilterInput | null,
  industryProductsId?: ModelIDInput | null,
  productProductIndustriesId?: ModelIDInput | null,
};

export type ModelProductClientNeedFilterInput = {
  id?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelProductClientNeedFilterInput | null > | null,
  or?: Array< ModelProductClientNeedFilterInput | null > | null,
  not?: ModelProductClientNeedFilterInput | null,
  clientNeedProductsId?: ModelIDInput | null,
  productProductClientNeedsId?: ModelIDInput | null,
};

export type ModelProductFeatureFilterInput = {
  id?: ModelIDInput | null,
  value?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelProductFeatureFilterInput | null > | null,
  or?: Array< ModelProductFeatureFilterInput | null > | null,
  not?: ModelProductFeatureFilterInput | null,
  productProductFeaturesId?: ModelIDInput | null,
  featureProductFeaturesId?: ModelIDInput | null,
};

export type ModelCatalogProductFilterInput = {
  id?: ModelIDInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelCatalogProductFilterInput | null > | null,
  or?: Array< ModelCatalogProductFilterInput | null > | null,
  not?: ModelCatalogProductFilterInput | null,
  catalogCatalogProductsId?: ModelIDInput | null,
  productCatalogProductsId?: ModelIDInput | null,
};

export type ModelSubscriptionIndustryFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  icon_source?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionIndustryFilterInput | null > | null,
  or?: Array< ModelSubscriptionIndustryFilterInput | null > | null,
  industryProductsId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionClientNeedFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  icon_source?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionClientNeedFilterInput | null > | null,
  or?: Array< ModelSubscriptionClientNeedFilterInput | null > | null,
  clientNeedProductsId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionFeatureTypeFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  order?: ModelSubscriptionIntInput | null,
  is_highlighted?: ModelSubscriptionBooleanInput | null,
  highlighted_style?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionFeatureTypeFilterInput | null > | null,
  or?: Array< ModelSubscriptionFeatureTypeFilterInput | null > | null,
  featureTypeFeaturesId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionIntInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
  in?: Array< number | null > | null,
  notIn?: Array< number | null > | null,
};

export type ModelSubscriptionBooleanInput = {
  ne?: boolean | null,
  eq?: boolean | null,
};

export type ModelSubscriptionUnitOfMeasureFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  engineering_unit?: ModelSubscriptionStringInput | null,
  is_float?: ModelSubscriptionBooleanInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionUnitOfMeasureFilterInput | null > | null,
  or?: Array< ModelSubscriptionUnitOfMeasureFilterInput | null > | null,
  unitOfMeasureFeaturesId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionProductImageFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  alt_text?: ModelSubscriptionStringInput | null,
  caption?: ModelSubscriptionStringInput | null,
  display_order?: ModelSubscriptionIntInput | null,
  is_primary?: ModelSubscriptionBooleanInput | null,
  s3_key?: ModelSubscriptionStringInput | null,
  s3_url?: ModelSubscriptionStringInput | null,
  file_size?: ModelSubscriptionStringInput | null,
  file_type?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionProductImageFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductImageFilterInput | null > | null,
};

export type ModelSubscriptionCatalogFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  status?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionCatalogFilterInput | null > | null,
  or?: Array< ModelSubscriptionCatalogFilterInput | null > | null,
  catalogCatalogProductsId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionProductFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  status?: ModelSubscriptionStringInput | null,
  origin?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionProductFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductFilterInput | null > | null,
  productProductImagesId?: ModelSubscriptionIDInput | null,
  productProductFeaturesId?: ModelSubscriptionIDInput | null,
  productProductIndustriesId?: ModelSubscriptionIDInput | null,
  productProductClientNeedsId?: ModelSubscriptionIDInput | null,
  productCatalogProductsId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionFeatureFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  description?: ModelSubscriptionStringInput | null,
  is_template?: ModelSubscriptionBooleanInput | null,
  has_default_value?: ModelSubscriptionBooleanInput | null,
  default_value?: ModelSubscriptionStringInput | null,
  order?: ModelSubscriptionIntInput | null,
  icon_source?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionFeatureFilterInput | null > | null,
  or?: Array< ModelSubscriptionFeatureFilterInput | null > | null,
  featureProductFeaturesId?: ModelSubscriptionIDInput | null,
};

export type ModelSubscriptionProductIndustryFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionProductIndustryFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductIndustryFilterInput | null > | null,
};

export type ModelSubscriptionProductClientNeedFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionProductClientNeedFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductClientNeedFilterInput | null > | null,
};

export type ModelSubscriptionProductFeatureFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  value?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionProductFeatureFilterInput | null > | null,
  or?: Array< ModelSubscriptionProductFeatureFilterInput | null > | null,
};

export type ModelSubscriptionCatalogProductFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionCatalogProductFilterInput | null > | null,
  or?: Array< ModelSubscriptionCatalogProductFilterInput | null > | null,
};

export type CreateIndustryMutationVariables = {
  input: CreateIndustryInput,
  condition?: ModelIndustryConditionInput | null,
};

export type CreateIndustryMutation = {
  createIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateIndustryMutationVariables = {
  input: UpdateIndustryInput,
  condition?: ModelIndustryConditionInput | null,
};

export type UpdateIndustryMutation = {
  updateIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteIndustryMutationVariables = {
  input: DeleteIndustryInput,
  condition?: ModelIndustryConditionInput | null,
};

export type DeleteIndustryMutation = {
  deleteIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateClientNeedMutationVariables = {
  input: CreateClientNeedInput,
  condition?: ModelClientNeedConditionInput | null,
};

export type CreateClientNeedMutation = {
  createClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateClientNeedMutationVariables = {
  input: UpdateClientNeedInput,
  condition?: ModelClientNeedConditionInput | null,
};

export type UpdateClientNeedMutation = {
  updateClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteClientNeedMutationVariables = {
  input: DeleteClientNeedInput,
  condition?: ModelClientNeedConditionInput | null,
};

export type DeleteClientNeedMutation = {
  deleteClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateFeatureTypeMutationVariables = {
  input: CreateFeatureTypeInput,
  condition?: ModelFeatureTypeConditionInput | null,
};

export type CreateFeatureTypeMutation = {
  createFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateFeatureTypeMutationVariables = {
  input: UpdateFeatureTypeInput,
  condition?: ModelFeatureTypeConditionInput | null,
};

export type UpdateFeatureTypeMutation = {
  updateFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteFeatureTypeMutationVariables = {
  input: DeleteFeatureTypeInput,
  condition?: ModelFeatureTypeConditionInput | null,
};

export type DeleteFeatureTypeMutation = {
  deleteFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateUnitOfMeasureMutationVariables = {
  input: CreateUnitOfMeasureInput,
  condition?: ModelUnitOfMeasureConditionInput | null,
};

export type CreateUnitOfMeasureMutation = {
  createUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateUnitOfMeasureMutationVariables = {
  input: UpdateUnitOfMeasureInput,
  condition?: ModelUnitOfMeasureConditionInput | null,
};

export type UpdateUnitOfMeasureMutation = {
  updateUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteUnitOfMeasureMutationVariables = {
  input: DeleteUnitOfMeasureInput,
  condition?: ModelUnitOfMeasureConditionInput | null,
};

export type DeleteUnitOfMeasureMutation = {
  deleteUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateProductImageMutationVariables = {
  input: CreateProductImageInput,
  condition?: ModelProductImageConditionInput | null,
};

export type CreateProductImageMutation = {
  createProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type UpdateProductImageMutationVariables = {
  input: UpdateProductImageInput,
  condition?: ModelProductImageConditionInput | null,
};

export type UpdateProductImageMutation = {
  updateProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type DeleteProductImageMutationVariables = {
  input: DeleteProductImageInput,
  condition?: ModelProductImageConditionInput | null,
};

export type DeleteProductImageMutation = {
  deleteProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type CreateCatalogMutationVariables = {
  input: CreateCatalogInput,
  condition?: ModelCatalogConditionInput | null,
};

export type CreateCatalogMutation = {
  createCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateCatalogMutationVariables = {
  input: UpdateCatalogInput,
  condition?: ModelCatalogConditionInput | null,
};

export type UpdateCatalogMutation = {
  updateCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteCatalogMutationVariables = {
  input: DeleteCatalogInput,
  condition?: ModelCatalogConditionInput | null,
};

export type DeleteCatalogMutation = {
  deleteCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateProductMutationVariables = {
  input: CreateProductInput,
  condition?: ModelProductConditionInput | null,
};

export type CreateProductMutation = {
  createProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateProductMutationVariables = {
  input: UpdateProductInput,
  condition?: ModelProductConditionInput | null,
};

export type UpdateProductMutation = {
  updateProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteProductMutationVariables = {
  input: DeleteProductInput,
  condition?: ModelProductConditionInput | null,
};

export type DeleteProductMutation = {
  deleteProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateFeatureMutationVariables = {
  input: CreateFeatureInput,
  condition?: ModelFeatureConditionInput | null,
};

export type CreateFeatureMutation = {
  createFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type UpdateFeatureMutationVariables = {
  input: UpdateFeatureInput,
  condition?: ModelFeatureConditionInput | null,
};

export type UpdateFeatureMutation = {
  updateFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type DeleteFeatureMutationVariables = {
  input: DeleteFeatureInput,
  condition?: ModelFeatureConditionInput | null,
};

export type DeleteFeatureMutation = {
  deleteFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type CreateProductIndustryMutationVariables = {
  input: CreateProductIndustryInput,
  condition?: ModelProductIndustryConditionInput | null,
};

export type CreateProductIndustryMutation = {
  createProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type UpdateProductIndustryMutationVariables = {
  input: UpdateProductIndustryInput,
  condition?: ModelProductIndustryConditionInput | null,
};

export type UpdateProductIndustryMutation = {
  updateProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type DeleteProductIndustryMutationVariables = {
  input: DeleteProductIndustryInput,
  condition?: ModelProductIndustryConditionInput | null,
};

export type DeleteProductIndustryMutation = {
  deleteProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type CreateProductClientNeedMutationVariables = {
  input: CreateProductClientNeedInput,
  condition?: ModelProductClientNeedConditionInput | null,
};

export type CreateProductClientNeedMutation = {
  createProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type UpdateProductClientNeedMutationVariables = {
  input: UpdateProductClientNeedInput,
  condition?: ModelProductClientNeedConditionInput | null,
};

export type UpdateProductClientNeedMutation = {
  updateProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type DeleteProductClientNeedMutationVariables = {
  input: DeleteProductClientNeedInput,
  condition?: ModelProductClientNeedConditionInput | null,
};

export type DeleteProductClientNeedMutation = {
  deleteProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type CreateProductFeatureMutationVariables = {
  input: CreateProductFeatureInput,
  condition?: ModelProductFeatureConditionInput | null,
};

export type CreateProductFeatureMutation = {
  createProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type UpdateProductFeatureMutationVariables = {
  input: UpdateProductFeatureInput,
  condition?: ModelProductFeatureConditionInput | null,
};

export type UpdateProductFeatureMutation = {
  updateProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type DeleteProductFeatureMutationVariables = {
  input: DeleteProductFeatureInput,
  condition?: ModelProductFeatureConditionInput | null,
};

export type DeleteProductFeatureMutation = {
  deleteProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type CreateCatalogProductMutationVariables = {
  input: CreateCatalogProductInput,
  condition?: ModelCatalogProductConditionInput | null,
};

export type CreateCatalogProductMutation = {
  createCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};

export type UpdateCatalogProductMutationVariables = {
  input: UpdateCatalogProductInput,
  condition?: ModelCatalogProductConditionInput | null,
};

export type UpdateCatalogProductMutation = {
  updateCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};

export type DeleteCatalogProductMutationVariables = {
  input: DeleteCatalogProductInput,
  condition?: ModelCatalogProductConditionInput | null,
};

export type DeleteCatalogProductMutation = {
  deleteCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};

export type GetIndustryQueryVariables = {
  id: string,
};

export type GetIndustryQuery = {
  getIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListIndustriesQueryVariables = {
  filter?: ModelIndustryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListIndustriesQuery = {
  listIndustries?:  {
    __typename: "ModelIndustryConnection",
    items:  Array< {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetClientNeedQueryVariables = {
  id: string,
};

export type GetClientNeedQuery = {
  getClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListClientNeedsQueryVariables = {
  filter?: ModelClientNeedFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListClientNeedsQuery = {
  listClientNeeds?:  {
    __typename: "ModelClientNeedConnection",
    items:  Array< {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetFeatureTypeQueryVariables = {
  id: string,
};

export type GetFeatureTypeQuery = {
  getFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListFeatureTypesQueryVariables = {
  filter?: ModelFeatureTypeFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListFeatureTypesQuery = {
  listFeatureTypes?:  {
    __typename: "ModelFeatureTypeConnection",
    items:  Array< {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetUnitOfMeasureQueryVariables = {
  id: string,
};

export type GetUnitOfMeasureQuery = {
  getUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListUnitOfMeasuresQueryVariables = {
  filter?: ModelUnitOfMeasureFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListUnitOfMeasuresQuery = {
  listUnitOfMeasures?:  {
    __typename: "ModelUnitOfMeasureConnection",
    items:  Array< {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductImageQueryVariables = {
  id: string,
};

export type GetProductImageQuery = {
  getProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type ListProductImagesQueryVariables = {
  filter?: ModelProductImageFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductImagesQuery = {
  listProductImages?:  {
    __typename: "ModelProductImageConnection",
    items:  Array< {
      __typename: "ProductImage",
      id: string,
      name: string,
      alt_text?: string | null,
      caption?: string | null,
      display_order?: number | null,
      is_primary?: boolean | null,
      s3_key?: string | null,
      s3_url?: string | null,
      file_size?: string | null,
      file_type?: string | null,
      createdAt: string,
      updatedAt: string,
      productProductImagesId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetCatalogQueryVariables = {
  id: string,
};

export type GetCatalogQuery = {
  getCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListCatalogsQueryVariables = {
  filter?: ModelCatalogFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListCatalogsQuery = {
  listCatalogs?:  {
    __typename: "ModelCatalogConnection",
    items:  Array< {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductQueryVariables = {
  id: string,
};

export type GetProductQuery = {
  getProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListProductsQueryVariables = {
  filter?: ModelProductFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductsQuery = {
  listProducts?:  {
    __typename: "ModelProductConnection",
    items:  Array< {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetFeatureQueryVariables = {
  id: string,
};

export type GetFeatureQuery = {
  getFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type ListFeaturesQueryVariables = {
  filter?: ModelFeatureFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListFeaturesQuery = {
  listFeatures?:  {
    __typename: "ModelFeatureConnection",
    items:  Array< {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductIndustryQueryVariables = {
  id: string,
};

export type GetProductIndustryQuery = {
  getProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type ListProductIndustriesQueryVariables = {
  filter?: ModelProductIndustryFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductIndustriesQuery = {
  listProductIndustries?:  {
    __typename: "ModelProductIndustryConnection",
    items:  Array< {
      __typename: "ProductIndustry",
      id: string,
      createdAt: string,
      updatedAt: string,
      industryProductsId?: string | null,
      productProductIndustriesId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductClientNeedQueryVariables = {
  id: string,
};

export type GetProductClientNeedQuery = {
  getProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type ListProductClientNeedsQueryVariables = {
  filter?: ModelProductClientNeedFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductClientNeedsQuery = {
  listProductClientNeeds?:  {
    __typename: "ModelProductClientNeedConnection",
    items:  Array< {
      __typename: "ProductClientNeed",
      id: string,
      createdAt: string,
      updatedAt: string,
      clientNeedProductsId?: string | null,
      productProductClientNeedsId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetProductFeatureQueryVariables = {
  id: string,
};

export type GetProductFeatureQuery = {
  getProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type ListProductFeaturesQueryVariables = {
  filter?: ModelProductFeatureFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListProductFeaturesQuery = {
  listProductFeatures?:  {
    __typename: "ModelProductFeatureConnection",
    items:  Array< {
      __typename: "ProductFeature",
      id: string,
      value: string,
      createdAt: string,
      updatedAt: string,
      productProductFeaturesId?: string | null,
      featureProductFeaturesId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetCatalogProductQueryVariables = {
  id: string,
};

export type GetCatalogProductQuery = {
  getCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};

export type ListCatalogProductsQueryVariables = {
  filter?: ModelCatalogProductFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListCatalogProductsQuery = {
  listCatalogProducts?:  {
    __typename: "ModelCatalogProductConnection",
    items:  Array< {
      __typename: "CatalogProduct",
      id: string,
      createdAt: string,
      updatedAt: string,
      catalogCatalogProductsId?: string | null,
      productCatalogProductsId?: string | null,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type OnCreateIndustrySubscriptionVariables = {
  filter?: ModelSubscriptionIndustryFilterInput | null,
};

export type OnCreateIndustrySubscription = {
  onCreateIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateIndustrySubscriptionVariables = {
  filter?: ModelSubscriptionIndustryFilterInput | null,
};

export type OnUpdateIndustrySubscription = {
  onUpdateIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteIndustrySubscriptionVariables = {
  filter?: ModelSubscriptionIndustryFilterInput | null,
};

export type OnDeleteIndustrySubscription = {
  onDeleteIndustry?:  {
    __typename: "Industry",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateClientNeedSubscriptionVariables = {
  filter?: ModelSubscriptionClientNeedFilterInput | null,
};

export type OnCreateClientNeedSubscription = {
  onCreateClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateClientNeedSubscriptionVariables = {
  filter?: ModelSubscriptionClientNeedFilterInput | null,
};

export type OnUpdateClientNeedSubscription = {
  onUpdateClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteClientNeedSubscriptionVariables = {
  filter?: ModelSubscriptionClientNeedFilterInput | null,
};

export type OnDeleteClientNeedSubscription = {
  onDeleteClientNeed?:  {
    __typename: "ClientNeed",
    id: string,
    name: string,
    icon_source: string,
    description: string,
    products?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateFeatureTypeSubscriptionVariables = {
  filter?: ModelSubscriptionFeatureTypeFilterInput | null,
};

export type OnCreateFeatureTypeSubscription = {
  onCreateFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateFeatureTypeSubscriptionVariables = {
  filter?: ModelSubscriptionFeatureTypeFilterInput | null,
};

export type OnUpdateFeatureTypeSubscription = {
  onUpdateFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteFeatureTypeSubscriptionVariables = {
  filter?: ModelSubscriptionFeatureTypeFilterInput | null,
};

export type OnDeleteFeatureTypeSubscription = {
  onDeleteFeatureType?:  {
    __typename: "FeatureType",
    id: string,
    name: string,
    description?: string | null,
    order?: number | null,
    is_highlighted?: boolean | null,
    highlighted_style?: string | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateUnitOfMeasureSubscriptionVariables = {
  filter?: ModelSubscriptionUnitOfMeasureFilterInput | null,
};

export type OnCreateUnitOfMeasureSubscription = {
  onCreateUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateUnitOfMeasureSubscriptionVariables = {
  filter?: ModelSubscriptionUnitOfMeasureFilterInput | null,
};

export type OnUpdateUnitOfMeasureSubscription = {
  onUpdateUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteUnitOfMeasureSubscriptionVariables = {
  filter?: ModelSubscriptionUnitOfMeasureFilterInput | null,
};

export type OnDeleteUnitOfMeasureSubscription = {
  onDeleteUnitOfMeasure?:  {
    __typename: "UnitOfMeasure",
    id: string,
    engineering_unit: string,
    is_float?: boolean | null,
    features?:  {
      __typename: "ModelFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateProductImageSubscriptionVariables = {
  filter?: ModelSubscriptionProductImageFilterInput | null,
};

export type OnCreateProductImageSubscription = {
  onCreateProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type OnUpdateProductImageSubscriptionVariables = {
  filter?: ModelSubscriptionProductImageFilterInput | null,
};

export type OnUpdateProductImageSubscription = {
  onUpdateProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type OnDeleteProductImageSubscriptionVariables = {
  filter?: ModelSubscriptionProductImageFilterInput | null,
};

export type OnDeleteProductImageSubscription = {
  onDeleteProductImage?:  {
    __typename: "ProductImage",
    id: string,
    name: string,
    alt_text?: string | null,
    caption?: string | null,
    display_order?: number | null,
    is_primary?: boolean | null,
    s3_key?: string | null,
    s3_url?: string | null,
    file_size?: string | null,
    file_type?: string | null,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductImagesId?: string | null,
  } | null,
};

export type OnCreateCatalogSubscriptionVariables = {
  filter?: ModelSubscriptionCatalogFilterInput | null,
};

export type OnCreateCatalogSubscription = {
  onCreateCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateCatalogSubscriptionVariables = {
  filter?: ModelSubscriptionCatalogFilterInput | null,
};

export type OnUpdateCatalogSubscription = {
  onUpdateCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteCatalogSubscriptionVariables = {
  filter?: ModelSubscriptionCatalogFilterInput | null,
};

export type OnDeleteCatalogSubscription = {
  onDeleteCatalog?:  {
    __typename: "Catalog",
    id: string,
    name: string,
    description?: string | null,
    status?: string | null,
    catalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateProductSubscriptionVariables = {
  filter?: ModelSubscriptionProductFilterInput | null,
};

export type OnCreateProductSubscription = {
  onCreateProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateProductSubscriptionVariables = {
  filter?: ModelSubscriptionProductFilterInput | null,
};

export type OnUpdateProductSubscription = {
  onUpdateProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteProductSubscriptionVariables = {
  filter?: ModelSubscriptionProductFilterInput | null,
};

export type OnDeleteProductSubscription = {
  onDeleteProduct?:  {
    __typename: "Product",
    id: string,
    name: string,
    description: string,
    status: string,
    origin?: string | null,
    ProductImages?:  {
      __typename: "ModelProductImageConnection",
      nextToken?: string | null,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    ProductIndustries?:  {
      __typename: "ModelProductIndustryConnection",
      nextToken?: string | null,
    } | null,
    ProductClientNeeds?:  {
      __typename: "ModelProductClientNeedConnection",
      nextToken?: string | null,
    } | null,
    CatalogProducts?:  {
      __typename: "ModelCatalogProductConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateFeatureSubscriptionVariables = {
  filter?: ModelSubscriptionFeatureFilterInput | null,
};

export type OnCreateFeatureSubscription = {
  onCreateFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type OnUpdateFeatureSubscriptionVariables = {
  filter?: ModelSubscriptionFeatureFilterInput | null,
};

export type OnUpdateFeatureSubscription = {
  onUpdateFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type OnDeleteFeatureSubscriptionVariables = {
  filter?: ModelSubscriptionFeatureFilterInput | null,
};

export type OnDeleteFeatureSubscription = {
  onDeleteFeature?:  {
    __typename: "Feature",
    id: string,
    name: string,
    description: string,
    is_template: boolean,
    has_default_value: boolean,
    default_value?: string | null,
    order?: number | null,
    icon_source?: string | null,
    UnitOfMeasure?:  {
      __typename: "UnitOfMeasure",
      id: string,
      engineering_unit: string,
      is_float?: boolean | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    FeatureType?:  {
      __typename: "FeatureType",
      id: string,
      name: string,
      description?: string | null,
      order?: number | null,
      is_highlighted?: boolean | null,
      highlighted_style?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    ProductFeatures?:  {
      __typename: "ModelProductFeatureConnection",
      nextToken?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    featureTypeFeaturesId?: string | null,
    unitOfMeasureFeaturesId?: string | null,
  } | null,
};

export type OnCreateProductIndustrySubscriptionVariables = {
  filter?: ModelSubscriptionProductIndustryFilterInput | null,
};

export type OnCreateProductIndustrySubscription = {
  onCreateProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type OnUpdateProductIndustrySubscriptionVariables = {
  filter?: ModelSubscriptionProductIndustryFilterInput | null,
};

export type OnUpdateProductIndustrySubscription = {
  onUpdateProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type OnDeleteProductIndustrySubscriptionVariables = {
  filter?: ModelSubscriptionProductIndustryFilterInput | null,
};

export type OnDeleteProductIndustrySubscription = {
  onDeleteProductIndustry?:  {
    __typename: "ProductIndustry",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    industry?:  {
      __typename: "Industry",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    industryProductsId?: string | null,
    productProductIndustriesId?: string | null,
  } | null,
};

export type OnCreateProductClientNeedSubscriptionVariables = {
  filter?: ModelSubscriptionProductClientNeedFilterInput | null,
};

export type OnCreateProductClientNeedSubscription = {
  onCreateProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type OnUpdateProductClientNeedSubscriptionVariables = {
  filter?: ModelSubscriptionProductClientNeedFilterInput | null,
};

export type OnUpdateProductClientNeedSubscription = {
  onUpdateProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type OnDeleteProductClientNeedSubscriptionVariables = {
  filter?: ModelSubscriptionProductClientNeedFilterInput | null,
};

export type OnDeleteProductClientNeedSubscription = {
  onDeleteProductClientNeed?:  {
    __typename: "ProductClientNeed",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    clientNeed?:  {
      __typename: "ClientNeed",
      id: string,
      name: string,
      icon_source: string,
      description: string,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    clientNeedProductsId?: string | null,
    productProductClientNeedsId?: string | null,
  } | null,
};

export type OnCreateProductFeatureSubscriptionVariables = {
  filter?: ModelSubscriptionProductFeatureFilterInput | null,
};

export type OnCreateProductFeatureSubscription = {
  onCreateProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type OnUpdateProductFeatureSubscriptionVariables = {
  filter?: ModelSubscriptionProductFeatureFilterInput | null,
};

export type OnUpdateProductFeatureSubscription = {
  onUpdateProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type OnDeleteProductFeatureSubscriptionVariables = {
  filter?: ModelSubscriptionProductFeatureFilterInput | null,
};

export type OnDeleteProductFeatureSubscription = {
  onDeleteProductFeature?:  {
    __typename: "ProductFeature",
    id: string,
    value: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    feature?:  {
      __typename: "Feature",
      id: string,
      name: string,
      description: string,
      is_template: boolean,
      has_default_value: boolean,
      default_value?: string | null,
      order?: number | null,
      icon_source?: string | null,
      createdAt: string,
      updatedAt: string,
      featureTypeFeaturesId?: string | null,
      unitOfMeasureFeaturesId?: string | null,
    } | null,
    createdAt: string,
    updatedAt: string,
    productProductFeaturesId?: string | null,
    featureProductFeaturesId?: string | null,
  } | null,
};

export type OnCreateCatalogProductSubscriptionVariables = {
  filter?: ModelSubscriptionCatalogProductFilterInput | null,
};

export type OnCreateCatalogProductSubscription = {
  onCreateCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};

export type OnUpdateCatalogProductSubscriptionVariables = {
  filter?: ModelSubscriptionCatalogProductFilterInput | null,
};

export type OnUpdateCatalogProductSubscription = {
  onUpdateCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};

export type OnDeleteCatalogProductSubscriptionVariables = {
  filter?: ModelSubscriptionCatalogProductFilterInput | null,
};

export type OnDeleteCatalogProductSubscription = {
  onDeleteCatalogProduct?:  {
    __typename: "CatalogProduct",
    id: string,
    product?:  {
      __typename: "Product",
      id: string,
      name: string,
      description: string,
      status: string,
      origin?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    catalog?:  {
      __typename: "Catalog",
      id: string,
      name: string,
      description?: string | null,
      status?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null,
    createdAt: string,
    updatedAt: string,
    catalogCatalogProductsId?: string | null,
    productCatalogProductsId?: string | null,
  } | null,
};
