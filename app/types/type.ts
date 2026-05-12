export interface Company {
  companyName: string;
  activated: boolean;
  phone: string;
}

export interface User {
  _id: string;
  fName: string;
  lName: string;
  phone: string;
  role: string;
  activated: boolean;
}

//  oddiy ichki foydalanish uchun
export interface DateByCalendar {
  day: number;
  month: number;
  year: number;
}

/*                         FORMA                          */
export interface CategoryForm {
  categoryName: string;
  status: number;
  type: number;
  inOrOut: number;
  categoryID: string;
}
export interface SubCategoryForm {
  name: string;
  nameTwo: string;
  comment: string;
}
export interface TransactionForm {
  amount: number;
  comment: string;
  dds: number;
  categoryID: string;
  subCategoryID: string;
  walletID: string;
}
export interface NachisleniyaForm {
  amount: number;
  categoryID: string;
  subCategoryID: string;
  comment: string;
}
export interface HomeForm {
  homeName: string;
  floor: number;
  area: number;
  rooms: number;
  comment: string;
}
export interface CustomerForm {
  fName: string;
  lName: string;
  phone1: string;
  phone2: string;
}

/*                          USE                                  */
export interface Wallet {
  _id: string;
  walletName: string;
  color: string;
  balance: number;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
export interface Category {
  _id: string;
  categoryName: string;
  subCategories: SubCategory[];
  status: number;
  type: number;
  inOrOut: number;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
export interface SubCategory {
  _id: string;
  name: string;
  nameTwo: string;
  balance: number;
  comment: string;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
export interface Transaction {
  _id: string;
  amount: number;
  date: Date;
  comment: string;
  dds: number;
  inOrOut: number;
  categoryID: Category;
  subCategoryID: SubCategory;
  walletID: Wallet;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
export interface Nachisleniya {
  _id: string;
  amount: number;
  date: Date;
  categoryID: Category;
  subCategoryID: SubCategory;
  comment: string;
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
export interface Home {
  _id: string;
  homeName: string;
  floor: number;
  area: number;
  rooms: number;
  comment: string;
  status: number;
  images: string[];
  userID: User;
  createdAt: Date;
  updatedAt: Date;
}
