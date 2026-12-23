export interface RegisterModel {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  address: ShippingAddress ;
  acceptTerms: boolean;
}
  export interface ShippingAddress {
  city: string;
  postalCode: string;
}

