// lib/shopify.ts
import { shopifyApi, LATEST_API_VERSION } from '@shopify/shopify-api'
import { restResources } from '@shopify/shopify-api/rest/admin/2025-04'
import { MemorySessionStorage } from '@shopify/shopify-app-session-storage-memory'
import { ShopifyStore } from '@/types/audit'

// Import the Node.js runtime adapter
import '@shopify/shopify-api/adapters/node'

// Configure Shopify API
export const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_API_KEY!,
  apiSecretKey: process.env.SHOPIFY_API_SECRET!,
  scopes: process.env.SHOPIFY_SCOPES!.split(','),
  hostName: process.env.NEXT_PUBLIC_APP_URL!.replace('https://', '').replace('http://', ''),
  apiVersion: LATEST_API_VERSION,
  isEmbeddedApp: false,
  restResources,
  sessionStorage: new MemorySessionStorage(),
})

export class ShopifyClient {
  private accessToken: string
  private shopDomain: string

  constructor(shopDomain: string, accessToken: string) {
    this.shopDomain = shopDomain
    this.accessToken = accessToken
  }

  async getShopInfo(): Promise<ShopifyStore> {
    const session = shopify.session.customAppSession(this.shopDomain)
    session.accessToken = this.accessToken

    try {
      const client = new shopify.clients.Rest({ session })
      const response = await client.get({ path: 'shop' })
      return response.body.shop as ShopifyStore
    } catch (error) {
      console.error('Error fetching shop info:', error)
      throw new Error('Failed to fetch shop information')
    }
  }

  async getProducts(limit = 50) {
    const session = shopify.session.customAppSession(this.shopDomain)
    session.accessToken = this.accessToken

    try {
      const client = new shopify.clients.Rest({ session })
      const response = await client.get({
        path: 'products',
        query: { limit: limit.toString() }
      })
      return response.body.products
    } catch (error) {
      console.error('Error fetching products:', error)
      throw new Error('Failed to fetch products')
    }
  }

  async getTheme() {
    const session = shopify.session.customAppSession(this.shopDomain)
    session.accessToken = this.accessToken

    try {
      const client = new shopify.clients.Rest({ session })
      const response = await client.get({
        path: 'themes',
        query: { role: 'main' }
      })
      return response.body.themes[0]
    } catch (error) {
      console.error('Error fetching theme:', error)
      throw new Error('Failed to fetch theme')
    }
  }

  async getOrders(limit = 50) {
    const session = shopify.session.customAppSession(this.shopDomain)
    session.accessToken = this.accessToken

    try {
      const client = new shopify.clients.Rest({ session })
      const response = await client.get({
        path: 'orders',
        query: { 
          limit: limit.toString(),
          status: 'any',
          financial_status: 'paid'
        }
      })
      return response.body.orders
    } catch (error) {
      console.error('Error fetching orders:', error)
      throw new Error('Failed to fetch orders')
    }
  }
}