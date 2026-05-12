/* 			FORM			 */

import type { User, Home, Category, SubCategory } from "./type";

export interface SkladResponsibleUserForm {
  responsibleUserID: string;
  comment: string;
  skladHouseID: string;
}
export interface SkladCategoryForm {
  name: string;
  description: string;
}

export interface SkladProductForm {
  name: string;
  skladCategoryID: string;
  unit: string;
  type: number;
}

export interface SkladTransactionForm {
  type: number;
  skladProductID: string;
  amount: number;
  price: number;
  totalSum: number;
  homeID: string;
  skladHouseID: string;
  categoryID: string;
  subCategoryID: string;
  comment: string;
}

export interface SkladHouseForm {
  name: string;
  comment: string;
}

/* 				USE				 */
export interface SkladResponsibleUser {
  _id: string;
  responsibleUserID: User;
  skladHouseID: string;
  comment: string;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkladCategory {
  _id: string;
  name: string;
  description: string;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkladProduct {
  _id: string;
  name: string;
  skladCategoryID: SkladCategory;
  unit: string;
  type: number;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkladTransaction {
  _id: string;
  type: number;
  skladProductID: SkladProduct;
  skladHouseID: SkladHouse;
  amount: number;
  price: number;
  totalSum: number;
  homeID: Home;
  comment: string;
  date: Date;
  images: string[];
  userID: User;
  categoryID: Category;
  subCategoryID: SubCategory;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkladHouse {
  _id: string;
  name: string;
  totalSum: number;
  comment: string;
  responsibleUserID: User;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface SkladStock {
  _id: string;
  productID: SkladProduct;
  skladHouseID: SkladHouse;
  amount: number;
  onePrice: number;
  totalSum: number;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
