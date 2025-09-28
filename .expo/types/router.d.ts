/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string = string> extends Record<string, unknown> {
      StaticRoutes: `/` | `/_sitemap` | `/admin` | `/admin/` | `/admin/add-edit-product` | `/admin/categories` | `/admin/coupons` | `/admin/delivery-settings` | `/admin/orders` | `/admin/products` | `/admin/razorpay-settings` | `/admin/settings` | `/admin/users` | `/auth` | `/auth/` | `/auth/login` | `/auth/signup` | `/customer` | `/customer/` | `/customer/add-address` | `/customer/add-payment` | `/customer/addresses` | `/customer/cart` | `/customer/checkout` | `/customer/checkout/` | `/customer/checkout/select-address` | `/customer/checkout/select-payment` | `/customer/orders` | `/customer/payments` | `/customer/profile` | `/customer/search` | `/delivery` | `/delivery/` | `/delivery/map` | `/delivery/orders` | `/delivery/profile`;
      DynamicRoutes: `/customer/order-detail/${Router.SingleRoutePart<T>}` | `/customer/product-detail/${Router.SingleRoutePart<T>}`;
      DynamicRouteTemplate: `/customer/order-detail/[id]` | `/customer/product-detail/[id]`;
    }
  }
}
